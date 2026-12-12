# -*- coding: utf-8 -*-
"""t6: 复制 S 剩余真实数据到 B\\extras\\，生成 MANIFEST 与自检报告。

只新增文件；源 S 只读；绝不复制 .credentials.yaml；不启停 DS Bot。
"""
import hashlib
import json
import os
import shutil
import sys
from datetime import datetime, timezone, timedelta

B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
S = r"C:\Users\17741\.ds-bot"
EX = os.path.join(B, "extras")
LOG = os.path.join(B, "_build", "workflow-scout", "extras_build_report.json")

SECRET_PATTERNS = [
    ("sk-prefix", "sk" + r"-[A-Za-z0-9_\-]{12,}"),
    ("deepseek-env", "DEEPSEEK_" + "API_KEY"),
    ("api-key-assign", r"(?i)(?:api[_-]?key|apikey|secret|access[_-]?token)\s*[:=]\s*[\"']?[A-Za-z0-9_\-]{16,}"),
    ("bearer", r"Bearer\s+[A-Za-z0-9_\-.=]{12,}"),
]
FORBIDDEN_NAMES = {".credentials.yaml", ".credentials.yml", "credentials.yaml"}


def sha256_file(path, bufsize=1 << 20):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        while True:
            chunk = fh.read(bufsize)
            if not chunk:
                break
            h.update(chunk)
    return h.hexdigest()


def magic_kind(path):
    with open(path, "rb") as fh:
        head = fh.read(4096)
    if head.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"
    if head.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"
    if head.startswith(b"GIF87a") or head.startswith(b"GIF89a"):
        return "image/gif"
    if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
        return "image/webp"
    if head[:4] == b"RIFF" and head[8:12] == b"WAVE":
        return "audio/wav"
    if head[:3] == b"ID3" or head[:2] in (b"\xff\xfb", b"\xff\xf3", b"\xff\xf2"):
        return "audio/mpeg"
    if head[:4] == b"OggS":
        return "audio/ogg"
    if head[:5] == b"%PDF-":
        return "application/pdf"
    if head[:4] == b"PK\x03\x04":
        return "application/zip"
    if head[:4] == b"\x28\xb5\x2f\xfd":
        return "application/zstd"
    if head[:2] == b"\x1f\x8b":
        return "application/gzip"
    if head[:4] == b"\x00\x00\x01\x00":
        return "image/x-icon"
    # text heuristics
    try:
        text = head.decode("utf-8")
        printable = sum(1 for ch in text if ch.isprintable() or ch in "\r\n\t")
        if text and printable / max(len(text), 1) > 0.95:
            return "text/plain"
    except UnicodeDecodeError:
        pass
    return "application/octet-stream"


def kind_label(path, kind):
    ext = os.path.splitext(path)[1].lower()
    if kind == "text/plain" and ext == ".md":
        return "text/markdown"
    if kind == "text/plain" and ext == ".json":
        return "application/json"
    if kind == "text/plain" and ext == ".jsonl":
        return "application/x-ndjson"
    return kind


def walk_files(root):
    out = []
    for dp, dn, fn in os.walk(root):
        for f in sorted(fn):
            out.append(os.path.join(dp, f))
    return out


