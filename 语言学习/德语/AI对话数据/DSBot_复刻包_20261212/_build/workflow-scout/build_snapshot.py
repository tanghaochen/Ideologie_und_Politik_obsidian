# -*- coding: utf-8 -*-
"""
build_snapshot.py — 把 DS Bot 运行数据原样复制到 B\\snapshot\\，并逐文件校验 sha256。
源 S 只读；不复制 .credentials.yaml、不复制任何密钥文件。
"""
import json, os, sys, io, hashlib, shutil, datetime
from datetime import timezone, timedelta

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

S = r"C:\Users\17741\.ds-bot"
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
SNAP = os.path.join(B, "snapshot")
TZ = timezone(timedelta(hours=8))

FORBIDDEN_NAMES = {".credentials.yaml", ".credentials.yml", "credentials.yaml", "credentials.json"}

manifest = {"generatedAt": datetime.datetime.now(TZ).strftime("%Y-%m-%dT%H:%M:%S%z"),
            "source": S, "dest": SNAP, "groups": {}}


def sha256_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def copy_file(src, dst):
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(src, dst)
    return {"src": src, "dst": os.path.relpath(dst, B).replace("\\", "/"),
            "bytes": os.path.getsize(src), "sha256": sha256_file(src)}


def copy_tree(src_root, dst_root, group, skip_names=()):
    files = []
    for root, dirs, fnames in os.walk(src_root):
        for fn in sorted(fnames):
            if fn in skip_names or fn in FORBIDDEN_NAMES:
                print("  SKIP(forbidden):", os.path.join(root, fn))
                continue
            sp = os.path.join(root, fn)
            rel = os.path.relpath(sp, src_root)
            dp = os.path.join(dst_root, rel)
            files.append(copy_file(sp, dp))
    return files


def verify(entries, group):
    bad = []
    tot_src = tot_dst = 0
    for e in entries:
        dp = os.path.join(B, e["dst"].replace("/", os.sep))
        if not os.path.exists(dp):
            bad.append(("missing", e["dst"]))
            continue
        dsz = os.path.getsize(dp)
        tot_src += e["bytes"]
        tot_dst += dsz
        if dsz != e["bytes"]:
            bad.append(("size", e["dst"], e["bytes"], dsz))
        elif sha256_file(dp) != e["sha256"]:
            bad.append(("sha256", e["dst"]))
    return {"group": group, "files": len(entries), "srcBytes": tot_src, "dstBytes": tot_dst,
            "match": (not bad and tot_src == tot_dst), "problems": bad}


# ------------------------------------------------------------ single files
os.makedirs(SNAP, exist_ok=True)
single = []
singles = [
    (os.path.join(S, "bot", "state.json"), os.path.join(SNAP, "state.json")),
    (os.path.join(S, "storages", "workspace.json"), os.path.join(SNAP, "workspace.json")),
    (os.path.join(S, "bot", "chat-index.sqlite"), os.path.join(SNAP, "chat-index.sqlite")),
    (os.path.join(S, "bot", "coordination.sqlite"), os.path.join(SNAP, "coordination.sqlite")),
    (os.path.join(S, "bot", "usage.sqlite"), os.path.join(SNAP, "usage.sqlite")),
    (os.path.join(S, "bot", "learning", "state.json"), os.path.join(SNAP, "learning", "state.json")),
]
for sp, dp in singles:
    single.append(copy_file(sp, dp))
    print("copied", os.path.basename(dp), os.path.getsize(sp))

checks = [verify(single, "single-files")]

# ------------------------------------------------------------ memory / ledger / sessions
mem = copy_tree(os.path.join(S, "bot", "memory"), os.path.join(SNAP, "memory"), "memory")
print("memory files:", len(mem))
checks.append(verify(mem, "memory"))

led = copy_tree(os.path.join(S, "bot", "ledger"), os.path.join(SNAP, "ledger"), "ledger")
print("ledger files:", len(led))
checks.append(verify(led, "ledger"))

ses_src = os.path.join(S, "sessions")
ses = []
for d in sorted(os.listdir(ses_src)):
    dp = os.path.join(ses_src, d)
    if not os.path.isdir(dp):
        continue
    got = copy_tree(dp, os.path.join(SNAP, "sessions", d), "sessions/" + d)
    ses.extend(got)
    print("session dir copied:", d[:60], "files=", len(got))
checks.append(verify(ses, "sessions"))

# ------------------------------------------------------------ sqlite read-only table counts
sqlite_info = {}
import sqlite3
for name in ("chat-index.sqlite", "coordination.sqlite", "usage.sqlite"):
    src = os.path.join(SNAP, name)
    con = sqlite3.connect("file:%s?mode=ro" % src.replace("\\", "/"), uri=True)
    cur = con.cursor()
    tabs = {}
    # 必须先物化表名列表：同一个 cursor 上再次 execute 会重置外层迭代
    names = [x[0] for x in cur.execute(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")]
    for t in names:
        try:
            tabs[t] = cur.execute("SELECT COUNT(*) FROM \"%s\"" % t).fetchone()[0]
        except Exception as exc:
            tabs[t] = "error: %s" % exc
    con.close()
    sqlite_info[name] = {"bytes": os.path.getsize(src), "tables": tabs, "userVersion": None}
    print("sqlite", name, "tables=", len(tabs))

# ------------------------------------------------------------ manifest
manifest["groups"] = {
    "single-files": {"files": len(single), "bytes": sum(x["bytes"] for x in single), "items": single},
    "memory": {"files": len(mem), "bytes": sum(x["bytes"] for x in mem), "items": mem},
    "ledger": {"files": len(led), "bytes": sum(x["bytes"] for x in led), "items": led},
    "sessions": {"files": len(ses), "bytes": sum(x["bytes"] for x in ses), "items": ses},
}
manifest["verification"] = checks
manifest["allMatch"] = all(c["match"] for c in checks)
manifest["sqlite"] = sqlite_info
manifest["excluded"] = [
    {"path": ".credentials.yaml", "reason": "凭据文件，硬性禁止复制（仅确认存在，未打开、未计算内容哈希）"},
    {"path": "usage.sqlite-wal / usage.sqlite-shm", "reason": "WAL 为 0 字节，无未落盘事务；-shm 为瞬态索引，均不复制"},
    {"path": "profiles/", "reason": "DS Bot 安装目录（含 node_modules 与本地 link），不属于运行数据，由恢复脚本重建"},
    {"path": "attachments/, cache/, llm-deepseek/, bot/logs/, bot/telemetry.json, bot/plugin-catalog-cache.json, bot/side/, bot/segment-notes/", "reason": "附件缓存/日志/遥测，非工作流状态，不在本任务快照范围"},
]

mp = os.path.join(SNAP, "SNAPSHOT_MANIFEST.json")
with open(mp, "w", encoding="utf-8", newline="\n") as f:
    f.write(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
print("manifest:", mp, os.path.getsize(mp), "bytes")
print("ALL MATCH:", manifest["allMatch"])
for c in checks:
    print("  %-14s files=%-4d src=%-10d dst=%-10d match=%s" % (c["group"][:14], c["files"], c["srcBytes"], c["dstBytes"], c["match"]))
