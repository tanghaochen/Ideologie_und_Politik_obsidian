# 观察者模式（Observer Mode）· 实现规范

## 用途
对话进行中，学习者对**某个具体事物/知识点**产生兴趣时，暂停剧情，生成一张「纯德语密集标注」的讲解图 + 德语讲解，讲完回到原场景，剧情、记忆、场景状态**完全不受影响**。

## 触发（任一即进入）
`观察：…` / `仔细看看…` / `详细讲讲…` / `这是什么…` / `观察者模式` / 明确说想看某物细节。

## 流程（必须按序，5 步）
1. **暂停标记**：回复里标注「观察者模式 · 已暂停剧情」，不得切换 scene、不得写盘（不写训练记录/概览/索引）。
2. **取图**（二选一）：
   - 主体在当前场景图里可见 → 直接用 `场景图片\成品\` 里的当前 `*_annotated.png` 或 `场景图片\底图\` 的干净底图放大裁切；若要把裁切结果做成新的标注成品，先把裁切底图存为 `场景图片\底图\OBS_<主题>_<序号>.png`，再走下面同一条发布流程。
   - 不可见（剖面/内部/历史/流程/虚构知识点）→ 调 `gen_scene.ps1` 生成干净底图（**无任何文字、无底板**），尺寸 16:9、1.5K。脚本把底图存到 `场景图片\底图\OBS_<主题>_<序号>.png`，识别网格存到 `_work\`。
3. **写标注 JSON**（纯德语，25–35 组；每个 label 带像素锚点 anchor）：写入 `场景图片\_work\OBS_<主题>_<序号>_blocks.json`（临时文件）。
   - 面包类：组成（Kruste/Krume/Mehl/Wasser/Salz/Hefe/Sauerteig…）+ 做法步骤（kneten/gehen lassen/backen…）
   - 取款机：每步操作（Karte einstecken/PIN eingeben/Betrag wählen/Geld entnehmen/Quittung…）+ 部件（Tastatur/Kartenleser/Ausgabefach…）
   - 砖/建筑：年代/材料/砌法/风格/构件/历史事件关键词
   - 知识点：术语 + 结构（如 Verb-zweit-Stellung、Konjunktiv II）+ 短例
4. **渲染与发布**：`python label_scene.py --key OBS_<主题>_<序号>`。默认读取 `底图\OBS_<主题>_<序号>.png` 和 `_work\OBS_<主题>_<序号>_blocks.json`，成品写到 `场景图片\成品\OBS_<主题>_<序号>_annotated.png`；成功后自动删除本次 blocks JSON、网格与临时渲染文件，`_work` 空后自动移除。回复里引用的必须是 `成品\` 里的真实绝对路径。
5. **回复格式**（严格）：
   - 第 1 行：`![观察](<输出图的绝对路径>)`
   - 第 2 行：`观察者 · <主题>（已暂停剧情）`
   - 主体：德语讲解（≤6 短句或≤8 条）；**建筑/课堂知识点**允许德语 + 中文各一段；**图内永远纯德语**
   - 末行：`回到场景：<一句提示，回到原对话>`

## 命令模板
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File "E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\场景数据库\tools\gen_scene.ps1" -Prompt "<英文/德文写实描述，禁止文字>" -Key "OBS_<主题>_<序号>" -Title "观察者-<主题>"
```
```powershell
# 在 E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据 下运行；PY 为可用 Pillow 的 Python
& $PY "场景数据库\tools\label_scene.py" --key "OBS_<主题>_<序号>"
# 底图默认：场景数据库\场景图片\底图\OBS_<主题>_<序号>.png
# spec 默认：场景数据库\场景图片\_work\OBS_<主题>_<序号>_blocks.json
# 成品固定：场景数据库\场景图片\成品\OBS_<主题>_<序号>_annotated.png（成功后自动清理本次临时文件）
```

## blocks JSON 示例（观察者：面包）
```json
{"labels":[
 {"text":"die Kruste","anchor":[960,420]},
 {"text":"die Krume","anchor":[940,520]},
 {"text":"das Mehl","anchor":[300,860]},
 {"text":"das Wasser","anchor":[520,860]},
 {"text":"das Salz","anchor":[700,860]},
 {"text":"die Hefe","anchor":[420,700]},
 {"text":"der Sauerteig","anchor":[300,700]},
 {"text":"kneten","anchor":[1200,300]},
 {"text":"gehen lassen","anchor":[1200,420]},
 {"text":"backen","anchor":[1200,540]}
]}
```
锚点必须是**该图真实像素**；渲染后自查：无重叠、无遮脸、贴边文字不出界。
着色与字号（`label_scene.py` 写死，勿改）：词条上色——名词按 Genus（阴性 die 绿 `#58D678` / 阳性 der 蓝 `#4D9BFF` / 中性 das 棕 `#B8703A`），动词红 `#FF5252` / 形容词黄 `#FFD13B` / 副词紫 `#BA8CFF` / 介词橙 `#FF8C2D` / 代词青 `#5EE0E6` / 连词粉 `#FF7EB6` / 数词钢灰 `#C8D0DA` / 单独冠词板岩灰蓝 `#9AA3B2`（其他词性各自一色，不与三性撞色）；整个词条同色（含冠词，不分拆），`pos` 指定词性、名词块加 `genus`（m/n/f，复数按单数词条属）（需要例句时用 `blocks` 写法：`{"title":…,"pos":…,"lines":[…],"anchor":[…]}`）；字号 10–16px（标题 16、例句 14）。

## 边界（硬性）
- 不写记忆、不更新队列、不改 scene_status / SESSION_ID / 训练记录。
- 每次观察只生成 1 张图、1 个 blocks.json、1 个输出 png，文件名 `OBS_<主题>_<序号>`；不覆盖已有资产。干净底图长期保留在 `场景图片\底图\OBS_<主题>_<序号>.png`，唯一交付成品在 `场景图片\成品\OBS_<主题>_<序号>_annotated.png`；blocks JSON 与识别网格是合成期临时文件，成功后即删，不写入训练记录/场景档案。
- 生图失败 → 退化为「纯文字讲解 + 若场景图含主体则用旧标注图裁切」；回复里注明「生图失败，未出图」。
- 回到场景后的下一轮，必须延续原场景/原人物/原进度，不提及观察者内容（除非学习者主动提）。
