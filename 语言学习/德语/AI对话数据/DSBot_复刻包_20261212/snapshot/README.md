# DS Bot 数据快照（snapshot/）

> **本快照不含 `.credentials.yaml`，不含任何 API key / 令牌 / 凭据。**
> 生成方式：`python` 只读打开 `C:\Users\17741\.ds-bot` 下的文件，原样字节复制；未修改、未删除、未写入源目录。
> 生成时间：2026-12-12T12:37:18+0800　|　源根：`C:\Users\17741\.ds-bot`　|　校验：逐文件 sha256 + 字节数，结果见第 4 节。

## 1. 目录结构

```
snapshot/
├── state.json                     DS Bot 全部工作流状态（111 KB，唯一真相源）
├── workspace.json                 workspace 表（2 个 workspace 的路径与会话归属）
├── chat-index.sqlite              聊天全文索引（FTS5）
├── coordination.sqlite            bot 间协作队列执行库
├── usage.sqlite                   用量/计费记录
├── SNAPSHOT_MANIFEST.json         逐文件清单（路径/字节/sha256）+ 校验结果
├── learning/state.json            技能学习提案状态机
├── memory/                        记忆库（journal / reviewed / snapshots / bots / groups / team / summaries）
├── ledger/                        会话事件台账（24 个 jsonl）
└── sessions/                      原始会话目录（2 个目录、44 个文件、约 16 MB）
```

## 2. 单文件清单

| 文件 | 源路径 | 用途 | 大小 | 条目数 |
|---|---|---|---|---|
| `state.json` | `bot/state.json` | DS Bot 全量工作流状态：bots/rooms/agents/sections/capabilities/plugins/各类协作计数器/模型选择/偏好 | 108.7 KB | 1 JSON 对象，37 个顶层键 |
| `workspace.json` | `storages/workspace.json` | workspace 表：2 个 workspace 的 path、title、sessionIds、创建/更新时间 | 4.4 KB | 2 workspaces / 26/15 sessions / 22 archived |
| `chat-index.sqlite` | `bot/chat-index.sqlite` | 聊天全文索引（messages/lines/tool_* 表，供搜索与回放） | 4.20 MB | 15 张表，messages 149 行、tool_calls 388 行 |
| `coordination.sqlite` | `bot/coordination.sqlite` | 协作执行库：calls/inbox/waits/works/ready，bot 间派工的真实执行记录 | 1.66 MB | 5 张表，calls 100 行、inbox 271 行、works 132 行、waits 133 行 |
| `usage.sqlite` | `bot/usage.sqlite` | 用量库：calls/call_slots/kinds/owners/marks，按模型与会话计量 | 504.0 KB | 5 张表，calls 1423 行、call_slots 199 行 |
| `learning/state.json` | `bot/learning/state.json` | 技能学习状态机：pending/proposals/settled/learned/cursors/lastRun | 13.5 KB | proposals 1 / settled 2 / learned 2 / cursors 3 |

## 3. 目录清单

| 目录 | 源路径 | 用途 | 文件数 | 大小 |
|---|---|---|---|---|
| `memory/` | `bot/memory/` | 记忆库：`journal.jsonl`(45 条 JSONL 变更日志)、`reviewed.json`、`snapshots/*.seen`(20 个已读游标)、`bots/<session>/MEMORY.md`(4 个 bot 档案)、`groups/<room>/`(群记忆 3 个 md)、`team/`(shared.md/MEMORY.md/retired.jsonl/tidy)、`summaries/*.json`(3 个会话摘要) | 43 | 50.2 KB |
| `ledger/` | `bot/ledger/` | 会话事件台账（JSONL 追加日志）：`group-*` 1 个文件(房间广播 61 行)、`pair-*` 18 个文件(bot 之间两两私聊)、`mentions-*` 5 个文件(被 @ 记录)，合计 421 条事件 | 24 | 297.6 KB |
| `sessions/` | `sessions/` | 原始会话目录，保留原目录名。一级目录名 = workspace 工作目录路径的路径编码（2 个），其下共 44 个 `session-<uuid>/` 子目录，每个子目录内恰好 1 个 `session.v4.jsonl.zstd`（zstd 压缩的 JSONL，即该会话的全部 turn） | 44 | 15.68 MB |

### 3.1 sessions 明细（复制后逐文件核对）

