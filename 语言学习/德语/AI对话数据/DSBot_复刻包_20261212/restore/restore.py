#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""restore.py — DS Bot 复刻包一键恢复脚本（Python 3.14 标准库，无第三方依赖）。

设计原则
--------
1. 只新增，不覆盖：目标已存在且内容相同的文件计为 skipped；内容不同计为
   conflict 并跳过，绝不写、绝不删、绝不改名。
2. 默认 dry-run：只有显式 --apply 才会落盘；dry-run 打印计划表并写计划 JSON。
3. 绝不碰真实 DS Bot home：目标为 C:\\Users\\17741\\.ds-bot 时需要
   --apply + --force-live 双重确认（非交互环境还需 --yes），否则拒绝 exit 3。
4. 绝不复制 .credentials.yaml / *.lock / __pycache__，绝不启停 DS Bot。

用法
----
  python restore.py --bundle <包根B> --target <DS Bot home>              # 计划（只读）
  python restore.py --bundle <B> --target <T> --apply                    # 执行
  python restore.py --bundle <B> --target <T> --apply --include-sessions # 含会话
  python restore.py --bundle <B> --target <T> --apply --with-profile     # 含 profile 文本

退出码
------
  0 成功（冲突也算成功，可用 --fail-on-conflict 改为 4）
  1 执行期错误（单个文件复制失败等）
  2 包结构缺失 / 参数非法（前置校验失败）
  3 目标为真实 DS Bot home 但未通过双重确认（安全拒绝）
  4 存在 conflict 且指定了 --fail-on-conflict
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import sys
import time
from pathlib import Path

SCHEMA = 1
SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_BUNDLE = SCRIPT_DIR.parent
LIVE_HOME = Path(r"C:\Users\17741\.ds-bot")

BUNDLE_REQUIRED_DIRS = ("bots", "room", "prompts", "workflow", "snapshot")
BUNDLE_REQUIRED_FILES = (
    "bots/index.json",
    "room/room.json",
    "snapshot/state.json",
    "snapshot/workspace.json",
)
SQLITE_NAMES = ("chat-index.sqlite", "coordination.sqlite", "usage.sqlite")
SQLITE_SUFFIXES = (".sqlite", ".sqlite-wal", ".sqlite-shm", ".db")
# 绝不复制到目标 home 的文件名（凭据 / 运行期锁）
NEVER_COPY = {".credentials.yaml", ".credentials.yml", "state.lock", ".anonymous-user-id"}
NEVER_COPY_SUFFIXES = (".lock", ".pyc")
NEVER_COPY_DIRS = {"__pycache__", ".git", ".svn"}
PLUGIN_NAMES = ("devoice-click", "devoice", "chat-audio")


def configure_stdout() -> None:
    """重定向/管道输出时统一用 UTF-8（便于日志与 CI 采集）；交互控制台保留本地编码。"""
    try:
        if not sys.stdout.isatty():
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
            sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError, OSError):  # pragma: no cover
        pass


def out(msg: str = "") -> None:
    """控制台输出，遇到窄编码控制台时不因个别字符崩溃。"""
    try:
        print(msg)
    except UnicodeEncodeError:  # pragma: no cover - 保守兜底
        enc = (sys.stdout.encoding or "utf-8")
        print(msg.encode(enc, "replace").decode(enc, "replace"))


def die(code: int, msg: str) -> "NoReturn":  # noqa: F821
    out("[restore][FATAL] " + msg)
    raise SystemExit(code)


# --------------------------------------------------------------------------- #
# 基础工具
# --------------------------------------------------------------------------- #
def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def rel_posix(path: Path, base: Path) -> str:
    try:
        return path.resolve().relative_to(base.resolve()).as_posix()
    except (ValueError, OSError):
        return path.as_posix()


def normcase(path: Path) -> str:
    try:
        real = Path(os.path.realpath(path))
    except OSError:
        real = path
    return os.path.normcase(str(real))


def is_live_home(target: Path) -> bool:
    """目标等于真实 DS Bot home，或位于其内部（大小写/链接不敏感）。"""
    t = normcase(target)
    live = normcase(LIVE_HOME)
    return t == live or t.startswith(live + os.sep)


