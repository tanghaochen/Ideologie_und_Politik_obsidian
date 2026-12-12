# -*- coding: utf-8 -*-
"""本地语音播放控制台 v4 · 秒开（winsound 常驻 + WAV 缓存）

端口 127.0.0.1:8792，全部接口开启 CORS。

接口
  GET /play?id=<ID>[&engine=fast|ffplay|auto][&start=<s>]   起播（默认 auto=fast）
  GET /play?path=<abs|relative mp3>                          按路径起播
  GET /warm?id=<ID>                                          预热：转 WAV + 量时长，不起播
  GET /autoplay?id=<ID>                                      仅当该 ID 从未播放过时才播放
  GET /pause | /resume | /stop
  GET /status[?id=<ID>]                                      当前状态（含 engine/ms）
  GET /list | /latest | /load?id= | /reset?id=
  GET /playimg?id=<ID> | /play.png?id=<ID>                   1x1 PNG 播放回执（旧前端用）
  GET /online.png | /ping.png                                在线探测

播放引擎
  fast  = winsound.PlaySound（WinMM，进程内，1–5ms 返回，出声约 10–30ms）
  ffplay= 子进程（可 -ss 定位、可暂停续播，但启动约 200–350ms）
  auto  = 能从起点播就用 fast，需要从中间开始才用 ffplay

音频：audio/<ID>.mp3。WAV 缓存：.wavcache/。不做自动清理。
"""
from __future__ import annotations

import base64
import json
import re
import subprocess
import threading
import time
import winsound
import os
import shutil
from concurrent.futures import ThreadPoolExecutor
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs

ROOT = Path(__file__).resolve().parent
AUDIO = ROOT / "audio"
AUDIO.mkdir(exist_ok=True)
WAVCACHE = ROOT / ".wavcache"
CONSUMED = ROOT / "consumed.json"
DURCACHE = ROOT / ".durations.json"

FFMPEG = r"D:\Program Files\ffmpeg-2025-11-12-git-6cdd2cbe32-full_build\bin\ffmpeg.exe"
FFPLAY = r"D:\Program Files\ffmpeg-2025-11-12-git-6cdd2cbe32-full_build\bin\ffplay.exe"
FFPROBE = r"D:\Program Files\ffmpeg-2025-11-12-git-6cdd2cbe32-full_build\bin\ffprobe.exe"
PORT = 8792
NOWIN = getattr(subprocess, "CREATE_NO_WINDOW", 0)

PNG_1PX = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="
)
ID_RE = re.compile(r"^[A-Za-z0-9_\-]{1,64}$")
DEDUPE_WINDOW = 3.0

_lock = threading.RLock()
_wav_locks: dict[str, threading.Lock] = {}
_dur_lock = threading.Lock()


# ---------------------------------------------------------------- consumed
def load_consumed() -> set:
    try:
        return set(json.loads(CONSUMED.read_text(encoding="utf-8")))
    except Exception:
        return set()


def save_consumed(s: set) -> None:
    try:
        CONSUMED.write_text(json.dumps(sorted(s), ensure_ascii=False), encoding="utf-8")
    except Exception:
        pass


# ---------------------------------------------------------------- durations
DURATIONS: dict[str, float] = {}


def _load_durations() -> None:
    try:
        raw = json.loads(DURCACHE.read_text(encoding="utf-8"))
        if isinstance(raw, dict):
            DURATIONS.update({k: float(v) for k, v in raw.items()})
    except Exception:
        pass


def _save_durations_locked() -> None:
    try:
        DURCACHE.write_text(json.dumps(DURATIONS, ensure_ascii=False), encoding="utf-8")
    except Exception:
        pass


def cache_key(p: Path) -> str:
    st = p.stat()
    return f"{p.stem}-{st.st_size}-{int(st.st_mtime)}"


def probe_duration(p: Path) -> float:
    try:
        out = subprocess.run(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration",
             "-of", "default=nw=1:nk=1", str(p)],
            capture_output=True, text=True, timeout=20, creationflags=NOWIN,
        )
        return float((out.stdout or "0").strip() or 0)
    except Exception:
        return 0.0


