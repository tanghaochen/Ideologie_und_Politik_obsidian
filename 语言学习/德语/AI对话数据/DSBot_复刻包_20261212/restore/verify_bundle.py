#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_bundle.py — DS Bot 复刻包结构校验器（Python 3.14 标准库）。

校验内容
--------
  * 顶层目录: bots/ room/ prompts/ workflow/ snapshot/（必须有）
  * bots/: index.json 11 条；11 个 config.json 均可解析；11 个非空 instructions.md
  * room/: room.json 可解析且有 id/notice；room-notice.md 非空；room-log.md 存在
  * prompts/: INDEX.md 表格数据行 ≥15；skills/ 至少 2 个 .md
  * snapshot/: state.json 可解析且 bots == 11（并报告 rooms / capabilities）；
                workspace.json 可解析；sqlite / learning / memory / ledger 存在性
  * plugins/: devoice-click、devoice、chat-audio 三目录 + 各自 package.json；
              dist/*.zip 完整性（zipfile.testzip）；JS 通过 node --check；
              profile/ 配置文本存在性
  * voice-stack/: 四个脚本存在且通过 py_compile
  * MANIFEST.json: 若存在则校验其中全部 sha256（支持多种清单结构）

用法
----
  python verify_bundle.py [--bundle B] [--json] [--quiet] [--skip-node]

退出码: 0 全部无 FAIL；1 存在任一 FAIL；2 包根不存在/参数非法。
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import py_compile
import zipfile
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_BUNDLE = SCRIPT_DIR.parent

REQUIRED_DIRS = ("bots", "room", "prompts", "workflow", "snapshot")
PLUGIN_NAMES = ("devoice-click", "devoice", "chat-audio")
VOICE_SCRIPTS = ("player_server.py", "start_voice_stack.vbs", "media_server.py", "player_launcher.vbs")
EXPECTED_BOTS = 11
HEX64 = re.compile(r"^[0-9a-fA-F]{64}$")
PATHLIKE = re.compile(r"[/\\.]|\.(md|json|txt|ya?ml|py|js|zip|sqlite|jsonl)$", re.I)


def configure_stdout() -> None:
    """重定向/管道输出时统一用 UTF-8（便于日志与 CI 采集）；交互控制台保留本地编码。"""
    try:
        if not sys.stdout.isatty():
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
            sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError, OSError):  # pragma: no cover
        pass


def out(msg: str = "") -> None:
    try:
        print(msg)
    except UnicodeEncodeError:  # pragma: no cover
        enc = sys.stdout.encoding or "utf-8"
        print(msg.encode(enc, "replace").decode(enc, "replace"))


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


class Check:
    __slots__ = ("cid", "title", "status", "detail", "rows")

    def __init__(self, cid: str, title: str) -> None:
        self.cid = cid
        self.title = title
        self.status = "PASS"
        self.detail = ""
        self.rows = 0

    def set(self, status: str, detail: str = "") -> "Check":
        order = {"PASS": 0, "WARN": 1, "SKIP": 2, "FAIL": 3}
        if order.get(status, 3) > order.get(self.status, 0):
            self.status = status
        if detail:
            self.detail = (self.detail + "; " + detail) if self.detail else detail
        return self

    def as_dict(self) -> dict:
        return {"id": self.cid, "check": self.title, "status": self.status, "detail": self.detail}


def load_json(path: Path):
    """返回 (obj, err)；err 为 None 表示成功。"""
    try:
        with path.open("r", encoding="utf-8") as fh:
            return json.load(fh), None
    except FileNotFoundError:
        return None, "文件不存在"
    except json.JSONDecodeError as exc:
        return None, "JSON 解析失败: %s (line %d col %d)" % (exc.msg, exc.lineno, exc.colno)
    except OSError as exc:
        return None, "读取失败: %s" % exc


# --------------------------------------------------------------------------- #
# INDEX 行数
# --------------------------------------------------------------------------- #
def count_index_rows(text: str) -> tuple[int, int]:
    """返回 (带路径的数据行数, 表格行总数-表头的保守计数)。"""
    table_rows = 0
    path_rows = 0
    sep = re.compile(r"^\|[\s:|\-]+\|$")
    for raw in text.splitlines():
        s = raw.strip()
        if not s.startswith("|") or sep.match(s):
            continue
        table_rows += 1
        cells = [c.strip() for c in s.strip("|").split("|")]
        if any(PATHLIKE.search(c) for c in cells):
            path_rows += 1
    return path_rows, max(0, table_rows - 1)


# --------------------------------------------------------------------------- #
# MANIFEST
# --------------------------------------------------------------------------- #
def collect_manifest_entries(node, cwd: str = "", acc: list | None = None) -> list[tuple[str, str]]:
    if acc is None:
        acc = []
    if isinstance(node, dict):
        sha = None
        for key in ("sha256", "sha", "hash", "digest"):
            val = node.get(key)
            if isinstance(val, str) and HEX64.match(val):
                sha = val.lower()
                break
        if sha:
            path = ""
            for key in ("path", "dst", "dest", "relpath", "relative_path", "rel",
                        "file", "filepath", "target", "name", "filename"):
                val = node.get(key)
                if isinstance(val, str) and val.strip():
                    path = val.strip()
                    break
            acc.append((path or cwd, sha))
            return acc
        for key, val in node.items():
            key_s = str(key)
            nxt = key_s if PATHLIKE.search(key_s) else cwd
            collect_manifest_entries(val, nxt, acc)
    elif isinstance(node, list):
        for val in node:
            collect_manifest_entries(val, cwd, acc)
    elif isinstance(node, str) and HEX64.match(node) and cwd:
        acc.append((cwd, node.lower()))
    return acc


def locate_in_bundle(bundle: Path, raw: str) -> Path | None:
    cand = raw.replace("\\", "/").lstrip("./")
    if not cand:
        return None
    tries = [bundle / cand, bundle / "snapshot" / cand]
    if cand.startswith(bundle.name + "/"):
        tries.append(bundle / cand[len(bundle.name) + 1:])
    if cand.startswith("snapshot/"):
        # 清单 dst 可能相对包根（snapshot/state.json）也可能相对 snapshot/（state.json）
        tries.append(bundle / cand[len("snapshot/"):])
    for p in tries:
        try:
            if p.is_file():
                return p
        except OSError:
            continue
    return None


MANIFEST_CANDIDATES = (
    "MANIFEST.json",
    "snapshot/SNAPSHOT_MANIFEST.json",
    "SNAPSHOT_MANIFEST.json",
    "snapshot/MANIFEST.json",
    "_MANIFEST.json",
)


def find_manifest(bundle: Path) -> Path | None:
    """定位包内清单：优先根 MANIFEST.json，其次 snapshot/SNAPSHOT_MANIFEST.json 等。"""
    for rel in MANIFEST_CANDIDATES:
        p = bundle / rel
        try:
            if p.is_file():
                return p
        except OSError:
            continue
    cands = sorted(bundle.glob("*MANIFEST*.json"))
    snap = bundle / "snapshot"
    if snap.is_dir():
        cands += sorted(snap.glob("*MANIFEST*.json"))
    for p in cands:
        try:
            if p.is_file():
                return p
        except OSError:
            continue
    return None


# --------------------------------------------------------------------------- #
# 主校验
# --------------------------------------------------------------------------- #
def run_checks(bundle: Path, skip_node: bool = False) -> list[Check]:
    checks: list[Check] = []

    # ---- 顶层目录 ----
    for name in REQUIRED_DIRS + ("plugins", "voice-stack"):
        c = Check("dir:" + name, "顶层目录 %s/" % name)
        p = bundle / name
        if p.is_dir():
            c.set("PASS", "存在")
        else:
            c.set("FAIL", "缺失")
        checks.append(c)

    # ---- bots/index.json ----
    c = Check("bots:index", "bots/index.json 可解析且 %d 条" % EXPECTED_BOTS)
    data, err = load_json(bundle / "bots" / "index.json")
    if err:
        c.set("FAIL", err)
    elif not isinstance(data, list):
        c.set("FAIL", "顶层应为数组，实际 %s" % type(data).__name__)
    elif len(data) != EXPECTED_BOTS:
        c.set("FAIL", "条目数 %d != %d" % (len(data), EXPECTED_BOTS))
    else:
        c.set("PASS", "%d 条" % len(data))
    checks.append(c)

    # ---- bots/*/config.json ----
    c = Check("bots:configs", "%d 个 config.json 均可解析" % EXPECTED_BOTS)
    bot_dirs = sorted(p for p in (bundle / "bots").glob("*") if p.is_dir()) if (bundle / "bots").is_dir() else []
    cfg_ok, cfg_bad = 0, []
    for bd in bot_dirs:
        cfg = bd / "config.json"
        obj, err = load_json(cfg)
        if err is None and isinstance(obj, dict):
            cfg_ok += 1
        else:
            cfg_bad.append("%s: %s" % (bd.name, err or "顶层非对象"))
    if len(bot_dirs) != EXPECTED_BOTS:
        c.set("FAIL", "bot 目录数 %d != %d" % (len(bot_dirs), EXPECTED_BOTS))
    if cfg_ok != EXPECTED_BOTS:
        c.set("FAIL", "可解析 config.json %d/%d；%s" % (cfg_ok, EXPECTED_BOTS, "; ".join(cfg_bad[:5])))
    if c.status == "PASS":
        c.set("PASS", "%d 个目录/%d 个 config" % (len(bot_dirs), cfg_ok))
    checks.append(c)

    # ---- bots/*/instructions.md ----
    c = Check("bots:instructions", "%d 个非空 instructions.md" % EXPECTED_BOTS)
    ins_ok, ins_bad, header_warn = 0, [], []
    for bd in bot_dirs:
        p = bd / "instructions.md"
        if not p.is_file():
            ins_bad.append("%s: 缺失" % bd.name)
            continue
        try:
            text = p.read_text(encoding="utf-8")
        except OSError as exc:
            ins_bad.append("%s: %s" % (bd.name, exc))
            continue
        if not text.strip():
            ins_bad.append("%s: 为空" % bd.name)
        else:
            ins_ok += 1
            if not text.lstrip().startswith("# "):
                header_warn.append(bd.name)
    if ins_ok != EXPECTED_BOTS:
        c.set("FAIL", "非空 instructions %d/%d；%s" % (ins_ok, EXPECTED_BOTS, "; ".join(ins_bad[:5])))
    else:
        c.set("PASS", "%d 个非空" % ins_ok)
    if header_warn:
        c.set("WARN", "首行非 '# <name>' 的 %d 个: %s" % (len(header_warn), ", ".join(header_warn[:4])))
    checks.append(c)

    # ---- room ----
    c = Check("room:json", "room/room.json 可解析且含 id/notice")
    room, err = load_json(bundle / "room" / "room.json")
    if err:
        c.set("FAIL", err)
    elif not isinstance(room, dict):
        c.set("FAIL", "顶层应为对象")
    else:
        missing = [k for k in ("id", "notice") if not room.get(k)]
        if missing:
            c.set("FAIL", "缺少字段: " + ", ".join(missing))
        else:
            c.set("PASS", "id=%s，notice %d 字符" % (room.get("id"), len(str(room.get("notice", "")))))
    checks.append(c)

    c = Check("room:notice", "room/room-notice.md 非空")
    p = bundle / "room" / "room-notice.md"
    if not p.is_file():
        c.set("FAIL", "缺失")
    elif p.stat().st_size == 0:
        c.set("FAIL", "空文件")
    else:
        c.set("PASS", "%d 字节" % p.stat().st_size)
    checks.append(c)

    c = Check("room:log", "room/room-log.md 存在")
    p = bundle / "room" / "room-log.md"
    if p.is_file() and p.stat().st_size > 0:
        c.set("PASS", "%d 字节" % p.stat().st_size)
    else:
        c.set("WARN", "缺失或为空（非恢复必需）")
    checks.append(c)

    # ---- prompts ----
    c = Check("prompts:index", "prompts/INDEX.md 数据行 ≥15")
    p = bundle / "prompts" / "INDEX.md"
    if not p.is_file():
        c.set("FAIL", "缺失")
    else:
        try:
            text = p.read_text(encoding="utf-8")
        except OSError as exc:
            c.set("FAIL", "读取失败: %s" % exc)
            text = ""
        if text:
            path_rows, table_rows = count_index_rows(text)
            n = max(path_rows, table_rows)
            c.rows = n
            if n >= 15:
                c.set("PASS", "数据行 %d（带路径 %d / 表格 %d）" % (n, path_rows, table_rows))
            else:
                c.set("FAIL", "数据行仅 %d (<15)" % n)
    checks.append(c)

    c = Check("prompts:skills", "prompts/skills/ 至少 2 个技能 .md")
    skills_dir = bundle / "prompts" / "skills"
    skill_mds = sorted(skills_dir.glob("*.md")) if skills_dir.is_dir() else []
    if len(skill_mds) < 2:
        c.set("FAIL", "仅 %d 个 .md（期望 2 个）" % len(skill_mds))
    elif len(skill_mds) != 2:
        c.set("PASS", "%d 个 .md（期望 2，多出部分不判错）" % len(skill_mds))
        c.set("WARN", "技能数量 %d != 2" % len(skill_mds))
    else:
        c.set("PASS", "%d 个: %s" % (len(skill_mds), ", ".join(x.name for x in skill_mds)))
    idx, err = load_json(skills_dir / "index.json")
    if err:
        c.set("WARN", "skills/index.json " + err)
    checks.append(c)

    # ---- snapshot ----
    c = Check("snapshot:state", "snapshot/state.json 可解析且 bots == %d" % EXPECTED_BOTS)
    state, err = load_json(bundle / "snapshot" / "state.json")
    if err:
        c.set("FAIL", err)
    elif not isinstance(state, dict):
        c.set("FAIL", "顶层应为对象")
    else:
        bots = state.get("bots")
        n_bots = len(bots) if isinstance(bots, (dict, list)) else -1
        if n_bots != EXPECTED_BOTS:
            c.set("FAIL", "bots 数 %s != %d" % (n_bots if n_bots >= 0 else "缺失", EXPECTED_BOTS))
        else:
            rooms = state.get("rooms") or {}
            caps = (state.get("capabilities") or {}).get("items") or {}
            c.set("PASS", "bots=%d rooms=%d caps=%d revision=%s" % (
                n_bots, len(rooms) if hasattr(rooms, "__len__") else -1,
                len(caps) if hasattr(caps, "__len__") else -1, state.get("revision")))
            if hasattr(rooms, "__len__") and len(rooms) != 1:
                c.set("WARN", "rooms=%d（期望 1）" % len(rooms))
            if hasattr(caps, "__len__") and len(caps) != 2:
                c.set("WARN", "capabilities=%d（期望 2）" % len(caps))
    checks.append(c)

    c = Check("snapshot:workspace", "snapshot/workspace.json 可解析")
    ws, err = load_json(bundle / "snapshot" / "workspace.json")
    if err:
        c.set("FAIL", err)
    elif not isinstance(ws, dict):
        c.set("FAIL", "顶层应为对象")
    else:
        c.set("PASS", "keys=%s" % ",".join(list(ws.keys())[:6]))
    checks.append(c)

    c = Check("snapshot:sqlite", "snapshot 内 sqlite 快照存在")
    snap = bundle / "snapshot"
    found = sorted({p.name for p in list(snap.glob("*.sqlite")) + list((snap / "sqlite").glob("*.sqlite"))}) if snap.is_dir() else []
    if len(found) >= 3:
        c.set("PASS", ", ".join(found[:5]))
    elif found:
        c.set("WARN", "仅 %d 个: %s" % (len(found), ", ".join(found)))
    else:
        c.set("WARN", "未发现 .sqlite（若包内以其他形式快照请核对）")
    checks.append(c)

    c = Check("snapshot:learning", "snapshot/learning/state.json 可解析")
    lr, err = load_json(snap / "learning" / "state.json")
    if err:
        c.set("WARN", err + "（learning 为可选恢复项）")
    else:
        c.set("PASS", "keys=%s" % ",".join(list(lr.keys())[:6]) if isinstance(lr, dict) else "ok")
    checks.append(c)

    c = Check("snapshot:memory+ledger", "snapshot/memory 与 snapshot/ledger 非空")
    mem = snap / "memory"
    led = snap / "ledger"
    nm = sum(1 for _ in mem.rglob("*")) if mem.is_dir() else 0
    nl = sum(1 for _ in led.glob("*")) if led.is_dir() else 0
    if nm and nl:
        c.set("PASS", "memory 条目 %d / ledger 文件 %d" % (nm, nl))
    elif nm or nl:
        c.set("WARN", "memory=%d ledger=%d" % (nm, nl))
    else:
        c.set("WARN", "两者均缺失或为空（可选恢复项）")
    checks.append(c)

    c = Check("snapshot:sessions", "snapshot/sessions 目录（可选）")
    ses = snap / "sessions"
    if ses.is_dir():
        n = sum(1 for p in ses.rglob("*") if p.is_file())
        c.set("PASS", "%d 个文件" % n)
    else:
        c.set("WARN", "缺失（--include-sessions 将不可用）")
    checks.append(c)

    # ---- plugins ----
    c = Check("plugins:dirs", "插件三目录 %s" % ", ".join(PLUGIN_NAMES))
    missing = [n for n in PLUGIN_NAMES if not (bundle / "plugins" / n).is_dir()]
    if missing:
        c.set("FAIL", "缺少: " + ", ".join(missing))
    else:
        c.set("PASS", "三个目录齐备")
    checks.append(c)

    c = Check("plugins:package.json", "三个插件的 package.json 可解析")
    ok, bad = 0, []
    for name in PLUGIN_NAMES:
        obj, err = load_json(bundle / "plugins" / name / "package.json")
        if err is None and isinstance(obj, dict) and obj.get("name"):
            ok += 1
        else:
            bad.append("%s: %s" % (name, err or "缺少 name"))
    if ok == len(PLUGIN_NAMES):
        c.set("PASS", "%d/%d" % (ok, len(PLUGIN_NAMES)))
    else:
        c.set("FAIL", "%d/%d；%s" % (ok, len(PLUGIN_NAMES), "; ".join(bad)))
    checks.append(c)

    c = Check("plugins:js", "插件入口 index.js / client.js 存在")
    js_files: list[Path] = []
    absent = []
    for name in PLUGIN_NAMES:
        for fn in ("index.js", "client.js"):
            p = bundle / "plugins" / name / fn
            if p.is_file():
                js_files.append(p)
            else:
                absent.append("%s/%s" % (name, fn))
    if absent:
        c.set("WARN", "缺少: " + ", ".join(absent))
    else:
        c.set("PASS", "%d 个 JS 入口" % len(js_files))
    checks.append(c)

    c = Check("plugins:zip", "plugins/dist/devoice-click-*.zip 完整")
    dist = bundle / "plugins" / "dist"
    zips = sorted(dist.glob("*.zip")) if dist.is_dir() else []
    if not zips:
        c.set("FAIL", "未找到 dist/*.zip")
    else:
        bad = []
        for z in zips:
            try:
                with zipfile.ZipFile(z) as zf:
                    broken = zf.testzip()
                    if broken:
                        bad.append("%s: 首个损坏成员 %s" % (z.name, broken))
                    elif not zf.namelist():
                        bad.append("%s: 空归档" % z.name)
            except zipfile.BadZipFile as exc:
                bad.append("%s: BadZipFile %s" % (z.name, exc))
        if bad:
            c.set("FAIL", "; ".join(bad))
        else:
            c.set("PASS", "%s (%d 字节)" % (zips[0].name, zips[0].stat().st_size))
    checks.append(c)

    c = Check("plugins:profile", "plugins/profile 配置文本")
    prof = bundle / "plugins" / "profile"
    if not prof.is_dir():
        c.set("WARN", "缺失（--with-profile 将不可用）")
    else:
        names = sorted(p.name for p in prof.iterdir() if p.is_file())
        want = [n for n in ("cordis.yml", "cordis.patch.yml", "package.json") if n not in names]
        if want:
            c.set("WARN", "缺少: " + ", ".join(want))
        else:
            c.set("PASS", ", ".join(names[:6]))
    checks.append(c)

    # ---- voice-stack ----
    c = Check("voice:files", "voice-stack 四脚本存在")
    missing = [n for n in VOICE_SCRIPTS if not (bundle / "voice-stack" / n).is_file()]
    if missing:
        c.set("FAIL", "缺少: " + ", ".join(missing))
    else:
        c.set("PASS", "%d 个" % len(VOICE_SCRIPTS))
    checks.append(c)

    c = Check("voice:py_compile", "voice-stack Python 脚本编译通过")
    py_files = [bundle / "voice-stack" / n for n in VOICE_SCRIPTS if n.endswith(".py")]
    bad = []
    with tempfile.TemporaryDirectory(prefix="dsbot_verify_pyc_") as tmp:
        for p in py_files:
            if not p.is_file():
                bad.append("%s: 缺失" % p.name)
                continue
            try:
                py_compile.compile(str(p), cfile=str(Path(tmp) / (p.stem + ".pyc")), doraise=True)
            except py_compile.PyCompileError as exc:
                bad.append("%s: %s" % (p.name, str(exc).replace("\n", " ")[:180]))
            except OSError as exc:
                bad.append("%s: %s" % (p.name, exc))
    if not py_files:
        c.set("FAIL", "没有 .py 可编译")
    elif bad:
        c.set("FAIL", "; ".join(bad))
    else:
        c.set("PASS", "%d 个脚本通过" % len(py_files))
    checks.append(c)

    # ---- node --check ----
    c = Check("plugins:node_check", "插件 JS 通过 node --check")
    if skip_node:
        c.set("SKIP", "--skip-node")
    elif not js_files:
        c.set("SKIP", "无 JS 文件")
    else:
        try:
            proc = subprocess.run(["node", "--version"], capture_output=True, text=True, timeout=30)
            node_ok = proc.returncode == 0
        except (FileNotFoundError, OSError):
            node_ok = False
        if not node_ok:
            c.set("SKIP", "node 不可用，跳过（请在装 Node 后复跑）")
        else:
            bad = []
            for js in js_files:
                try:
                    proc = subprocess.run(["node", "--check", str(js)], capture_output=True, text=True, timeout=120)
                except (OSError, subprocess.TimeoutExpired) as exc:
                    bad.append("%s: %s" % (js.name, exc))
                    continue
                if proc.returncode != 0:
                    msg = (proc.stderr or proc.stdout).strip().splitlines()
                    bad.append("%s: %s" % (js.name, msg[0] if msg else "exit %d" % proc.returncode))
            if bad:
                c.set("FAIL", "; ".join(bad[:5]))
            else:
                c.set("PASS", "%d 个文件" % len(js_files))
    checks.append(c)

    # ---- MANIFEST（根 MANIFEST.json 或 snapshot/SNAPSHOT_MANIFEST.json 等）----
    c = Check("manifest:sha256", "MANIFEST.json 全量 sha256")
    mp = find_manifest(bundle)
    if mp is None:
        c.set("SKIP", "包内未找到 MANIFEST.json / SNAPSHOT_MANIFEST.json")
    else:
        mema = mp.relative_to(bundle).as_posix() if mp.parent != bundle else mp.name
        mobj, merr = load_json(mp)
        if merr:
            c.set("SKIP", mema + " " + merr)
        else:
            entries = collect_manifest_entries(mobj)
            entries = [(p, h) for (p, h) in entries
                       if p
                       and not Path(p).name.lower().endswith("manifest.json")
                       and Path(p).name.lower() not in ("restore-log.jsonl", "last-plan.json")]
            if not entries:
                c.set("WARN", mema + " 存在但未解析出 sha256 条目（结构未识别）")
            else:
                bad, checked = [], 0
                for rel, digest in entries:
                    fp = locate_in_bundle(bundle, rel)
                    if fp is None:
                        bad.append("%s: 文件缺失" % rel)
                        continue
                    try:
                        actual = sha256_file(fp)
                    except OSError as exc:
                        bad.append("%s: %s" % (rel, exc))
                        continue
                    checked += 1
                    if actual != digest:
                        bad.append("%s: sha256 不符" % rel)
                if bad:
                    c.set("FAIL", "校验 %d 条，失败 %d：%s" % (checked, len(bad), "; ".join(bad[:6])))
                else:
                    c.set("PASS", "%d 条 sha256 全部一致（%s）" % (checked, mema))
    checks.append(c)

    # ---- 说明文档 ----
    c = Check("docs:04+restore", "04_恢复与测试说明.md 与 restore/ 三脚本存在")
    docs = bundle / "04_恢复与测试说明.md"
    scripts = [SCRIPT_DIR / n for n in ("restore.py", "verify_bundle.py", "sandbox_selftest.py")]
    miss = [x.name for x in scripts if not x.is_file()]
    if not docs.is_file():
        miss.insert(0, "04_恢复与测试说明.md")
    if miss:
        c.set("WARN", "缺少: " + ", ".join(miss))
    else:
        c.set("PASS", "齐备")
    checks.append(c)

    return checks


