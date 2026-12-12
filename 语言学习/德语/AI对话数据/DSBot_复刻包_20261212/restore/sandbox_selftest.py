#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""sandbox_selftest.py — 恢复链路沙箱自测（只在 %TEMP% 内动作，绝不碰真实 DS Bot home）。

流程
----
  1. 记录真实 DS Bot home 的只读指纹（mtime/size + 顶层条目数），结束时复核未变；
  2. 建 %TEMP%\\DSBot_restore_test_<ts>\\，以 --dry-run / --apply（含 sessions）恢复；
  3. 对恢复产物比对源快照：bot 数、房间 id、技能数、state.json revision、
     workspace.json sha256、sessions/learning/memory/ledger 文件数、插件目录；
  4. 对复刻包跑 verify_bundle.py（结构校验）；
  5. 负向用例：坏包 → exit 2；真实 home 未双重确认 → exit 3；
     二次 --apply 全 skipped；篡改后 --apply 产生 conflict 且不覆盖；
  6. 打印摘要表，默认清理沙箱（--keep 保留）。

用法
----
  python sandbox_selftest.py [--bundle B] [--keep] [--no-sessions] [--skip-verify]

退出码: 0 全部通过；1 任一用例失败；2 参数/环境问题。
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_BUNDLE = SCRIPT_DIR.parent
LIVE_HOME = Path(r"C:\Users\17741\.ds-bot")
RESTORE = SCRIPT_DIR / "restore.py"
VERIFY = SCRIPT_DIR / "verify_bundle.py"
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
    try:
        print(msg)
    except UnicodeEncodeError:  # pragma: no cover
        enc = sys.stdout.encoding or "utf-8"
        print(msg.encode(enc, "replace").decode(enc, "replace"))


def dwidth(text: str) -> int:
    """终端显示宽度：CJK 全角按 2 列计，组合字符按 0 列计。"""
    import unicodedata

    total = 0
    for ch in text:
        if unicodedata.combining(ch):
            continue
        total += 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1
    return total


def pad(text: str, width: int) -> str:
    """按显示宽度右补空格，让含中文的表格列对齐。"""
    return text + " " * max(0, width - dwidth(text))


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def count_files(root: Path) -> int:
    if not root.is_dir():
        return -1
    n = 0
    for _r, _d, files in os.walk(root):
        n += len(files)
    return n


def live_fingerprint() -> dict:
    """真实 home 的只读指纹（不递归全盘，避免耗时）：state.json stat + 顶层条目数。"""
    fp = {"exists": LIVE_HOME.exists()}
    st = LIVE_HOME / "bot" / "state.json"
    try:
        s = st.stat()
        fp["state_mtime_ns"] = s.st_mtime_ns
        fp["state_size"] = s.st_size
    except OSError:
        fp["state_mtime_ns"] = None
        fp["state_size"] = None
    try:
        fp["top_entries"] = len(list(os.scandir(LIVE_HOME))) if LIVE_HOME.is_dir() else 0
    except OSError:
        fp["top_entries"] = -1
    return fp


def child_env() -> dict:
    env = dict(os.environ)
    env["PYTHONIOENCODING"] = "utf-8"
    env["PYTHONUTF8"] = "1"
    return env


def run_py(script: Path, args: list[str], timeout: int = 900) -> subprocess.CompletedProcess:
    cmd = [sys.executable, str(script)] + args
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8",
                          errors="replace", timeout=timeout, env=child_env())


class Step:
    __slots__ = ("name", "status", "detail")

    def __init__(self, name: str) -> None:
        self.name = name
        self.status = "PASS"
        self.detail = ""


def tail(text: str, n: int = 400) -> str:
    text = (text or "").strip().replace("\r", "")
    return text[-n:].replace("\n", " | ")


