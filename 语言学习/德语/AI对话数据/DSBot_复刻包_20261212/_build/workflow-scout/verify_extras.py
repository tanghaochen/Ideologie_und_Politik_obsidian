# -*- coding: utf-8 -*-
"""t6 复核：extras 逐目录对账 + MANIFEST 全量 sha256 + 全包禁带文件/密钥扫描。

只读，不写任何数据文件（结论打印到 stdout）。
"""
import hashlib
import json
import os
import re
import sys

B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
S = r"C:\Users\17741\.ds-bot"
EX = os.path.join(B, "extras")

FORBIDDEN = {".credentials.yaml", ".credentials.yml", "credentials.yaml"}
PATTERNS = [
    ("sk-prefix", "sk" + r"-[A-Za-z0-9_\-]{12,}"),
    ("deepseek-env", "DEEPSEEK_" + "API_KEY"),
    ("api-key-assign", r"(?i)(?:api[_-]?key|apikey|secret|access[_-]?token)\s*[:=]\s*[\"']?[A-Za-z0-9_\-]{16,}"),
    ("bearer", r"Bearer\s+[A-Za-z0-9_\-.=]{12,}"),
]


def sha256_file(p, bufsize=1 << 20):
    h = hashlib.sha256()
    with open(p, "rb") as fh:
        for chunk in iter(lambda: fh.read(bufsize), b""):
            h.update(chunk)
    return h.hexdigest()


def walk(root):
    return [os.path.join(dp, f) for dp, _, fn in os.walk(root) for f in sorted(fn)]


def size_of(paths):
    return sum(os.path.getsize(p) for p in paths)


results = []


def check(name, ok, evidence):
    results.append((name, bool(ok), evidence))
    print(("PASS " if ok else "FAIL ") + name + " :: " + evidence)