def print_table(checks: list[Check]) -> None:
    out("")
    out("%-4s %-20s %-6s %s" % ("#", "ID", "RESULT", "DETAIL"))
    out("-" * 108)
    for i, c in enumerate(checks, 1):
        detail = c.detail.replace("\n", " ")
        if len(detail) > 78:
            detail = detail[:75] + "..."
        out("%-4d %-20s %-6s %s" % (i, c.cid, c.status, detail))
    out("-" * 108)


def main(argv: list[str] | None = None) -> int:
    configure_stdout()
    ap = argparse.ArgumentParser(prog="verify_bundle.py", description="DS Bot 复刻包结构校验器")
    ap.add_argument("--bundle", default=str(DEFAULT_BUNDLE), help="复刻包根目录 B（默认脚本上级目录）")
    ap.add_argument("--json", action="store_true", help="只输出 JSON（机器可读）")
    ap.add_argument("--quiet", action="store_true", help="不打印表格")
    ap.add_argument("--skip-node", action="store_true", help="跳过 node --check")
    args = ap.parse_args(argv)

    bundle = Path(args.bundle).expanduser()
    if not bundle.is_dir():
        out("[verify][FATAL] 包根不存在: " + str(bundle))
        return 2

    checks = run_checks(bundle, skip_node=args.skip_node)
    summary = {
        "PASS": sum(1 for c in checks if c.status == "PASS"),
        "FAIL": sum(1 for c in checks if c.status == "FAIL"),
        "WARN": sum(1 for c in checks if c.status == "WARN"),
        "SKIP": sum(1 for c in checks if c.status == "SKIP"),
        "checks": len(checks),
    }
    verdict = "PASS" if summary["FAIL"] == 0 else "FAIL"

    if args.json:
        out(json.dumps({
            "bundle": str(bundle.resolve()),
            "verdict": verdict,
            "summary": summary,
            "checks": [c.as_dict() for c in checks],
        }, ensure_ascii=False, indent=2))
    else:
        if not args.quiet:
            print_table(checks)
        out("[verify] bundle = %s" % bundle)
        out("[verify] %s | PASS=%d FAIL=%d WARN=%d SKIP=%d (共 %d 项)" % (
            verdict, summary["PASS"], summary["FAIL"], summary["WARN"], summary["SKIP"], summary["checks"]))
        if summary["FAIL"]:
            out("[verify] FAIL 项:")
            for c in checks:
                if c.status == "FAIL":
                    out("  - %s: %s" % (c.cid, c.detail))

    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        out("[verify] 中断")
        raise SystemExit(1)
