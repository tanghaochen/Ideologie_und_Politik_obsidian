# -*- coding: utf-8 -*-
"""Build the audited final dataset (never modifies raw extraction files)."""

from __future__ import annotations

import csv
import json
from collections import Counter, OrderedDict
from pathlib import Path

HERE = Path(__file__).resolve().parent
ARCHIVE = HERE.parent
EXTRACT = HERE / "extract"

GROUPS = ["A", "B", "C", "D", "E", "F", "G"]

# Error categories, ordered by tier and then frequency (see stats.json for the
# computed values).  Appendix entries (task/style) do not belong to a tier.
CATEGORY_ORDER = ["L1", "W1", "N1", "S1", "V1", "L2", "P1", "C1", "A1", "V2", "R1", "P2", "X1"]
CATEGORY_NAMES = {
    "L1": "拼写与书写规范",
    "W1": "用词与搭配",
    "N1": "名词的性、数、格与冠词",
    "S1": "句子主干与结构",
    "V1": "动词变位、时态与语态",
    "L2": "生造词、英语词与中文占位",
    "P1": "介词与固定搭配",
    "C1": "连词、连接与逻辑",
    "A1": "形容词词尾、比较级与序数词",
    "V2": "语序与动词框架",
    "R1": "语域与书信格式",
    "P2": "代词与关系代词",
    "X1": "数词与量词",
}
TIER1 = {"L1", "W1", "N1", "S1", "V1"}
TIER2 = {"L2", "P1", "C1", "A1", "V2"}
TIER3 = {"R1", "P2", "X1"}
TIER_LABEL = {"T1": "第一档", "T2": "第二档", "T3": "第三档"}
TIER_BY_CAT = {**{c: "T1" for c in TIER1}, **{c: "T2" for c in TIER2}, **{c: "T3" for c in TIER3}}

KIND_LABEL = {"error": "语言错误", "task": "任务完成", "style": "风格润色"}
SEVERITY_LABEL = {"red": "高", "yellow": "中", "blue": "低", "none": "—"}

# Readable short titles; the raw filenames remain in source_file and in 07.
SHORT_TITLE = {
    "Homeoffice.md": "Homeoffice",
    "Handys in der Schule.md": "Handys in der Schule",
    "Leben ohne eigenes Auto.md": "Leben ohne eigenes Auto",
    "Beitrag von _engagiert_im_Altenheim_.md": "Altenheim（engagiert im Altenheim）",
    "Benzin_im_Blut.md": "Benzin im Blut",
    "ein komplettes Handyverbot.md": "ein komplettes Handyverbot",
    "eine neue Wohnung Einladung.md": "eine neue Wohnung",
    "E-Mail Homeoffice.md": "E-Mail Homeoffice",
    "email Reklamation Bürostuhl – ErgoSitz 24.md": "Reklamation Bürostuhl · ErgoSitz 24",
    "Arbeit_Neu_Denken.md": "Arbeit neu denken",
    "B1 t2 Onlinehandel und leere Innenstädte – mein Kommentar im Forum.md": "Onlinehandel / leere Innenstädte",
    "welche Hausaufgaben.md": "welche Hausaufgaben",
    "未命名.md": "未命名（给 Sabine 的邮件）",
    "Online-Shop _ErgoSitz 24_ einen ergonomischen Bürostuhl.md": "Online-Shop · ErgoSitz 24",
}


def append_note(entry: dict, text: str) -> None:
    old = (entry.get("note") or "").strip()
    entry["note"] = (old + "\n" if old else "") + text


