# -*- coding: utf-8 -*-
"""t3 打包脚本：三个插件 + profile + zip + voice-stack + 清单证据。

只读源：_plugins/{chat-audio,devoice,devoice-click}、C:\\Users\\17741\\.ds-bot\\profiles\\ds-bot、训练记录\\语音
只写：DSBot_复刻包_20261212\\ 下的 plugins/、voice-stack/ 与 PLUGINS_MANIFEST.json
不删除、不改写任何既有文件；不启停 DS Bot。

用法：
    python build_t3.py            # 生成产物
    python build_t3.py --verify   # 只校验已生成产物（zip 条目数 / sha256 / 文件数）
"""
from __future__ import annotations

import hashlib
import json
import os
import shutil
import sys
import time
import zipfile
from pathlib import Path

PKG = Path(__file__).resolve().parents[2]          # DSBot_复刻包_20261212
W = PKG.parent / "_plugins"                        # 源插件目录（只读）
PROFILE = Path(r"C:\Users\17741\.ds-bot\profiles\ds-bot")
VOICE = PKG.parent / "训练记录" / "语音"
DSBOT_PLUGINS = Path(r"C:\Users\17741\DS Bot\plugins")

PLUGINS = ["devoice-click", "devoice", "chat-audio"]
SKIP_DIRS = {"node_modules", "__pycache__", ".git"}
PROFILE_FILES = ["cordis.yml", "cordis.patch.yml", "package.json", "pnpm-workspace.yaml", "pnpm-lock.yaml"]
VOICE_FILES = ["player_server.py", "start_voice_stack.vbs", "media_server.py", "player_launcher.vbs"]
ZIP_NAME = "devoice-click-1.0.0.zip"
ZIP_ROOT = "devoice-click"


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def iter_files(root: Path):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS)
        for name in sorted(filenames):
            fp = Path(dirpath) / name
            yield fp.relative_to(root).as_posix(), fp


def copy_tree(src: Path, dst: Path):
    dst.mkdir(parents=True, exist_ok=True)
    entries = []
    for rel, fp in iter_files(src):
        out = dst / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(fp, out)
        entries.append({"path": rel, "size": out.stat().st_size, "sha256": sha256(out)})
    return entries


def read_version(plugin_dir: Path) -> str:
    try:
        return json.loads((plugin_dir / "package.json").read_text(encoding="utf-8"))["version"]
    except Exception:
        return "unknown"


def build_zip(src: Path, zip_path: Path) -> dict:
    zip_path.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for rel, fp in iter_files(src):
            info = zipfile.ZipInfo(f"{ZIP_ROOT}/{rel}", time.localtime(fp.stat().st_mtime)[:6])
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            zf.writestr(info, fp.read_bytes())
    with zipfile.ZipFile(zip_path) as zf:
        names = zf.namelist()
    return {
        "path": zip_path.name,
        "rel_path": zip_path.relative_to(PKG).as_posix(),
        "entries": len(names),
        "names": names,
        "size": zip_path.stat().st_size,
        "sha256": sha256(zip_path),
    }


def audio_manifest() -> dict:
    dur_file = VOICE / ".durations.json"
    durations = json.loads(dur_file.read_text(encoding="utf-8")) if dur_file.is_file() else {}
    # 键形如 "<id>-<bytes>-<epoch>"，用 (id, bytes) 反查 mp3 时长
    by_key = {}
    for key, sec in durations.items():
        parts = key.rsplit("-", 2)
        if len(parts) == 3:
            by_key[(parts[0], parts[1])] = sec

    def collect(dirname: str, ext: str) -> dict:
        d = VOICE / dirname
        files = []
        total = 0
        if d.is_dir():
            for fp in sorted(d.iterdir(), key=lambda p: p.name.lower()):
                if not fp.is_file():
                    continue
                stem, _, suffix = fp.name.rpartition(".")
                sec = None
                if suffix.lower() == ext:
                    # .wavcache 的键就是文件名去掉扩展名；audio/*.mp3 用 (id, 字节数) 反查
                    sec = durations.get(stem)
                    if sec is None:
                        sec = by_key.get((stem, str(fp.stat().st_size)))
                if sec is None and fp.name in durations:
                    sec = durations[fp.name]
                total += fp.stat().st_size
                files.append({
                    "name": fp.name,
                    "size_bytes": fp.stat().st_size,
                    "duration_sec": sec,
                    "sha256": sha256(fp),
                })
        return {"dir": dirname, "count": len(files), "bytes": total, "files": files}

    audio = collect("audio", "mp3")
    wav = collect(".wavcache", "wav")
    return {
        "generated_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "source_root": str(VOICE),
        "note": "只登记文件名/大小/时长/sha256，音频本体不入包（体积大且可再生产）。duration_sec 来自 .wavcache 旁的 .durations.json（ffprobe 量得）；null 表示尚无缓存记录。",
        "audio": audio,
        "wavcache": wav,
        "excluded_dirs": ["out_*（每 ID 的分句合成中间产物）", "dsb-player（MCI 镜像）", "_试听测试", "组件", "scripts"],
    }