def main(argv: list[str] | None = None) -> int:
    configure_stdout()
    ap = argparse.ArgumentParser(prog="sandbox_selftest.py", description="DS Bot 恢复链路沙箱自测")
    ap.add_argument("--bundle", default=str(DEFAULT_BUNDLE), help="复刻包根目录 B（默认脚本上级目录）")
    ap.add_argument("--keep", action="store_true", help="保留 %%TEMP%% 沙箱目录（默认清理）")
    ap.add_argument("--no-sessions", action="store_true", help="不恢复/比对 sessions")
    ap.add_argument("--skip-verify", action="store_true", help="跳过 verify_bundle 步骤")
    ap.add_argument("--with-profile", action="store_true",
                    help="额外恢复 plugins/profile 下的 profile 配置文本（默认不恢复）")
    args = ap.parse_args(argv)

    bundle = Path(args.bundle).expanduser().resolve()
    if not bundle.is_dir():
        out("[selftest][FATAL] 包根不存在: " + str(bundle))
        return 2
    if not RESTORE.is_file():
        out("[selftest][FATAL] 缺少 restore.py: " + str(RESTORE))
        return 2

    ts = time.strftime("%Y%m%d_%H%M%S")
    root = Path(tempfile.gettempdir()) / ("DSBot_restore_test_" + ts)
    root.mkdir(parents=True, exist_ok=False)
    target = root / "target"
    plan_dry = root / "plan-dry.json"
    plan_apply = root / "plan-apply.json"
    plan_again = root / "plan-again.json"
    log_path = root / "restore-log.jsonl"

    steps: list[Step] = []
    warnings: list[str] = []

    def add(name: str, status: str, detail: str = "") -> Step:
        s = Step(name)
        s.status, s.detail = status, detail
        steps.append(s)
        return s

    with_sessions = not args.no_sessions
    with_profile = args.with_profile
    live_before = live_fingerprint()

    out("[selftest] bundle = %s" % bundle)
    out("[selftest] sandbox = %s" % root)
    out("[selftest] python = %s" % sys.version.split()[0])

    common = ["--bundle", str(bundle), "--target", str(target),
              "--plan-out", str(plan_dry), "--log", str(log_path), "--quiet"]
    if with_sessions:
        common.append("--include-sessions")
    if with_profile:
        common.append("--with-profile")

    # ---------- 1) dry-run ----------
    p = run_py(RESTORE, common)
    if p.returncode == 0 and target.exists() is False:
        add("dry-run 计划", "PASS", "exit=0，未创建 target（真只读）")
    elif p.returncode == 0:
        add("dry-run 计划", "FAIL", "exit=0 但 target 被创建了：%s" % target)
    else:
        add("dry-run 计划", "FAIL", "exit=%d；%s" % (p.returncode, tail(p.stdout + p.stderr)))

    dry_summary = {}
    if plan_dry.is_file():
        try:
            dry_plan = json.loads(plan_dry.read_text(encoding="utf-8"))
            dry_summary = dry_plan.get("summary", {})
            if dry_summary.get("create", 0) > 0 and dry_plan.get("mode") == "dry-run":
                add("dry-run 计划内容", "PASS", "计划 create=%d bytes=%d" % (
                    dry_summary.get("create", 0), dry_summary.get("bytes", 0)))
            else:
                add("dry-run 计划内容", "FAIL", "计划为空或 mode 异常: %s" % dry_summary)
        except (OSError, json.JSONDecodeError) as exc:
            add("dry-run 计划内容", "FAIL", "计划 JSON 读取失败: %s" % exc)
    else:
        add("dry-run 计划内容", "FAIL", "未生成计划 JSON")

    # ---------- 2) apply ----------
    p = run_py(RESTORE, common + ["--apply", "--plan-out", str(plan_apply)])
    applied = {}
    if p.returncode == 0 and (target / "bot" / "state.json").is_file():
        try:
            applied = json.loads(plan_apply.read_text(encoding="utf-8")).get("summary", {})
        except (OSError, json.JSONDecodeError):
            applied = {}
        add("apply 恢复", "PASS", "exit=0 create=%d skipped=%d conflict=%d dirs=%d" % (
            applied.get("create", -1), applied.get("skipped", -1),
            applied.get("conflict", -1), applied.get("mkdir", -1)))
    else:
        add("apply 恢复", "FAIL", "exit=%d；%s" % (p.returncode, tail(p.stdout + p.stderr)))

    # ---------- 3) 产物 vs 源快照 ----------
    src_state_p = bundle / "snapshot" / "state.json"
    dst_state_p = target / "bot" / "state.json"
    if src_state_p.is_file() and dst_state_p.is_file():
        try:
            src = json.loads(src_state_p.read_text(encoding="utf-8"))
            dst = json.loads(dst_state_p.read_text(encoding="utf-8"))
            problems: list[str] = []

            def n_of(obj, key):
                val = obj.get(key)
                if isinstance(val, dict):
                    return len(val)
                if isinstance(val, list):
                    return len(val)
                return -1

            pairs = [
                ("bot 数", n_of(src, "bots"), n_of(dst, "bots")),
                ("房间 id", sorted((src.get("rooms") or {}).keys()), sorted((dst.get("rooms") or {}).keys())),
                ("技能数", len(((src.get("capabilities") or {}).get("items")) or {}),
                 len(((dst.get("capabilities") or {}).get("items")) or {})),
                ("revision", src.get("revision"), dst.get("revision")),
            ]
            detail_bits = []
            for label, a, b in pairs:
                detail_bits.append("%s=%s/%s" % (label, a, b))
                if a != b:
                    problems.append("%s 不一致" % label)
            if problems:
                add("产物 vs 源快照", "FAIL", "; ".join(problems) + " | " + "; ".join(detail_bits))
            else:
                add("产物 vs 源快照", "PASS", "; ".join(detail_bits))
        except (OSError, json.JSONDecodeError) as exc:
            add("产物 vs 源快照", "FAIL", "无法读取 state.json: %s" % exc)
    else:
        add("产物 vs 源快照", "FAIL", "源或恢复后的 state.json 缺失")

    # ---------- 4) 分支比对（workspace / learning / memory / ledger / plugins）----------
    branch_problems: list[str] = []
    ws_src = bundle / "snapshot" / "workspace.json"
    ws_dst = target / "storages" / "workspace.json"
    if ws_src.is_file():
        if not ws_dst.is_file():
            branch_problems.append("workspace.json 未恢复")
        elif sha256_file(ws_src) != sha256_file(ws_dst):
            branch_problems.append("workspace.json 内容不一致")
    for sub, dstsub in (("learning", "bot/learning"), ("memory", "bot/memory"), ("ledger", "bot/ledger")):
        s = bundle / "snapshot" / sub
        if s.is_dir():
            a, b = count_files(s), count_files(target / dstsub)
            if a != b:
                branch_problems.append("%s 文件数 %d != %d" % (sub, b, a))
    for name in PLUGIN_NAMES:
        if (bundle / "plugins" / name).is_dir():
            d = target / "profiles" / "ds-bot" / "node_modules" / "@local" / name
            if not d.is_dir() or not (d / "package.json").is_file():
                branch_problems.append("插件未恢复: " + name)
    if with_sessions and (bundle / "snapshot" / "sessions").is_dir():
        a, b = count_files(bundle / "snapshot" / "sessions"), count_files(target / "sessions")
        if a != b:
            branch_problems.append("sessions 文件数 %d != %d" % (b, a))
    if with_profile:
        prof_src = bundle / "plugins" / "profile"
        if not prof_src.is_dir():
            branch_problems.append("指定了 --with-profile 但包内无 plugins/profile")
        else:
            def _prof_n(r: Path) -> int:
                # 与 restore.py 的 profile 恢复规则一致：仅 yml/yaml/json 配置文本，README 等文档不计
                return sum(1 for x in r.rglob("*")
                           if x.is_file() and "node_modules" not in x.parts
                           and x.suffix.lower() in (".yml", ".yaml", ".json")
                           and x.name.lower() != "readme.md")

            a, b = _prof_n(prof_src), _prof_n(target / "profiles" / "ds-bot")
            if a != b:
                branch_problems.append("profile 配置文件数 %d != %d" % (b, a))
    if branch_problems:
        add("分支产物比对", "FAIL", "; ".join(branch_problems))
    else:
        add("分支产物比对", "PASS", "workspace/learning/memory/ledger/plugins%s%s 一致" %
            ("/sessions" if with_sessions else "", "/profile" if with_profile else ""))

    # ---------- 5) verify_bundle ----------
    if args.skip_verify:
        add("verify_bundle(包)", "SKIP", "--skip-verify")
    else:
        p = run_py(VERIFY, ["--bundle", str(bundle), "--quiet"])
        if p.returncode == 0:
            add("verify_bundle(包)", "PASS", "exit=0")
        else:
            add("verify_bundle(包)", "FAIL", "exit=%d；%s" % (p.returncode, tail(p.stdout + p.stderr, 600)))

    # ---------- 6) 幂等：二次 apply 全 skipped ----------
    p = run_py(RESTORE, common + ["--apply", "--plan-out", str(plan_again)])
    try:
        again = json.loads(plan_again.read_text(encoding="utf-8")).get("summary", {})
    except (OSError, json.JSONDecodeError):
        again = {}
    if p.returncode == 0 and again.get("create", -1) == 0 and again.get("conflict", -1) == 0:
        add("幂等重跑", "PASS", "create=0 skipped=%d conflict=0" % again.get("skipped", -1))
    else:
        add("幂等重跑", "FAIL", "exit=%d summary=%s" % (p.returncode, again))

    # ---------- 7) 冲突保护：篡改目标后不得覆盖 ----------
    victim = target / "bot" / "state.json"
    if victim.is_file():
        original = victim.read_bytes()
        marker = b'{"tampered": true}'
        victim.write_bytes(marker)
        p = run_py(RESTORE, common + ["--apply", "--plan-out", str(root / "plan-conflict.json")])
        try:
            conflicted = json.loads((root / "plan-conflict.json").read_text(encoding="utf-8")).get("summary", {})
        except (OSError, json.JSONDecodeError):
            conflicted = {}
        if p.returncode == 0 and conflicted.get("conflict", 0) >= 1 and victim.read_bytes() == marker:
            add("冲突不覆盖", "PASS", "conflict=%d，目标文件保持篡改内容" % conflicted.get("conflict", 0))
        else:
            add("冲突不覆盖", "FAIL", "exit=%d summary=%s，目标是否被改=%s" % (
                p.returncode, conflicted, victim.read_bytes() != marker))
        victim.write_bytes(original)  # 还原沙箱内文件，便于后续排查

    # ---------- 8) 负向：真实 home 未双重确认 → exit 3 ----------
    p = run_py(RESTORE, ["--bundle", str(bundle), "--target", str(LIVE_HOME), "--apply",
                         "--no-log", "--plan-out", str(root / "plan-live.json"), "--quiet"])
    if p.returncode == 3:
        add("真实 home 安全门", "PASS", "exit=3（拒绝写入，未产生任何文件操作）")
    else:
        add("真实 home 安全门", "FAIL", "期望 exit=3，实际 %d；%s" % (
            p.returncode, tail(p.stdout + p.stderr)))

    # ---------- 9) 负向：坏包 → exit 2 ----------
    bad_bundle = root / "bad_bundle"
    bad_bundle.mkdir()
    p = run_py(RESTORE, ["--bundle", str(bad_bundle), "--target", str(root / "target-bad"),
                         "--no-log", "--plan-out", str(root / "plan-bad.json"), "--quiet"])
    if p.returncode == 2 and not (root / "target-bad").exists():
        add("坏包前置校验", "PASS", "exit=2，未创建 target")
    else:
        add("坏包前置校验", "FAIL", "期望 exit=2 且不建 target，实际 exit=%d target_exists=%s" % (
            p.returncode, (root / "target-bad").exists()))

    # ---------- 10) 真实 home 未被触碰 ----------
    live_after = live_fingerprint()
    if live_before == live_after:
        add("真实 home 未改写", "PASS", "state.json mtime/size + 顶层条目数均未变")
    else:
        add("真实 home 未改写", "FAIL", "指纹变化: before=%s after=%s" % (live_before, live_after))

    # ---------- 摘要 ----------
    out("")
    out(pad("STEP", 26) + " " + pad("RESULT", 6) + " DETAIL")
    out("-" * 110)
    for s in steps:
        detail = s.detail.replace("\n", " ")
        if len(detail) > 74:
            detail = detail[:71] + "..."
        out(pad(s.name, 26) + " " + pad(s.status, 6) + " " + detail)
    out("-" * 110)

    fails = sum(1 for s in steps if s.status == "FAIL")
    skips = sum(1 for s in steps if s.status == "SKIP")
    verdict = "PASS" if fails == 0 else "FAIL"
    out("[selftest] %s | 步骤 %d，FAIL %d，SKIP %d" % (verdict, len(steps), fails, skips))
    if fails:
        for s in steps:
            if s.status == "FAIL":
                out("[selftest][FAIL] %s: %s" % (s.name, s.detail))
    if warnings:
        for w in warnings:
            out("[selftest][WARN] " + w)

    # ---------- 清理 ----------
    if args.keep:
        out("[selftest] 已保留沙箱: " + str(root))
    else:
        try:
            shutil.rmtree(root, ignore_errors=False)
            out("[selftest] 已清理沙箱（--keep 可保留）")
        except OSError as exc:
            out("[selftest][WARN] 清理失败，请手动删除: %s (%s)" % (root, exc))

    return 0 if fails == 0 else 1


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        out("[selftest] 中断")
        raise SystemExit(1)