def duration_of(p: Path, wait: bool = False) -> float:
    """缓存命中则立即返回；未命中返回 0 并在后台探测（wait=True 时同步探测）。"""
    key = cache_key(p)
    with _dur_lock:
        if key in DURATIONS:
            return DURATIONS[key]
    if wait:
        dur = probe_duration(p)
        with _dur_lock:
            DURATIONS[key] = dur
            _save_durations_locked()
        return dur

    def bg(pp: Path, kk: str) -> None:
        val = probe_duration(pp)
        with _dur_lock:
            DURATIONS[kk] = val
            _save_durations_locked()

    threading.Thread(target=bg, args=(p, key), daemon=True).start()
    return 0.0


# ---------------------------------------------------------------- wav cache
def wav_target(p: Path) -> Path:
    return WAVCACHE / (cache_key(p) + ".wav")


def ensure_wav(p: Path, wait: bool = False) -> Path | None:
    """把 mp3 转成 WAV 并缓存。已有直接返回；正在转别的线程时 wait=False 返回 None。"""
    out = wav_target(p)
    if out.exists() and out.stat().st_size > 44:
        return out
    lock = _wav_locks.setdefault(str(out), threading.Lock())
    if not lock.acquire(blocking=wait):
        return None
    try:
        if out.exists() and out.stat().st_size > 44:
            return out
        WAVCACHE.mkdir(parents=True, exist_ok=True)
        # 注意：临时文件必须带 .wav 扩展名（否则 ffmpeg 推断不出输出格式）并用 -f wav 兜底
        tmp = out.with_name(out.stem + ".part.wav")
        subprocess.run(
            [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(p),
             "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", "-f", "wav", str(tmp)],
            capture_output=True, timeout=120, creationflags=NOWIN,
        )
        if tmp.exists() and tmp.stat().st_size > 44:
            tmp.replace(out)
            return out
        return None
    except Exception:
        return None
    finally:
        lock.release()


def warm_async(p: Path) -> None:
    if not (wav_target(p).exists() and wav_target(p).stat().st_size > 44):
        threading.Thread(target=ensure_wav, args=(p, True), daemon=True).start()
    if cache_key(p) not in DURATIONS:
        duration_of(p, wait=False)


def mci_path(wav: Path) -> Path:
    """MCI open() cannot handle the non-ASCII directory names, so the cached WAV
    is mirrored into %TEMP%\\dsb-player (ASCII) once and opened from there."""
    global _MCI_DIR
    if _MCI_DIR is None:
        # pythonw 可能没有 TEMP/TMP，gettempdir() 会退到当前目录（中文路径）→ MCI 打不开
        base = None
        for _key in ("TEMP", "TMP", "LOCALAPPDATA", "USERPROFILE"):
            _v = os.environ.get(_key, "").strip()
            if _v and Path(_v).is_dir():
                base = Path(_v)
                break
        if base is None:
            base = Path.home()
        _MCI_DIR = base / "dsb-player"
        try:
            _MCI_DIR.mkdir(parents=True, exist_ok=True)
        except Exception:
            pass
    dst = _MCI_DIR / wav.name
    if not dst.exists() or dst.stat().st_size != wav.stat().st_size:
        try:
            shutil.copyfile(wav, dst)
        except Exception:
            return wav
    return dst


_MCI_EXEC = None


def _mci_executor():
    global _MCI_EXEC
    if _MCI_EXEC is None:
        _MCI_EXEC = ThreadPoolExecutor(max_workers=1, thread_name_prefix="dsb-mci")
    return _MCI_EXEC


_MCI_EXEC = _mci_executor()