def should_skip_name(name: str) -> bool:
    low = name.lower()
    if low in {n.lower() for n in NEVER_COPY}:
        return True
    return any(low.endswith(sfx) for sfx in NEVER_COPY_SUFFIXES)


def is_skippable_source(path: Path) -> bool:
    if path.is_dir():
        return path.name.lower() in NEVER_COPY_DIRS
    return should_skip_name(path.name)


# --------------------------------------------------------------------------- #
# 包结构前置校验
# --------------------------------------------------------------------------- #
def validate_bundle(bundle: Path) -> list[str]:
    missing: list[str] = []
    if not bundle.is_dir():
        return ["包根不存在: " + str(bundle)]
    for d in BUNDLE_REQUIRED_DIRS:
        if not (bundle / d).is_dir():
            missing.append(d + "/")
    for f in BUNDLE_REQUIRED_FILES:
        p = bundle / f
        if not p.is_file() or p.stat().st_size == 0:
            missing.append(f)
    return missing


# --------------------------------------------------------------------------- #
# 计划构建
# --------------------------------------------------------------------------- #
class Item:
    __slots__ = ("src", "dst", "kind", "action", "bytes", "sha256", "note")

    def __init__(self, src: Path, dst: Path, kind: str = "file") -> None:
        self.src = src
        self.dst = dst
        self.kind = kind
        self.action = "pending"
        self.bytes = 0
        self.sha256 = ""
        self.note = ""

    def as_dict(self, bundle: Path, target: Path) -> dict:
        d = {
            "src": rel_posix(self.src, bundle),
            "dst": rel_posix(self.dst, target),
            "kind": self.kind,
            "action": self.action,
        }
        if self.kind == "file":
            d["bytes"] = self.bytes
            if self.sha256:
                d["sha256"] = self.sha256
        if self.note:
            d["note"] = self.note
        return d


def iter_source_files(src: Path) -> tuple[list[Path], list[Path]]:
    """返回 (目录列表含自身, 普通文件列表)，不跟随符号链接。"""
    dirs: list[Path] = []
    files: list[Path] = []
    if src.is_dir() and not src.is_symlink():
        for root, dirnames, filenames in os.walk(src, followlinks=False):
            rootp = Path(root)
            dirnames[:] = sorted(d for d in dirnames if d.lower() not in NEVER_COPY_DIRS)
            dirs.append(rootp)
            for name in sorted(filenames):
                p = rootp / name
                if p.is_symlink() or should_skip_name(name):
                    continue
                files.append(p)
    elif src.is_file() and not src.is_symlink():
        files.append(src)
    return dirs, files


