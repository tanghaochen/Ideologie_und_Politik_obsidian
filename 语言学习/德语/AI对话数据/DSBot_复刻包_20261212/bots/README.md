# bots/ 目录说明

本目录是 DS Bot 的 11 个 Agent 助手（Bot）配置快照，源自 `C:\Users\17741\.ds-bot\bot\state.json` 的 `bots` 字典（只读，一次性读入）。

## 目录结构

```
bots/
├── index.json                 # 11 条概览（本文件下方字段说明）
├── README.md                  # 本说明
├── 01_Supervisor/
│   ├── config.json            # 该 Bot 全部字段（instructions 换成 instructionsFile 指针）
│   └── instructions.md        # 系统指令原文逐字；首行为本包添加的 `# 名称` 标题
├── 02_训练规划/ ...
└── 11_Supervisor_copy/
```

目录名为 `<两位序号>_<安全化名称>`：序号按 state.json 中 `bots` 的原始顺序；名称中的空格与特殊字符替换为 `_`（中文保留）。

## index.json 字段

| 字段 | 含义 |
| --- | --- |
| `id` | Bot id（`session-<uuid>`），也是 state.json `bots` 的键 |
| `name` | 显示名 |
| `role` | 角色一行描述 |
| `model` | 配置的模型 id |
| `appliedModel` | 实际生效模型 id |
| `effort` | 思考档位（low/high/max…） |
| `permission` | 权限档；未设置时为 null（继承默认） |
| `workDir` | 工作目录 |
| `capabilities` | 已挂载技能（capability）名数组 |
| `packs` | 已挂载能力包数组 |
| `sessionId` | 当前会话 id；未设置时为 null |
| `mentionNames` | @ 别名数组（含 until 过期时间）；无则 null |
| `extraDirs` | 额外可访问目录；无则 null |
| `agentPresetDefault` | 是否为默认 Agent 预设（仅 Supervisor 为 true） |
| `mainBot` | 是否为 DS Bot 主 Bot（依据 state.json `mainBotIds`） |
| `roomMember` | 是否为房间成员（依据 `rooms[<房间>].members`） |
| `instructionsChars` | instructions 原文的 Unicode 码点数 |

## config.json 与原记录的差异

只做一处替换：`instructions` 字段改为 `instructionsFile`（值为 `instructions.md`），其余字段与 state.json 完全一致，未增删、未改写、未补默认值。

## 字段出现情况（原记录里哪些 Bot 带该字段）

| 字段 | 出现的 Bot |
| --- | --- |
| `agentPreset` | 视觉导演 |
| `agentPresetDefault` | Supervisor |
| `appliedEffort` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `appliedModel` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `avatar` | Supervisor、Supervisor copy |
| `capabilities` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `color` | Supervisor、Supervisor copy |
| `computer` | Supervisor、记忆管理、语音导演、视觉导演 |
| `createdAt` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `createdBy` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `effort` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `extraDirs` | Supervisor、整合者、Supervisor copy |
| `id` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `mentionNames` | Supervisor |
| `model` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `name` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `packs` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `permission` | Supervisor、视觉导演、整合者 |
| `role` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `sectionId` | 训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者 |
| `segments` | Supervisor、整合者、Supervisor copy |
| `sessionId` | Supervisor、整合者、Supervisor copy |
| `workDir` | Supervisor、训练规划、剧情导演、人物管理、旁白、德语指导、记忆管理、语音导演、视觉导演、整合者、Supervisor copy |
| `instructions` | 全部 11 个 Bot（导出为 instructions.md） |

## 校验口径

- instructions.md = `# <名称>` + 空行 + instructions 原文 + 结尾换行；原文部分逐字保留，`prompts/INDEX.md` 里的字符数与 sha256 均按原文（不含标题行）计算。
- 全部文件 UTF-8（无 BOM）、LF 换行、JSON 缩进 2。
- 校验脚本：`_build/extractor/verify_t1.py`，报告：`_build/extractor/verify_report.json`。