# ---------------------------------------------------------------- MCI (seekable)
#
# MCI 设备与线程绑定：用 HTTP 线程 A 打开、线程 B 查询会得到「设备未打开」。
# 因此所有 mciSendString 都提交到同一个单线程执行器，保证设备始终属于同一线程。
class Mci:
    """MCI waveaudio engine: instant open on the mirrored WAV, real position,
    pause/resume and seek, all executed on one dedicated thread."""

    ALIAS = "dsbwav"

    def __init__(self) -> None:
        self.path: Path | None = None
        self._ready = False

    # --- plumbing ----------------------------------------------------
    @staticmethod
    def _send_raw(cmd: str) -> tuple[int, str]:
        try:
            import ctypes
            buf = ctypes.create_unicode_buffer(256)
            rc = ctypes.windll.winmm.mciSendStringW(cmd, buf, 256, 0)
            return int(rc), buf.value
        except Exception:
            return -1, ""

    @staticmethod
    def _err(rc: int) -> str:
        try:
            import ctypes
            buf = ctypes.create_unicode_buffer(512)
            ctypes.windll.winmm.mciGetErrorStringW(rc, buf, 512)
            return buf.value
        except Exception:
            return ""

    def _run(self, fn, *args):
        if _MCI_EXEC is None:
            return None
        try:
            return _MCI_EXEC.submit(fn, *args).result(timeout=3.0)
        except Exception:
            return None

    # --- public api (always hops to the MCI thread) -------------------
    def open(self, wav: Path) -> bool:
        return bool(self._run(self._open_sync, wav))

    def _open_sync(self, wav: Path) -> bool:
        global MCI_ERR
        if self._ready and self.path == wav:
            self._send_raw("stop " + self.ALIAS)
            return True
        if self._ready:
            self._send_raw("close " + self.ALIAS)
            self._ready = False
        src = mci_path(wav)
        rc, out = self._send_raw('open "' + str(src) + '" type waveaudio alias ' + self.ALIAS)
        if rc != 0:
            MCI_ERR = "open rc=%d %s | %s" % (rc, self._err(rc), src)
            return False
        self.path = wav
        self._ready = True
        return True

    def play_from(self, ms: int) -> bool:
        return bool(self._run(self._play_sync, int(ms)))

    def _play_sync(self, ms: int) -> bool:
        if not self._ready:
            return False
        pos = max(0, int(ms))
        cmd = ("play " + self.ALIAS + " from " + str(pos)) if pos > 0 else ("play " + self.ALIAS)
        rc, _ = self._send_raw(cmd)
        if rc == 0:
            return True
        if pos > 0:
            rc2, _ = self._send_raw("seek " + self.ALIAS + " to " + str(pos))
            if rc2 == 0:
                rc3, _ = self._send_raw("play " + self.ALIAS)
                return rc3 == 0
        return False

    def pause(self) -> bool:
        return bool(self._run(self._simple_sync, "pause"))

    def resume(self) -> bool:
        return bool(self._run(self._simple_sync, "play"))

    def stop(self) -> None:
        self._run(self._simple_sync, "stop")

    def seek(self, ms: int) -> bool:
        return bool(self._run(self._seek_sync, int(ms)))

    def _seek_sync(self, ms: int) -> bool:
        if not self._ready:
            return False
        rc, _ = self._send_raw("seek " + self.ALIAS + " to " + str(max(0, int(ms))))
        return rc == 0

    def _simple_sync(self, verb: str) -> bool:
        if not self._ready:
            return False
        rc, _ = self._send_raw(verb + " " + self.ALIAS)
        return rc == 0

    def close(self) -> None:
        self._run(self._close_sync)

    def _close_sync(self) -> None:
        if self._ready:
            self._send_raw("close " + self.ALIAS)
        self._ready = False
        self.path = None

    # --- queries -----------------------------------------------------
    def position(self) -> float | None:
        ms = self._run(self._query_sync, "position")
        try:
            return int(ms) / 1000.0 if ms not in (None, "") else None
        except Exception:
            return None

    def length(self) -> float:
        ms = self._run(self._query_sync, "length")
        try:
            return int(ms) / 1000.0 if ms not in (None, "") else 0.0
        except Exception:
            return 0.0

    def mode(self) -> str:
        out = self._run(self._query_sync, "mode")
        return (out or "").strip().lower()

    def _query_sync(self, what: str) -> str | None:
        if not self._ready:
            return None
        rc, out = self._send_raw("status " + self.ALIAS + " " + what)
        return out if rc == 0 else None


