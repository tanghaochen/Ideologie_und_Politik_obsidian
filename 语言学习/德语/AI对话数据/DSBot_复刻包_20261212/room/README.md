# room.json 字段说明

本目录来自 `state.json` 的 `rooms["session-974ad6a6-0b22-40b1-9eb7-55ec21e300f5"]`，房间名「德语沉浸式情景训练」。
导出时把原 `log` 数组抽出为 `room-log.md`，并在原位置记为 `logCount` / `logSeq`；其余字段原样保留。

| 字段 | 含义 |
| --- | --- |
| `id` | 房间（群）在 DS Bot 中的唯一 id |
| `name` | 房间显示名 |
| `named` | 是否已命名 |
| `sectionId` | 所属分组 id（对应 state.json 的 sections 项） |
| `members` | 成员 Bot id 列表（10 个） |
| `admin` | 管理员 Bot id |
| `mode` | 房间调度模式（本房间为 `admin`，即管理员优先/由管理员派工） |
| `notice` | 房间公告原文，逐字见 `room-notice.md` |
| `createdAt` | 创建时间（毫秒时间戳） |
| `createdBy` | 创建者 Bot id |
| `workDir` | 房间共享工作目录（与各 Bot 的 workDir 一致） |
| `parts` | 上下文分段记录（sessionId/endedAt/tokens/fallback） |
| `sessionId` | 房间当前会话 id |
| `seq` | 房间事件序号水位（本包同时记为 logSeq） |
| `seen` | 各 Bot 已读到的序号（botId → seq），用于增量投递 |
| `sessions` | 各 Bot 在房间内对应的群会话 id（botId → sessionId） |
| `tasks` | 房间任务表（本快照为空） |
| `permission` | 房间默认权限档 |
| `logCount` | 导出时 log 数组长度（37） |
| `logSeq` | 同 `seq`，即日志/事件序号水位（44） |

## room-log.md 格式

- 每条一个 `## #n · seq N · 时间 · 发送者` 标题；有 `kind` 时追加 `kind=`（如 `done` / `stopped`），并附原始毫秒时间戳 `ts`。
- 标题下为正文原文；正文本身含 Markdown 标题或代码围栏时，用四反引号围栏原样包裹，避免破坏文档结构。
- 正文为空的事件（`done` / `stopped`）标注「_（无正文，kind=…）_」，不补写内容。
- 日志共 37 条，`seq` 1–44 中存在缺号：3、12、27、31、32、37、42。缺号属源数据状态，不补造、不重排。

## room-notice.md

房间公告 `notice` 的原始 UTF-8 字节，无标题、无换行增删；sha256 见 `../prompts/INDEX.md`。
