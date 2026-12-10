# MARKET_001 · 圣诞市集热红酒摊 · 押金与取款机

> Scene ID：`MARKET_001`｜Session：`SESSION_002`｜状态：**active（未结案）**
> 建档：2026-12-11｜依据：`训练记录\2026-12-11_SESSION_002_MARKET_001.md`（只记已发生事实，推断项标「待验证」）

## 基本信息

| 项 | 值 |
|---|---|
| 场景名 | 圣诞市集热红酒摊（Glühweinstand）→ 银行门廊 Geldautomat |
| 时间 | 白天，天冷，市集营业中 |
| 用户角色 | 市集顾客（男性游客，身上无现金） |
| 语言目标 | 付款/取款类生活办事表达；zu + Dativ；可分动词 abheben；情态动词 |
| Scene ID 关联 | 无前序场景记录 |

## 固定空间布局（**不可随意改写**）

1. 热红酒摊位于市集主通道一侧，摊后为柜台，柜台上是热红酒桶与纸杯。
2. 用户买的杯子**留在 Claudia 柜台上**——Pfand 未结算，位置不得改动。
3. 从摊位向前走到**拐角**，拐角外约 **30 米** 是银行网点外墙的**门廊**，Geldautomat 嵌在门廊墙面上。
4. 门廊为人行道凹入式，取款机屏幕朝向街道；不是店内，没有柜台人员。
5. 店门口另有其他摊位与行人经过（Brückner 即在此经过）。

> 以上距离（30 米）、方位（拐角）、位置性质（银行外墙门廊）为已发生设定，后续不得改为「店里」「150 米外」「右转路口」等。

## 物品与设备

| 物件 | 细节 |
|---|---|
| Glühwein | 3,50 € / 杯 |
| Pfand（杯子押金） | 2 € / 杯；还杯退钱 |
| 支付方式 | 摊上**只收现金** |
| Geldautomat | 面板：`Bargeld bis 500 EUR`、`Kartenleser rechts` |
| 屏幕状态（停点） | `Bitte wählen Sie Ihre Sprache [Deutsch] [English]` → `Bitte Karte einführen — Chip nach unten` |
| 安全提示（Brückner 所述） | PIN 三次输错会锁卡 |

## 视觉锚点词

`Glühweinstand` · `Glühwein` · `Becher` · `Pfand` · `Theke` · `Geldautomat` · `Bankfassade` · `Hauseingang / Portal` · `Kartenleser rechts` · `Chip nach unten` · `Bildschirm` · `Quittung`

## 视觉资产

| 项 | 值 |
|---|---|
| asset_id | `bank_geldautomat_street` |
| 内容 | 银行外墙门廊处的 Geldautomat（含屏幕与读卡器） |
| 本地路径 | `诊断截图\scene_bank_geldautomat_street.png`（1728×1296，4:3） |
| 内联 URL | `http://localhost:3210/f/fa5e78bd-112c-4e10-9c7a-c4eafccd2254` |
| 生成 | seedream_5.5，一次通过；submitId `622c8104-75c5-4aff-ad87-50fbb17b97af`，resourceId `28b1d3aa-733c-4366-a2d8-890f6f3d7467` |
| 画布 | projectId `07cc8a22-b9af-405e-a58f-bc0935deaa3f`｜webUrl `https://jimeng.jianying.com/ai-tool/ai-canvas/07cc8a22-b9af-405e-a58f-bc0935deaa3f` |
| 备注 | 带平台水印（左上「AI生成」、右下「即梦AI」） |
| 摊位图 | `场景数据库\已训练场景\2026-12-10_圣诞市集热红酒摊.png`——归属待验证（无对应文字记录） |

## 相关人物

- `CLAUDIA_001` · 摊主（女性）· 全程在摊后，不追随
- `TILL_001` · 帮工（男性）· 在摊上，先垫付 2 €
- `BUERGER_BRUECKNER_001` · 路人（男性）· 仅在取款机前一段出现，已离开

## 已发生事件（按时间顺序）

1. 用户买热红酒，得知 3,50 € + 2 € Pfand，摊上只收现金。
2. 用户身上无现金；Claudia 不肯免押金；Till 先垫 2 €，说明还杯退钱。
3. 用户说「稍等、马上回来」并问「然后我去取款机」怎么说（轮 1，🔴）。
4. 走到银行门廊取款机前，机器不熟，向路过的人求助（轮 2，🟡）。
5. Brückner 停下，声明十分钟后火车开走，只给三分钟。
6. 用户说「只要两分钟」，问「这里现金怎么取」（轮 3，🟡）。
7. Brückner 留下操作提示（插卡、芯片朝下、PIN 别错三次）后离开；用户没来得及道谢。
8. 停点：用户独自站在机器前，屏幕停在语言选择。

> 事件 ID：Director 侧记为 `EVENT_001` / `EVENT_002`，与本档案第 1–3 条 / 第 4–7 条对应关系**待 Orchestrator 确认**。

## 用户曾采取的行动

- 主动说明「马上回来」，争取离开摊位的时间。
- 在陌生人面前承认自己不会操作机器并求助（语用层面成立：用 Entschuldigung 类开场，轮 3 已改善）。
- 对第三方承诺「两分钟」——承诺与机器实际操作步骤之间存在现实冲突（待验证：是否被追问）。

## 态度与关系变化

| 人物 | 初始 | 当前 |
|---|---|---|
| Claudia | 中性，按规矩办事 | 允许离开，但杯子留在柜台上（隐含约束） |
| Till | 友善，主动帮忙 | 已垫 2 €，形成「还杯退钱」的债务关系 |
| Brückner | 陌生人，赶时间 | 已离开，未见回应道谢——**未完成的社交收尾** |

## 未解决问题

- **Pfand 2 € 未结算**：杯子在 Claudia 柜台上，钱还在 Till 手上/账上。
- **取款未完成**：语言未选、卡未插、金额未定、Quittung 未答。
- **Brückner 未道谢**：可作为后续「再遇同一路人」的迁移测试素材。

## 下次可续的剧情

1. 机器前：选语言 → 插卡 → 金额 → Quittung，要求一句话内给两个信息。
2. 回摊上：还杯退 Pfand，可引出 Perfekt（`Ich habe den Becher zurückgebracht.`）与 weil。
3. 若需迁移测试：换到面包店/邮局测 `zu + Dativ`，或换到机场/快递测 `abholen`。