# ---------------------------------------------------------------- state
class State:
    def __init__(self) -> None:
        self.fid = None
        self.path: Path | None = None
        self.proc = None
        self.engine = None          # 'fast' | 'ffplay'
        self.offset = 0.0
        self.started = None
        self.duration = 0.0
        self.mci = Mci()

    # --- low level -------------------------------------------------
    def _stop_sound(self) -> None:
        try:
            winsound.PlaySound(None, 0)
        except Exception:
            pass

    def kill(self) -> None:
        if self.proc is not None and self.proc.poll() is None:
            try:
                self.proc.terminate()
                self.proc.wait(timeout=3)
            except Exception:
                try:
                    self.proc.kill()
                except Exception:
                    pass
        self.proc = None
        self._stop_sound()
        try:
            self.mci.stop()
        except Exception:
            pass

    def playing(self) -> bool:
        if self.engine == "mci":
            mode = self.mci.mode()
            if mode:
                return mode == "playing"
        if self.engine == "fast":
            if self.started is None:
                return False
            if self.duration and (time.monotonic() - self.started) + self.offset >= self.duration:
                return False
            return True
        return self.proc is not None and self.proc.poll() is None

    def settle(self) -> None:
        if self.engine == "mci":
            return
        if self.engine == "fast" and self.started is not None and not self.playing():
            self.offset = min(self.duration, self.offset + (time.monotonic() - self.started))
            self.started = None
        if self.proc is not None and self.proc.poll() is not None:
            if self.started is not None:
                self.offset = min(self.duration, self.offset + (time.monotonic() - self.started))
            self.started = None
            self.proc = None

    def elapsed(self) -> float:
        if self.engine == "mci":
            pos = self.mci.position()
            if pos is not None:
                return pos if not self.duration else min(pos, self.duration)
        if self.playing() and self.started is not None:
            e = self.offset + (time.monotonic() - self.started)
            return min(e, self.duration) if self.duration else e
        return self.offset

    def snapshot(self, extra: dict | None = None) -> dict:
        self.settle()
        pos = round(self.elapsed(), 2)
        dur = round(self.duration, 2)
        mode = self.mci.mode() if self.engine == "mci" else ""
        paused = mode == "paused"
        finished = bool(dur and pos >= dur - 0.3 and not self.playing()) if not paused else False
        if self.engine == "mci" and mode == "stopped" and dur:
            finished = pos >= dur - 0.35
        out = {
            "ok": True,
            "mci_err": MCI_ERR,
            "id": self.fid,
            "playing": self.playing(),
            "paused": paused,
            "seekable": self.engine in ("mci", "ffplay"),
            "position": pos,
            "duration": dur,
            "engine": self.engine,
            "mci_mode": mode,
            "mci_ready": bool(self.mci._ready),
            "finished": finished,
        }
        if extra:
            out.update(extra)
        return out


_MCI_DIR: Path | None = None
MCI_ERR = ""
ST = State()
CONSUMED_IDS = load_consumed()
LAST_START: dict[str, float] = {}


def _play_winsound(p: Path) -> bool:
    wav = ensure_wav(p, wait=True)
    if wav is None:
        return False
    ST._stop_sound()
    winsound.PlaySound(str(wav), winsound.SND_FILENAME | winsound.SND_ASYNC | winsound.SND_NODEFAULT)
    return True


def _play_ffplay(p: Path, start_at: float) -> None:
    args = [FFPLAY, "-nodisp", "-autoexit", "-loglevel", "error",
            "-probesize", "32k", "-analyzeduration", "0"]
    if start_at > 0.05:
        args += ["-ss", f"{start_at:.2f}"]
    args.append(str(p))
    ST.proc = subprocess.Popen(
        args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=NOWIN,
    )
    ST.engine = "ffplay"
    ST.started = time.monotonic()
    ST.offset = start_at


