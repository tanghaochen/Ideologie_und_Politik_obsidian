# -*- coding: utf-8 -*-
"""build_coord_history.py — 只读统计 coordination.sqlite，导出历史协作摘要；并增强 notes.json。"""
import sqlite3, json, os, sys, io
from datetime import datetime, timezone, timedelta

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
SRC = r"C:\Users\17741\.ds-bot\bot\coordination.sqlite"
TZ = timezone(timedelta(hours=8))


def ts(ms):
    if ms is None:
        return None
    return datetime.fromtimestamp(ms / 1000.0, TZ).strftime("%Y-%m-%dT%H:%M:%S%z")


con = sqlite3.connect("file:%s?mode=ro" % SRC.replace("\\", "/"), uri=True)
cur = con.cursor()


def q(sql, args=()):
    cur.execute(sql, args)
    return cur.fetchall()


works_ks = [{"kind": k, "status": s, "count": n} for k, s, n in
            q("SELECT kind,status,COUNT(*) FROM works GROUP BY kind,status ORDER BY kind,status")]
calls_st = [{"status": s, "count": n} for s, n in q("SELECT status,COUNT(*) FROM calls GROUP BY status")]
calls_sc = [{"visible_scope": s, "count": n} for s, n in q("SELECT visible_scope,COUNT(*) FROM calls GROUP BY visible_scope")]
inbox_k = [{"kind": k, "count": n} for k, n in q("SELECT kind,COUNT(*) FROM inbox GROUP BY kind ORDER BY 2 DESC")]
waits_ks = [{"kind": k, "status": s, "count": n} for k, s, n in q("SELECT kind,status,COUNT(*) FROM waits GROUP BY kind,status ORDER BY kind,status")]
vis = [{"visibility": v, "count": n} for v, n in q("SELECT visibility,COUNT(*) FROM works GROUP BY visibility")]
origin = [{"origin_kind": o, "count": n} for o, n in q("SELECT origin_kind,COUNT(*) FROM works GROUP BY origin_kind ORDER BY 2 DESC")]
rooms = []
for rid, n in q("SELECT room_id,COUNT(*) FROM works GROUP BY room_id ORDER BY 2 DESC"):
    title = None
    if rid:
        r = q("SELECT title FROM works WHERE room_id=? AND title IS NOT NULL LIMIT 1", (rid,))
        title = r[0][0] if r else None
    rooms.append({"roomId": rid, "works": n, "sampleTitle": (title or "")[:40] or None})

pairs = [{"caller": a, "callee": b, "calls": n} for a, b, n in
         q("SELECT caller_bot_id,callee_bot_id,COUNT(*) FROM calls GROUP BY 1,2 ORDER BY 3 DESC LIMIT 12")]
calls_meta_kind = {}
for (m,) in q("SELECT meta_json FROM calls"):
    if not m:
        continue
    try:
        d = json.loads(m)
    except Exception:
        continue
    k = d.get("kind") or ("other:" + ",".join(sorted(d)[:3]))
    calls_meta_kind[k] = calls_meta_kind.get(k, 0) + 1

first = q("SELECT MIN(created_at), MAX(updated_at) FROM works")[0]
titles = [r[0] for r in q("SELECT title FROM works WHERE title IS NOT NULL ORDER BY created_at LIMIT 60")]

