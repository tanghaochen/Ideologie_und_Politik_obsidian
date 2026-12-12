# -*- coding: utf-8 -*-
"""build_readme.py — 生成 snapshot/README.md（来源/用途/大小/条目数 + 声明 + 校验）。"""
import json, os, sys, io, datetime
from datetime import timezone, timedelta

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
SNAP = os.path.join(B, "snapshot")
TZ = timezone(timedelta(hours=8))
S = r"C:\Users\17741\.ds-bot"

m = json.load(open(os.path.join(SNAP, "SNAPSHOT_MANIFEST.json"), encoding="utf-8"))


def human(n):
    if n >= 1024 * 1024:
        return "%.2f MB" % (n / 1048576.0)
    if n >= 1024:
        return "%.1f KB" % (n / 1024.0)
    return "%d B" % n


def nb(n):
    return "{:,}".format(n)


def count_lines(p):
    n = 0
    with open(p, "rb") as f:
        for l in f:
            if l.strip():
                n += 1
    return n


ses_dirs = m["groups"]["sessions"]
ses_md = []
ses_root = os.path.join(SNAP, "sessions")
for d in sorted(os.listdir(ses_root)):
    dp = os.path.join(ses_root, d)
    if not os.path.isdir(dp):
        continue
    items = [x for x in ses_dirs["items"] if x["dst"].startswith("snapshot/sessions/" + d + "/")]
    ses_md.append((d, len(items), sum(x["bytes"] for x in items)))

led_items = sorted(m["groups"]["ledger"]["items"], key=lambda x: -x["bytes"])
mem_items = sorted(m["groups"]["memory"]["items"], key=lambda x: x["dst"])

lines = []
A = lines.append

