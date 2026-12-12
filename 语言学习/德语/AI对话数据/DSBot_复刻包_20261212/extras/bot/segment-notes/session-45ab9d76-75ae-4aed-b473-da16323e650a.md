## Goals
- 用户想搭建一套「德语沉浸式随机情景互动训练系统」：把 19671 字符的系统提示词（德语情景训练）落地成 Bot 团队，让学习者以 B1—B2 主动输出为目标在随机场景里练德语。
- 用户明确要**多角色**，纠正过我："我给你的提示词是创建多位角色，为什么只创建了一个角色？"
- 场景人物方案用户选定："3 个演员 Bot，按场景换人物"。
- 最新指令："设置权限为不用批改，全部权限允许"。

## Constraints and preferences
- 用简体中文对话。
- 用户要求真正创建多个独立 Bot，不要用单个 AI 内部角色扮演模拟（已从用户纠正中得出）。
- 系统提示词原文要求（已落成 Bot 指令）："学习者是主角"；场景随机、禁止固定套路、不预先公布剧情；"不许先问学习者想练什么"；批改优先但"小错一句话"；数据只读写 `AI对话数据` 目录；"工具调用失败不得声称已保存"；不得编造工具调用结果。
- 用户偏好：权限要"全部允许"、不想再弹批准卡。
- 只有用户能改权限预设、删除 Bot、指定 Main Bot；我不能替自己或团队提权。

## Progress
- Done: 把 `00_系统提示词.md`（47638 字节，复制自附件 `Pasted text (19671 characters).txt`）写入 `E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\00_系统提示词.md`（需 danger-full-access 才成功，首次 Copy-Item 报"访问被拒绝"）。
- Done: 原「德语教练」改名 **导演**（角色：总协调者·场景导演，工作目录 = 上述 AI对话数据 目录，section「德语沉浸训练」），指令含每轮调度流程（派活给批改指导者/演员/旁白/提醒者后组装一条带【角色】的回复）。
- Done: 建 **旁白**（环境与动作叙述）、**提醒者**（中文提示与生活常识）、**批改指导者**（德语纠错与评分）、**演员甲/乙/丙**（场景人物演员），均在 section「德语沉浸训练」。
- Done: 建群 **「德语情景训练营」**，成员：Chief、旁白、提醒者、批改指导者、演员甲、演员乙、演员丙、导演；admin = 导演；mode = admin（普通消息先给管理员）；已有 notice。
- In progress: 等用户在群里说第一句，验证训练流程第一次运行是否正确。
- Blocked: 权限预设只能用户自己在 UI 改，我无法代改。

## Decisions
- 采用「4 个固定角色 Bot + 3 个演员 + 1 个群」架构，而不是单 Bot 模拟：因为 DS Bot 支持多 Bot，用户明确要求多角色。
- 演员 Bot 不按场景改名（只有 Main Bot 能改别的 Bot，导演不是 Main Bot），改为人物身份在台词里用【身份 姓名】标注；用户已接受该选项。
- 群用 admin 模式：用户发言先到导演，导演内部派活、收回结果后合成一条可见回复，避免成员各自刷屏。
- 文件记录只由导演统一写入，其他 Bot 不写文件（已写进群 notice）。
- 拒绝/未采用：每个场景临时新建人物 Bot（会造成 Bot 堆积，且只有用户能删）。

## Facts to keep
- 群名：`德语情景训练营`；admin：`导演`；section：`德语沉浸训练`。
- Bot 名单：`导演`、`旁白`、`提醒者`、`批改指导者`、`演员甲`、`演员乙`、`演员丙`（我 = `Chief`，Main Bot，模型 `deepseek-official/deepseek-flash`，思考档位可选 off/low/high/max，默认 high）。
- 我的当前文件策略：workspace-write，工作目录 `C:\Users\17741\DS Bot`；向 `E:\` 写入曾被拒，需 danger-full-access。
- 数据目录：`E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据`，已存在子目录：`角色数据库`、`场景数据库`、`语法错题`、`句子连接训练`、`词汇与表达`、`训练记录`、`覆盖率与复习计划`，及 `00_总索引与学习档案.md`（0 场景训练、0 错题，初始化于 2026-12-10）。
- 提示词关键评分维度：意思与任务 2.0、语法 3.0、词汇搭配 2.0、句子组织 1.5、自然度 1.5（合计 10）。
- 提示词中的即梦生图流程（真实本地命令）：`dreamina-canvas canvas current --format json`、`dreamina-canvas node create image --project-id <PID> --mode t2i --model seedream_5.5 --ratio 4:3 --resolution 1.5K --count 1 --prompt '...' --title '...' --run --non-interactive --format json`、`dreamina-canvas operation wait '<submitId>' --project-id <PID> --format json`、`dreamina-canvas resource download '<resourceId>' --project-id <PID> --output '<绝对路径>.png' --format json`；`--model` 优先级 seedream_5.5 > seedream_5.0_pro > 4.7/4.5 > seedream_5.0_lite。
- 模型目录：`deepseek-official/deepseek-flash`（读图）、`deepseek-official/deepseek-v4-pro`、`local-claude-code/default`、`local-codex-cli/default`。
- 权限 UI 路径：Settings → Team → Bots → 选 Bot → 权限预设；Settings → General 改新建 Bot 默认预设。

## Open threads
- 待用户回答：我说的"你说的'不用批改'我理解成'不用批准/审批弹窗'。如果你指的是训练里干脆不要纠错环节，那是另一回事，说一声我就把批改指导者从流程里摘掉。"该问题尚未回应。
- 待用户操作：自行在各 Bot 设置里把权限预设调到最宽松档。
- 待验证：用户在群里发第一句后，导演的多 Bot 调度是否正常出结果。
- 我承诺过："你先在群里说第一句，我看看第一次跑得对不对。"

## Next step
- 等用户回应"不用批改"的澄清；若确认是"不要纠错环节"，则更新 `导演` 指令与群 notice，把批改指导者从每轮流程中摘除（并决定是否将其移出群）。

## Where to look
- 原始系统提示词全文：`E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\00_系统提示词.md`（含"系统最高原则""评分体系""即梦生图本地调用流程""首次启动指令"）。
- 附件原文件：`C:\Users\17741\.ds-bot\attachments\v1\files\91\9199393db7622e77e876f9e25f9b639e27ee2157590a64764af3f79afdca9e0d\Pasted text (19671 characters).txt`。
- 学习档案与目录说明：`00_总索引与学习档案.md`（含"训练覆盖率""语法覆盖（主动使用，非「学过」）"表）。
- 用户纠正原话："我给你的提示词是创建多位角色，为什么只创建了一个角色？"
- 权限被拒错误原文：`Copy-Item : 对路径"E:\...\00_系统提示词.md"的访问被拒绝`（`UnauthorizedAccessException`）。