def _start_mci(p: Path, start_at: float) -> bool:
    """Open the cached WAV in MCI and start at start_at. Used for seek/resume."""
    global MCI_ERR
    if ST.engine != "mci":
        # 切引擎前必须让 winsound / ffplay 让出波形设备，否则 MCI 起播后会立刻失效
        try:
            ST._stop_sound()
        except Exception:
            pass
        if ST.proc is not None and ST.proc.poll() is None:
            try:
                ST.proc.terminate()
            except Exception:
                pass
        ST.proc = None
    wav = ensure_wav(p, wait=True)
    if wav is None:
        MCI_ERR = "no-wav"
        return False
    if not ST.mci.open(wav):
        MCI_ERR = MCI_ERR or "open-failed"
        return False
    if not ST.mci.play_from(int(round(max(0.0, start_at) * 1000))):
        MCI_ERR = "play-failed %s" % ST.mci.mode()
        return False
    MCI_ERR = ""
    ST.engine = "mci"
    ST.started = time.monotonic()
    ST.offset = max(0.0, start_at)
    real = ST.mci.length()
    if real > 0:
        ST.duration = real
    return True


def _start(p: Path, start_at: float, engine: str) -> str:
    """返回实际使用的引擎。fast=winsound（最快），mci=可定位，ffplay=兜底。"""
    if engine == "ffplay":
        _play_ffplay(p, start_at)
        return "ffplay"
    if engine == "mci":
        return "mci" if _start_mci(p, start_at) else _fallback_ffplay(p, start_at)
    if start_at > 0.05:
        # 有偏移就必须可定位：MCI，失败再 ffplay
        return "mci" if _start_mci(p, start_at) else _fallback_ffplay(p, start_at)
    if _play_winsound(p):
        ST.engine = "fast"
        ST.started = time.monotonic()
        ST.offset = 0.0
        return "fast"
    return "mci" if _start_mci(p, start_at) else _fallback_ffplay(p, start_at)


def _fallback_ffplay(p: Path, start_at: float) -> str:
    _play_ffplay(p, start_at)
    return "ffplay"


# ---------------------------------------------------------------- resolve
def resolve_id(fid: str):
    if not ID_RE.match(fid or ""):
        return None
    p = AUDIO / f"{fid}.mp3"
    return p if p.exists() else None


def resolve_path(raw: str):
    """接受绝对路径、相对 ROOT 的路径，或 audio 目录下的文件名。"""
    raw = (raw or "").strip().strip('"')
    if raw == "":
        return None
    cands = []
    p = Path(raw)
    if p.is_absolute():
        cands.append(p)
    else:
        cands.append(ROOT / raw)
        cands.append(AUDIO / raw)
        cands.append(Path(raw))
    for c in cands:
        try:
            c = c.resolve()
        except Exception:
            continue
        if c.is_file() and c.suffix.lower() in (".mp3", ".wav", ".m4a", ".ogg", ".opus", ".flac", ".aac"):
            return c
    return None


def resolve_any(q: dict):
    fid = (q.get("id") or "").strip()
    if fid:
        return fid, resolve_id(fid)
    raw = q.get("path") or q.get("file") or ""
    p = resolve_path(raw)
    if p is None:
        return "", None
    try:
        rel = p.relative_to(AUDIO)
        return rel.stem, p
    except Exception:
        return p.stem, p


# ---------------------------------------------------------------- actions
def do_play(fid: str, path: Path | None, start: float = 0.0,
            dedupe: bool = False, engine: str = "auto", t0: float | None = None) -> dict:
    t0 = t0 or time.perf_counter()
    if path is None:
        return {"ok": False, "error": "audio not found", "fid": fid,
                "ms": round((time.perf_counter() - t0) * 1000, 1)}

    now = time.monotonic()
    if dedupe and now - LAST_START.get(fid, 0.0) < DEDUPE_WINDOW:
        return ST.snapshot({"deduped": True})

    duration = duration_of(path, wait=False)
    if not duration:
        # 里程优先：不阻塞起播，先播再补时长
        duration = DURATIONS.get(cache_key(path), 0.0)
    warm_async(path)

    with _lock:
        ST.kill()
        ST.fid = fid
        ST.path = path
        ST.duration = duration
        used = _start(path, max(0.0, start), engine)
        LAST_START[fid] = now
        if fid and fid not in CONSUMED_IDS:
            CONSUMED_IDS.add(fid)
            save_consumed(CONSUMED_IDS)
        snap = ST.snapshot({"engine_used": used,
                            "ms": round((time.perf_counter() - t0) * 1000, 1)})
    return snap


