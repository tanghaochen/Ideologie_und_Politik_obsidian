# -*- coding: utf-8 -*-
"""
build_workflow.py — 生成 workflow/ 下的 workflow.json、capabilities/、capabilities.json、
coordination/，全部只读源 S=C:\\Users\\17741\\.ds-bot，只写包根 B。
"""
import json, os, sys, io, hashlib, datetime
from datetime import timezone, timedelta

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

S = r"C:\Users\17741\.ds-bot"
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
TZ = timezone(timedelta(hours=8))


def ts(ms):
    if not ms:
        return None
    return datetime.datetime.fromtimestamp(ms / 1000.0, TZ).strftime("%Y-%m-%d %H:%M:%S%z")


def dump(path, obj):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    txt = json.dumps(obj, ensure_ascii=False, indent=2) + "\n"
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(txt)
    return len(txt.encode("utf-8"))


state_path = os.path.join(S, "bot", "state.json")
raw = open(state_path, "rb").read()
st = json.loads(raw.decode("utf-8"))
state_sha = hashlib.sha256(raw).hexdigest()

WF = os.path.join(B, "workflow")
os.makedirs(WF, exist_ok=True)
os.makedirs(os.path.join(WF, "capabilities"), exist_ok=True)
os.makedirs(os.path.join(WF, "coordination"), exist_ok=True)