def copy_one(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(src, dst)
    return sha256_file(src), os.path.getsize(src)


def main():
    report = {
        "generatedAt": datetime.now(timezone(timedelta(hours=8))).isoformat(timespec="seconds"),
        "packageRoot": B,
        "source": S,
        "dirs": {},
        "checks": {},
        "secretScan": {},
        "missingNote": {},
    }
    created = []

    def note(path):
        created.append(os.path.relpath(path, B).replace("\\", "/"))

    # ---------- 1. attachments ----------
    src_att = os.path.join(S, "attachments")
    dst_att = os.path.join(EX, "attachments")
    entries = []
    total = 0
    for sp in walk_files(src_att):
        rel = os.path.relpath(sp, src_att)
        dp = os.path.join(dst_att, rel)
        src_sha, size = copy_one(sp, dp)
        dst_sha = sha256_file(dp)
        total += size
        entries.append({
            "path": rel.replace("\\", "/"),
            "size": size,
            "sha256": src_sha,
            "sha256Match": src_sha == dst_sha,
        })
        note(dp)

    by_kind, by_dir, dup_map = {}, {}, {}
    for e in entries:
        full = os.path.join(dst_att, e["path"].replace("/", os.sep))
        kind = kind_label(e["path"], magic_kind(full))
        e["kind"] = kind
        by_kind.setdefault(kind, {"count": 0, "bytes": 0})
        by_kind[kind]["count"] += 1
        by_kind[kind]["bytes"] += e["size"]
        parts = e["path"].split("/")
        top = "/".join(parts[:2]) if parts[0] == "v1" and len(parts) > 1 else parts[0]
        by_dir.setdefault(top, {"count": 0, "bytes": 0})
        by_dir[top]["count"] += 1
        by_dir[top]["bytes"] += e["size"]
        dup_map.setdefault(e["sha256"], []).append(e["path"])

    dups = [{"sha256": k, "size": os.path.getsize(os.path.join(dst_att, v[0].replace("/", os.sep))),
             "paths": v} for k, v in dup_map.items() if len(v) > 1]

    manifest = {
        "generatedAt": report["generatedAt"],
        "sourceDir": src_att,
        "note": "attachments/v1 下的 object 文件是无扩展名的内容寻址文件（文件名即 sha256），按 file signature 判断类型。",
        "fileCount": len(entries),
        "totalBytes": total,
        "uniqueContent": len(dup_map),
        "byKind": dict(sorted(by_kind.items())),
        "byDir": dict(sorted(by_dir.items())),
        "duplicateGroups": dups,
        "files": sorted(entries, key=lambda x: x["path"]),
    }
    os.makedirs(dst_att, exist_ok=True)
    mpath = os.path.join(dst_att, "MANIFEST.json")
    with open(mpath, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    note(mpath)
    report["dirs"]["extras/attachments"] = {
        "source": src_att, "files": len(entries), "bytes": total,
        "byDir": by_dir, "byKind": by_kind, "uniqueContent": len(dup_map),
        "manifest": {"path": "extras/attachments/MANIFEST.json",
                     "bytes": os.path.getsize(mpath), "sha256": sha256_file(mpath)},
        "shaMatch": all(e["sha256Match"] for e in entries),
    }

    # ---------- 2. bot ----------
    bot_src = os.path.join(S, "bot")
    bot_dst = os.path.join(EX, "bot")
    bot_files, bot_total = [], 0
    sub_targets = [
        ("logs", os.path.join(bot_src, "logs")),
        ("side", os.path.join(bot_src, "side")),
        ("segment-notes", os.path.join(bot_src, "segment-notes")),
    ]
    for name, sdir in sub_targets:
        if not os.path.isdir(sdir):
            report["missingNote"]["bot/" + name] = "源中不存在"
            continue
        for sp in walk_files(sdir):
            rel = os.path.join(name, os.path.relpath(sp, sdir))
            dp = os.path.join(bot_dst, rel)
            src_sha, size = copy_one(sp, dp)
            bot_files.append({"path": rel.replace("\\", "/"), "size": size,
                              "sha256": src_sha, "sha256Match": src_sha == sha256_file(dp)})
            bot_total += size
            note(dp)
    for fname in ("plugin-catalog-cache.json", "telemetry.json"):
        sp = os.path.join(bot_src, fname)
        if not os.path.isfile(sp):
            report["missingNote"]["bot/" + fname] = "源中不存在"
            continue
        dp = os.path.join(bot_dst, fname)
        src_sha, size = copy_one(sp, dp)
        bot_files.append({"path": fname, "size": size, "sha256": src_sha,
                          "sha256Match": src_sha == sha256_file(dp)})
        bot_total += size
        note(dp)
    report["dirs"]["extras/bot"] = {
        "files": len(bot_files), "bytes": bot_total,
        "shaMatch": all(f["sha256Match"] for f in bot_files),
        "items": bot_files,
    }

    # ---------- 3. storages (除 workspace.json) ----------
    st_src = os.path.join(S, "storages")
    st_dst = os.path.join(EX, "storages")
    st_files, st_total, skipped = [], 0, []
    for sp in walk_files(st_src):
        rel = os.path.relpath(sp, st_src)
        if rel.lower() == "workspace.json":
            skipped.append({"path": rel.replace("\\", "/"),
                            "reason": "已在 snapshot/workspace.json 中，不重复复制"})
            continue
        dp = os.path.join(st_dst, rel)
        src_sha, size = copy_one(sp, dp)
        st_files.append({"path": rel.replace("\\", "/"), "size": size,
                         "sha256": src_sha, "sha256Match": src_sha == sha256_file(dp)})
        st_total += size
        note(dp)
    proj = [f for f in st_files if f["path"].startswith("session_projcache/sessions/")]
    report["dirs"]["extras/storages"] = {
        "files": len(st_files), "bytes": st_total,
        "sessionProjcacheFiles": len(proj),
        "sessionProjcacheBytes": sum(f["size"] for f in proj),
        "shaMatch": all(f["sha256Match"] for f in st_files),
        "skipped": skipped,
    }

    # ---------- 4. llm-deepseek ----------
    ld_src = os.path.join(S, "llm-deepseek")
    ld_dst = os.path.join(EX, "llm-deepseek")
    ld_files, ld_total = [], 0
    for sp in walk_files(ld_src):
        rel = os.path.relpath(sp, ld_src)
        dp = os.path.join(ld_dst, rel)
        src_sha, size = copy_one(sp, dp)
        ld_files.append({"path": rel.replace("\\", "/"), "size": size,
                         "sha256": src_sha, "sha256Match": src_sha == sha256_file(dp)})
        ld_total += size
        note(dp)
    report["dirs"]["extras/llm-deepseek"] = {
        "files": len(ld_files), "bytes": ld_total,
        "shaMatch": all(f["sha256Match"] for f in ld_files),
        "items": ld_files,
    }

    # ---------- checks: source vs package ----------
    def compare(src_root, pkg_root, label):
        sf = walk_files(src_root) if os.path.isdir(src_root) else []
        pf = walk_files(pkg_root) if os.path.isdir(pkg_root) else []
        s_b = sum(os.path.getsize(p) for p in sf)
        p_b = sum(os.path.getsize(p) for p in pf)
        return {"label": label, "srcFiles": len(sf), "pkgFiles": len(pf),
                "srcBytes": s_b, "pkgBytes": p_b,
                "filesMatch": len(sf) == len(pf), "bytesMatch": s_b == p_b}

    st_src_expected = [p for p in walk_files(st_src)
                       if os.path.relpath(p, st_src).lower() != "workspace.json"]
    report["checks"]["attachments"] = compare(src_att, dst_att, "attachments")
    # MANIFEST.json 是新增产物，比较 attachments 时扣除
    report["checks"]["attachments"]["pkgFiles"] -= 1
    report["checks"]["attachments"]["pkgBytes"] -= os.path.getsize(mpath)
    report["checks"]["attachments"]["filesMatch"] = (
        report["checks"]["attachments"]["pkgFiles"] == len(entries))
    report["checks"]["attachments"]["bytesMatch"] = (
        report["checks"]["attachments"]["pkgBytes"] == total)

    bot_src_files = []
    for name, sdir in sub_targets:
        if os.path.isdir(sdir):
            bot_src_files += walk_files(sdir)
    for fname in ("plugin-catalog-cache.json", "telemetry.json"):
        p = os.path.join(bot_src, fname)
        if os.path.isfile(p):
            bot_src_files.append(p)
    report["checks"]["bot"] = {
        "srcFiles": len(bot_src_files),
        "srcBytes": sum(os.path.getsize(p) for p in bot_src_files),
    }
    pf = walk_files(bot_dst)
    report["checks"]["bot"].update({
        "pkgFiles": len(pf), "pkgBytes": sum(os.path.getsize(p) for p in pf)})
    report["checks"]["bot"]["filesMatch"] = (
        report["checks"]["bot"]["srcFiles"] == report["checks"]["bot"]["pkgFiles"])
    report["checks"]["bot"]["bytesMatch"] = (
        report["checks"]["bot"]["srcBytes"] == report["checks"]["bot"]["pkgBytes"])

    report["checks"]["storages"] = {
        "srcFiles": len(st_src_expected),
        "srcBytes": sum(os.path.getsize(p) for p in st_src_expected),
    }
    pf = walk_files(st_dst)
    report["checks"]["storages"].update({
        "pkgFiles": len(pf), "pkgBytes": sum(os.path.getsize(p) for p in pf)})
    report["checks"]["storages"]["filesMatch"] = (
        report["checks"]["storages"]["srcFiles"] == report["checks"]["storages"]["pkgFiles"])
    report["checks"]["storages"]["bytesMatch"] = (
        report["checks"]["storages"]["srcBytes"] == report["checks"]["storages"]["pkgBytes"])

    report["checks"]["llm-deepseek"] = compare(ld_src, ld_dst, "llm-deepseek")

    # ---------- MANIFEST sha256 re-verify from disk ----------
    bad = []
    for e in manifest["files"]:
        p = os.path.join(dst_att, e["path"].replace("/", os.sep))
        if not os.path.isfile(p) or sha256_file(p) != e["sha256"] or os.path.getsize(p) != e["size"]:
            bad.append(e["path"])
    report["checks"]["manifestSha"] = {"checked": len(manifest["files"]),
                                       "mismatch": bad, "ok": not bad}

    # ---------- secret / forbidden scan ----------
    import re
    compiled = [(name, re.compile(pat)) for name, pat in SECRET_PATTERNS]
    hits, forbidden = [], []
    pkg_files = walk_files(EX)
    for p in pkg_files:
        rel = os.path.relpath(p, B).replace("\\", "/")
        if os.path.basename(p) in FORBIDDEN_NAMES or p.endswith(".credentials.yaml"):
            forbidden.append(rel)
        try:
            raw = open(p, "rb").read()
        except OSError:
            continue
        text = raw.decode("utf-8", "ignore")
        for name, rx in compiled:
            for m in rx.finditer(text):
                hits.append({"file": rel, "pattern": name,
                             "context": text[max(0, m.start() - 20):m.end() + 4][:80]})
    report["secretScan"] = {
        "filesScanned": len(pkg_files), "forbiddenFiles": forbidden,
        "hits": hits, "clean": not hits and not forbidden,
    }

    # ---------- forbidden file check across package ----------
    pkg_bad = [os.path.relpath(p, B).replace("\\", "/") for p in walk_files(B)
               if os.path.basename(p) in FORBIDDEN_NAMES]
    report["checks"]["packageForbiddenFiles"] = pkg_bad

    report["createdFiles"] = sorted(created)
    os.makedirs(os.path.dirname(LOG), exist_ok=True)
    with open(LOG, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=2)
        fh.write("\n")

    print(json.dumps({k: report["dirs"][k] for k in report["dirs"]}, ensure_ascii=False, indent=2)[:6000])
    print("\n---- CHECKS ----")
    for k, v in report["checks"].items():
        print(k, "=>", json.dumps(v, ensure_ascii=False))
    print("\n---- SECRET SCAN ----")
    print(json.dumps(report["secretScan"], ensure_ascii=False, indent=2)[:3000])
    print("\nOK: created", len(created), "files; report ->", LOG)


if __name__ == "__main__":
    sys.exit(main())
