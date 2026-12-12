# -*- coding: utf-8 -*-
"""t1 独立校验脚本：只读复核 build_t1.py 的产出。

校验项：
 1. 所有 JSON 可解析（bots/index.json、11 个 config.json、room/room.json、prompts/skills/index.json）
 2. bots 下 11 个目录齐全，命名与 index.json 对应
 3. instructions.md 非空，且与 state.json 原文逐字一致（去掉本包添加的标题行）
 4. room.json 字段完整（无 log，含 logCount/logSeq），room-notice.md / room-log.md 与源一致
 5. workspace / plugins / skills 产出与源字节一致
 6. prompts/INDEX.md 行数与 sha256 与源一致
 7. 包内不存在 .credentials.yaml
 8. 输出全部交付文件的 sha256 清单
"""
from __future__ import annotations

import glob
import hashlib
import json
import os

STATE = r"C:\Users\17741\.ds-bot\bot\state.json"
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
W = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据"
ROOM_ID = "session-974ad6a6-0b22-40b1-9eb7-55ec21e300f5"
WS = ["00_团队总提示词_v1.0.md", "00_系统提示词.md", "00_输出规范.md", "00_总索引与学习档案.md"]
PG = ["devoice-click", "chat-audio", "devoice"]

results = []
sha_list = []


def check(name, ok, detail=""):
    results.append({"check": name, "status": "passed" if ok else "failed", "detail": detail})
    return ok


def sha_bytes(b):
    return hashlib.sha256(b).hexdigest()


