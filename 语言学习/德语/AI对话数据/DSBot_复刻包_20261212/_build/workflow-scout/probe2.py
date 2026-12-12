# -*- coding: utf-8 -*-
"""Read-only deeper probe of state.json sub-objects."""
import json, sys, io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
S = r"C:\Users\17741\.ds-bot"
st = json.loads(open(S + r"\bot\state.json", "rb").read().decode("utf-8"))

print("=== mainBotIds ===")
print(json.dumps(st["mainBotIds"], ensure_ascii=False, indent=2))

print("\n=== bots: 11 entries ===")
for bid, b in st["bots"].items():
    print("-", bid)
    print("   keys:", list(b.keys()))
    print("   sample:", json.dumps({k: (v if not isinstance(v, (dict, list)) else type(v).__name__) for k, v in b.items()}, ensure_ascii=False)[:600])

print("\n=== bot0 full ===")
first = list(st["bots"].values())[0]
print(json.dumps(first, ensure_ascii=False, indent=2)[:3000])

print("\n=== rooms ===")
print(json.dumps(st["rooms"], ensure_ascii=False, indent=2)[:4000])

print("\n=== agents ===")
print(json.dumps(st["agents"], ensure_ascii=False, indent=2)[:3000])

print("\n=== sections ===")
print(json.dumps(st["sections"], ensure_ascii=False, indent=2)[:2000])