def main() -> int:
    verify = "--verify" in sys.argv
    report: dict = {
        "generator": "build_t3.py",
        "generated_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "package_root": str(PKG),
        "sources": {
            "plugins": str(W),
            "profile": str(PROFILE),
            "voice": str(VOICE),
        },
        "plugins": [],
    }

    print(f"[pkg] {PKG}")
    for name in PLUGINS:
        src = W / name
        dst = PKG / "plugins" / name
        version = read_version(src)
        src_files = [r for r, _ in iter_files(src)] if not verify else None
        if not verify:
            entries = copy_tree(src, dst)
            print(f"[copy] plugins/{name}: {len(entries)} files (v{version})")
        else:
            entries = [{"path": rel, "size": fp.stat().st_size, "sha256": sha256(fp)}
                       for rel, fp in iter_files(dst)]
            if src_files is not None and src_files != [e["path"] for e in entries]:
                raise SystemExit(f"[fail] {name} 文件集合与源不一致")
        report["plugins"].append({
            "name": f"@local/{name}",
            "dir": f"plugins/{name}",
            "version": version,
            "file_count": len(entries),
            "bytes": sum(e["size"] for e in entries),
            "files": entries,
        })

    # ---- profile ----
    prof_dst = PKG / "plugins" / "profile"
    if not verify:
        prof_dst.mkdir(parents=True, exist_ok=True)
        for f in PROFILE_FILES:
            src = PROFILE / f
            if src.is_file():
                shutil.copy2(src, prof_dst / f)
                print(f"[copy] plugins/profile/{f}: {src.stat().st_size}B")
    prof_entries = []
    for f in PROFILE_FILES:
        fp = prof_dst / f
        if fp.is_file():
            prof_entries.append({"path": f, "size": fp.stat().st_size, "sha256": sha256(fp)})
    lock = PROFILE / "pnpm-lock.yaml"
    report["profile"] = {
        "dir": "plugins/profile",
        "files": prof_entries,
        "lock": {
            "source": str(lock),
            "size": lock.stat().st_size if lock.is_file() else None,
            "sha256": sha256(lock) if lock.is_file() else None,
            "copied": any(e["path"] == "pnpm-lock.yaml" for e in prof_entries),
        },
        "local_links": {},
    }
    local = PROFILE / "node_modules" / "@local"
    if local.is_dir():
        for n in sorted(os.listdir(local)):
            fp = local / n
            report["profile"]["local_links"][n] = os.readlink(fp) if os.path.islink(fp) else "(not a link)"
    report["profile"]["bundles"] = json.loads((PROFILE / "package.json").read_text(encoding="utf-8"))["dsh"]["profile"]["bundles"]

    # ---- 与 DS Bot 工作区副本比对（只记录，不采用）----
    cmp = {}
    for name in PLUGINS:
        cand = DSBOT_PLUGINS / name
        if cand.is_dir():
            files = [r for r, _ in iter_files(cand)]
            cmp[name] = {"path": str(cand), "file_count": len(files), "files": files,
                         "version": read_version(cand)}
    report["dsbot_workspace_compare"] = cmp

    # ---- zip ----
    zip_info = build_zip(PKG / "plugins" / "devoice-click", PKG / "plugins" / "dist" / ZIP_NAME)
    report["zip"] = zip_info
    print(f"[zip] {zip_info['rel_path']}: {zip_info['entries']} entries, {zip_info['size']}B, sha256={zip_info['sha256']}")

    # ---- voice-stack ----
    vs_dst = PKG / "voice-stack"
    vs_dst.mkdir(parents=True, exist_ok=True)
    for f in VOICE_FILES:
        src = VOICE / f
        shutil.copy2(src, vs_dst / f)
        print(f"[copy] voice-stack/{f}: {src.stat().st_size}B")
    report["voice_stack"] = {
        "dir": "voice-stack",
        "files": [{"path": f, "size": (vs_dst / f).stat().st_size, "sha256": sha256(vs_dst / f)}
                  for f in VOICE_FILES],
    }

    # ---- audio manifest ----
    am = audio_manifest()
    (vs_dst / "audio-manifest.json").write_text(
        json.dumps(am, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"[json] voice-stack/audio-manifest.json: audio={am['audio']['count']} wavcache={am['wavcache']['count']}")
    report["audio_manifest"] = {
        "path": "voice-stack/audio-manifest.json",
        "audio_count": am["audio"]["count"], "audio_bytes": am["audio"]["bytes"],
        "wavcache_count": am["wavcache"]["count"], "wavcache_bytes": am["wavcache"]["bytes"],
        "sha256": sha256(vs_dst / "audio-manifest.json"),
    }

    (PKG / "plugins" / "PLUGINS_MANIFEST.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    print("[json] plugins/PLUGINS_MANIFEST.json")

    # ---- 自检摘要 ----
    ok = True
    with zipfile.ZipFile(PKG / "plugins" / "dist" / ZIP_NAME) as zf:
        bad = zf.testzip()
        if bad:
            ok = False
            print(f"[fail] zip corrupt at {bad}")
    for p in report["plugins"]:
        print(f"[check] {p['dir']} v{p['version']} files={p['file_count']}")
    print("[done]" if ok else "[fail]")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
