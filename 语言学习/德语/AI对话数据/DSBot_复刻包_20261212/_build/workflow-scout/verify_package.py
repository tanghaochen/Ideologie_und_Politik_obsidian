# -*- coding: utf-8 -*-
"""verify_package.py — t2 交付自检：JSON 可解析 / sqlite 只读可开 / sessions 与源一致 / 源未被改动 / 无凭据。"""
import json, os, sys, io, hashlib, sqlite3

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
S = r"C:\Users\17741\.ds-bot"
ok = True
fail = []


def check(name, cond, detail=""):
    global ok
    print(("PASS  " if cond else "FAIL  ") + name + ("  " + detail if detail else ""))
    if not cond:
        ok = False
        fail.append(name)


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


# 1) 所有 JSON 可解析
json_files = []
for dp, dn, fn in os.walk(B):
    if "_build" in dp:
        continue
    for f in fn:
        if f.endswith(".json"):
            json_files.append(os.path.join(dp, f))
bad = []
for p in json_files:
    try:
        json.load(open(p, encoding="utf-8"))
    except Exception as exc:
        bad.append((p, str(exc)[:80]))
check("JSON 全部可解析 (%d 个)" % len(json_files), not bad, str(bad[:3]))

# 2) 关键 JSON 结构抽查
wf = json.load(open(os.path.join(B, "workflow", "workflow.json"), encoding="utf-8"))
check("workflow.json 11 bots + 3 mainBotIds + 1 room",
      len(wf["bots"]) == 11 and len(wf["mainBotIds"]) == 3 and len(wf["roomsMeta"]) == 1,
      "bots=%d main=%d rooms=%d" % (len(wf["bots"]), len(wf["mainBotIds"]), len(wf["roomsMeta"])))
check("workflow.json capabilities 索引 = 2", wf["capabilities"]["count"] == 2)
check("workflow.json exchangeTurns = 14", wf["counters"]["exchangeTurns"] == 14)
caps = json.load(open(os.path.join(B, "workflow", "capabilities.json"), encoding="utf-8"))
check("capabilities.json 条目 2", len(caps.get("items", caps)) == 2, str(type(caps.get("items", caps))))
for nm in ("exchanges", "exchangeTurns", "works", "pairLoops", "roomBatches", "roomReports"):
    p = os.path.join(B, "workflow", "coordination", nm + ".json")
    check("coordination/%s.json 存在且可解析" % nm, os.path.isfile(p))

# 3) snapshot sqlite 只读打开
for name, expect in (("chat-index.sqlite", 15), ("coordination.sqlite", 5), ("usage.sqlite", 5)):
    p = os.path.join(B, "snapshot", name)
    con = sqlite3.connect("file:%s?mode=ro" % p.replace("\\", "/"), uri=True)
    n = con.execute("SELECT COUNT(*) FROM sqlite_master WHERE type='table'").fetchone()[0]
    con.close()
    check("snapshot/%s 只读打开，%d 张表" % (name, n), n == expect, "expect %d" % expect)

# 4) sessions 与源一致（文件数 + 字节数 + 逐文件 sha256 由 manifest 保证，这里再核对汇总）
def walk_size(root):
    files = 0
    total = 0
    for dp, dn, fn in os.walk(root):
        for f in fn:
            fp = os.path.join(dp, f)
            files += 1
            total += os.path.getsize(fp)
    return files, total


sf, sb = walk_size(os.path.join(S, "sessions"))
df, db = walk_size(os.path.join(B, "snapshot", "sessions"))
check("sessions 文件数一致", sf == df, "src=%d dst=%d" % (sf, df))
check("sessions 字节数一致", sb == db, "src=%d dst=%d" % (sb, db))

man = json.load(open(os.path.join(B, "snapshot", "SNAPSHOT_MANIFEST.json"), encoding="utf-8"))
check("manifest allMatch = true", man["allMatch"] is True, json.dumps(man["verification"], ensure_ascii=False)[:160])

# 5) 源未被改动
src_state = os.path.join(S, "bot", "state.json")
h = sha(src_state)
check("源 state.json sha256 仍为 477abb…", h == "477abb4f5ebf1462c2fd8f612ca4d51052655d83731b75f0e6ac7ffbf48d3e88", h[:16])
check("快照 state.json 与源同 hash", sha(os.path.join(B, "snapshot", "state.json")) == h)

# 6) 无凭据
leak = []
for dp, dn, fn in os.walk(B):
    for f in fn:
        low = f.lower()
        if "credential" in low or low.endswith((".pem", ".key")):
            leak.append(os.path.join(dp, f))
check("包内无 credentials/pem/key 文件", not leak, str(leak))
# 全文扫描“像真密钥”的形态（字段名如 apiKeyEnv 不算；_build 自查脚本不扫）
import re
pats = [
    ("sk-长串", re.compile(r"sk-[A-Za-z0-9_\-]{16,}")),
    ("apiKey=值", re.compile(r"(?i)\bapi_?key\s*[:=]\s*[\"']?[A-Za-z0-9_\-]{20,}")),
    ("Bearer 值", re.compile(r"(?i)bearer\s+[A-Za-z0-9._\-]{20,}")),
]
hits = []
for dp, dn, fn in os.walk(B):
    if "_build" in dp:
        continue
    for f in fn:
        if not f.endswith((".json", ".md", ".jsonl", ".yml", ".yaml", ".txt", ".ps1", ".py", ".sh")):
            continue
        p = os.path.join(dp, f)
        if os.path.getsize(p) > 2 << 20:
            continue
        try:
            t = open(p, encoding="utf-8", errors="ignore").read()
        except Exception:
            continue
        for label, rx in pats:
            m = rx.search(t)
            if m:
                hits.append((os.path.relpath(p, B), label, m.group(0)[:24]))
check("包内无真密钥形态（sk-长串 / apiKey=<值> / Bearer <值>）", not hits, str(hits[:5]))
# 环境变量引用是正确做法：抽查 cordis.patch.yml 只写 apiKeyEnv
cp = os.path.join(B, "plugins", "profile", "cordis.patch.yml")
if os.path.isfile(cp):
    t = open(cp, encoding="utf-8", errors="ignore").read()
    check("cordis.patch.yml 用 apiKeyEnv 而非明文", "apiKeyEnv" in t, "apiKeyEnv 出现")

# 7) 交付清单
print("\n=== 交付清单 ===")
rows = []
for rel in ("02_工作流说明.md", "workflow/workflow.json", "workflow/capabilities.json",
            "workflow/coordination/notes.json", "workflow/coordination/sqlite-history-summary.json",
            "snapshot/README.md", "snapshot/SNAPSHOT_MANIFEST.json", "snapshot/state.json"):
    p = os.path.join(B, rel.replace("/", os.sep))
    rows.append((rel, os.path.getsize(p) if os.path.isfile(p) else -1))
for rel, n in rows:
    print("  %-46s %10d B  %s" % (rel, n, "" if n > 0 else "<MISSING>"))
counts = {}
for dp, dn, fn in os.walk(B):
    if "_build" in dp:
        continue
    for f in fn:
        top = os.path.relpath(os.path.join(dp, f), B).split(os.sep)[0]
        counts[top] = counts.get(top, 0) + 1
print("  顶层文件数:", json.dumps(counts, ensure_ascii=False))
tot = sum(os.path.getsize(os.path.join(dp, f)) for dp, dn, fn in os.walk(B) for f in fn)
print("  包内总字节(含 _build):", tot)
print("\nRESULT:", "ALL PASS" if ok else "FAILED: " + ", ".join(fail))
sys.exit(0 if ok else 1)
