#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""restore_extras.py — DS Bot 复刻包 extras/ 补充恢复脚本（Python 3.14 标准库，无第三方依赖）。

用途
    restore.py 只从 snapshot/ 取数（storages 仅还原 workspace.json）；本脚本把 extras/ 里
    的“剩余真实运行数据”补回 DS Bot home：
        extras/attachments/*   → <target>/attachments/
        extras/bot/*           → <target>/bot/            （logs/ telemetry.json plugin-catalog-cache.json
                                                          side/ segment-notes/）
        extras/storages/*      → <target>/storages/        （session_projcache/sessions/*.json）
        extras/llm-deepseek/*  → <target>/llm-deepseek/    （files-v3.json）
    extras/README.md 是包文档，不写入 home。

设计原则（与 restore.py 一致）
    * 默认 dry-run：只打印计划表，不写任何文件；--apply 才落盘。
    * 只新增、绝不覆盖：目标同名文件内容相同 → skipped；内容不同 → conflict 跳过。
    * 不碰凭据：额外黑名单 .credentials.yaml/.yml、credentials.*、.anonymous-user-id、*.lock、*.pyc。
    * 不跟随符号链接/联接点（junction）。
    * 真实 home C:\\Users\\17741\\.ds-bot 需要 --apply --force-live（非交互还需 --yes，
      交互终端要键入 RESTORE-LIVE），否则拒绝并 exit 3。
    * 复制后逐文件回读 sha256 与源比对，失败计 error 并 exit 1。

CLI
    python restore/restore_extras.py --bundle <B> --target <DS Bot home>
                                     [--dry-run | --apply] [--skip-attachments]
                                     [--force-live] [--yes] [--check-manifest]
                                     [--list-files] [--fail-on-conflict]
                                     [--plan-out <json>] [--log <jsonl> | --no-log] [--quiet]

退出码
    0  成功（dry-run 亦然）
    1  执行/校验错误（复制失败、sha256 回读不一致、--check-manifest 不匹配等）
    2  前置失败（包根或 extras/ 缺失、--target 已存在但不是目录）
    3  安全门拒绝（真实 DS Bot home 未满足 --apply --force-live [--yes]）
    4  存在 conflict 且指定了 --fail-on-conflict
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import sys
import time
import unicodedata
from pathlib import Path
from typing import NoReturn

SCHEMA = 1
SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_BUNDLE = SCRIPT_DIR.parent
LIVE_HOME = Path(r"C:\Users\17741\.ds-bot")
LIVE_TOKEN = "RESTORE-LIVE"

# (组名, 包内相对目录, 目标相对目录, 说明, 是否可被 --skip-attachments 跳过)
GROUPS = (
    ("attachments", "attachments", "attachments",
     "附件对象库 v1/objects · v1/files · v1/file-objects + MANIFEST.json", True),
    ("bot-extras", "bot", "bot",
     "运行增量 logs/ · telemetry.json · plugin-catalog-cache.json · side/ · segment-notes/", False),
    ("storages", "storages", "storages",
     "会话项目缓存 session_projcache/sessions/*.json（不含 workspace.json）", False),
    ("llm-deepseek", "llm-deepseek", "llm-deepseek",
     "DeepSeek 渠道文件引用 files-v3.json", False),
)

NEVER_COPY = {
    ".credentials.yaml", ".credentials.yml", "credentials.yaml", "credentials.yml",
    ".anonymous-user-id", "state.lock",
}
NEVER_COPY_SUFFIXES = (".lock", ".pyc", ".log.lock")
NEVER_COPY_DIRS = {"__pycache__", ".git", ".svn", "$RECYCLE.BIN", "System Volume Information"}

MANIFEST_REL = Path("extras") / "attachments" / "MANIFEST.json"
ATTACHMENTS_REL = Path("extras") / "attachments"


# --------------------------------------------------------------------------- #
# 输出 / 基础工具
# --------------------------------------------------------------------------- #
def configure_stdout() -> None:
    """重定向/管道输出时统一 UTF-8（便于日志与 CI 采集）；交互控制台保留本地编码。"""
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
        enc = sys.stdout.encoding or "utf-8"
        print(msg.encode(enc, "replace").decode(enc, "replace"))


def die(code: int, msg: str) -> NoReturn:
    out("[extras][FATAL] " + msg)
    raise SystemExit(code)


def dwidth(text: str) -> int:
    """显示宽度：CJK 全角按 2 列，组合字符按 0 列。"""
    w = 0
    for ch in text:
        if unicodedata.combining(ch):
            continue
        w += 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1
    return w


def pad(text: str, width: int) -> str:
    return text + " " * max(0, width - dwidth(text))


def fs_path(path: Path) -> str:
    r"""Windows 长路径前缀，避免附件深层目录（最长 146+ 字符）触发 MAX_PATH 限制。"""
    s = os.path.abspath(str(path))
    if os.name != "nt":
        return s
    if s.startswith("\\\\?\\"):
        return s
    if s.startswith("\\\\"):  # UNC
        return "\\\\?\\UNC\\" + s[2:]
    return "\\\\?\\" + s


def path_exists(path: Path) -> bool:
    return os.path.lexists(fs_path(path))


def path_isfile(path: Path) -> bool:
    return os.path.isfile(fs_path(path))


def path_isdir(path: Path) -> bool:
    return os.path.isdir(fs_path(path))


def path_size(path: Path) -> int:
    return os.path.getsize(fs_path(path))


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(fs_path(path), "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def is_link(path: Path) -> bool:
    """符号链接或 Windows 目录联接点（junction）。"""
    try:
        if path.is_symlink():
            return True
        isj = getattr(os.path, "isjunction", None)
        if isj is not None and isj(path):
            return True
    except OSError:  # pragma: no cover
        return True
    return False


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


def rel_posix(path: Path, base: Path) -> str:
    try:
        return path.resolve().relative_to(base.resolve()).as_posix()
    except (ValueError, OSError):
        return path.as_posix()


def now_iso() -> str:
    return time.strftime("%Y-%m-%dT%H:%M:%S%z")


def should_skip_name(name: str) -> bool:
    low = name.lower()
    if low in NEVER_COPY:
        return True
    return any(low.endswith(sfx) for sfx in NEVER_COPY_SUFFIXES)


# --------------------------------------------------------------------------- #
# 计划构建
# --------------------------------------------------------------------------- #
class Item:
    __slots__ = ("group", "src", "dst", "size", "src_sha", "action", "note")

    def __init__(self, group: str, src: Path, dst: Path) -> None:
        self.group = group
        self.src = src
        self.dst = dst
        self.size = path_size(src)
        self.src_sha = ""
        self.action = "pending"   # create / skipped / conflict / error
        self.note = ""

    def as_dict(self, bundle: Path, target: Path) -> dict:
        d = {
            "group": self.group,
            "src": rel_posix(self.src, bundle),
            "dst": rel_posix(self.dst, target),
            "bytes": self.size,
            "action": self.action,
        }
        if self.src_sha:
            d["sha256"] = self.src_sha
        if self.note:
            d["note"] = self.note
        return d


def walk_group(src_dir: Path) -> tuple[list[Path], list[Path], list[tuple[Path, str]]]:
    """返回 (目录列表含自身, 普通文件列表, 跳过项[(路径, 原因)])；不跟随链接。"""
    dirs: list[Path] = []
    files: list[Path] = []
    skipped: list[tuple[Path, str]] = []
    for root, dnames, fnames in os.walk(src_dir, followlinks=False):
        rootp = Path(root)
        keep: list[str] = []
        for d in sorted(dnames):
            dp = rootp / d
            if d.lower() in NEVER_COPY_DIRS:
                skipped.append((dp, "目录黑名单"))
                continue
            if is_link(dp):
                skipped.append((dp, "符号链接/联接点，不跟随"))
                continue
            keep.append(d)
        dnames[:] = keep
        dirs.append(rootp)
        for f in sorted(fnames):
            fp = rootp / f
            if is_link(fp):
                skipped.append((fp, "符号链接，不复制"))
                continue
            if should_skip_name(f):
                skipped.append((fp, "黑名单文件名（凭据/锁/编译产物）"))
                continue
            files.append(fp)
    return dirs, files, skipped


def build_plan(bundle: Path, target: Path, skip_attachments: bool, warnings: list[str]
               ) -> tuple[list[dict], list[Item], int]:
    groups: list[dict] = []
    items: list[Item] = []
    skipped_total = 0
    for name, src_rel, dst_rel, desc, optional_skip in GROUPS:
        if optional_skip and skip_attachments:
            continue
        src_dir = bundle / "extras" / src_rel
        group: dict = {
            "group": name,
            "source": src_rel + "/",
            "destination": dst_rel + "/",
            "desc": desc,
            "dirs": 0,
            "files": 0,
            "bytes": 0,
            "create": 0,
            "skipped": 0,
            "conflict": 0,
            "error": 0,
            "missing": False,
            "dir_list": [],
        }
        if not path_isdir(src_dir):
            group["missing"] = True
            warnings.append("extras/%s 不存在，该组跳过（不视为错误）" % src_rel)
            groups.append(group)
            continue
        dirs, files, skipped = walk_group(src_dir)
        skipped_total += len(skipped)
        for p, reason in skipped:
            warnings.append("跳过 %s（%s）" % (rel_posix(p, bundle), reason))
        group["dirs"] = len(dirs)
        group["files"] = len(files)
        group["bytes"] = sum(path_size(f) for f in files)
        group["dir_list"] = [target / dst_rel / Path(*d.relative_to(src_dir).parts) for d in dirs]
        for f in files:
            rel = Path(*f.relative_to(src_dir).parts)
            items.append(Item(name, f, target / dst_rel / rel))
        groups.append(group)
    return groups, items, skipped_total


def decide(item: Item) -> None:
    if path_isfile(item.dst):
        dst_size = path_size(item.dst)
        if dst_size != item.size:
            item.action = "conflict"
            item.note = "同名文件大小不同（%d ≠ %d），保留现有" % (dst_size, item.size)
            return
        item.src_sha = sha256_file(item.src)
        if sha256_file(item.dst) == item.src_sha:
            item.action = "skipped"
            item.note = "内容相同（sha256 一致）"
        else:
            item.action = "conflict"
            item.note = "同名文件 sha256 不同，保留现有"
        return
    if path_exists(item.dst):
        item.action = "conflict"
        item.note = "目标同名路径已存在且不是普通文件（目录/其他），保留现有"
        return
    item.action = "create"


def execute_item(item: Item) -> None:
    """复制单个文件并回读 sha256 校验；失败抛 OSError。"""
    dst_parent = item.dst.parent
    os.makedirs(fs_path(dst_parent), exist_ok=True)
    shutil.copy2(fs_path(item.src), fs_path(item.dst))
    if not item.src_sha:
        item.src_sha = sha256_file(item.src)
    got = sha256_file(item.dst)
    if got != item.src_sha:
        item.action = "error"
        item.note = "sha256 回读不一致 src=%s dst=%s" % (item.src_sha[:12], got[:12])
        raise OSError(item.note)
    item.action = "create"


# --------------------------------------------------------------------------- #
# attachments/MANIFEST.json 核对（可选）
# --------------------------------------------------------------------------- #
def check_manifest(bundle: Path, target: Path, apply: bool, skip_attachments: bool) -> dict | None:
    mpath = bundle / MANIFEST_REL
    if not path_isfile(mpath):
        out("[extras][WARN] 未找到 extras/attachments/MANIFEST.json，跳过清单核对。")
        return None
    try:
        data = json.loads(mpath.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        out("[extras][WARN] 读取 MANIFEST.json 失败：%s" % exc)
        return {"checked": 0, "ok": 0, "mismatch": 1, "missing": 0, "errors": ["读取失败: %s" % exc]}
    entries = data.get("files") or []
    ok = mismatch = missing = 0
    errors: list[str] = []
    check_target = bool(apply and not skip_attachments)
    for entry in entries:
        rel = entry.get("path") or entry.get("file") or ""
        sha = (entry.get("sha256") or "").lower()
        size = entry.get("size")
        if not rel or not sha:
            mismatch += 1
            errors.append("清单条目缺 path/sha256: %r" % (entry,))
            continue
        src = bundle / ATTACHMENTS_REL / Path(*Path(rel).parts)
        if not path_isfile(src):
            missing += 1
            errors.append("源缺失: " + rel)
            continue
        if size is not None and path_size(src) != size:
            mismatch += 1
            errors.append("源大小不符: %s" % rel)
            continue
        if sha256_file(src) != sha:
            mismatch += 1
            errors.append("源 sha256 不符: %s" % rel)
            continue
        if check_target:
            dst = target / "attachments" / Path(*Path(rel).parts)
            if not path_isfile(dst):
                missing += 1
                errors.append("目标缺失: " + rel)
                continue
            if sha256_file(dst) != sha:
                mismatch += 1
                errors.append("目标 sha256 不符: " + rel)
                continue
        ok += 1
    result = {
        "manifest": rel_posix(mpath, bundle),
        "declared": data.get("fileCount", len(entries)),
        "checked": len(entries),
        "ok": ok,
        "mismatch": mismatch,
        "missing": missing,
        "checked_target": check_target,
        "errors": errors[:10],
    }
    status = "PASS" if (mismatch == 0 and missing == 0 and ok == len(entries)) else "FAIL"
    out("[extras] MANIFEST 核对 %s：%d/%d 条一致%s%s" % (
        status, ok, len(entries),
        "（含恢复后目标回读）" if check_target else "（仅源侧）",
        "" if not errors else "，问题 %d 条" % len(errors)))
    for e in errors[:5]:
        out("    - " + e)
    return result


# --------------------------------------------------------------------------- #
# 展示
# --------------------------------------------------------------------------- #
def print_table(groups: list[dict], items: list[Item], list_files: bool = False) -> None:
    out("")
    out(pad("组", 14) + pad("→ 目标目录", 18) + pad("目录", 6) + pad("文件", 6)
        + pad("字节", 12) + pad("新建", 6) + pad("跳过", 6) + pad("冲突", 6) + "说明")
    out("-" * 108)
    for g in groups:
        if g["missing"]:
            out(pad(g["group"], 14) + pad(g["destination"], 18) + pad("-", 6) + pad("-", 6)
                + pad("-", 12) + pad("-", 6) + pad("-", 6) + pad("-", 6) + "缺失（WARN）")
            continue
        out(pad(g["group"], 14) + pad(g["destination"], 18) + pad(str(g["dirs"]), 6)
            + pad(str(g["files"]), 6) + pad(str(g["bytes"]), 12) + pad(str(g["create"]), 6)
            + pad(str(g["skipped"]), 6) + pad(str(g["conflict"]), 6) + g["desc"])
    out("-" * 108)
    tot_dirs = sum(g["dirs"] for g in groups)
    tot_files = sum(g["files"] for g in groups)
    tot_bytes = sum(g["bytes"] for g in groups)
    tot_create = sum(g["create"] for g in groups)
    tot_skip = sum(g["skipped"] for g in groups)
    tot_conf = sum(g["conflict"] for g in groups)
    out(pad("合计", 14) + pad("", 18) + pad(str(tot_dirs), 6) + pad(str(tot_files), 6)
        + pad(str(tot_bytes), 12) + pad(str(tot_create), 6) + pad(str(tot_skip), 6)
        + pad(str(tot_conf), 6) + "")
    if list_files:
        out("")
        out("逐文件状态（最多 400 行）：")
        for it in items[:400]:
            out("  %-9s %s  %s" % (it.action, pad(str(it.size), 10), it.dst.as_posix()))


# --------------------------------------------------------------------------- #
# CLI / 主流程
# --------------------------------------------------------------------------- #
def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    ap = argparse.ArgumentParser(
        prog="restore_extras.py",
        description="把 DS Bot 复刻包 extras/（attachments、bot 增量、storages 缓存、llm-deepseek）"
                    "补充恢复到 DS Bot home。默认 dry-run，--apply 才写。",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    ap.add_argument("--bundle", default=str(DEFAULT_BUNDLE),
                    help="复刻包根目录 B（默认脚本上级目录，即复刻包根）")
    ap.add_argument("--target", required=True, help=r"DS Bot home（例: D:\tmp\ds-bot-sandbox）")
    mode = ap.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="只打印计划（默认）")
    mode.add_argument("--apply", action="store_true", help="真正落盘")
    ap.add_argument("--skip-attachments", action="store_true",
                    help="跳过 extras/attachments（约 88.5MB 的附件对象库）")
    ap.add_argument("--force-live", action="store_true",
                    help="允许对真实 DS Bot home 执行（必须与 --apply 同用；非交互还需 --yes）")
    ap.add_argument("--yes", action="store_true", help="非交互确认（仅与 --force-live 组合生效）")
    ap.add_argument("--check-manifest", action="store_true",
                    help="核对 extras/attachments/MANIFEST.json（源侧 sha256；--apply 时再核对目标）")
    ap.add_argument("--list-files", action="store_true", help="逐文件打印状态（默认只打分组表）")
    ap.add_argument("--fail-on-conflict", action="store_true", help="存在 conflict 时以 exit 4 结束")
    ap.add_argument("--plan-out", default=None,
                    help="把完整计划 JSON 写到该路径（默认只打印摘要 JSON，不落文件）")
    ap.add_argument("--log", default=str(SCRIPT_DIR / "extras-log.jsonl"),
                    help="追加 JSONL 日志（默认 restore/extras-log.jsonl）")
    ap.add_argument("--no-log", action="store_true", help="不写 extras-log.jsonl")
    ap.add_argument("--quiet", action="store_true", help="不打印计划表")
    return ap.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    configure_stdout()
    args = parse_args(argv)
    bundle = Path(args.bundle).expanduser()
    target = Path(args.target).expanduser()
    apply = bool(args.apply)
    started = time.time()

    out("[extras] bundle = %s" % bundle)
    out("[extras] target = %s" % target)
    out("[extras] mode   = %s%s%s" % (
        "APPLY" if apply else "DRY-RUN",
        " --skip-attachments" if args.skip_attachments else "",
        " --check-manifest" if args.check_manifest else ""))

    # ---- 前置校验 1：包根与 extras/ ----
    if not bundle.is_dir():
        out("[extras][FAIL] 包根不存在（exit 2）: " + str(bundle))
        return 2
    extras = bundle / "extras"
    if not extras.is_dir():
        out("[extras][FAIL] 包内缺少 extras/ 目录（exit 2）: " + str(extras))
        return 2

    # ---- 前置校验 2：真实 home 安全门 ----
    live = is_live_home(target)
    if live:
        if not apply:
            out("[extras][WARN] 目标是真实 DS Bot home，当前 dry-run 只读，不会写任何文件。")
        elif not args.force_live:
            out("[extras][REFUSE] 拒绝写入真实 DS Bot home（exit 3）。")
            out("  需要: --apply --force-live（非交互环境再加 --yes；交互终端要键入 RESTORE-LIVE）")
            return 3
        elif not args.yes and not sys.stdin.isatty():
            out("[extras][REFUSE] 非交互环境写入真实 home 需要 --yes（exit 3）。")
            return 3
        else:
            out("[extras][WARN] 已授权写入真实 DS Bot home（--force-live）。")
            if sys.stdin.isatty():
                try:
                    answer = input("真实 home 写入确认，请键入 RESTORE-LIVE: ").strip()
                except EOFError:
                    answer = ""
                if answer != LIVE_TOKEN:
                    out("[extras][REFUSE] 未通过交互确认（exit 3）。")
                    return 3

    # ---- 前置校验 3：目标路径 ----
    if path_exists(target) and not path_isdir(target):
        out("[extras][FAIL] --target 已存在但不是目录（exit 2）: " + str(target))
        return 2
    target_created = False
    if not path_exists(target):
        out("[extras][WARN] 目标不存在，%s将自动创建: %s" % (
            "--apply 时" if apply else "（dry-run 不创建；--apply 时）", target))

    # ---- 计划 ----
    warnings: list[str] = []
    groups, items, skipped_links = build_plan(bundle, target, args.skip_attachments, warnings)
    for it in items:
        decide(it)

    # ---- 执行 ----
    errors = 0
    mkdir_count = 0
    if apply:
        os.makedirs(fs_path(target), exist_ok=True)
        target_created = True
        for g in groups:
            if g["missing"]:
                continue
            for d in g["dir_list"]:
                if not path_exists(d):
                    try:
                        os.makedirs(fs_path(d), exist_ok=True)
                        mkdir_count += 1
                    except OSError as exc:
                        errors += 1
                        warnings.append("创建目录失败 %s: %s" % (d, exc))
        for it in items:
            if it.action != "create":
                continue
            try:
                execute_item(it)
                if it.action == "create" and not it.src_sha:
                    it.src_sha = sha256_file(it.src)
            except OSError as exc:
                it.action = "error"
                it.note = str(exc) if it.note == "" else it.note
                errors += 1
        # 复核 decisions：把 create 归入组统计
        for it in items:
            for g in groups:
                if g["group"] == it.group:
                    key = {"create": "create", "skipped": "skipped", "conflict": "conflict",
                           "error": "error", "pending": "error"}[it.action]
                    g[key] += 1
                    break
    else:
        for it in items:
            for g in groups:
                if g["group"] == it.group:
                    g[it.action if it.action in ("skipped", "conflict") else "create"] += 1
                    break

    # ---- MANIFEST 核对 ----
    manifest = None
    if args.check_manifest:
        manifest = check_manifest(bundle, target, apply, args.skip_attachments)
        if manifest and (manifest["mismatch"] or manifest["missing"]):
            errors += 1

    summary = {
        "groups": sum(1 for g in groups if not g["missing"]),
        "dirs": sum(g["dirs"] for g in groups),
        "files": sum(g["files"] for g in groups),
        "bytes": sum(g["bytes"] for g in groups),
        "create": sum(g["create"] for g in groups),
        "skipped": sum(g["skipped"] for g in groups),
        "conflict": sum(g["conflict"] for g in groups),
        "error": errors,
        "mkdir": mkdir_count,
        "skipped_source_items": skipped_links,
        "target_created": target_created,
        "live_authorized": bool(live and apply and args.force_live),
    }

    if not args.quiet:
        print_table(groups, items, args.list_files)

    # ---- JSON 摘要 ----
    plan = {
        "schema": SCHEMA,
        "tool": "restore_extras.py",
        "created_at": now_iso(),
        "bundle": str(bundle.resolve()),
        "target": str(target.resolve()) if path_exists(target) else str(target.absolute()),
        "mode": "apply" if apply else "dry-run",
        "skip_attachments": bool(args.skip_attachments),
        "target_is_live_home": live,
        "summary": summary,
        "groups": [
            {k: g[k] for k in ("group", "source", "destination", "dirs", "files", "bytes",
                               "create", "skipped", "conflict", "error", "missing")}
            for g in groups
        ],
        "manifest": manifest,
        "warnings": warnings,
        "exit_code": 0,
        "elapsed_sec": round(time.time() - started, 3),
    }

    exit_code = 0
    if errors:
        exit_code = 1
    elif summary["conflict"] and args.fail_on_conflict:
        exit_code = 4
    plan["exit_code"] = exit_code

    out("")
    out("[extras] 摘要 JSON:")
    out(json.dumps(plan, ensure_ascii=False, indent=2))

    if args.plan_out:
        plan_out = Path(args.plan_out).expanduser()
        try:
            plan_out.parent.mkdir(parents=True, exist_ok=True)
            full = dict(plan)
            full["items"] = [i.as_dict(bundle, target) for i in items]
            plan_out.write_text(json.dumps(full, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            out("[extras] 完整计划 JSON: " + str(plan_out))
        except OSError as exc:
            out("[extras][WARN] 写计划 JSON 失败: %s" % exc)

    # ---- JSONL 日志 ----
    if not args.no_log:
        log_path = Path(args.log).expanduser()
        try:
            log_path.parent.mkdir(parents=True, exist_ok=True)
            entry = {
                "ts": plan["created_at"],
                "tool": "restore_extras.py",
                "mode": plan["mode"],
                "bundle": plan["bundle"],
                "target": plan["target"],
                "skip_attachments": plan["skip_attachments"],
                "summary": summary,
                "manifest_ok": (manifest or {}).get("ok"),
                "exit_code": exit_code,
            }
            with log_path.open("a", encoding="utf-8") as fh:
                fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
            out("[extras] 日志: " + str(log_path))
        except OSError as exc:
            out("[extras][WARN] 写日志失败: %s" % exc)

    out("[extras] 汇总: create=%d skipped=%d conflict=%d mkdir=%d error=%d bytes=%d（%d 文件 / %d 组）" % (
        summary["create"], summary["skipped"], summary["conflict"], summary["mkdir"],
        summary["error"], summary["bytes"], summary["files"], summary["groups"]))
    for w in warnings[:20]:
        out("[extras][WARN] " + w)
    if len(warnings) > 20:
        out("[extras][WARN] ... 其余 %d 条警告省略" % (len(warnings) - 20))

    if exit_code == 0:
        out("[extras] OK (%s)" % plan["mode"])
    else:
        out("[extras] 结束，exit=%d" % exit_code)
    return exit_code


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        out("[extras] 中断")
        raise SystemExit(1)