def do_warm(fid: str, path: Path | None) -> dict:
    t0 = time.perf_counter()
    if path is None:
        return {"ok": False, "error": "audio not found", "fid": fid}
    had_wav = wav_target(path).exists()
    had_dur = cache_key(path) in DURATIONS
    if not had_wav:
        ensure_wav(path, wait=True)
    dur = duration_of(path, wait=True)
    mirrored = False
    try:
        wav = wav_target(path)
        if wav.exists():
            mci_path(wav)
            mirrored = True
    except Exception:
        mirrored = False
    return {"ok": True, "id": fid, "duration": dur, "mirrored": mirrored,
            "converted": not had_wav, "probed": not had_dur,
            "ms": round((time.perf_counter() - t0) * 1000, 1)}


def do_autoplay(fid: str, path: Path | None) -> dict:
    snap = ST.snapshot()
    if fid in CONSUMED_IDS:
        return {"ok": True, "play": False, "reason": "already-played", "state": snap}
    if snap.get("id") == fid and (snap.get("playing") or snap.get("position", 0) > 0):
        return {"ok": True, "play": False, "reason": "already-playing", "state": snap}
    res = do_play(fid, path, 0.0, dedupe=True)
    if res.get("ok"):
        return {"ok": True, "play": True, "state": res}
    return {"ok": False, "play": False, "error": res.get("error"), "state": snap}


def do_load(fid: str, path: Path | None) -> dict:
    if path is None:
        return {"ok": False, "error": "audio not found", "fid": fid}
    with _lock:
        ST.kill()
        ST.fid = fid
        ST.path = path
        ST.duration = duration_of(path, wait=False)
        ST.offset = 0.0
        ST.started = None
    warm_async(path)
    return ST.snapshot()


def do_pause() -> dict:
    if ST.engine == "mci" and ST.playing():
        ST.mci.pause()
        return ST.snapshot()
    if ST.playing():
        pos = ST.elapsed()
        ST.kill()
        ST.offset = pos
        ST.started = None
        ST.engine = ST.engine or "fast"
    return ST.snapshot()


def do_resume(engine: str = "auto") -> dict:
    if ST.engine == "mci" and ST.mci.mode() == "paused":
        ST.mci.resume()
        return ST.snapshot()
    if ST.fid and not ST.playing() and ST.offset > 0.05 and ST.path is not None:
        # 从暂停点继续：MCI 定位后播放（约 15-80ms），winsound 无法从中间开始
        if _start_mci(ST.path, ST.offset):
            return ST.snapshot({"engine_used": "mci", "resumed_at": round(ST.offset, 2)})
    if ST.fid and not ST.playing():
        path = ST.path or resolve_id(ST.fid)
        if path:
            with _lock:
                ST.duration = ST.duration or duration_of(path, wait=False)
                used = _start(path, ST.offset, engine if engine == "ffplay" else "auto")
                return ST.snapshot({"engine_used": used})
    return ST.snapshot()


