# -*- coding: utf-8 -*-
"""Probe 5: learning state summary, memory/ledger/journal inventory, workspace tables tail."""
import json, sys, io, os, hashlib

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
S = r"C:\Users\17741\.ds-bot"

print("=== learning/state.json summary ===")
lj = json.loads(open(S + r"\bot\learning\state.json", "rb").read().decode("utf-8"))
for k, v in lj.items():
    if isinstance(v, dict):
        print("  %-14s dict(%d)" % (k, len(v)))
        for kk in list(v.keys())[:6]:
            print("       ", kk, "->", json.dumps(v[kk], ensure_ascii=False)[:160])
    else:
        print("  %-14s = %r" % (k, v))

print("\n=== journal.jsonl ===")
jp = S + r"\bot\memory\journal.jsonl"
raw = open(jp, "rb").read()
lines = [l for l in raw.decode("utf-8", "replace").splitlines() if l.strip()]
print("bytes:", len(raw), "lines:", len(lines))
for l in lines[:3]:
    print("   ", l[:220])

print("\n=== reviewed.json ===")
print(open(S + r"\bot\memory\reviewed.json", "rb").read().decode("utf-8", "replace")[:900])

print("\n=== memory tree ===")
for root, dirs, files in os.walk(S + r"\bot\memory"):
    rel = os.path.relpath(root, S + r"\bot\memory")
    for f in files:
        p = os.path.join(root, f)
        print("   %-70s %8d" % (os.path.join(rel, f).replace("\\", "/"), os.path.getsize(p)))

print("\n=== ledger inventory ===")
led = S + r"\bot\ledger"
tot = 0
for f in sorted(os.listdir(led)):
    p = os.path.join(led, f)
    n = sum(1 for l in open(p, "rb").read().decode("utf-8", "replace").splitlines() if l.strip())
    tot += n
    print("   %-90s %8d bytes  lines=%d" % (f, os.path.getsize(p), n))
print("   ledger total lines:", tot)

print("\n=== workspace.json tail ===")
wj = json.loads(open(S + r"\storages\workspace.json", "rb").read().decode("utf-8"))
print("keys:", list(wj.keys()))
print("tables keys:", list(wj["tables"].keys()))
for k, v in wj["tables"]["workspaces"].items():
    print("  ws %s | path=%s | title=%s | sessions=%d | created=%s | updated=%s" % (
        k, v.get("path"), v.get("title"), len(v.get("sessionIds") or []), v.get("createdAt"), v.get("updatedAt")))
print("other tables:", {k: (len(v) if hasattr(v, "__len__") else v) for k, v in wj["tables"].items()})

print("\n=== credentials exists (size only, NOT copied) ===")
cp = S + r"\.credentials.yaml"
print("   exists:", os.path.exists(cp), "bytes:", os.path.getsize(cp) if os.path.exists(cp) else "-")

print("\n=== rooms seen / sessions maps ===")
r = json.loads(open(S + r"\bot\state.json", "rb").read().decode("utf-8"))["rooms"]["session-974ad6a6-0b22-40b1-9eb7-55ec21e300f5"]
print("seen:", len(r["seen"]), "sessions:", len(r["sessions"]), "tasks:", r["tasks"], "parts:", r["parts"])