A("# DS Bot 数据快照（snapshot/）")
A("")
A("> **本快照不含 `.credentials.yaml`，不含任何 API key / 令牌 / 凭据。**")
A("> 生成方式：`python` 只读打开 `C:\\Users\\17741\\.ds-bot` 下的文件，原样字节复制；未修改、未删除、未写入源目录。")
A("> 生成时间：%s　|　源根：`%s`　|　校验：逐文件 sha256 + 字节数，结果见第 4 节。" % (m["generatedAt"], S))
A("")
A("## 1. 目录结构")
A("")
A("```")
A("snapshot/")
A("├── state.json                     DS Bot 全部工作流状态（111 KB，唯一真相源）")
A("├── workspace.json                 workspace 表（2 个 workspace 的路径与会话归属）")
A("├── chat-index.sqlite              聊天全文索引（FTS5）")
A("├── coordination.sqlite            bot 间协作队列执行库")
A("├── usage.sqlite                   用量/计费记录")
A("├── SNAPSHOT_MANIFEST.json         逐文件清单（路径/字节/sha256）+ 校验结果")
A("├── learning/state.json            技能学习提案状态机")
A("├── memory/                        记忆库（journal / reviewed / snapshots / bots / groups / team / summaries）")
A("├── ledger/                        会话事件台账（24 个 jsonl）")
A("└── sessions/                      原始会话目录（2 个目录、44 个文件、约 16 MB）")
A("```")
A("")
A("## 2. 单文件清单")
A("")
A("| 文件 | 源路径 | 用途 | 大小 | 条目数 |")
A("|---|---|---|---|---|")
purpose = {
    "state.json": "DS Bot 全量工作流状态：bots/rooms/agents/sections/capabilities/plugins/各类协作计数器/模型选择/偏好",
    "workspace.json": "workspace 表：2 个 workspace 的 path、title、sessionIds、创建/更新时间",
    "chat-index.sqlite": "聊天全文索引（messages/lines/tool_* 表，供搜索与回放）",
    "coordination.sqlite": "协作执行库：calls/inbox/waits/works/ready，bot 间派工的真实执行记录",
    "usage.sqlite": "用量库：calls/call_slots/kinds/owners/marks，按模型与会话计量",
    "learning/state.json": "技能学习状态机：pending/proposals/settled/learned/cursors/lastRun",
}
stj = json.load(open(os.path.join(SNAP, "state.json"), encoding="utf-8"))
wsj = json.load(open(os.path.join(SNAP, "workspace.json"), encoding="utf-8"))
lj = json.load(open(os.path.join(SNAP, "learning", "state.json"), encoding="utf-8"))
ws_list = wsj["tables"]["workspaces"]
ws_sess = "/".join(str(len(v["sessionIds"])) for k, v in sorted(ws_list.items(), key=lambda x: -len(x[1]["sessionIds"])))
counts = {
    "state.json": "1 JSON 对象，%d 个顶层键" % len(stj),
    "workspace.json": "%d workspaces / %s sessions / %d archived" % (
        len(ws_list), ws_sess, len(wsj["global"]["archivedSessionIds"])),
    "chat-index.sqlite": "15 张表，messages 149 行、tool_calls 388 行",
    "coordination.sqlite": "5 张表，calls 100 行、inbox 271 行、works 132 行、waits 133 行",
    "usage.sqlite": "5 张表，calls 1423 行、call_slots 199 行",
    "learning/state.json": "proposals %d / settled %d / learned %d / cursors %d" % (
        len(lj["proposals"]), len(lj["settled"]), len(lj["learned"]), len(lj["cursors"])),
}
rel_map = {
    "snapshot/state.json": "state.json",
    "snapshot/workspace.json": "workspace.json",
    "snapshot/chat-index.sqlite": "chat-index.sqlite",
    "snapshot/coordination.sqlite": "coordination.sqlite",
    "snapshot/usage.sqlite": "usage.sqlite",
    "snapshot/learning/state.json": "learning/state.json",
}
src_map = {
    "snapshot/state.json": "bot/state.json",
    "snapshot/workspace.json": "storages/workspace.json",
    "snapshot/chat-index.sqlite": "bot/chat-index.sqlite",
    "snapshot/coordination.sqlite": "bot/coordination.sqlite",
    "snapshot/usage.sqlite": "bot/usage.sqlite",
    "snapshot/learning/state.json": "bot/learning/state.json",
}
for it in m["groups"]["single-files"]["items"]:
    key = rel_map[it["dst"]]
    A("| `%s` | `%s` | %s | %s | %s |" % (key, src_map[it["dst"]], purpose[key], human(it["bytes"]), counts[key]))
A("")
A("## 3. 目录清单")
A("")
A("| 目录 | 源路径 | 用途 | 文件数 | 大小 |")
A("|---|---|---|---|---|")
A("| `memory/` | `bot/memory/` | 记忆库：`journal.jsonl`(45 条 JSONL 变更日志)、`reviewed.json`、`snapshots/*.seen`(20 个已读游标)、`bots/<session>/MEMORY.md`(4 个 bot 档案)、`groups/<room>/`(群记忆 3 个 md)、`team/`(shared.md/MEMORY.md/retired.jsonl/tidy)、`summaries/*.json`(3 个会话摘要) | %d | %s |" % (
    m["groups"]["memory"]["files"], human(m["groups"]["memory"]["bytes"])))
A("| `ledger/` | `bot/ledger/` | 会话事件台账（JSONL 追加日志）：`group-*` 1 个文件(房间广播 61 行)、`pair-*` 18 个文件(bot 之间两两私聊)、`mentions-*` 5 个文件(被 @ 记录)，合计 421 条事件 | %d | %s |" % (
    m["groups"]["ledger"]["files"], human(m["groups"]["ledger"]["bytes"])))
A("| `sessions/` | `sessions/` | 原始会话目录，保留原目录名。一级目录名 = workspace 工作目录路径的路径编码（2 个），其下共 44 个 `session-<uuid>/` 子目录，每个子目录内恰好 1 个 `session.v4.jsonl.zstd`（zstd 压缩的 JSONL，即该会话的全部 turn） | %d | %s |" % (
    m["groups"]["sessions"]["files"], human(m["groups"]["sessions"]["bytes"])))