def do_seek(fid: str, path: Path | None, pos: float) -> dict:
    """定位到 pos 秒；播放中继续播，暂停中保持暂停。"""
    pos = max(0.0, float(pos or 0.0))
    if not fid and path is None:
        fid, path = ST.fid or "", ST.path  # 默认作用于当前曲目
    if not ST.fid:
        return do_play(fid, path, pos, engine="auto")
    same = (fid == ST.fid) or (ST.path is not None and path is not None and path == ST.path)
    if not same:
        return do_play(fid, path, pos, engine="auto")
    if ST.engine == "mci" and ST.mci._ready:
        was_playing = ST.mci.mode() == "playing"
        if ST.mci.seek(int(pos * 1000)) is not None:
            ST.offset = pos
            ST.started = time.monotonic()
            if was_playing:
                ST.mci.play_from(int(pos * 1000))
            return ST.snapshot({"seeked": True})
    # winsound / ffplay: 用 MCI 从新位置起播（约 15-80ms）
    if ST.path is not None and _start_mci(ST.path, pos):
        return ST.snapshot({"seeked": True, "engine_used": "mci"})
    return do_play(ST.fid, ST.path, pos, engine="auto")


def do_toggle(engine: str = "auto") -> dict:
    if ST.playing():
        return do_pause()
    snap = ST.snapshot()
    if snap.get("finished") or (snap.get("duration") and snap.get("position", 0) >= snap.get("duration", 0) - 0.3):
        return do_play(ST.fid, ST.path, 0.0, engine="auto")
    return do_resume(engine)


def do_stop() -> dict:
    with _lock:
        ST.kill()
        ST.offset = 0.0
        ST.started = None
    return ST.snapshot()


# ---------------------------------------------------------------- http
class Handler(BaseHTTPRequestHandler):
    server_version = "DePlayer/4.0"

    def log_message(self, fmt, *args):
        pass

    def _send(self, obj: dict, code: int = 200) -> None:
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _html(self, body: str, code: int = 200) -> None:
        data = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _png(self, code: int = 200) -> None:
        self.send_response(code)
        self.send_header("Content-Type", "image/png")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(PNG_1PX)))
        self.end_headers()
        self.wfile.write(PNG_1PX)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        t0 = time.perf_counter()
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        fid, path = resolve_any(q)
        engine = (q.get("engine") or "auto").lower()
        try:
            start = float(q.get("start", 0) or 0)
        except ValueError:
            start = 0.0

        if u.path in ("/online.png", "/ping.png"):
            return self._png()
        if u.path in ("/playimg", "/play.png"):
            result = do_play(fid, path, 0.0, dedupe=False)
            return self._png(200 if result.get("ok") else 404)
        if u.path == "/status":
            extra = {}
            if fid and fid == ST.fid:
                extra["found"] = path is not None
            elif fid:
                extra["found"] = path is not None
                extra["playing"] = False
            return self._send(ST.snapshot(extra))
        if u.path == "/warm":
            return self._send(do_warm(fid, path))
        if u.path == "/autoplay":
            return self._send(do_autoplay(fid, path))
        if u.path == "/play":
            return self._send(do_play(fid, path, start, dedupe=False, engine=engine, t0=t0))
        if u.path == "/pause":
            return self._send(do_pause())
        if u.path == "/resume":
            return self._send(do_resume(engine))
        if u.path in ("/seek", "/position"):
            try:
                pos = float(q.get("pos", q.get("t", 0)) or 0)
            except ValueError:
                pos = 0.0
            return self._send(do_seek(fid, path, pos))
        if u.path == "/toggle":
            return self._send(do_toggle(engine))
        if u.path == "/stop":
            return self._send(do_stop())
        if u.path == "/reset":
            CONSUMED_IDS.discard(fid)
            LAST_START.pop(fid, None)
            save_consumed(CONSUMED_IDS)
            return self._send({"ok": True, "reset": fid})
        if u.path == "/list":
            items = sorted(
                ({"id": p.stem, "kb": round(p.stat().st_size / 1024),
                  "age_h": round((time.time() - p.stat().st_mtime) / 3600, 1)}
                 for p in AUDIO.glob("*.mp3")),
                key=lambda x: x["age_h"],
            )
            return self._send({"ok": True, "items": items})
        if u.path == "/latest":
            files = sorted(AUDIO.glob("*.mp3"), key=lambda p: p.stat().st_mtime, reverse=True)
            if not files:
                return self._send({"ok": True, "id": None})
            p = files[0]
            return self._send({"ok": True, "id": p.stem,
                               "age_s": round(time.time() - p.stat().st_mtime, 1)})
        if u.path == "/load":
            return self._send(do_load(fid, path))
        if u.path == "/prewarm":
            threading.Thread(target=prewarm_all, daemon=True).start()
            return self._send({"ok": True, "prewarm": "started"})
        if u.path == "/shutdown":
            threading.Thread(target=lambda: (time.sleep(0.15), _shutdown()), daemon=True).start()
            return self._send({"ok": True, "shutdown": True})
        if u.path in ("/btn", "/replay"):
            _fid, _path = resolve_any(q)
            if _path is None:
                files = sorted(AUDIO.glob("*.mp3"), key=lambda p: p.stat().st_mtime, reverse=True)
                _fid = files[0].stem if files else ""
                _path = files[0] if files else None
            if _path is None:
                return self._html("<!doctype html><meta charset='utf-8'>"
                                  "<body style='background:#111318;color:#e8e8e8;font:16px system-ui'>"
                                  "<p>没找到这段音频：" + _fid + "</p></body>", 404)
            page = (
                "<!doctype html><meta charset='utf-8'><title>重播 " + _fid + "</title>"
                "<style>html,body{margin:0;height:100%;background:#111318;color:#e8e8e8;"
                "font:16px/1.7 system-ui,'Segoe UI',sans-serif;display:grid;place-items:center}"
                ".b{font-size:40px;display:block;margin-bottom:6px}</style>"
                "<div style='text-align:center'><span class='b'>▶</span><div>" + _fid + "</div>"
                "<div id='s' style='opacity:.55;font-size:13px;margin-top:10px'>正在起播…</div></div>"
                "<script>var s=document.getElementById('s');"
                "fetch('/play?id=" + _fid + "&start=0').then(function(r){return r.json()})"
                ".then(function(){s.textContent='已开始播放，可以关闭本页';"
                "setTimeout(function(){window.close()},800)}).catch(function(){"
                "s.textContent='起播失败：检查播放服务是否在线'});</script>"
            )
            return self._html(page)
        self._send({"ok": False, "error": "unknown path"}, 404)

    def do_POST(self):
        self.do_GET()