def build_plan(bundle: Path, target: Path, include_sessions: bool, with_profile: bool,
               warnings: list[str]) -> list[Item]:
    items: list[Item] = []

    def add_file(src: Path, dst: Path) -> None:
        if src.is_symlink():
            warnings.append("跳过符号链接源: " + rel_posix(src, bundle))
            return
        if should_skip_name(src.name):
            warnings.append("按安全规则跳过: " + rel_posix(src, bundle))
            return
        if not src.is_file():
            warnings.append("源文件不存在: " + rel_posix(src, bundle))
            return
        items.append(Item(src, dst))

    def add_tree(src: Path, dst: Path) -> None:
        dirs, files = iter_source_files(src)
        if not dirs and not files:
            warnings.append("空目录/不可用源: " + rel_posix(src, bundle))
            return
        for d in dirs:
            items.append(Item(d, dst / d.relative_to(src), kind="dir"))
        for f in files:
            add_file(f, dst / f.relative_to(src))

    snap = bundle / "snapshot"

    # 1) 核心状态
    add_file(snap / "state.json", target / "bot" / "state.json")
    add_file(snap / "workspace.json", target / "storages" / "workspace.json")

    # 2) sqlite（容忍 snapshot/sqlite/ 子目录与根目录两种排布）
    sqlite_dirs = [snap, snap / "sqlite"]
    seen_sql: set[str] = set()
    for sd in sqlite_dirs:
        if not sd.is_dir():
            continue
        for p in sorted(sd.iterdir()):
            if not p.is_file() or p.is_symlink():
                continue
            low = p.name.lower()
            if low.endswith(SQLITE_SUFFIXES) or low in SQLITE_NAMES:
                if low in seen_sql:
                    continue
                seen_sql.add(low)
                add_file(p, target / "bot" / p.name)

    # 3) learning / memory / ledger
    for sub in ("learning", "memory", "ledger"):
        src = snap / sub
        if src.is_dir():
            add_tree(src, target / "bot" / sub)
        else:
            warnings.append("包内缺少 snapshot/" + sub + "/（该项将不恢复）")

    # 4) sessions（可选）
    sessions_src = snap / "sessions"
    if include_sessions:
        if sessions_src.is_dir():
            add_tree(sessions_src, target / "sessions")
        else:
            warnings.append("指定了 --include-sessions，但包内缺少 snapshot/sessions/")
    elif sessions_src.is_dir():
        warnings.append("包内有 snapshot/sessions/，未指定 --include-sessions，已跳过会话恢复")

    # 5) 插件：plugins/<name>/** → profiles/ds-bot/node_modules/@local/<name>/
    plugins_dir = bundle / "plugins"
    local_nm = target / "profiles" / "ds-bot" / "node_modules" / "@local"
    for name in PLUGIN_NAMES:
        src = plugins_dir / name
        if src.is_dir():
            add_tree(src, local_nm / name)
        else:
            warnings.append("包内缺少 plugins/" + name + "/（该插件将不恢复）")
    if plugins_dir.is_dir():
        extra = [p.name for p in plugins_dir.iterdir()
                 if p.is_dir() and p.name not in PLUGIN_NAMES and p.name not in ("profile", "dist")]
        if extra:
            warnings.append("plugins/ 下有未识别的目录（不会恢复）: " + ", ".join(sorted(extra)))

    # 6) profile 配置文本（可选）
    if with_profile:
        prof = plugins_dir / "profile"
        if prof.is_dir():
            for p in sorted(prof.iterdir()):
                if p.is_file() and not p.is_symlink() and p.suffix.lower() in (".yml", ".yaml", ".json"):
                    if p.name.lower() == "readme.md":
                        continue
                    add_file(p, target / "profiles" / "ds-bot" / p.name)
        else:
            warnings.append("指定了 --with-profile，但包内缺少 plugins/profile/")
    else:
        warnings.append("未指定 --with-profile：profile 配置文本（cordis*.yml/package.json 等）不恢复")

    # 7) 声明但不恢复的可选块
    for optional in ("workflow", "prompts", "bots", "room", "voice-stack"):
        if not (bundle / optional).exists():
            warnings.append("包内缺少 " + optional + "/（该部分仅文档，不参与恢复）")

    return items


# --------------------------------------------------------------------------- #
# 决策 + 执行
# --------------------------------------------------------------------------- #
def decide(item: Item) -> None:
    dst = item.dst
    if item.kind == "dir":
        if os.path.lexists(dst):
            if dst.is_dir() and not dst.is_symlink():
                item.action = "exists"
            else:
                item.action = "conflict"
                item.note = "目标已存在同名非目录项"
        else:
            item.action = "mkdir"
        return

    src = item.src
    try:
        item.bytes = src.stat().st_size
        item.sha256 = sha256_file(src)
    except OSError as exc:  # pragma: no cover
        item.action = "error"
        item.note = "读取源文件失败: " + str(exc)
        return

    if not os.path.lexists(dst):
        item.action = "create"
        return
    if dst.is_symlink() or not dst.is_file():
        item.action = "conflict"
        item.note = "目标已存在同名非普通文件（链接/目录），按只新增规则跳过"
        return
    try:
        if dst.stat().st_size == item.bytes and sha256_file(dst) == item.sha256:
            item.action = "skipped"
            item.note = "内容相同"
        else:
            item.action = "conflict"
            item.note = "内容不同，绝不覆盖"
    except OSError as exc:  # pragma: no cover
        item.action = "conflict"
        item.note = "比较失败，保守跳过: " + str(exc)