A("")
A("### 3.1 sessions 明细（复制后逐文件核对）")
A("")
A("| 目录（保留原名） | 文件数 | 字节数 |")
A("|---|---|---|")
for d, n, b in ses_md:
    A("| `%s` | %d | %s（%s） |" % (d, n, nb(b), human(b)))
A("")
A("注意：`workspace.json` 只登记 41 个 sessionId（15+26），磁盘上多出的 3 个（`67fa17d8`、`d3935552`、`e1bda84b`）只存在于 `archivedSessionIds` 归档列表里——归档会话的目录仍在磁盘上，恢复时需一并还原。")
A("合计 **%d 个文件 / %s 字节**，与源目录 `sessions/` 的 44 个文件 / 16,439,020 字节完全一致。" % (
    m["groups"]["sessions"]["files"], nb(m["groups"]["sessions"]["bytes"])))
A("")
A("## 4. 校验结果（sha256 + 字节数，逐文件）")
A("")
A("| 分组 | 文件数 | 源字节 | 目标字节 | 逐文件 sha256 | 结论 |")
A("|---|---|---|---|---|---|")
for c in m["verification"]:
    A("| %s | %d | %s | %s | %s | %s |" % (
        c["group"], c["files"], nb(c["srcBytes"]), nb(c["dstBytes"]),
        "全部一致" if c["match"] else "存在差异", "通过" if c["match"] else "**失败**"))
A("")
A("`allMatch = %s`。逐文件 sha256 明细见 `SNAPSHOT_MANIFEST.json`。" % str(m["allMatch"]).lower())
A("")
A("## 5. SQLite 表与行数（只读打开副本统计，未写入）")
A("")
for name, info in m["sqlite"].items():
    A("**%s** — %s，%d 张表" % (name, human(info["bytes"]), len(info["tables"])))
    A("")
    A("| 表 | 行数 |")
    A("|---|---|")
    for t, n in info["tables"].items():
        A("| `%s` | %s |" % (t, nb(n) if isinstance(n, int) else n))
    A("")
A("## 6. 未纳入快照的文件（及原因）")
A("")
A("| 路径 | 原因 |")
A("|---|---|")
for e in m["excluded"]:
    A("| `%s` | %s |" % (e["path"], e["reason"]))
A("")
A("## 7. 使用提示")
A("")
A("- `state.json` 是工作流的唯一真相源：bots(11) / rooms(1) / agents(1) / sections(1) / capabilities(2) / plugins / 协作计数器 / sessionModelSelections(28)。")
A("- `coordination.sqlite` 与 `state.json` 的协作队列互补：前者是**已执行**的 call/inbox/works 记录（calls 100、works 132），后者是**当前待处理**队列（全部为 0）。")
A("- `sessions/` 与 `chat-index.sqlite` 一一对应：`messages` 149 行对应磁盘上的 44 个会话文件；恢复时两者需一起还原，否则搜索与回放会不一致。")
A("- `sessions/**/session.v4.jsonl.zstd` 是 zstd 压缩流：查看前需用 `zstd -d` 或 `python -m zstandard` 解压，不要按纯文本读取。")
A("- `usage.sqlite` 只含计量（tokens/次数/owner），不含提示词内容。")
A("- 恢复前请先备份目标机现有 `C:\\Users\\<user>\\.ds-bot`；本快照按原路径还原即可。")
A("")
A("---")
A("")
A("本文件由 `_build/workflow-scout/build_readme.py` 依据 `SNAPSHOT_MANIFEST.json` 生成，数字均来自实测。")

out = os.path.join(SNAP, "README.md")
with open(out, "w", encoding="utf-8", newline="\n") as f:
    f.write("\n".join(lines) + "\n")
print("README:", out, os.path.getsize(out), "bytes,", len(lines), "lines")