# ---------------------------------------------------------------- boot
_SRV = None


def _shutdown() -> None:
    global _SRV
    try:
        if _SRV is not None:
            _SRV.shutdown()
    except Exception:
        pass


def prewarm_all(limit: int = 40) -> None:
    """后台预转 WAV + 预量时长，给"点开就响"做准备。"""
    files = sorted(AUDIO.glob("*.mp3"), key=lambda p: p.stat().st_mtime, reverse=True)[:limit]
    for p in files:
        try:
            ensure_wav(p, wait=True)
            duration_of(p, wait=True)
        except Exception:
            continue


def _already_running() -> bool:
    import socket
    s = socket.socket()
    s.settimeout(0.4)
    try:
        s.connect(("127.0.0.1", PORT))
        return True
    except OSError:
        return False
    finally:
        s.close()


def _single_instance():
    import msvcrt
    try:
        f = open(ROOT / ".player.lock", "a+b")
        msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
        return f
    except OSError:
        try:
            f.close()
        except Exception:
            pass
        return None


class _Server(ThreadingHTTPServer):
    allow_reuse_address = False
    daemon_threads = True


if __name__ == "__main__":
    if _already_running():
        print(f"de-player already running on {PORT}, exiting", flush=True)
        raise SystemExit(0)
    _lock_file = _single_instance()
    if _lock_file is None:
        print("de-player already running (lock held), exiting", flush=True)
        raise SystemExit(0)
    _load_durations()
    try:
        _SRV = _Server(("127.0.0.1", PORT), Handler)
    except OSError as exc:
        print(f"cannot bind {PORT}: {exc}", flush=True)
        raise SystemExit(0)
    print(f"de-player v4 listening on http://127.0.0.1:{PORT}", flush=True)
    threading.Thread(target=prewarm_all, daemon=True).start()
    _SRV.serve_forever()