def execute_item(item: Item) -> None:
    if item.kind == "dir":
        if item.action == "mkdir":
            item.dst.mkdir(parents=True, exist_ok=True)
        return
    if item.action != "create":
        return
    item.dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(item.src, item.dst)


def print_table(items: list[Item], target: Path, limit: int = 400) -> None:
    rows = [it for it in items if it.action not in ("pending",)]
    out("")
    out("%-9s %-10s %s" % ("ACTION", "SIZE", "DEST (相对 target)"))
    out("-" * 88)
    for it in rows[:limit]:
        if it.kind == "dir":
            size = "-"
        else:
            size = str(it.bytes)
        dest = rel_posix(it.dst, target)
        if len(dest) > 66:
            dest = "..." + dest[-63:]
        out("%-9s %-10s %s" % (it.action, size, dest))
    if len(rows) > limit:
        out("... 其余 %d 项见计划 JSON" % (len(rows) - limit))
    out("-" * 88)


# --------------------------------------------------------------------------- #
# main
# --------------------------------------------------------------------------- #
def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    ap = argparse.ArgumentParser(
        prog="restore.py",
        description="DS Bot 复刻包一键恢复（默认 dry-run，--apply 才写；只新增不覆盖）",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="退出码: 0 成功 / 1 执行错误 / 2 包结构缺失 / 3 真实 home 未双重确认 / 4 有冲突且 --fail-on-conflict",
    )
    ap.add_argument("--bundle", default=str(DEFAULT_BUNDLE), help="复刻包根目录 B（默认脚本上级目录）")
    ap.add_argument("--target", required=True, help="DS Bot home（例: D:\\tmp\\ds-bot-sandbox）")
    mode = ap.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="只打印计划（默认）")
    mode.add_argument("--apply", action="store_true", help="真正落盘")
    ap.add_argument("--include-sessions", action="store_true", help="同时恢复 snapshot/sessions → <target>/sessions")
    ap.add_argument("--with-profile", action="store_true", help="恢复 plugins/profile 配置文本到 <target>/profiles/ds-bot/")
    ap.add_argument("--force-live", action="store_true", help="允许对真实 DS Bot home 执行（必须同时 --apply，且需二次确认）")
    ap.add_argument("--yes", action="store_true", help="非交互确认（仅与 --force-live 组合生效）")
    ap.add_argument("--fail-on-conflict", action="store_true", help="存在 conflict 时以 exit 4 结束")
    ap.add_argument("--plan-out", default=str(SCRIPT_DIR / "last-plan.json"), help="计划 JSON 输出路径")
    ap.add_argument("--log", default=str(SCRIPT_DIR / "restore-log.jsonl"), help="日志 JSONL 路径")
    ap.add_argument("--no-log", action="store_true", help="不写 restore-log.jsonl")
    ap.add_argument("--quiet", action="store_true", help="不打印计划表")
    return ap.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    configure_stdout()
    args = parse_args(argv)
    bundle = Path(args.bundle).expanduser()
    target = Path(args.target).expanduser()
    apply = bool(args.apply)
    started = time.time()

    out("[restore] bundle = %s" % bundle)
    out("[restore] target = %s" % target)
    out("[restore] mode   = %s%s%s" % (
        "APPLY" if apply else "DRY-RUN",
        " +sessions" if args.include_sessions else "",
        " +profile" if args.with_profile else "",
    ))

    # ---- 前置校验 1：参数/包结构 ----
    missing = validate_bundle(bundle)
    if missing:
        out("[restore][FAIL] 包结构缺失（exit 2）:")
        for m in missing:
            out("  - " + m)
        return 2

    # ---- 前置校验 2：真实 home 安全门 ----
    live = is_live_home(target)
    if live:
        if not apply:
            out("[restore][WARN] 目标是真实 DS Bot home，当前 dry-run 只读，不会写任何文件。")
        elif not args.force_live or not args.yes:
            out("[restore][REFUSE] 拒绝写入真实 DS Bot home（exit 3）。")
            out("  需要同时满足: --apply --force-live --yes（交互终端会再要求键入 RESTORE-LIVE）")
            return 3
        else:
            out("[restore][WARN] 已授权写入真实 DS Bot home（--force-live --yes）。")
            if sys.stdin.isatty():
                try:
                    answer = input("真实 home 写入确认，请键入 RESTORE-LIVE: ").strip()
                except EOFError:
                    answer = ""
                if answer != "RESTORE-LIVE":
                    out("[restore][REFUSE] 未通过交互确认（exit 3）。")
                    return 3

    if target.exists() and not target.is_dir():
        out("[restore][FAIL] --target 已存在但不是目录（exit 2）: " + str(target))
        return 2
    if not target.exists():
        out("[restore][WARN] 目标不存在，--apply 时将创建: " + str(target))

    warnings: list[str] = []
    items = build_plan(bundle, target, args.include_sessions, args.with_profile, warnings)

    # ---- 决策 ----
    for it in items:
        decide(it)

    # ---- 执行 ----
    if apply:
        target.mkdir(parents=True, exist_ok=True)
        for it in items:
            try:
                execute_item(it)
            except OSError as exc:
                it.action = "error"
                it.note = str(exc)

    summary = {
        "create": sum(1 for i in items if i.action == "create"),
        "skipped": sum(1 for i in items if i.action == "skipped"),
        "conflict": sum(1 for i in items if i.action == "conflict"),
        "mkdir": sum(1 for i in items if i.action == "mkdir"),
        "exists": sum(1 for i in items if i.action == "exists"),
        "error": sum(1 for i in items if i.action == "error"),
        "bytes": sum(i.bytes for i in items if i.action == "create"),
        "items": len(items),
    }

    if not args.quiet:
        print_table(items, target)

    # ---- 计划 JSON ----
    plan = {
        "schema": SCHEMA,
        "tool": "restore.py",
        "created_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "bundle": str(bundle.resolve()),
        "target": str(target.resolve()) if target.exists() else str(target.absolute()),
        "target_is_live_home": live,
        "mode": "apply" if apply else "dry-run",
        "include_sessions": bool(args.include_sessions),
        "with_profile": bool(args.with_profile),
        "summary": summary,
        "warnings": warnings,
        "items": [i.as_dict(bundle, target) for i in items],
        "exit_code": 0,
        "elapsed_sec": round(time.time() - started, 3),
    }

    exit_code = 0
    if summary["error"]:
        exit_code = 1
    elif summary["conflict"] and args.fail_on_conflict:
        exit_code = 4
    plan["exit_code"] = exit_code

    plan_out = Path(args.plan_out).expanduser()
    try:
        plan_out.parent.mkdir(parents=True, exist_ok=True)
        plan_out.write_text(json.dumps(plan, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        out("[restore] 计划 JSON: " + str(plan_out))
    except OSError as exc:
        out("[restore][WARN] 写计划 JSON 失败: %s" % exc)

    if not args.no_log:
        log_path = Path(args.log).expanduser()
        try:
            log_path.parent.mkdir(parents=True, exist_ok=True)
            entry = {
                "ts": plan["created_at"],
                "mode": plan["mode"],
                "bundle": plan["bundle"],
                "target": plan["target"],
                "summary": summary,
                "warnings": len(warnings),
                "exit_code": exit_code,
            }
            with log_path.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
            out("[restore] 日志: " + str(log_path))
        except OSError as exc:
            out("[restore][WARN] 写日志失败: %s" % exc)

    out("[restore] 汇总: create=%d skipped=%d conflict=%d mkdir=%d exists=%d error=%d bytes=%d" % (
        summary["create"], summary["skipped"], summary["conflict"], summary["mkdir"],
        summary["exists"], summary["error"], summary["bytes"]))
    for w in warnings:
        out("[restore][WARN] " + w)

    if exit_code == 0:
        out("[restore] OK (%s)" % plan["mode"])
    else:
        out("[restore] 结束，exit=%d" % exit_code)
    return exit_code


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        out("[restore] 中断")
        raise SystemExit(1)