def sha_text(s):
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def main():
    ok_all = True
    raw = open(STATE, "rb").read()
    st = json.loads(raw.decode("utf-8"))
    st_sha = sha_bytes(raw)

    # 1. JSON 可解析
    idx = json.load(open(os.path.join(B, "bots", "index.json"), encoding="utf-8"))
    ok_all &= check("bots/index.json 可解析且 11 条", isinstance(idx, list) and len(idx) == 11, "len=%d" % len(idx))
    room = json.load(open(os.path.join(B, "room", "room.json"), encoding="utf-8"))
    ok_all &= check("room/room.json 可解析", isinstance(room, dict), "keys=%d" % len(room))
    sk = json.load(open(os.path.join(B, "prompts", "skills", "index.json"), encoding="utf-8"))
    ok_all &= check("prompts/skills/index.json 可解析且 2 条", len(sk) == 2, "len=%d" % len(sk))

    bots = st["bots"]
    dirs = sorted(x for x in os.listdir(os.path.join(B, "bots")) if os.path.isdir(os.path.join(B, "bots", x)))
    ok_all &= check("bots 下 11 个子目录", len(dirs) == 11, "、".join(dirs))

    cfg_count = 0
    for i, (bid, b) in enumerate(bots.items(), 1):
        name = b.get("name") or ""
        safe = "".join(ch if (ch.isalnum() or ch in "._-") else "_" for ch in name).strip("_")
        d = "%02d_%s" % (i, safe)
        pdir = os.path.join(B, "bots", d)
        cfgp = os.path.join(pdir, "config.json")
        if os.path.isfile(cfgp):
            cfg = json.load(open(cfgp, encoding="utf-8"))
            cfg_count += 1
            good = ("instructions" not in cfg) and cfg.get("instructionsFile") == "instructions.md"
            # 其他字段原样
            for k, v in b.items():
                if k == "instructions":
                    continue
                if cfg.get(k) != v:
                    good = False
            ok_all &= check("config.json 字段原样：%s" % d, good)
        else:
            ok_all &= check("config.json 存在：%s" % d, False)
        # instructions
        ip = os.path.join(pdir, "instructions.md")
        txt = open(ip, encoding="utf-8").read() if os.path.isfile(ip) else ""
        need = "# %s\n\n%s\n" % (name, b.get("instructions") or "")
        nonempty = (b.get("instructions") or "").strip() != ""
        ok_all &= check("instructions 非空：%s（%d 字符）" % (d, len(b.get("instructions") or "")), nonempty and len(txt) > len("# " + name + "\n\n"))
        ok_all &= check("instructions 逐字一致：%s" % d, txt == need, "sha=%s" % sha_text(b.get("instructions") or "")[:16])

    ok_all &= check("11 个 config.json 全部解析", cfg_count == 11, "parsed=%d" % cfg_count)

    # 4. room
    ok_all &= check("room.json 不含 log 原数组", "log" not in room)
    ok_all &= check("room.json logCount=37 / logSeq=44", room.get("logCount") == 37 and room.get("logSeq") == 44,
                    "logCount=%s logSeq=%s" % (room.get("logCount"), room.get("logSeq")))
    src_room = st["rooms"][ROOM_ID]
    for k, v in src_room.items():
        if k == "log":
            continue
        if room.get(k) != v:
            ok_all &= check("room 字段原样：%s" % k, False)
    notice = src_room.get("notice") or ""
    nb = open(os.path.join(B, "room", "room-notice.md"), "rb").read()
    ok_all &= check("room-notice.md 与 notice 字节一致", nb == notice.encode("utf-8"), "sha=%s" % sha_bytes(nb)[:16])

    log_md = open(os.path.join(B, "room", "room-log.md"), encoding="utf-8").read()
    heads = [l for l in log_md.splitlines() if l.startswith("## #")]
    ok_all &= check("room-log.md 37 条编号", len(heads) == 37, "headings=%d" % len(heads))
    missing_body = []
    for n, e in enumerate(src_room["log"], 1):
        t = e.get("text") or ""
        if t.strip() == "":
            continue
        if t not in log_md:
            missing_body.append(e.get("seq"))
    ok_all &= check("room-log.md 正文原文可检索（非空 37 条中的非空正文）", not missing_body, "缺少=%s" % missing_body)
    ok_all &= check("room-log.md 时间/发送者齐全", all(("· %s ·" % e["who"]) in log_md for e in src_room["log"]), "")

    # 5. 字节复制
    for f in WS:
        a = open(os.path.join(W, f), "rb").read()
        b2 = open(os.path.join(B, "prompts", "workspace", f), "rb").read()
        ok_all &= check("workspace 字节一致：%s" % f, a == b2, "sha=%s" % sha_bytes(b2)[:16])
    for p in PG:
        sr = os.path.join(W, "_plugins", p, "README.md")
        dp = os.path.join(B, "prompts", "plugins", p, "README.md")
        if os.path.isfile(sr):
            ok_all &= check("plugin README 字节一致：%s" % p, open(sr, "rb").read() == open(dp, "rb").read(), "")
        else:
            ok_all &= check("plugin README 缺失注明：%s" % p, os.path.isfile(os.path.join(B, "prompts", "plugins", p + ".MISSING.md")))
    caps = st["capabilities"]["items"]
    for cname, c in caps.items():
        dst = os.path.join(B, "prompts", "skills", cname + ".md")
        content = (c.get("content") or "").encode("utf-8")
        same = os.path.isfile(dst) and open(dst, "rb").read() == content
        ok_all &= check("skill 原文一致：%s" % cname, same, "chars=%d sha=%s" % (len(content.decode('utf-8')), sha_bytes(content)[:16]))

    # 6. INDEX
    index_md = open(os.path.join(B, "prompts", "INDEX.md"), encoding="utf-8").read()
    rows = [l for l in index_md.splitlines() if l.startswith("| ") and "`" in l and "---" not in l]
    ok_all &= check("INDEX.md 表格行数=21", len(rows) == 21, "rows=%d" % len(rows))
    mism = []
    for r in rows:
        cols = [c.strip() for c in r.strip().strip("|").split("|")]
        if len(cols) < 6:
            continue
        fld = cols[5].strip("`")
        want_sha = cols[4].strip("`")
        fp = os.path.join(B, fld.replace("/", os.sep))
        if not os.path.isfile(fp):
            mism.append(fld + " (缺文件)")
            continue
        # bot instructions 的 sha 是原文 sha（文件含标题行），单独核对
        if fld.startswith("bots/"):
            continue
        got = sha_bytes(open(fp, "rb").read())
        if got != want_sha:
            mism.append(fld)
    ok_all &= check("INDEX.md sha256 与非 instructions 文件一致", not mism, "不一致=%s" % mism)

    # 7. 凭证文件
    creds = [p for p in glob.glob(os.path.join(B, "**", "*"), recursive=True) if ".credentials" in os.path.basename(p)]
    ok_all &= check("包内无 .credentials.yaml", not creds, "found=%s" % creds)

    # 8. sha256 清单（本次 t1 交付范围）
    targets = []
    targets += sorted(glob.glob(os.path.join(B, "bots", "**", "*"), recursive=True))
    targets += sorted(glob.glob(os.path.join(B, "room", "*")))
    targets += sorted(glob.glob(os.path.join(B, "prompts", "**", "*"), recursive=True))
    targets += [os.path.join(B, "01_助手清单.md")]
    total = 0
    for p in targets:
        if not os.path.isfile(p):
            continue
        b3 = open(p, "rb").read()
        total += len(b3)
        sha_list.append({"path": os.path.relpath(p, B).replace(os.sep, "/"), "bytes": len(b3), "sha256": sha_bytes(b3)})

    report = {
        "state_json": {"path": STATE, "bytes": len(raw), "sha256": st_sha,
                       "revision": st.get("revision"), "workspaceId": st.get("workspaceId")},
        "pass": bool(ok_all),
        "checks": results,
        "failed": [r for r in results if r["status"] != "passed"],
        "fileCount": len(sha_list),
        "totalBytes": total,
        "files": sha_list,
        "generatedAt": __import__("datetime").datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    }
    out = os.path.join(B, "_build", "extractor", "verify_report.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(report, ensure_ascii=False, indent=2) + "\n")

    print("VERIFY", "PASS" if ok_all else "FAIL")
    print("checks=%d failed=%d files=%d bytes=%d" % (len(results), len(report["failed"]), len(sha_list), total))
    print("state.json sha256", st_sha, "revision", st.get("revision"))
    for r in report["failed"]:
        print("  FAIL:", r["check"], r["detail"])
    return 0 if ok_all else 1


if __name__ == "__main__":
    raise SystemExit(main())