# ---------------------------------------------------------------- capabilities
caps = st["capabilities"]["items"]
cap_index = []
cap_full = {}
for name, v in caps.items():
    content = v.get("content") or ""
    fn = os.path.join(WF, "capabilities", name + ".md")
    with open(fn, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    entry = {
        "name": name,
        "kind": v.get("kind"),
        "description": v.get("description"),
        "chars": len(content),
        "bytes": len(content.encode("utf-8")),
        "createdAt": v.get("createdAt"),
        "createdAtLocal": ts(v.get("createdAt")),
        "createdBy": v.get("createdBy"),
        "updatedAt": v.get("updatedAt"),
        "updatedAtLocal": ts(v.get("updatedAt")),
        "sha256": hashlib.sha256(content.encode("utf-8")).hexdigest(),
        "file": "workflow/capabilities/%s.md" % name,
    }
    cap_index.append(entry)
    cap_full[name] = dict(entry, content=content)

cap_index.sort(key=lambda x: x["createdAt"] or 0)
dump(os.path.join(WF, "capabilities.json"),
     {"count": len(cap_index), "items": cap_index, "source": "^bot/state.json:capabilities.items"})

# ---------------------------------------------------------------- coordination
coord_src = {
    "exchanges": st["exchanges"],
    "exchangeTurns": st["exchangeTurns"],
    "works": st["works"],
    "pairLoops": st["pairLoops"],
    "roomBatches": st["roomBatches"],
    "roomReports": st["roomReports"],
}
for k, v in coord_src.items():
    dump(os.path.join(WF, "coordination", k + ".json"), v)

counters = {
    "exchanges": len(st["exchanges"]),
    "exchangeTurns": len(st["exchangeTurns"]),
    "works": len(st["works"]),
    "closedWorks": len(st["closedWorks"]),
    "pairLoops": len(st["pairLoops"]),
    "roomBatches": len(st["roomBatches"]),
    "roomReports": len(st["roomReports"]),
}

notes = {
    "generatedAt": datetime.datetime.now(TZ).strftime("%Y-%m-%dT%H:%M:%S%z"),
    "source": "^bot/state.json（只读）",
    "summary": "DS Bot 的 bot 间协作队列当前全部为空；房间内的实时委派不经过这些队列，直接写在房间 log 的 route 字段里。",
    "files": {},
}
notes["files"]["exchanges.json"] = {
    "stateKey": "exchanges",
    "count": counters["exchanges"],
    "meaning": "待处理的 exchange（一轮跨 bot 请求/回传的会话级事务）。空 = 当前没有未完成的 exchange。",
    "note": "历史上真实发生过的委派已被消费并归档到 bot/ledger/*.jsonl 与房间 log，不在队列里。",
}
notes["files"]["exchangeTurns.json"] = {
    "stateKey": "exchangeTurns",
    "count": counters["exchangeTurns"],
    "unit": "键=LLM session id，值=该 session 已消费的 turn 序号数组",
    "note": "14 个 session 有记录；这是“哪些轮已经被 exchange 流程接管”的游标，不是排队任务。",
}
notes["files"]["works.json"] = {
    "stateKey": "works",
    "count": counters["works"],
    "meaning": "works = delegate_work 派出的后台工作项（workSeq=%d 表示从未开过工单）。空 = 没有在跑或待领的后台 work。" % st["workSeq"],
    "note": "整合者/语音导演/视觉导演的实际调用走房间 sync 路径，不回填 works 表。",
}
notes["files"]["pairLoops.json"] = {
    "stateKey": "pairLoops",
    "count": counters["pairLoops"],
    "meaning": "pairLoops = 两个 bot 之间互相唤醒的自动循环（A→B→A）保护器。空 = 没有活跃的自激循环。",
}
notes["files"]["roomBatches.json"] = {
    "stateKey": "roomBatches",
    "count": counters["roomBatches"],
    "meaning": "roomBatches = 房间里按批并行派工（一次 delegate 给多个成员）的批次登记。空 = 当前没有进行中的批次。",
}
notes["files"]["roomReports.json"] = {
    "stateKey": "roomReports",
    "count": counters["roomReports"],
    "meaning": "roomReports = 房间成员回传给派工方（admin）的结果登记。空 = 没有待领取的回传。",
}
dump(os.path.join(WF, "coordination", "notes.json"), notes)

# ---------------------------------------------------------------- bots index
bots = st["bots"]
bots_index = []
for bid, b in bots.items():
    bots_index.append({
        "id": bid,
        "name": b.get("name"),
        "role": b.get("role"),
        "isMain": bid in st["mainBotIds"],
        "sectionId": b.get("sectionId"),
        "model": b.get("model"),
        "effort": b.get("effort"),
        "permission": b.get("permission"),
        "capabilities": b.get("capabilities") or [],
        "workDir": b.get("workDir"),
        "extraDirs": b.get("extraDirs") or [],
        "createdAt": b.get("createdAt"),
        "createdAtLocal": ts(b.get("createdAt")),
        "createdBy": b.get("createdBy"),
        "liveSessionId": b.get("sessionId"),
        "segmentCount": len(b.get("segments") or []),
    })
bots_index.sort(key=lambda x: x["createdAt"] or 0)

rooms_meta = {}
for rid, r in st["rooms"].items():
    rooms_meta[rid] = {
        "id": rid,
        "name": r.get("name"),
        "named": r.get("named"),
        "sectionId": r.get("sectionId"),
        "memberCount": len(r.get("members") or []),
        "members": r.get("members"),
        "admin": r.get("admin"),
        "adminName": (bots.get(r.get("admin")) or {}).get("name"),
        "mode": r.get("mode"),
        "permission": r.get("permission"),
        "notice": r.get("notice"),
        "createdAt": r.get("createdAt"),
        "createdAtLocal": ts(r.get("createdAt")),
        "createdBy": r.get("createdBy"),
        "workDir": r.get("workDir"),
        "liveSessionId": r.get("sessionId"),
        "logCount": len(r.get("log") or []),
        "seq": r.get("seq"),
        "seen": r.get("seen"),
        "sessions": r.get("sessions"),
        "tasks": r.get("tasks"),
    }

# ---------------------------------------------------------------- workflow.json
workflow = {
    "_meta": {
        "generatedAt": datetime.datetime.now(TZ).strftime("%Y-%m-%dT%H:%M:%S%z"),
        "source": "C:\\Users\\17741\\.ds-bot\\bot\\state.json（只读，原样取值，不臆造）",
        "sourceBytes": len(raw),
        "sourceSha256": state_sha,
        "policy": "不含 .credentials.yaml，不含 API key；键值均照抄 state.json，仅补充 *Local 时间显示与索引字段。",
        "companion": {
            "botsFull": "workflow.json:bots 为 state.json:bots 的原样照抄（含每个 bot 的 instructions / avatar / segments / liveSessionId / extraDirs），可直接用于重建 11 个 Agent；botsIndex 是同一份数据的精简索引，便于表格化阅读。",
            "promptsFull": "11 个 Agent 的 instructions 全文在 workflow.json:bots[*].instructions 与 snapshot/state.json:bots[*].instructions 两处，内容一致。",
            "capabilities": "workflow/capabilities/*.md 为 skill 原文，索引见 workflow/capabilities.json",
            "coordination": "workflow/coordination/*.json 为协作队列快照，说明见 notes.json",
        },
    },
    "version": st["version"],
    "revision": st["revision"],
    "lastSeenVersion": st["lastSeenVersion"],
    "workspaceId": st["workspaceId"],
    "mainBotIds": st["mainBotIds"],
    "sections": st["sections"],
    "agents": st["agents"],
    "prefs": st["prefs"],
    "capabilities": {
        "count": len(cap_index),
        "index": cap_index,
    },
    "plugins": st["plugins"],
    "counters": counters,
    "sessionModelSelections": st["sessionModelSelections"],
    "approvalPolicies": st["approvalPolicies"],
    "privateArchives": st["privateArchives"],
    "localAgents": st["localAgents"],
    "im": st["im"],
    "counts": {
        "views": len(st["views"]),
        "resolvedViews": len(st["resolvedViews"]),
        "closedCards": sum(len(v) for v in st["closedCards"].values()),
        "closedCardSessions": len(st["closedCards"]),
        "closedCardSeqs": len(st["closedCardSeqs"]),
        "requests": len(st["requests"]),
        "questions": len(st["questions"]),
        "switching": len(st["switching"]),
        "contextParts": len(st["contextParts"]),
        "bots": len(st["bots"]),
        "rooms": len(st["rooms"]),
        "agents": len(st["agents"]),
        "sections": len(st["sections"]),
        "sessionModelSelections": len(st["sessionModelSelections"]),
        "imReplyOrigins": len(st["imReplyOrigins"]),
    },
    "workSeq": st["workSeq"],
    "computer": st["computer"],
    "localRoutesMoved": st["localRoutesMoved"],
    "whaleStored": st["whaleStored"],
    "botsIndex": bots_index,
    "bots": st.get("bots", {}),
    "roomsMeta": rooms_meta,
}

n = dump(os.path.join(WF, "workflow.json"), workflow)
print("workflow.json bytes:", n)
print("capabilities:", len(cap_index), [c["name"] for c in cap_index])
print("counters:", json.dumps(counters, ensure_ascii=False))
print("coordination notes written")
print("state sha256:", state_sha)
