# -*- coding: utf-8 -*-
"""本地语音播放控制台 v3 · 防重复播放

端口 127.0.0.1:8792，全部接口开启 CORS。

接口
  GET /autoplay?id=<ID>        仅当该 ID 从未播放过时才播放（旧组件用）
  GET /play?id=<ID>&start=<s>  强制播放；播放后同样标记为已播
  GET /pause | /resume | /stop
  GET /status                  当前状态
  GET /list                    已归档音频列表
  GET /latest                  最新归档的音频 ID
  GET /load?id=<ID>            只载入为就绪状态，不播放
  GET /reset?id=<ID>           清除“已播放”标记

音频：audio/<ID>.mp3。不做任何自动清理。
"""
from __future__ import annotations

import json
import re
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs

ROOT = Path(__file__).resolve().parent
AUDIO = ROOT / "audio"
AUDIO.mkdir(exist_ok=True)
CONSUMED = ROOT / "consumed.json"

FFPLAY = r"D:\Program Files\ffmpeg-2025-11-12-git-6cdd2cbe32-full_build\bin\ffplay.exe"
FFPROBE = r"D:\Program Files\ffmpeg-2025-11-12-git-6cdd2cbe32-full_build\bin\ffprobe.exe"
PORT = 8792
ID_RE = re.compile(r"^[A-Za-z0-9_\-]{1,64}$")
DEDUPE_WINDOW = 3.0  # 同一 ID 在此秒数内的重复请求视为抖动，忽略

_lock = threading.Lock()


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


class State:
    def __init__(self) -> None:
        self.fid = None
        self.proc = None
        self.offset = 0.0
        self.started = None
        self.duration = 0.0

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

    def playing(self) -> bool:
        return self.proc is not None and self.proc.poll() is None

    def settle(self) -> None:
        """Freeze the position when ffplay finished on its own."""
        if self.proc is not None and self.proc.poll() is not None:
            if self.started is not None:
                self.offset = min(self.duration, self.offset + (time.monotonic() - self.started))
            self.started = None
            self.proc = None

    def elapsed(self) -> float:
        if self.playing() and self.started is not None:
            e = self.offset + (time.monotonic() - self.started)
            return min(e, self.duration) if self.duration else e
        return self.offset

    def snapshot(self) -> dict:
        self.settle()
        pos = round(self.elapsed(), 2)
        dur = round(self.duration, 2)
        return {
            "ok": True,
            "id": self.fid,
            "playing": self.playing(),
            "position": pos,
            "duration": dur,
            "finished": bool(dur and pos >= dur - 0.3 and not self.playing()),
        }


ST = State()
CONSUMED_IDS = load_consumed()
LAST_START = {}


def probe(path: Path) -> float:
    try:
        out = subprocess.run(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration",
             "-of", "default=nw=1:nk=1", str(path)],
            capture_output=True, text=True, timeout=20,
        )
        return float((out.stdout or "0").strip() or 0)
    except Exception:
        return 0.0


def _start(path: Path, start_at: float) -> None:
    args = [FFPLAY, "-nodisp", "-autoexit", "-loglevel", "error"]
    if start_at > 0.05:
        args += ["-ss", f"{start_at:.2f}"]
    args.append(str(path))
    ST.proc = subprocess.Popen(
        args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    ST.started = time.monotonic()
    ST.offset = start_at


def resolve(fid: str):
    if not ID_RE.match(fid or ""):
        return None
    p = AUDIO / f"{fid}.mp3"
    return p if p.exists() else None


def do_play(fid: str, start: float = 0.0, dedupe: bool = False) -> dict:
    path = resolve(fid)
    if not path:
        return {"ok": False, "error": "audio not found for this id", "fid": fid}

    now = time.monotonic()
    if dedupe and now - LAST_START.get(fid, 0.0) < DEDUPE_WINDOW:
        return ST.snapshot()

    ST.kill()
    ST.fid = fid
    ST.duration = probe(path)
    _start(path, max(0.0, start))
    LAST_START[fid] = now

    # 任何一次真正起播都记入已播放表，防止消息挂载时再来一遍
    if fid not in CONSUMED_IDS:
        CONSUMED_IDS.add(fid)
        save_consumed(CONSUMED_IDS)

    return ST.snapshot()


def do_autoplay(fid: str) -> dict:
    snap = ST.snapshot()
    if fid in CONSUMED_IDS:
        return {"ok": True, "play": False, "reason": "already-played", "state": snap}
    if snap.get("id") == fid and (snap.get("playing") or snap.get("position", 0) > 0):
        return {"ok": True, "play": False, "reason": "already-playing", "state": snap}
    res = do_play(fid, 0.0, dedupe=True)
    if res.get("ok"):
        return {"ok": True, "play": True, "state": res}
    return {"ok": False, "play": False, "error": res.get("error"), "state": snap}


def do_load(fid: str) -> dict:
    """Select an audio id without starting playback (ready state)."""
    path = resolve(fid)
    if not path:
        return {"ok": False, "error": "audio not found for this id", "fid": fid}
    ST.kill()
    ST.fid = fid
    ST.duration = probe(path)
    ST.offset = 0.0
    ST.started = None
    return ST.snapshot()


def do_pause() -> dict:
    if ST.playing():
        pos = ST.elapsed()
        ST.kill()
        ST.offset = pos
        ST.started = None
    return ST.snapshot()


def do_resume() -> dict:
    if ST.fid and not ST.playing():
        path = resolve(ST.fid)
        if path:
            _start(path, ST.offset)
    return ST.snapshot()


def do_stop() -> dict:
    ST.kill()
    ST.offset = 0.0
    ST.started = None
    return ST.snapshot()


class Handler(BaseHTTPRequestHandler):
    server_version = "DePlayer/3.0"

    def log_message(self, fmt, *args):
        pass

    def _send(self, obj: dict, code: int = 200) -> None:
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self._send({"ok": True})

    def do_GET(self):
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        with _lock:
            if u.path == "/status":
                return self._send(ST.snapshot())
            if u.path == "/autoplay":
                return self._send(do_autoplay(q.get("id", "")))
            if u.path == "/play":
                return self._send(do_play(q.get("id", ""),
                                          float(q.get("start", 0) or 0),
                                          dedupe=False))
            if u.path == "/pause":
                return self._send(do_pause())
            if u.path == "/resume":
                return self._send(do_resume())
            if u.path == "/stop":
                return self._send(do_stop())
            if u.path == "/reset":
                fid = q.get("id", "")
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
                files = sorted(AUDIO.glob("*.mp3"),
                               key=lambda p: p.stat().st_mtime, reverse=True)
                if not files:
                    return self._send({"ok": True, "id": None})
                p = files[0]
                return self._send({
                    "ok": True,
                    "id": p.stem,
                    "age_s": round(time.time() - p.stat().st_mtime, 1),
                })
            if u.path == "/load":
                return self._send(do_load(q.get("id", "")))
        self._send({"ok": False, "error": "unknown path"}, 404)

    def do_POST(self):
        self.do_GET()


if __name__ == "__main__":
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"de-player v3 listening on http://127.0.0.1:{PORT}", flush=True)
    srv.serve_forever()
