# -*- coding: utf-8 -*-
"""Read-only probe of C:\\Users\\17741\\.ds-bot\\bot\\state.json structure."""
import json, sys, io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

S = r"C:\Users\17741\.ds-bot"
p = S + r"\bot\state.json"
with open(p, "rb") as f:
    raw = f.read()
print("bytes:", len(raw))
st = json.loads(raw.decode("utf-8"))
print("top-level type:", type(st).__name__)
print("top-level keys:", list(st.keys()))


def brief(v, depth=0):
    if isinstance(v, dict):
        return "dict(%d) keys=%s" % (len(v), list(v.keys())[:14])
    if isinstance(v, list):
        if not v:
            return "list(0)"
        return "list(%d) item0type=%s" % (len(v), type(v[0]).__name__)
    s = repr(v)
    return "%s %s" % (type(v).__name__, s[:120])


for k, v in st.items():
    print("  -", k, "=>", brief(v))