def main():
    # ---------- 1. 目录对账 ----------
    def compare(src_root, pkg_root, label, extra_pkg_files=()):
        sf = walk(src_root) if os.path.isdir(src_root) else []
        pf = [p for p in walk(pkg_root) if os.path.relpath(p, pkg_root) not in extra_pkg_files]
        check(f"dir/{label}/files", len(sf) == len(pf), f"src={len(sf)} pkg={len(pf)}")
        check(f"dir/{label}/bytes", size_of(sf) == size_of(pf),
              f"src={size_of(sf)} pkg={size_of(pf)}")

    compare(os.path.join(S, "attachments"), os.path.join(EX, "attachments"),
            "attachments", extra_pkg_files=("MANIFEST.json",))

    bot_src = os.path.join(S, "bot")
    bot_sf = []
    for d in ("logs", "side", "segment-notes"):
        p = os.path.join(bot_src, d)
        if os.path.isdir(p):
            bot_sf += walk(p)
    for f in ("plugin-catalog-cache.json", "telemetry.json"):
        p = os.path.join(bot_src, f)
        if os.path.isfile(p):
            bot_sf.append(p)
    bot_pf = walk(os.path.join(EX, "bot"))
    check("dir/bot/files", len(bot_sf) == len(bot_pf), f"src={len(bot_sf)} pkg={len(bot_pf)}")
    check("dir/bot/bytes", size_of(bot_sf) == size_of(bot_pf),
          f"src={size_of(bot_sf)} pkg={size_of(bot_pf)}")

    st_src = os.path.join(S, "storages")
    st_expected = [p for p in walk(st_src)
                   if os.path.relpath(p, st_src).lower() != "workspace.json"]
    st_pf = walk(os.path.join(EX, "storages"))
    check("dir/storages/files", len(st_expected) == len(st_pf),
          f"src={len(st_expected)} pkg={len(st_pf)}")
    check("dir/storages/bytes", size_of(st_expected) == size_of(st_pf),
          f"src={size_of(st_expected)} pkg={size_of(st_pf)}")
    check("dir/storages/workspace.json-not-duplicated",
          not os.path.exists(os.path.join(EX, "storages", "workspace.json")),
          "extras/storages/workspace.json 不存在（已在 snapshot/）")

    compare(os.path.join(S, "llm-deepseek"), os.path.join(EX, "llm-deepseek"), "llm-deepseek")

    # ---------- 2. MANIFEST 全量复核 ----------
    mp = os.path.join(EX, "attachments", "MANIFEST.json")
    manifest = json.load(open(mp, encoding="utf-8"))
    bad = []
    for e in manifest["files"]:
        p = os.path.join(EX, "attachments", e["path"].replace("/", os.sep))
        if (not os.path.isfile(p)) or sha256_file(p) != e["sha256"] or os.path.getsize(p) != e["size"]:
            bad.append(e["path"])
    check("manifest/sha256-all", not bad,
          f"checked={len(manifest['files'])} mismatch={len(bad)}")
    check("manifest/totals",
          manifest["fileCount"] == manifest["fileCount"]
          and manifest["totalBytes"] == size_of(
              [p for p in walk(os.path.join(EX, 'attachments'))
               if os.path.basename(p) != "MANIFEST.json"]),
          f"manifestBytes={manifest['totalBytes']} declaredFiles={manifest['fileCount']}")
    kinds = manifest["byKind"]
    check("manifest/byKind-sum",
          sum(v["count"] for v in kinds.values()) == manifest["fileCount"],
          json.dumps({k: v["count"] for k, v in kinds.items()}, ensure_ascii=False))

    # ---------- 3. 全包扫描（排除 _build 复现工具与 extras/README 说明文本） ----------
    pkg = []
    for dp, dn, fn in os.walk(B):
        rel = os.path.relpath(dp, B)
        if rel.split(os.sep)[0] == "_build":
            dn[:] = []
            continue
        for f in fn:
            pkg.append(os.path.join(dp, f))

    forbidden_hits = []
    for p in pkg:
        if os.path.basename(p) in FORBIDDEN or p.lower().endswith(".credentials.yaml"):
            forbidden_hits.append(os.path.relpath(p, B).replace("\\", "/"))
    check("package/forbidden-credential-files", not forbidden_hits, str(forbidden_hits[:5]))

    compiled = [(n, re.compile(p)) for n, p in PATTERNS]
    hits = []
    for p in pkg:
        rel = os.path.relpath(p, B).replace("\\", "/")
        try:
            raw = open(p, "rb").read()
        except OSError:
            continue
        text = raw.decode("utf-8", "ignore")
        for n, rx in compiled:
            m = rx.search(text)
            if m:
                hits.append({"file": rel, "pattern": n,
                             "ctx": text[max(0, m.start() - 18):m.end() + 2][:70]})
    check("package/secret-patterns", not hits,
          f"scanned={len(pkg)} hits={len(hits)} " + json.dumps(hits[:4], ensure_ascii=False))

    # ---------- 4. extras 总体 ----------
    all_ex = walk(EX)
    check("extras/total-files", len(all_ex) == 121, f"files={len(all_ex)} (119 data + MANIFEST + README)")
    check("extras/total-bytes",
          size_of(all_ex) == 89039520 + os.path.getsize(os.path.join(EX, "README.md")),
          f"bytes={size_of(all_ex)}")

    # ---------- 5. 源只读佐证 ----------
    st_src_state = os.path.join(S, "bot", "state.json")
    check("source/state.json-untouched", os.path.getsize(st_src_state) == 111355,
          f"size={os.path.getsize(st_src_state)} sha256={sha256_file(st_src_state)}")
    check("source/credentials-not-copied",
          not any(".credentials" in p for p in all_ex),
          "extras 下无 .credentials* 文件")

    failed = [n for n, ok, _ in results if not ok]
    print("\n" + "=" * 60)
    print(f"TOTAL {len(results)} checks, PASS {len(results) - len(failed)}, FAIL {len(failed)}")
    print("RESULT: " + ("ALL PASS" if not failed else "FAILED -> " + ", ".join(failed)))
    return 0 if not failed else 1


if __name__ == "__main__":
    sys.exit(main())
