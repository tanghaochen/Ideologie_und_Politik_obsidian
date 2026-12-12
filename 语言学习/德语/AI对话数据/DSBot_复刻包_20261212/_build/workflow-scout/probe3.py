# -*- coding: utf-8 -*-
"""Probe 3: capabilities, plugins, exchangeTurns, selections, localAgents, im, prefs."""
import json, sys, io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
S = r"C:\Users\17741\.ds-bot"
st = json.loads(open(S + r"\bot\state.json", "rb").read().decode("utf-8"))

print("=== bots summary (11) ===")
for bid, b in st["bots"].items():
    print("%-50s | name=%-12s | role=%-28s | model=%-32s | perm=%s | cap=%s | createdBy=%s | createdAt=%s" % (
        bid, b.get("name"), (b.get("role") or "")[:28], b.get("model"), b.get("permission"),
        b.get("capabilities"), b.get("createdBy"), b.get("createdAt")))
    print("     extra keys:", [k for k in b if k not in ("id","name","role","model","effort","workDir","sectionId","instructions","createdAt","createdBy","capabilities","packs","appliedModel","appliedEffort")])

print("\n=== capabilities ===")
c = st["capabilities"]
print("keys:", list(c.keys()))
items = c.get("items")
print("items type:", type(items).__name__, "len:", len(items) if hasattr(items, "__len__") else "?")
if isinstance(items, dict):
    for name, v in items.items():
        print("  -", name, "=> keys:", list(v.keys()) if isinstance(v, dict) else type(v).__name__)
        if isinstance(v, dict):
            print("     createdAt=%s createdBy=%s chars=%s" % (v.get("createdAt"), v.get("createdBy"),
                  len(v.get("content") or v.get("body") or v.get("text") or "")))
elif isinstance(items, list):
    for v in items[:20]:
        print("  -", json.dumps(v, ensure_ascii=False)[:200])

print("\n=== plugins ===")
pl = st["plugins"]
for k, v in pl.items():
    print("  -", k, "=>", (json.dumps(v, ensure_ascii=False)[:400] if not isinstance(v, (int, str, bool)) else repr(v)))

print("\n=== exchangeTurns (14) ===")
et = st["exchangeTurns"]
for k, v in et.items():
    print("  -", k, "=>", json.dumps(v, ensure_ascii=False)[:300])

print("\n=== prefs ===")
print(json.dumps(st["prefs"], ensure_ascii=False, indent=2)[:2000])

print("\n=== privateArchives ===", json.dumps(st["privateArchives"], ensure_ascii=False)[:300])

print("\n=== localAgents ===")
la = st["localAgents"]
for k, v in la.items():
    print("  -", k, "=>", json.dumps(v, ensure_ascii=False)[:400])

print("\n=== im ===")
print(json.dumps(st["im"], ensure_ascii=False)[:600])

print("\n=== sessionModelSelections sample ===")
sms = st["sessionModelSelections"]
print("count:", len(sms))
for k, v in list(sms.items())[:4]:
    print("  -", k, "=>", json.dumps(v, ensure_ascii=False)[:200])
print("distinct values:", sorted({json.dumps(v, ensure_ascii=False, sort_keys=True) for v in sms.values()}))

print("\n=== contextParts sample keys ===")
cp = st["contextParts"]
print("count:", len(cp))
for k, v in list(cp.items())[:2]:
    print("  -", k, "=>", json.dumps(v, ensure_ascii=False)[:300])

print("\n=== closedCards ===")
print(json.dumps(st["closedCards"], ensure_ascii=False)[:500])

print("\n=== rooms log count ===")
for rid, r in st["rooms"].items():
    print(rid, "log entries:", len(r.get("log") or []))
    print("room keys:", list(r.keys()))
    print("members:", len(r.get("members") or []))
