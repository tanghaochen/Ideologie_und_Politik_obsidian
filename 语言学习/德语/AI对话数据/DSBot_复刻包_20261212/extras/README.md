# extras/ — DS Bot 补充快照（可选包）

本目录是复刻包的可选补充部分：把 `t2` 快照（`snapshot/`）**未纳入的剩余真实运行数据**补齐。
数据全部来自源机 `C:\Users\17741\.ds-bot`（**只读**：未写入、未启停 DS Bot），逐文件原样复制并做 sha256 双向比对。

**边界声明**

- 未复制 `.credentials.yaml`（源根目录 289B 的凭据文件）——硬约束，恢复时凭据需自行配置。
- 未包含任何明文 API 密钥 / 令牌 / 凭据字符串（见 §7 扫描结果）。
- 未读取或改写 `state.json`，未启停 DS Bot。

---

## 1. 目录总表

| 目录 | 源路径 | 文件数 | 字节 | 用途 |
| --- | --- | --- | --- | --- |
| `extras/attachments/` | `S\attachments\`（整棵） | 69 | 88,556,370 | 历史对话里粘贴/上传的附件对象：60 张 PNG、5 张 JPEG、4 份粘贴文本 |
| `extras/bot/` | `S\bot\logs\`、`S\bot\side\`、`S\bot\segment-notes\` + `plugin-catalog-cache.json`、`telemetry.json` | 5 | 15,505 | 运行诊断、侧信道小文件、会话便签、插件目录缓存、遥测快照 |
| `extras/storages/` | `S\storages\`（除 `workspace.json`） | 44 | 418,755 | 每个会话的项目缓存（`session_projcache/sessions/*.json`） |
| `extras/llm-deepseek/` | `S\llm-deepseek\`（整棵） | 1 | 28,765 | DeepSeek 渠道的文件引用登记（`files-v3.json`） |
| **数据文件合计** | — | **119** | **89,019,395** | — |

另有两个说明/索引文件（不计入上表）：

| 文件 | 字节 | 说明 |
| --- | --- | --- |
| `extras/attachments/MANIFEST.json` | 20,125 | 附件逐文件 index（path/size/sha256/kind）+ 按类型/按目录汇总 + 重复内容分组 |
| `extras/README.md` | 本文件 | 目录说明与校验结论 |

---

## 2. `attachments/` — 附件对象库（88.5MB，本包最大目录）

**结构**（保留源目录层级）：

```
attachments/
└─ v1/
   ├─ file-objects/<2位前缀>/<sha256>          2 文件   87,522B
   ├─ files/<2位前缀>/<sha256>/<原始文件名>     2 文件   87,522B
   ├─ objects/<2位前缀>/<sha256>              65 文件  88,381,326B
   └─ tmp/                                    0 文件（源中即空）
```

**内容寻址、无扩展名**：`objects/` 与 `file-objects/` 下的文件名就是内容 sha256（64 位十六进制），**没有扩展名**，类型只能靠文件头魔数（file signature）判定。`files/` 下则是同一对象 + 人类可读的原文件名（目录名仍是 sha256）。

**按类型汇总**（以 file signature 为主，扩展名仅用于 text 细分）：

| 类型 | 文件数 | 字节 |
| --- | --- | --- |
| `image/png` | 60 | 86,908,271 |
| `image/jpeg` | 5 | 1,473,055 |
| `text/plain`（粘贴文本） | 4 | 175,044 |
| 合计 | 69 | 88,556,370 |

- 未发现音频/视频对象：语音播报产物不落在 `attachments/`（语音栈见包的 `voice-stack/` 与 `05`/`06` 文档）。
- **去重后唯一内容 67 份**：有 2 组重复，为 `file-objects/<sha>` 与其 `files/<sha>/<原名>.txt` 同内容（`Pasted text (19671 characters).txt` 47,638B、`Pasted text (18609 characters).txt` 39,884B）。分组明细见 `MANIFEST.json → duplicateGroups`。

**恢复方式**：把 `extras/attachments/v1` 整个复制到 `~/.ds-bot/attachments/v1` 即完成还原；文件名即哈希，**不需要也不能改名**。注意 `files/` 下的原始文件名含空格与括号，脚本复制时请整体作为路径字符串处理。

`MANIFEST.json`（20,125B，sha256 `5d07354bc93d445759a7446530bea6f1a48299b7d6d7ec674e3417b78f176bab`）字段：`files[]`（`path` 相对路径、`size`、`sha256`、`kind`、`sha256Match`）、`byKind`、`byDir`、`duplicateGroups`、`uniqueContent`、`totalBytes`。

---

## 3. `bot/` — 运行诊断与边角小文件

| 文件 | 字节 | 内容要点 |
| --- | --- | --- |
| `bot/logs/diagnostics.jsonl` | 1,378 | 6 行 JSONL；全部为 `level=error` + `code=AUTH` + `status=401`，首条 2026-12-10，可用于复现"首次运行未配密钥"的排障路径 |
| `bot/telemetry.json` | 4,365 | 遥测状态：`version / noticeAccepted / noticeVersion / usage / errors / dshSessionLog / anonId / daily` 等 |
| `bot/plugin-catalog-cache.json` | 3,058 | 插件目录的本地缓存（离线可用性依赖它） |
| `bot/side/session-45ab9d76-….json` | 2 | 内容 `[]`，侧信道占位文件 |
| `bot/segment-notes/session-45ab9d76-….md` | 6,702 | 该会话的分段笔记（唯一一份） |

**关于"解密"**：以上 JSON 均为**明文原文**，本次**原样复制、未做任何解密/改写/格式化**；源目录中不存在 `.enc` 一类加密文件（已全盘核查）。

---

## 4. `storages/` — 会话项目缓存

- 实收 **44 个** `session_projcache/sessions/session-<uuid>.json`，合计 **418,755B**（源 `storages\` 共 45 文件 423,276B）。
- **未重复** `workspace.json`（4,521B）：该文件已由 `t2` 收在 `snapshot/workspace.json`，此处不再复制一份，避免恢复时两份不同步。
- 用途：会话 ↔ 工作目录/项目的对应缓存；删掉后会话仍可打开，但项目标识需重新推断。
- 恢复：整目录复制回 `~/.ds-bot/storages/session_projcache/sessions/`。

---

## 5. `llm-deepseek/` — 渠道文件引用

- `llm-deepseek/files-v3.json`（28,765B，sha256 `fb4ba619…`）：顶层 `{ formatVersion, records }`，记录 DeepSeek 渠道上传/引用过的文件句柄（与 `attachments/v1` 的对象互相印证）。
- 原样复制，未改写。

---

## 6. 未纳入的内容与原因

| 项 | 源规模 | 处理与原因 |
| --- | --- | --- |
| `cache\` | 48 文件 / 14,056,067B | **未纳入**。模型响应/内存缓存，可重建（清空后自动再生成），进包只增加体积与噪声，对"复刻行为"无贡献。 |
| `scripts\` | — | **不存在**。任务描述提到"`scripts/` 空目录"，实测 `C:\Users\17741\.ds-bot\scripts` 不存在（`os.path.isdir` 为 False），无内容可复制，故不产生空壳目录。 |
| `bot\side\`、`bot\segment-notes\` | 2B、6,702B | 任务描述称"空目录"，但**实测非空**（`[]` 与 6,702B 会话便签）。为不丢真实数据，**已改判为纳入** `extras/bot/`，未按空目录跳过。 |
| `bot\state.json`、三个 `*.sqlite`、`state.lock`、`*-wal`/`*-shm` | 6.8MB | **未重复**：已由 `t2` 全量收进 `snapshot/`（含 sqlite 与其 wal/shm 现状说明）。 |
| `attachments\v1\tmp\` | 0 文件 | 源中即空目录，不建空壳（无内容可恢复）。 |
| `.credentials.yaml` | 289B | **硬约束：绝不复制**。恢复时需自行填写 API 密钥。 |

---

## 7. 校验结果（逐条可复现）

| 校验项 | 结果 |
| --- | --- |
| 目录对照 `attachments` | 源 69 / 包 69 文件；88,556,370 / 88,556,370 字节 → **PASS** |
| 目录对照 `bot` | 源 5 / 包 5 文件；15,505 / 15,505 字节 → **PASS** |
| 目录对照 `storages`（除 workspace.json） | 源 44 / 包 44 文件；418,755 / 418,755 字节 → **PASS** |
| 目录对照 `llm-deepseek` | 源 1 / 包 1 文件；28,765 / 28,765 字节 → **PASS** |
| MANIFEST 全量复核 | 69/69 条与磁盘实测 sha256、size 一致，`mismatch=[]` → **PASS** |
| 复制完整性 | 每个文件复制后对源与目标各算一次 sha256 比对，120 个目标文件 `shaMatch=true` → **PASS** |
| 凭据/密钥扫描 | 扫 extras 下 120 个文件：未发现 `.credentials.yaml` 等凭据文件，未命中任何明文 API 密钥/令牌/凭据字符串 → **PASS** |
| 全包禁带文件检查 | `basename ∈ {.credentials.yaml, .credentials.yml, credentials.yaml}` 命中 0 → **PASS** |

原始报告（含每文件 sha256）：`_build/workflow-scout/extras_build_report.json`；复现脚本：`_build/workflow-scout/build_extras.py`。

---

## 8. 使用建议

1. **extras 是可选补充包**：`restore/restore.py` 只从 `snapshot/` 取数（其中 storages 仅还原 `snapshot/workspace.json`），**默认不恢复 extras**；需要时手动 `copy extras\<dir>\* → %USERPROFILE%\.ds-bot\<dir>\`。
2. **只想复刻"能对话、能派工"的最小集合**：用 `snapshot/` + `workflow/` + `prompts/` + `bots/` 即可，extras 可整目录剔除（体积立减约 88.5MB）。
3. **想连历史图片/粘贴文本一起复刻**：复制 `extras/attachments/v1` 到 `~/.ds-bot/attachments/v1`；随后用 `MANIFEST.json` 校验（脚本里逐条比对 sha256 即可）。
4. 若目标机磁盘紧张：先只带 `MANIFEST.json`（20KB 的清单），需要某张图时再按 sha256 从源机单独取。
