# -*- coding: utf-8 -*-
"""Probe 4: room detail, workspace.json, learning state, sqlite tables, sessions sizes."""
import json, sys, io, os, sqlite3

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
S = r"C:\Users\17741\.ds-bot"
st = json.loads(open(S + r"\bot\state.json", "rb").read().decode("utf-8"))

r = st["rooms"]["session-974ad6a6-0b22-40b1-9eb7-55ec21e300f5"]
print("=== room non-log fields ===")
for k in ("id", "name", "named", "sectionId", "admin", "mode", "permission", "createdAt", "createdBy", "workDir", "sessionId", "seq", "seen", "sessions", "tasks"):
    print("  %-12s = %s" % (k, json.dumps(r.get(k), ensure_ascii=False)[:300]))

print("\n=== room log: 37 entries, who/time/text-head ===")
import datetime
for e in r["log"]:
    t = datetime.datetime.fromtimestamp(e.get("time", 0) / 1000).strftime("%m-%d %H:%M:%S")
    kind = "route=" + json.dumps(e.get("route", {}), ensure_ascii=False) if "route" in e else ("session" if e.get("session") else "?")
    txt = (e.get("text") or "").replace("\n", " ")[:100]
    print("%2d | %s | %-12s | %s | %s" % (e.get("seq", -1), t, e.get("who"), kind[:40], txt))

print("\n=== workspace.json ===")
wp = S + r"\storages\workspace.json"
raw = open(wp, "rb").read()
print("bytes:", len(raw))
wj = json.loads(raw.decode("utf-8"))
print("type:", type(wj).__name__)
print(json.dumps(wj, ensure_ascii=False, indent=2)[:3000])

print("\n=== learning/state.json ===")
lp = S + r"\bot\learning\state.json"
lj = json.loads(open(lp, "rb").read().decode("utf-8"))
print("keys:", list(lj.keys()))
print(json.dumps(lj, ensure_ascii=False, indent=2)[:2500])

print("\n=== sqlite tables ===")
for name in ("chat-index.sqlite", "coordination.sqlite", "usage.sqlite"):
    p = os.path.join(S, "bot", name)
    print("--", name, os.path.getsize(p), "bytes")
    try:
        con = sqlite3.connect("file:%s?mode=ro" % p.replace("\\", "/"), uri=True)
        cur = con.cursor()
        tabs = [x[0] for x in cur.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")]
        for t in tabs:
            try:
                n = cur.execute("SELECT COUNT(*) FROM '%s'" % t).fetchone()[0]
            except Exception as e:
                n = "err:" + str(e)[:40]
            print("     table %-28s rows=%s" % (t, n))
        con.close()
    except Exception as e:
        print("     ERROR:", e)

print("\n=== sessions dirs ===")
sess = os.path.join(S, "sessions")
tot_f = tot_b = 0
for d in sorted(os.listdir(sess)):
    dp = os.path.join(sess, d)
    if not os.path.isdir(dp):
        continue
    nf = nb = 0
    for root, dirs, files in os.walk(dp):
        for f in files:
            nf += 1
            nb += os.path.getsize(os.path.join(root, f))
    print("  %-100s files=%d bytes=%d" % (d[:100], nf, nb))
    tot_f += nf
    tot_b += nb
print("TOTAL sessions: files=%d bytes=%d" % (tot_f, tot_b))