summary = {
    "generatedAt": datetime.now(TZ).strftime("%Y-%m-%dT%H:%M:%S%z"),
    "source": "bot/coordination.sqlite（只读打开，未写入；副本见 snapshot/coordination.sqlite）",
    "purpose": "state.json 里的协作队列（exchanges/works/pairLoops/roomBatches/roomReports）当前全为空，它们是**待处理**队列；本文件导出的才是**已执行**的历史记录。两者互补，不能互相替代。",
    "timeRange": {"firstWorkAt": ts(first[0]), "lastUpdateAt": ts(first[1])},
    "counts": {
        "works": len(q("SELECT work_id FROM works")),
        "calls": len(q("SELECT call_id FROM calls")),
        "inbox": len(q("SELECT work_id FROM inbox")),
        "waits": len(q("SELECT wait_id FROM waits")),
        "ready": len(q("SELECT work_id FROM ready")),
        "distinctBotsInvolved": q("SELECT COUNT(DISTINCT bot_id) FROM works")[0][0],
        "worksStillActive": q("SELECT COUNT(*) FROM works WHERE status IN ('queued','running','waiting','paused','needs_verification')")[0][0],
        "callsStillOpen": q("SELECT COUNT(*) FROM calls WHERE status='open'")[0][0],
    },
    "worksByKindStatus": works_ks,
    "worksByVisibility": vis,
    "worksByOriginKind": origin,
    "worksByRoom": rooms,
    "callsByStatus": calls_st,
    "callsByVisibleScope": calls_sc,
    "callsByMetaKind": calls_meta_kind,
    "inboxByKind": inbox_k,
    "waitsByKindStatus": waits_ks,
    "topCallerCalleePairs": pairs,
    "sampleWorkTitles": [t[:120] for t in titles],
    "fieldNotes": {
        "works.kind": "foreground（学习者/用户在前台的会话工作项）| task（bot 内部任务）| room_work（房间广播工作项）",
        "works.status": "idle|queued|running|waiting|paused|needs_verification|stopping|done|failed|stopped",
        "works.visibility": "private|direct|room —— 决定结果回传到哪：仅自己、原调用方、还是整个房间",
        "calls": "一次 bot→bot 委派：parent_work_id 属调用方，child_work_id 属被调方，return_address 指定结果回传地址，visible_scope 决定房间可见性",
        "inbox.kind": "request|revise|ask|answer|result|note —— 每个 work 一个按 seq 递增的消息队列",
        "waits.kind": "call|ask|approval|user_question|secret —— work 在等什么；approval 为工具审批",
        "ready": "按 priority(foreground/interactive/background) 排序的就绪队列；当前 0 条 = 所有 work 都已终结",
    },
}

out = os.path.join(B, "workflow", "coordination", "sqlite-history-summary.json")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    json.dump(summary, f, ensure_ascii=False, indent=2)
print("wrote", out, os.path.getsize(out))

# 增强 notes.json：补充“当前队列为空 ≠ 没有协作”的解释与历史指针
notes_path = os.path.join(B, "workflow", "coordination", "notes.json")
notes = json.load(open(notes_path, encoding="utf-8"))
notes["summary"] = ("state.json 里的 5 个协作集合（exchanges / works / pairLoops / roomBatches / roomReports）当前全为空，"
                    "它们记录的是**还没消费完**的协作事务；历次真实发生的派工已经终结并被清理，"
                    "完整历史落在 snapshot/coordination.sqlite（works 132 条、calls 100 条、inbox 271 条、waits 133 条）"
                    "与 bot/ledger/*.jsonl（421 条事件）里。因此本目录的 6 个 json 为空既是事实，也**不代表这套流程没被用过**。")
notes["crossCheck"] = {
    "sqlite-history-summary.json": "从 coordination.sqlite 只读统计出的历史协作数据（works/calls/inbox/waits 的分布、房间归属、调用对）",
    "snapshot/coordination.sqlite": "协作历史库原文副本",
    "snapshot/ledger/": "会话事件台账（group-* 房间广播 / pair-* bot 两两私聊 / mentions-* 被 @ 记录）",
}
notes["files"]["works.json"]["note"] = ("works 是 state.json 里的**待处理**工单集合；workSeq=0 说明没有未结算的工单序号。"
                                        "coordination.sqlite 的 works 表存的是**已执行**的工单（132 条，含 89 条 task/done、21 条 room_work/done），两者不是同一份数据。")
notes["files"]["exchanges.json"]["note"] += " 已执行的历史 exchange 可从 coordination.sqlite 的 calls/inbox 复原。"
notes["files"]["pairLoops.json"]["confidence"] = "字段名推断（state.json 未含实例，无法实测其结构）"
notes["files"]["roomBatches.json"]["confidence"] = "字段名推断（state.json 未含实例，无法实测其结构）"
notes["files"]["roomReports.json"]["confidence"] = "字段名推断（state.json 未含实例，无法实测其结构）"
notes["files"]["roomBatches.json"]["observed"] = ("房间 log 中可见一次并行派工：Supervisor 连续发出 4 个 request（训练规划/剧情导演/人物管理/视觉导演），"
                                                  "随后各自 result 回传 —— 这正是一次 roomBatch 的形态。")
notes["files"]["roomReports.json"]["observed"] = "房间 log 中每条 result 的 to 字段即派工方（Supervisor 或整合者），说明回传是定向的。"
with open(notes_path, "w", encoding="utf-8", newline="\n") as f:
    json.dump(notes, f, ensure_ascii=False, indent=2)
print("updated", notes_path, os.path.getsize(notes_path))
for k, v in summary["counts"].items():
    print("  ", k, v)
print("timeRange:", summary["timeRange"])
print("rooms:", rooms)