| 目录（保留原名） | 文件数 | 字节数 |
|---|---|---|
| `--C-Users-17741-DS~0020Bot--` | 15 | 1,189,920（1.13 MB） |
| `--E-obsidianData-obsidianNote-master-obsidianNote-master-~653F~6CBB~601D~60F3~6587~5316~6210~957F-~8BED~8A00~5B66~4E60-~5FB7~8BED-AI~5BF9~8BDD~6570~636E--` | 29 | 15,249,100（14.54 MB） |

注意：`workspace.json` 只登记 41 个 sessionId（15+26），磁盘上多出的 3 个（`67fa17d8`、`d3935552`、`e1bda84b`）只存在于 `archivedSessionIds` 归档列表里——归档会话的目录仍在磁盘上，恢复时需一并还原。
合计 **44 个文件 / 16,439,020 字节**，与源目录 `sessions/` 的 44 个文件 / 16,439,020 字节完全一致。

## 4. 校验结果（sha256 + 字节数，逐文件）

| 分组 | 文件数 | 源字节 | 目标字节 | 逐文件 sha256 | 结论 |
|---|---|---|---|---|---|
| single-files | 6 | 6,781,645 | 6,781,645 | 全部一致 | 通过 |
| memory | 43 | 51,428 | 51,428 | 全部一致 | 通过 |
| ledger | 24 | 304,766 | 304,766 | 全部一致 | 通过 |
| sessions | 44 | 16,439,020 | 16,439,020 | 全部一致 | 通过 |

`allMatch = true`。逐文件 sha256 明细见 `SNAPSHOT_MANIFEST.json`。

## 5. SQLite 表与行数（只读打开副本统计，未写入）

**chat-index.sqlite** — 4.20 MB，15 张表

| 表 | 行数 |
|---|---|
| `lines` | 149 |
| `lines_config` | 1 |
| `lines_data` | 116 |
| `lines_docsize` | 149 |
| `lines_idx` | 114 |
| `marks` | 18 |
| `messages` | 149 |
| `tool_calls` | 388 |
| `tool_lines` | 386 |
| `tool_lines_config` | 1 |
| `tool_lines_data` | 591 |
| `tool_lines_docsize` | 386 |
| `tool_lines_idx` | 586 |
| `tool_marks` | 18 |
| `tool_outputs` | 386 |

**coordination.sqlite** — 1.66 MB，5 张表

| 表 | 行数 |
|---|---|
| `calls` | 100 |
| `inbox` | 271 |
| `ready` | 0 |
| `waits` | 133 |
| `works` | 132 |

**usage.sqlite** — 504.0 KB，5 张表

| 表 | 行数 |
|---|---|
| `call_slots` | 199 |
| `calls` | 1,423 |
| `kinds` | 14 |
| `marks` | 42 |
| `owners` | 43 |

## 6. 未纳入快照的文件（及原因）

| 路径 | 原因 |
|---|---|
| `.credentials.yaml` | 凭据文件，硬性禁止复制（仅确认存在，未打开、未计算内容哈希） |
| `usage.sqlite-wal / usage.sqlite-shm` | WAL 为 0 字节，无未落盘事务；-shm 为瞬态索引，均不复制 |
| `profiles/` | DS Bot 安装目录（含 node_modules 与本地 link），不属于运行数据，由恢复脚本重建 |
| `attachments/, cache/, llm-deepseek/, bot/logs/, bot/telemetry.json, bot/plugin-catalog-cache.json, bot/side/, bot/segment-notes/` | 附件缓存/日志/遥测，非工作流状态，不在本任务快照范围 |

## 7. 使用提示

- `state.json` 是工作流的唯一真相源：bots(11) / rooms(1) / agents(1) / sections(1) / capabilities(2) / plugins / 协作计数器 / sessionModelSelections(28)。
- `coordination.sqlite` 与 `state.json` 的协作队列互补：前者是**已执行**的 call/inbox/works 记录（calls 100、works 132），后者是**当前待处理**队列（全部为 0）。
- `sessions/` 与 `chat-index.sqlite` 一一对应：`messages` 149 行对应磁盘上的 44 个会话文件；恢复时两者需一起还原，否则搜索与回放会不一致。
- `sessions/**/session.v4.jsonl.zstd` 是 zstd 压缩流：查看前需用 `zstd -d` 或 `python -m zstandard` 解压，不要按纯文本读取。
- `usage.sqlite` 只含计量（tokens/次数/owner），不含提示词内容。
- 恢复前请先备份目标机现有 `C:\Users\<user>\.ds-bot`；本快照按原路径还原即可。

---

本文件由 `_build/workflow-scout/build_readme.py` 依据 `SNAPSHOT_MANIFEST.json` 生成，数字均来自实测。