def main() -> None:
    entries: list[dict] = []
    documents: list[dict] = []
    doc_no = 0

    for group in GROUPS:
        path = EXTRACT / f"group_{group}.json"
        raw = json.loads(path.read_text(encoding="utf-8"))
        assert raw["group"] == group
        for fi in raw["files"]:
            doc_no += 1
            source_file = fi["source_file"]
            draft = fi.get("draft", "唯一稿")
            short = SHORT_TITLE[source_file]
            label = short + ("" if draft == "唯一稿" else f" · {draft}")
            doc = {
                "doc_no": doc_no,
                "group": group,
                "short_title": short,
                "doc_label": label,
                "source_file": source_file,
                "draft": draft,
                "level": fi.get("level", ""),
                "task_type": fi.get("task_type", ""),
                "reported_score": fi.get("reported_score", ""),
                "reported_wordcount": fi.get("reported_wordcount", ""),
                "notes": fi.get("notes", ""),
            }
            for e in fi["entries"]:
                rec = dict(e)
                rec["doc_no"] = doc_no
                rec["doc_label"] = label
                rec["group"] = group
                rec["draft"] = draft
                rec["source_file"] = source_file
                entries.append(rec)
            documents.append(doc)

    by_id = {e["id"]: e for e in entries}
    assert len(by_id) == len(entries), "entry IDs must be unique"

    # ---- Audit of the `welche Hausaufgaben.md` group -------------------------
    # The report's quoted original is a hybrid closest to the reply marked
    # "47".  Three quoted errors do not exist in the actual text and are
    # therefore not kept as error entries.  The others are re-anchored to the
    # actual wording.
    for drop_id in ("F01", "F02", "F24"):
        by_id.pop(drop_id)
    entries = [e for e in entries if e["id"] not in {"F01", "F02", "F24"}]

    f03 = by_id["F03"]
    f03["original"] = "gratuliere dir zu einer glüclichen Familienfeier"
    f03["correction"] = "Ich wünsche Ihnen eine schöne Familienfeier"
    f03["why"] = (
        "gratulieren + zu + Dativ 常用于生日、婚礼、考试通过等具体喜事；"
        "对家庭聚会这种笼统场合，德语更常说 jemandem etwas wünschen"
        "（Dativ + Akkusativ）：Ich wünsche Ihnen eine schöne Familienfeier。"
    )
    append_note(
        f03,
        "原文核对：你写的是 gratuliere dir zu einer glüclichen Familienfeier"
        "（报告引作 graudliere … glüclich）；已按原文校正。du/Sie 的语域另见 F04、F18。",
    )

    f04 = by_id["F04"]
    f04["why"] = (
        "回信开头是 Liebe Maria + du/dir，但结尾却是正式的 Mit freundlichen Grüßen；"
        "报告要求按正式回信统一为 Sie，故此处 dir → Ihnen。"
        "若坚持 du 路线，就保留 dir，并把结尾改为 Liebe Grüße / Viele Grüße，"
        "同时把全信统一为 du（见 F18、F25）。"
    )
    append_note(
        f04,
        "原文核对：你实际写的是 Liebe Maria（不是报告引文中的 Liebe Lopez）；"
        "本条按报告的正式回信口径保留，具体语体取向可按老师要求确认。",
    )

    f05 = by_id["F05"]
    f05["category"] = "L1"
    f05["secondary"] = []
    f05["original"] = "glüclichen"
    f05["correction"] = "glücklichen"
    f05["why"] = (
        "拼写错：glüclichen 漏了 k，应为 glücklichen。"
        "Dativ 词尾 -en 本身是对的：zu einer glücklichen Familienfeier。"
    )
    append_note(
        f05,
        "原文核对：原文为 glüclichen；报告引作 glüclich 并把拼写与词尾合并批改，"
        "本档案按实际原文拆出拼写问题，改归 L1。",
    )

    f06 = by_id["F06"]
    f06["original"] = "glüclichen Familienfeier"
    f06["correction"] = "schöne Familienfeier"
    append_note(
        f06,
        "原文核对：原文为 glüclichen Familienfeier；其中拼写 glüclichen → glücklichen 见 F05。",
    )

    f18 = by_id["F18"]
    f18["why"] = (
        "回信开头用 Liebe Maria + du/dir，结尾却是正式的 Mit freundlichen Grüßen；"
        "报告按正式回信统一为 Sie，故 du → Sie。"
        "若坚持 du 路线，则保留 du，并把 F25 的结尾改成 Liebe Grüße / Viele Grüße，"
        "同时把 habe 改成 hast。"
    )
    append_note(
        f18,
        "原文核对：前文实际是 Liebe Maria / du / dir；报告按 Sie 语体矫正。"
        "关键不是“不能对 Maria 用 du”，而是 du 正文 + 正式结尾的混搭要统一。",
    )

    f25 = by_id["F25"]
    append_note(
        f25,
        "原文核对：实际是 Liebe Maria … du/dir … Mit freundlichen Grüßen。"
        "报告按正式回信统一为 Sie；若走 du 路线，应改私人结尾。",
    )

    f23 = by_id["F23"]
    append_note(
        f23,
        "原文核对：原文是 … freue ich mich über die Antworten；über → auf 的介词问题保留。"
        "报告引作 Antworten（无冠词）而另立的 F24 与原文不符，已删除。",
    )

    # ---- Derived fields ------------------------------------------------------
    for e in entries:
        e["category_name"] = CATEGORY_NAMES[e["category"]] if e["kind"] == "error" else {
            "T1": "任务点与信息覆盖",
            "T2": "篇章逻辑与论证",
            "R1": "语域任务（缺失称呼/落款等）",
        }.get(e["category"], e["category"])
        if e["kind"] == "error":
            e["tier_code"] = TIER_BY_CAT[e["category"]]
            e["tier"] = TIER_LABEL[e["tier_code"]]
        elif e["kind"] == "task":
            e["tier_code"] = "APP-TASK"
            e["tier"] = "附录·任务"
        else:
            e["tier_code"] = "APP-STYLE"
            e["tier"] = "附录·风格"
        e["kind_label"] = KIND_LABEL[e["kind"]]
        e["severity_label"] = SEVERITY_LABEL.get(e["severity"], e["severity"])
        e["why"] = e.get("why", "").replace("  ", " ").strip()

    # Enforce ordering: tier/category docs, then original IDs.
    cat_rank = {c: i for i, c in enumerate(CATEGORY_ORDER)}
    kind_rank = {"error": 0, "task": 1, "style": 2}
    entries.sort(key=lambda e: (kind_rank[e["kind"]], cat_rank.get(e["category"], 99), e["id"]))

    # ---- Statistics ----------------------------------------------------------
    errs = [e for e in entries if e["kind"] == "error"]
    tasks = [e for e in entries if e["kind"] == "task"]
    styles = [e for e in entries if e["kind"] == "style"]
    docs_by_no = {d["doc_no"]: d for d in documents}

    cat_stats: "OrderedDict[str, dict]" = OrderedDict()
    for c in CATEGORY_ORDER:
        es = [e for e in errs if e["category"] == c]
        dnos = sorted({e["doc_no"] for e in es})
        cat_stats[c] = {
            "code": c,
            "name": CATEGORY_NAMES[c],
            "tier_code": TIER_BY_CAT[c],
            "tier": TIER_LABEL[TIER_BY_CAT[c]],
            "count": len(es),
            "share_pct": round(len(es) / len(errs) * 100, 1),
            "draft_count": len(dnos),
            "draft_total": len(documents),
            "drafts": [docs_by_no[n]["doc_label"] for n in dnos],
        }

    tier_summary = []
    for tc in ("T1", "T2", "T3"):
        es = [e for e in errs if e["tier_code"] == tc]
        cats = [c for c in CATEGORY_ORDER if TIER_BY_CAT[c] == tc]
        tier_summary.append({
            "tier_code": tc,
            "tier": TIER_LABEL[tc],
            "count": len(es),
            "share_pct": round(len(es) / len(errs) * 100, 1),
            "categories": cats,
            "draft_count": len({e["doc_no"] for e in es}),
        })

    per_doc = []
    for d in documents:
        es = [e for e in entries if e["doc_no"] == d["doc_no"]]
        c = Counter(e["category"] for e in es if e["kind"] == "error")
        per_doc.append({
            **{k: d[k] for k in ("doc_no", "doc_label", "source_file", "draft", "group", "level", "task_type")},
            "all": len(es),
            "error": sum(1 for e in es if e["kind"] == "error"),
            "task": sum(1 for e in es if e["kind"] == "task"),
            "style": sum(1 for e in es if e["kind"] == "style"),
            "error_categories": dict(c.most_common()),
        })

    raw_kind = Counter()
    raw_cat = Counter()
    for group in GROUPS:
        raw = json.loads((EXTRACT / f"group_{group}.json").read_text(encoding="utf-8"))
        for fi in raw["files"]:
            for e in fi["entries"]:
                raw_kind[e["kind"]] += 1
                raw_cat[e["category"]] += 1

    stats = {
        "source_files": len({d["source_file"] for d in documents}),
        "documents": len(documents),
        "entries_all": len(entries),
        "error": len(errs),
        "task": len(tasks),
        "style": len(styles),
        "raw_entries": sum(raw_kind.values()),
        "raw_kind": dict(raw_kind),
        "raw_category": dict(raw_cat),
        "dropped_ids": ["F01", "F02", "F24"],
        "audited_changes": ["F03", "F04", "F05", "F06", "F18", "F23", "F25"],
        "categories": cat_stats,
        "tiers": tier_summary,
        "per_doc": per_doc,
        "task_by_category": dict(Counter(e["category"] for e in tasks)),
        "style_by_category": dict(Counter(e["category"] for e in styles)),
        "severity_by_kind": {k: dict(Counter(e["severity"] for e in entries if e["kind"] == k)) for k in ("error", "task", "style")},
    }

    # Sanity checks against the pre-audit raw extraction.
    assert stats["raw_entries"] == 699
    assert stats["entries_all"] == 696
    assert stats["error"] == 607
    assert stats["task"] == 79
    assert stats["style"] == 10
    assert sum(v["count"] for v in cat_stats.values()) == 607
    assert sum(t["count"] for t in tier_summary) == 607
    assert [cat_stats[c]["count"] for c in ("L1", "W1", "N1", "S1", "V1", "L2", "P1", "C1", "A1", "V2", "R1", "P2", "X1")] == [119, 89, 84, 64, 57, 43, 40, 29, 24, 24, 16, 16, 2]
    assert stats["task_by_category"] == {"T1": 47, "T2": 26, "R1": 6}
    assert stats["style_by_category"] == {"W1": 5, "V1": 2, "L1": 1, "P2": 1, "T2": 1}

    # ---- Write JSON ----------------------------------------------------------
    final = {
        "about": "Audited final dataset. Raw group_*.json files are untouched; see 07_文章清单与材料边界.md.",
        "counts": {k: stats[k] for k in ("source_files", "documents", "entries_all", "error", "task", "style", "raw_entries")},
        "documents": documents,
        "entries": entries,
        "statistics": stats,
    }
    (HERE / "entries_final.json").write_text(json.dumps(final, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (HERE / "stats.json").write_text(json.dumps(stats, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # ---- Write CSV -----------------------------------------------------------
    csv_path = ARCHIVE / "错误明细.csv"
    cols = [
        "编号", "档位", "类型代码", "类型名称", "条目性质", "严重度",
        "文章", "稿次", "原文", "建议改法", "为什么", "原报告位置",
        "原报告备注", "来源文件",
    ]
    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols, quoting=csv.QUOTE_ALL)
        w.writeheader()
        for e in entries:
            w.writerow({
                "编号": e["id"],
                "档位": e["tier"],
                "类型代码": e["category"],
                "类型名称": e["category_name"],
                "条目性质": e["kind_label"],
                "严重度": e["severity_label"],
                "文章": e["doc_label"],
                "稿次": e["draft"],
                "原文": e["original"],
                "建议改法": e["correction"],
                "为什么": e["why"],
                "原报告位置": e.get("location", ""),
                "原报告备注": (e.get("note") or "").replace("\n", " / "),
                "来源文件": e["source_file"],
            })

    print(json.dumps({k: stats[k] for k in ("entries_all", "error", "task", "style", "tiers", "task_by_category", "style_by_category")}, ensure_ascii=False, indent=2))
    print("T1/T2/T3 counts:", [t["count"] for t in tier_summary])
    print("Spread:", {c: (v["count"], v["draft_count"]) for c, v in cat_stats.items()})
    print("wrote", HERE / "entries_final.json", "and", csv_path)


if __name__ == "__main__":
    main()
