# -*- coding: utf-8 -*-
"""Build the human-readable Chinese guides from entries_final.json.

The generated guides are deterministic: counts, examples and entry lists all
come from the audited dataset; only the editorial explanations are typed here.
"""
from __future__ import annotations

import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "_data" / "entries_final.json").read_text(encoding="utf-8"))
ENTRIES = DATA["entries"]
DOCS = DATA["documents"]
STATS = DATA["statistics"]
CATS = STATS["categories"]
BY_ID = {e["id"]: e for e in ENTRIES}
DOC_BY_NO = {d["doc_no"]: d for d in DOCS}
TOTAL_ERRORS = DATA["counts"]["error"]

TIER_CATS = {
    "T1": ["L1", "W1", "N1", "S1", "V1"],
    "T2": ["L2", "P1", "C1", "A1", "V2"],
    "T3": ["R1", "P2", "X1"],
}
TIER_FILES = {
    "T1": "01_第一档_常见且最容易犯.md",
    "T2": "02_第二档_中等频率与规则专项.md",
    "T3": "03_第三档_低频与情境专项.md",
}

# Editorial selection: 7–10 representative entries per category, chosen to cover
# the concrete sub-patterns described in each guide (not chosen by severity).
CHOSEN = {
    "L1": "A26,A81,E71,N34,F13,C106,C123,C15,A113",
    "W1": "B38,B59,B81,C73,C108,C112,D68,G35,B08",
    "N1": "B07,B33,E06,B45,E64,C110,B67,G20",
    "S1": "A13,G09,C91,E63,E86,D34,B69",
    "V1": "F09,F12,B95,A01,D30,E72,B80,G25,N10",
    "L2": "A04,A25,A54,C93,D09,D15,D28,E105,C25,A91",
    "P1": "A19,C04,C68,C119,E76,E113,D59,E133,E47",
    "C1": "A69,B49,C74,C42,B53,D20,N29,G17,B23",
    "A1": "A12,B34,C69,C116,E111,E114,F20,B66,A66",
    "V2": "A55,B06,B09,C37,E18,E92,G36,D65",
    "R1": "C56,C58,D01,G02,G29,D45,D80,A116",
    "P2": "N06,D23,E05,E129,N17,G07,G26,G19",
    "X1": "A02,B74",
}

CAT_INFO = {
    "L1": {
        "short": "变音、字母、大小写、连写、标点",
        "summary": "**症状**：词其实认识，落笔时却少一个字母、错一个变音、漏掉大写，或把复合词拆开。它不是最难的语法，却是最容易反复出现的“手滑税”。",
        "patterns": [
            "变音与元音写错：`Schuler` → `Schüler`；`Libe` → `Liebe`；`Wirkshaft` → `Wirtschaft`；`kennnis` → `Kenntnisse`。",
            "不规则词形或漏字母：`geshauen` → `gesehen`；`glüclichen` → `glücklichen`；`Insgsamt` → `Insgesamt`。",
            "复合词不连写、名词不大写：`Hauseaufgaben` → `Hausaufgaben`；`fracht fahrer` → `Frachtfahrer`；`Arbeiten bereich` → `Arbeitsbereich`。",
            "标点与空格：`Einladung.Ich` → `Einladung. Ich`；中文全角逗号 `，` → 半角 `, `。",
        ],
        "avoid": [
            "把高频错词成组听写，不只“认得”：Schüler、Wirtschaft、Kenntnisse、Liebe、Hausaufgaben、Arbeitsbereich、Frachtfahrer。",
            "写完留 30 秒做四格扫描：① ä/ö/ü/ß 有没有漏；② 名词首字母大写没有；③ 复合词连写没有；④ 标点是不是半角、句号/逗号后有没有空格。",
            "不确定的词先查词典确认拼写，不要凭发音硬拼；同一个词错两次，就单独抄进错词卡，隔天默写。",
            "把“写对”当成速度训练：先写短句、写准，再追求写得长。",
        ],
    },
    "W1": {
        "short": "选错词、动宾搭配、固定短语",
        "summary": "**症状**：单词都会，但组合起来不像德语。最典型的是把中文动宾结构逐字翻译，或选了一个近形、近义却错误的词。",
        "patterns": [
            "近形/音近词混淆：`werben`（做广告）≠ `werden`（成为/被动态助动词）——`werben` → `werden`。",
            "动词 + 宾语固定搭配：`Daten besuchen` → `Daten heranziehen`；`eine Lösung angeben` → `eine Lösung finden / vorschlagen`；`alle Kosten zahlen` → `die Kosten übernehmen / tragen`；`Vorteile erhalten` → `Vorteile nutzen`。",
            "用大词/逐字直译：`exekutieren` → `zustimmen / folgen`；`einen Glückwunsch haben` → `gratulieren / wünschen`；`Ich als deine Freund` → `Als dein Freund`；`viel Arbeiten zu machen habe` → `viel zu tun habe`。",
            "固定短语写走样：`voll und ganze` → `voll und ganz`。",
        ],
        "avoid": [
            "按“动词 + 宾语/介词”整块记：Daten heranziehen、eine Lösung finden / vorschlagen、die Kosten übernehmen / tragen、Vorteile nutzen、viel zu tun haben。",
            "写到“有 / 做 / 拿 / 给 / 收到 / 进行”这类中文万能动词时先停一下：德语常有专门动词，不要逐词翻译。",
            "查词时看例句和支配关系（接第几格、配哪个介词），不要只看中文释义。",
            "少用“看起来高级”的大词。拿不准时换成简单、确定的表达；**正确 > 高级**。",
        ],
    },
    "N1": {
        "short": "性、数、格、冠词与限定词",
        "summary": "**症状**：名词的“属性”记不稳，后面的冠词、物主词和形容词就一起塌。德语名词不是一个词，而是“性 + 数 + 格”的一整包。",
        "patterns": [
            "词性/冠词选错：`das Aufgabe` → `die Aufgabe`；`die Problem` → `das Problem`；`eine komplexen Fach` → `ein komplexes Fach`。",
            "格跟错：`deine Meinung` → `deiner Meinung`（zustimmen 支配第三格）；`eine heizlichen Glückwunsch` → `einen herzlichen Glückwunsch`（haben + 第四格）。",
            "弱变化名词与介词格：`Kein menchen` → `Kein Mensch`；`mit die Cemare` → `mit der Kamera`。",
            "可数/不可数与限定词：`viel Branchen` → `viele Branchen`；`die wenige Einzelheit` → `einige Details`。",
        ],
        "avoid": [
            "背名词用“三件套”：冠词 + 单数 + 复数。例如 die Aufgabe / die Aufgaben；das Problem / die Probleme；das Fach / die Fächer；der Glückwunsch / die Glückwünsche；der Mensch / die Menschen；die Branche / die Branchen；die Kenntnis / die Kenntnisse。",
            "先看动词/介词要求，再选冠词：zustimmen + D；haben + A；es gibt + A；mit / zu / von / bei + D；für / ohne / um + A。",
            "写完问三问：什么性？单数还是复数？第几格？",
            "可数名词的复数不要用 `viel`；用 `viele`。`wenig` 同理：`wenige` + 复数。",
            "弱变化名词单独列一张小表：der Mensch – den Menschen – dem Menschen；der Herr – den Herrn – dem Herrn。",
        ],
    },
    "S1": {
        "short": "缺主语/谓语/助动词、句型残缺",
        "summary": "**症状**：写着写着只剩一串词：没有变位动词、缺主语、缺助动词，或者把中文“有/是”的结构直接搬过来。考官读到的不是一句话，而是一堆词。",
        "patterns": [
            "现在完成时丢助动词：`Ich bereits vor fünf Tagen eine E-Mail … geschrieben` → `Ich habe … geschrieben`。",
            "整句没有谓语：`Zwiene Punkte, Arbeiter Gedankes.` → `Der zweite Punkt ist die Einstellung der Beschäftigten.`",
            "“有/存在”用错动词：`habe hier einer brauchtmarkt` → `gibt es hier einen Flohmarkt`；`hat es viel Branchen immer leerer` → `werden die Geschäfte … immer leerer`。",
            "情态动词/被动/zu 不定式结构残缺：`kann der Zeit … verringern` → `kann man die Zeit … verkürzen`；`baucht hinzufügen` → `müssen noch ergänzt werden`；`darf mich zu Haus` → `mir zu erlauben, zu Hause zu arbeiten`。",
        ],
        "avoid": [
            "每写完一段做“主干检查”：谁（主语）+ 做什么（变位动词）+ 什么/谁（宾语或补足语）。缺一项就重写。",
            "记三个框架：现在完成时 = haben/sein + 第二分词；情态动词 = 变位情态动词 + 句末不定式；被动 = werden + 第二分词。",
            "存在句用 `es gibt + 第四格`；状态变化用 `werden + 形容词`。不要写 `es hat / habe hier …` 或 `hat es …`。",
            "背动词时连同句型一起背：jdm. erlauben, etw. zu tun；jdn. bitten, etw. zu tun；etw. muss ergänzt werden。",
            "句子太长就拆两句。先保证每句完整，再考虑复杂结构。",
        ],
    },
    "V1": {
        "short": "主谓一致、时态、虚拟式、分词",
        "summary": "**症状**：主语和动词对不上号；时态、助动词或虚拟式选错；分词没有按动词变化。它考的是“动词这一格有没有填对”。",
        "patterns": [
            "主谓一致：`habe wir` → `haben wir`；`du habe` → `du hast`；`ist die Hausaufgaben` → `sind die Hausaufgaben`；`Ich find es` → `Ich finde es`。",
            "时态/助动词：`hatte` → `war`（fahren 表移动用 sein）；完成时缺助动词；过去的事与现在的事要选对时态。",
            "虚拟式误用：`Wäre` → `ist`；`Ich hätte` → `Ich habe`；建议语气 `sollst` → `solltest`。",
            "分词/不规则形式：`gemachen` → `gemacht`；`vorgessen` → `vergessen`；`gelernen` → `gelernt`。",
        ],
        "avoid": [
            "每个从句先找主语，再变位：`du hast`、`wir haben`、`die Hausaufgaben sind`。",
            "不规则动词按“原形—现在时—过去时—完成时”一起背：fahren–fährt–fuhr–ist gefahren；sehen–sieht–sah–hat gesehen；vergessen–vergisst–vergaß–hat vergessen；machen–macht–machte–hat gemacht。",
            "真实事实用直陈式：ist、habe、soll；`wäre / hätte / sollte / könnte` 留给非现实、礼貌或建议。",
            "写完专扫一遍动词：主语和变位对了吗？助动词 + 分词成对了吗？时态说的是现在、过去还是假设？",
        ],
    },
    "L2": {
        "short": "生造词、英语词、中文占位",
        "summary": "**症状**：想不起来德语词时，临时按中文造一个、夹一个英语词，或者干脆留下中文占位。读者查不到这些词，句子就断了。",
        "patterns": [
            "生造/拼到不像德语词：`zu unterdenken` → `zu bedenken`；`Arbeitewerse` → `Arbeitsweise`；`brauchtmarkt` → `Flohmarkt`；`vorlor` → `verloren`；`unbedankebar` → `unvergleichbar`。",
            "英语词直接搬：`inklude` → `beinhaltet / umfasst / erfordert`；`lieber game` → `lieber spielen`。",
            "中文词/日期忘替换：`适合`、`食物`、`完成`、`惩罚`；`2026年12月3日` → `3. Dezember 2026`（论坛日期也可直接删）。",
        ],
        "avoid": [
            "不会的词就用已经确定的简单表达绕开，不要按中文逐字造词，也不要夹英语。",
            "直接记正确说法：der Flohmarkt、die Arbeitsweise、der Arbeitsbereich、unvergleichbar、zu bedenken。",
            "英语词先查德语对应：include → beinhalten / umfassen / erfordern；game → spielen；recycle → wiederverwenden / recyceln。",
            "交卷前肉眼扫一遍中文、全角标点和明显英语词；中文日期要改成德语日期格式或删掉。",
        ],
    },
    "P1": {
        "short": "介词选择、方向/位置、固定搭配",
        "summary": "**症状**：介词不是按中文意思选的，而是由动词、名词、形容词以及“方向/位置”决定的。选了错介词，后面的格也容易一起错。",
        "patterns": [
            "方向 vs 位置：`bei dir jetzt` → `jetzt zu dir`（kommen 是方向动词）；`zu ander städte` → `in andere Städte`；`an der bequemer Dort` → `an einen bequemeren Ort`。",
            "介词选错：`von Internet` → `im Internet`；`für den Firme` → `zur Firma`；`mit die Cemare` → `mit der Kamera`。",
            "动词/形容词 + 固定介词：`über` → `auf`（sich freuen auf + A，期待未来）；`zehnjahren Arbeit` → `seit zehn Jahren`（seit + D）。",
            "固定搭配被拆错：`Vorteile erhalten` → `Vorteile nutzen`；`alle Kosten zahlen` → `alle Kosten übernehmen / tragen`。",
        ],
        "avoid": [
            "按“动词/名词/形容词 + 介词 + 格”整块背：sich freuen über + A（已发生）/ auf + A（将来）；gratulieren zu + D；abhängen von + D；sich interessieren für + A；bitten um + A；einladen zu + D；warten auf + A。",
            "先决定静态位置还是方向：`bei dir` = 在你那里（静态）；`zu dir` = 到你这儿（方向）；`in der Stadt` vs `in die Stadt`；`am Ort` vs `an den Ort`。",
            "背介词格：mit / zu / von / bei / nach / seit / aus + D；für / um / durch / ohne / gegen + A。",
            "时间短语成组记：seit + D（持续至今）→ seit zehn Jahren；in + D（将来）→ in den nächsten Tagen；vor + D（过去）；bis zu + D。",
            "固定动名搭配一起背：die Kosten übernehmen / tragen；eine Lösung finden / vorschlagen；Maßnahmen ergreifen；Vorteile nutzen。",
        ],
    },
    "C1": {
        "short": "连词误选、逗号粘连、逻辑关系",
        "summary": "**症状**：连接词选错，因果、条件、补充、并列的关系就全歪了；或者两个主句只拿逗号一粘，句子边界不清。",
        "patterns": [
            "因果/结果/条件用错：`wegen` → `weil`（接完整从句）；`sodass` → `Deshalb`（主句结论）；`sodass` → `wenn`（条件）；`dafür` → `deshalb / daher`。",
            "补充/对照用错：`Danach` → `Außerdem / Des Weiteren`；`Anderem lage` → `Außerdem`；`Außer darüber` → `Außerdem`；`sonder` → `sondern`。",
            "两个主句只用逗号连接：`… vielfältig, Kein menchen kann …` → 分号、句号或 `denn`。",
            "从句/主句结构不合连接词：`Der erste Punkt ist, die Kamera …` 这里应改为 dass 从句或用冒号。",
        ],
        "avoid": [
            "先判断关系，再选连接词：原因、结果、条件、让步、补充、对照。",
            "记连接词的语序：weil / obwohl / sodass / dass 引导从句，变位动词放句末；deshalb / daher / außerdem / danach 是副词，放句首时主句动词第二位（倒装）；denn / aber / sondern / und 后按正常主句语序。",
            "`wegen` 只接名词（wegen des Wetters）；后面是完整句子就用 `weil`。",
            "两个主句不要只用逗号；改成句号、分号，或用 und / denn 连接。",
            "检查“原因—结果”方向：sodass 引导结果；wenn 引导条件；deshalb 后面才是结果。",
        ],
    },
    "A1": {
        "short": "形容词词尾、比较级、序数词",
        "summary": "**症状**：形容词不是“挂上去”就行，它必须和冠词、性、数、格一起变化；比较级、序数词也有各自的词尾。",
        "patterns": [
            "形容词词尾漏掉/写错：`deutlich Vorteile` → `deutliche Vorteile`；`ander städte` → `andere Städte`；`ander` → `andere`；`komplexen` → `komplexes`（ein komplexes Fach）。",
            "比较级/不定冠词：`bequemer Leben` → `ein bequemeres Leben`；`bequemer` → `bequemeren`（an einen bequemeren Ort）。",
            "序数词写法：`Zwiene Punkte` → `Der zweite Punkt`；`zuletzt` → `letzten`；`nächst` → `nächsten`。",
            "词性/最高级：`allgemeine korrekt` → `im Allgemeinen korrekt`；`schnellst` → `schnell`（或 `am schnellsten`）。",
        ],
        "avoid": [
            "形容词词尾做三步：① 前面是定冠词、不定冠词/物主词，还是零冠词？② 性、数、格是什么？③ 再写词尾。",
            "记大方向：定冠词后多为 -e 或 -en（Dativ/Genitiv 一律 -en；阳性第四格 -en）；不定冠词后阳性第一格 -er、中性第一/四格 -es、阴性第一/四格 -e，其余多为 -en；零冠词复数第一/四格 -e，第三格 -en。",
            "比较级作定语要带词尾（ein bequemeres Leben）；作表语/状语才用原形或 am + -sten。",
            "序数词记牢：der erste、der zweite、der dritte、der vierte；`am` + 序数词词尾用于日期/时间。",
            "遇到 `ander`、`bequem`、`deutlich`、`schnellst` 这类裸词，立刻问：要不要词尾？",
        ],
    },
    "V2": {
        "short": "从句尾序、倒装、可分动词、否定位置",
        "summary": "**症状**：从句里变位动词没回家，主句里动词没守第二位，可分前缀没去句末，`nicht` 站错位置。词都写对了，语序却不像德语。",
        "patterns": [
            "从句动词没放句末：`dass wir leben in 2026` → `dass wir im Jahr 2026 leben`；`weil Konkurrenz kann` → `weil die Konkurrenz … verbessern kann`。",
            "句首占位后没倒装：`ich stimme` → `stimme ich`（Nachdem 从句占第一位）；`Insgsamt HandyNutzung … hat` → `Insgesamt hat die Handynutzung …`；`sonst ich …` → `sonst reiche ich …`。",
            "可分动词没拆：`Ich zustimme` → `Ich stimme … zu`；`entgegentnehmen ich` → `nehme ich … entgegen`。",
            "否定位置与不定式框架：`kann mehr Arbeit nicht` → `kann nicht mehr arbeiten`；`und unterscheiden` → `und zu unterscheiden`。",
        ],
        "avoid": [
            "主句记“动词第二位”：句首无论放什么（时间、地点、连接副词），变位动词都紧接其后，主语退到第三位。",
            "从句记“动词回家”：weil / dass / wenn / obwohl / sodass 等引导的从句，变位动词放句末。",
            "可分动词用框架：变位词干在第二位，前缀在句末——Ich stimme … zu；Ich nehme … entgegen；Ich stand … auf。",
            "`nicht` 放在被否定的成分前；`nicht mehr` 是固定组合：kann nicht mehr arbeiten。",
            "写完把每个从句从连接词读到句号，看最后一个词是不是变位动词。",
        ],
    },
    "R1": {
        "short": "称呼、结尾、du/Sie 一致性",
        "summary": "**症状**：语法可能是对的，但称呼、代词、结尾不在同一个语域里。德语里“对谁说话”决定了整封信的色调。",
        "patterns": [
            "称呼与场景不配：私人邮件写 `Sehr geehren` → `Liebe …`；正式邮件写 `Eng Frau Reinhardt` → `Sehr geehrte Frau Reinhardt`。",
            "du/Sie 混用：`wenn ihr möchten` → `Wenn Sie möchten`；正文用 du/dir，结尾却用 `Mit freundlichen Grüßen`。",
            "称呼/署名对象错：`Frau Nina` → `Nina`；`Die Angestellte` → `Herr Neumann`；署名写 `Herrn Neumann` → 写发信人自己。",
            "书信体混进论坛：论坛帖开头 `Ich begrüße Sie` → 删除，改成客观引题；正式称呼后再加 `Hallo!` → 删掉。",
        ],
        "avoid": [
            "动笔前先选语域，并写死“四件套”：私人 = Liebe Nina / du, dir, dein / Liebe Grüße / 你的名字；正式 = Sehr geehrte Frau X 或 Sehr geehrter Herr X / Sie, Ihnen, Ihr / Mit freundlichen Grüßen / 你的名字。",
            "绝不混用 du 和 Sie；`Frau` 只能加姓氏（Frau Müller），不能 `Frau Nina`。",
            "正式信只保留一个正式称呼，不要 `Sehr geehrte …` 后再来一句 `Hallo!`；结尾后写发信人，不是收信人。",
            "收信人姓名/身份以题目为准，不要自己换成 `die Angestellte` 或另一个姓。",
            "最后 30 秒圈出称呼、所有代词、结尾、署名——四处必须“同色”。",
        ],
    },
    "P2": {
        "short": "代词格、关系代词、alle/alles",
        "summary": "**症状**：代词要回答三个问题：指谁/什么？是第几格？先行词是什么性、什么数？任何一项错了，句子就指错人或指错物。",
        "patterns": [
            "人称代词格错：`Ich` → `Mir`（gefallen + D）；`er` → `ihn`（pflegen + A）；`uns` → `wir`（müssen 要第一格主语）。",
            "关系代词与先行词不一致：`was` → `die`（Fotos und Videos）；`das` → `dem`（bei dem Stuhl）；`auf das` → `auf die`（die Sache）。",
            "alle / alles 混用：`nicht alle` → `nicht alles`（一切事物）；`alles Menschen` → `alle Menschen`（所有人）。",
            "正式/非正式代词或格：`Ihn` → `Ihnen`（第三格）；`euch` / `ihr` 与 Sie 语域冲突。",
        ],
        "avoid": [
            "按动词记代词格：gefallen + D（Mir gefällt …）；pflegen + A（Ich pflege ihn）；müssen + 第一格（wir müssen）；helfen + D（Ich helfe Ihnen）。",
            "关系代词三步：先定先行词的性和数，再看它在关系从句里作什么成分（主格/宾格/与格），最后定形式。",
            "`alle` + 复数名词/人；`alles` = 一切事物，只能单数。不要写 `alles Menschen`。",
            "正式信里：`Sie` 是主格/宾格，`Ihnen` 是与格，`Ihr` 是物主词；写之前先确认功能。",
            "看到代词就回指一遍：它指的名词在性、数、格上对得上吗？",
        ],
    },
    "X1": {
        "short": "数词词尾、数字单位",
        "summary": "**症状**：这一类只有 2 条，不是主要矛盾；但都是“不该丢的分数”。",
        "patterns": [
            "数词乱加词尾：`dreie` → `drei`。",
            "数字后丢单位：`130` → `130 km/h`。",
        ],
        "avoid": [
            "基数词 drei、zwei、vier 不加词尾；只有 zu zweit / zu dritt 等固定说法才有变化。",
            "数字作数量/计量时带单位：130 km/h、150 Wörter、80 Euro、20 Uhr。",
            "交卷前专扫数字：单位、复数、大小写。",
        ],
    },
}


def code(s: object) -> str:
    """Inline code safe enough for the report strings (Markdown tables/lists)."""
    t = re.sub(r"\s*\n+\s*", " ⏎ ", str(s).strip())
    if "`" in t:
        return "`` " + t + " ``"
    return "`" + t + "`"


def pct(n: int, total: int) -> str:
    return f"{n / total * 100:.1f}%"


def category_examples(cat: str) -> list[str]:
    lines = []
    for eid in CHOSEN[cat].split(","):
        e = BY_ID[eid]
        lines.append(f"- **{e['id']}**（{e['doc_label']}）：{code(e['original'])} → {code(e['correction'])}")
    return lines


def tier_doc(tier_code: str) -> str:
    tier = next(t for t in STATS["tiers"] if t["tier_code"] == tier_code)
    cats = TIER_CATS[tier_code]
    label = {"T1": "第一档｜常见且最容易犯的错误", "T2": "第二档｜中等频率与规则专项", "T3": "第三档｜低频与情境专项"}[tier_code]
    lead = {
        "T1": "这 5 类合计 **413 条**，占全部语言错误的 **68.0%**，而且 **16 篇稿子每一篇都至少命中其中一类**。如果时间有限，先练这一档。",
        "T2": "这 5 类合计 **160 条**，占 **26.4%**。它们不是“不重要”，而是频次比第一档低；共同特点是规则集中，适合按类成组补。与第一档合起来覆盖 **94.4%**。",
        "T3": "这 3 类合计 **34 条**，占 **5.6%**，出现在 12/16 篇里。频次最低，但 **R1 在书信题里可能直接影响语域评分**，不能因为条数少就完全跳过。",
    }[tier_code]
    rule = {
        "T1": "入档标准：出现 **≥55 次**，且覆盖 **≥14 篇**（共 16 篇稿）。",
        "T2": "入档标准：出现 **24–43 次**，且覆盖 **≥12 篇**。",
        "T3": "入档标准：其余类型（出现次数 <24，或覆盖稿数 <12）。",
    }[tier_code]
    order = {
        "T1": "建议顺序：**L1 书写 → W1 搭配 → N1 名词 → S1 主干 → V1 动词**。先把“写对词”和“写对搭配”变成习惯，再处理更依赖句子结构的项目。",
        "T2": "建议顺序：**L2 生造/占位 → P1 介词 → C1 连接 → A1 词尾 → V2 语序**。可以按规则一类一类集中练，每次只盯一个规则。",
        "T3": "建议顺序：**R1 语域 → P2 代词 → X1 数字**。前两项按“信件/论坛场景”和“代词三问”专项过一遍即可。",
    }[tier_code]
    lines = [f"# {label}", "", f"> {lead}", "", rule, "", order, "",
             "> 统计口径：这里只数 **语言错误（kind=error）**，不把任务缺口、格式缺失、风格润色混进频次；一条只归一个主类，但同一句话可能拆出多条独立错误。数字反映的是这 16 篇稿子与原始批改报告的抽取结果，不是官方扣分次数。详见 [05_错误类型总表与分档说明.md](./05_错误类型总表与分档说明.md)。", "",
             "## 本档一览", "",
             "| 代码 | 类型 | 条数 | 占全部语言错误 | 出现稿数 | 一句话 |",
             "|---|---|---:|---:|---:|---|"]
    for c in cats:
        st = CATS[c]
        lines.append(f"| [{c}](#{c.lower()}) | {st['name']} | {st['count']} | {st['share_pct']:.1f}% | {st['draft_count']}/16 | {CAT_INFO[c]['short']} |")
    lines += ["", "---", ""]
    for c in cats:
        st = CATS[c]
        info = CAT_INFO[c]
        lines += [
            f'<a id="{c.lower()}"></a>',
            "",
            f"## {c}｜{st['name']}（{st['count']} 条）",
            "",
            f"> 覆盖 **{st['draft_count']}/16** 篇稿；占全部语言错误 **{st['share_pct']:.1f}%**。",
            "",
            info["summary"],
            "",
            "### 常见表现",
            "",
            *[f"- {p}" for p in info["patterns"]],
            "",
            "### 看几个你写过的",
            "",
            *category_examples(c),
            "",
            "### 避免办法（写完后这样查）",
            "",
            *[f"- {p}" for p in info["avoid"]],
            "",
            f"> 本类全部 {st['count']} 条见 [06_全部错误明细.md](./06_全部错误明细.md#cat-{c})；表格筛选见 [错误明细.csv](./错误明细.csv)。",
            "",
            "---",
            "",
        ]
    nav = ["## 继续看", ""]
    if tier_code != "T1":
        prev = {"T2": "T1", "T3": "T2"}[tier_code]
        nav.append(f"- 上一档：[{TIER_FILES[prev]}](./{TIER_FILES[prev]})")
    if tier_code != "T3":
        nxt = {"T1": "T2", "T2": "T3"}[tier_code]
        nav.append(f"- 下一档：[{TIER_FILES[nxt]}](./{TIER_FILES[nxt]})")
    nav.append("- 返回总览：[README.md](./README.md)")
    nav.append("- 按条目查找：[06_全部错误明细.md](./06_全部错误明细.md)")
    lines += nav + [""]
    return "\n".join(lines)


def build_readme() -> str:
    return f"""# 德语写作错误档案

> 从 **14 篇德语写作文件**（同篇多稿合计 **16 个稿次**）的原始批改报告中，逐条抽取、归类并核对后的错误类型档案。

**核心结论：错误高度集中。** 第一档的 5 类占全部语言错误的 **68.0%**，前两档合计占 **94.4%**。先把第一档练到自动反应，再补第二、三档，比平均用力更划算。

## 一、先看数字

| 档位 | 这档是什么 | 语言错误 | 占比 | 包含类型 |
|---|---|---:|---:|---|
| **第一档** | 常见且最容易犯，优先练 | **413** | **68.0%** | L1 拼写书写、W1 用词搭配、N1 名词格性数、S1 句子主干、V1 动词变位时态 |
| **第二档** | 中频，但规则集中、适合专项补 | **160** | **26.4%** | L2 生造/占位、P1 介词搭配、C1 连接逻辑、A1 形容词词尾、V2 语序框架 |
| **第三档** | 低频与情境专项，不能完全跳过 | **34** | **5.6%** | R1 语域格式、P2 代词与关系代词、X1 数词 |
| **合计** | 语言错误 | **607** | 100% | 13 个类型 |

> 另有 **79 条任务/篇章缺口**（缺要点、缺例子、字数不足、缺称呼/结尾/主题等）和 **10 条风格润色建议**，单独放在 [04_附录_任务完成与风格润色.md](./04_附录_任务完成与风格润色.md)，**没有计入**上面的错误频次。全部记录合计 696 条。

### 最该先盯的 5 类（第一档）

| 排名 | 类型 | 条数 | 占全部语言错误 | 出现稿数 | 你要练成什么 |
|---:|---|---:|---:|---:|---|
| 1 | **L1 拼写与书写规范** | 119 | 19.6% | 16/16 | 变音、字母、大写、连写、标点一次写对 |
| 2 | **W1 用词与搭配** | 89 | 14.7% | 15/16 | 不逐字翻译中文，用对动词 + 宾语/固定短语 |
| 3 | **N1 名词的性、数、格与冠词** | 84 | 13.8% | 15/16 | 名词“三件套”和格支配不丢 |
| 4 | **S1 句子主干与结构** | 64 | 10.5% | 16/16 | 每句都有主语、变位动词、完整框架 |
| 5 | **V1 动词变位、时态与语态** | 57 | 9.4% | 14/16 | 主谓一致、时态、分词、虚拟式选对 |

## 二、怎么用

1. **先读第一档**：[01_第一档_常见且最容易犯.md](./01_第一档_常见且最容易犯.md)。每个类型都有“常见表现 → 你写过的例子 → 避免办法”。
2. **每轮只抓 2–3 条习惯**：例如这周只练“写完查变音/大写/连写/标点”和“中文万能动词不要直译”。练到不用想就做到，再加下一条。
3. **用明细回查**：需要看某条的完整理由、原报告位置或备注，到 [06_全部错误明细.md](./06_全部错误明细.md) 搜编号（如 `B07`）或类型代码（如 `N1`）。
4. **用 CSV 做自己的练习表**：[错误明细.csv](./错误明细.csv) 可以按“档位 / 类型代码 / 文章 / 条目性质”筛选，抄到 Anki、Excel 或错题本都可以。
5. **第二档 → 第三档**：[02_第二档_中等频率与规则专项.md](./02_第二档_中等频率与规则专项.md)、[03_第三档_低频与情境专项.md](./03_第三档_低频与情境专项.md)。书信题要特别看 **R1 语域**；任务完成度看 **04**。

## 三、文件地图

| 文件 | 内容 |
|---|---|
| [README.md](./README.md) | 本页：结论、用法、文件地图 |
| [01_第一档_常见且最容易犯.md](./01_第一档_常见且最容易犯.md) | 5 个高频类型：表现、例句、避免办法 |
| [02_第二档_中等频率与规则专项.md](./02_第二档_中等频率与规则专项.md) | 5 个中频类型：表现、例句、避免办法 |
| [03_第三档_低频与情境专项.md](./03_第三档_低频与情境专项.md) | R1 语域、P2 代词、X1 数词 |
| [04_附录_任务完成与风格润色.md](./04_附录_任务完成与风格润色.md) | 79 条任务/篇章缺口 + 10 条风格建议（不计入语言错误） |
| [05_错误类型总表与分档说明.md](./05_错误类型总表与分档说明.md) | 分档规则、13 类总表、按文章分布、统计口径 |
| [06_全部错误明细.md](./06_全部错误明细.md) | **607 条**语言错误逐条：原文 → 建议改法 → 理由 → 备注 |
| [07_文章清单与材料边界.md](./07_文章清单与材料边界.md) | 14 个源文件 / 16 稿映射、取舍、报告矛盾与审计改动 |
| [错误明细.csv](./错误明细.csv) | 696 条全量表格（UTF-8 BOM，可直接 Excel 打开） |
| `_data/entries_final.json` | 机器可读的最终数据（含 secondary、severity、原报告位置等） |
| `_data/stats.json` | 统计快照 |
| `_data/extract/group_A…G.json` | 七组原始抽取稿（保留审计痕迹，未修改） |
| `_data/extraction_brief.md` | 抽取口径与字段说明 |
| `_data/build_data.py` · `_data/build_docs.py` | 从原始抽取到最终数据、再到本套 Markdown 的生成脚本 |

## 四、统计口径（先读这 5 条）

- **数的是“错误点”，不是“扣分次数”。** 原始报告常把一个句子里的多个问题写在一个编号下；本档案按独立考点拆开，也保留同点拆分备注。因此条数用于排优先级，不等同于官方扣分或“错误率”。
- **只统计这 14 篇里的真实写法。** 报告中的范文、最小改动版、高级改写、练习题与答案、模拟原稿都没有计入；只取批改报告里明确指向**你写的原文**的部分。
- **一条只归一个主类。** 同一处可能同时涉及拼写和词尾、介词和格；主类只计一次，次要考点只保留在 JSON 的 `secondary` 中（CSV 未单列）。少数同义或重叠条目仍会并存，见 07 的说明。
- **语言错误、任务缺口、风格建议分账。** 很多“分数低”来自字数不足、漏要点、缺例子，而不是语法错；这些都在 04 单列，避免把写作任务问题误当语言错误来练。
- **报告分数不是官方成绩。** 多数分数是原文件里教练/报告的自评或教学模拟；本档案只做汇总，不重新评分。报告内相互矛盾、引文与原文不一致的地方，统一按 07 的规则处理并留痕。

## 五、来源与更新

- 源文件：`E:/obsidianData/obsidianNote-master/obsidianNote-master/政治思想文化成长/语言学习/德语/学习记录日记-技巧/Lerntagbuch/`
- 源文件 **未改动**；本文件夹是独立的新建目录，可整体复制或归档。
- 数据是“截至本次 16 稿”的快照。以后有新文章，可以沿用 `_data/extraction_brief.md` 的抽取口径追加；不要直接改 `entries_final.json` 而忘了同步 `错误明细.csv` 和统计。
"""


def build_overview() -> str:
    lines = [
        "# 错误类型总表与分档说明",
        "",
        "> 这一页回答三个问题：**分档标准是什么？13 个类型各有多少、覆盖多广？统计口径和局限是什么？**",
        "",
        "## 一、分档规则",
        "",
        "- **统计对象**：607 条语言错误（`kind=error`），来自 14 个源文件、16 个稿次。任务缺口 79 条和风格建议 10 条不参与分档。",
        "- **两个指标**：`条数`（出现频次）和 `出现稿数`（覆盖面，共 16 稿）。条数高但只在一两篇里出现的，不会进第一档；条数和覆盖面都高才算“常见”。",
        "- **第一档**：出现 **≥55 次**，且覆盖 **≥14 篇** → L1、W1、N1、S1、V1。",
        "- **第二档**：出现 **24–43 次**，且覆盖 **≥12 篇** → L2、P1、C1、A1、V2。",
        "- **第三档**：其余 → R1（16 条 / 6 篇）、P2（16 条 / 9 篇）、X1（2 条 / 2 篇）。",
        "",
        "> 门槛来自这批数据的自然分层，不是标准化考试量表。换一批文章、换一个报告口径，条数会变；但“先练高频大类、再补专项”的用法不变。",
        "",
        "## 二、13 类总表（按条数从高到低）",
        "",
        "| 排名 | 代码 | 类型 | 档位 | 条数 | 占全部语言错误 | 出现稿数 | 这一类抓什么 |",
        "|---:|---|---|---|---:|---:|---:|---|",
    ]
    rank = 0
    for c in sorted(CATS, key=lambda x: (-CATS[x]["count"], x)):
        st = CATS[c]
        rank += 1
        lines.append(f"| {rank} | **{c}** | {st['name']} | {st['tier']} | {st['count']} | {st['share_pct']:.1f}% | {st['draft_count']}/16 | {CAT_INFO[c]['short']} |")
    lines += [
        "",
        "### 按档位汇总",
        "",
        "| 档位 | 类型 | 条数 | 占全部语言错误 | 出现稿数 |",
        "|---|---|---:|---:|---:|",
    ]
    for t in STATS["tiers"]:
        lines.append(f"| {t['tier']} | {'、'.join(t['categories'])} | {t['count']} | {t['share_pct']:.1f}% | {t['draft_count']}/16 |")
    lines += [
        "| **合计** | 13 类 | **607** | **100.0%** | — |",
        "",
        "**优先级解读**：第一档的 L1 + W1 + N1 合计 292 条，占 48.1%，接近一半；加上 S1、V1 共 413 条、68.0%。如果每天只做一件事，先做“写完后的 L1 书写扫描”和“W1 中文直译拦截”，收益最大。",
        "",
        "## 三、按文章分布（16 稿）",
        "",
        "> 用于看某篇稿子的错误集中在哪；不要用它比较“谁更差”——各稿长度、题目、批改细度不同。",
        "",
        "| # | 文章 / 稿次 | 语言错误 | 任务缺口 | 风格建议 | 合计 |",
        "|---:|---|---:|---:|---:|---:|",
    ]
    for p in STATS["per_doc"]:
        lines.append(f"| {p['doc_no']} | {p['doc_label']} | {p['error']} | {p['task']} | {p['style']} | {p['all']} |")
    lines += [
        f"| | **合计** | **607** | **79** | **10** | **696** |",
        "",
        "## 四、怎么读这些数字（重要）",
        "",
        "1. **条数 ≠ 错误率，也不等于扣分。** 原报告常把一句里的冠词、词尾、拼写写在同一个编号下；抽取时按独立错误点拆开。有的稿子被逐句精批得更细，条数自然多。它适合排“先练什么”，不适合做排名。",
        "2. **一条只归一个主类。** 例如 `deine Meinung → deiner Meinung` 主要是格支配问题（N1），同时涉及 zustimmen 的介词用法（P1，secondary）；主表只记 N1。次要标签只保留在 `_data/entries_final.json` 的 `secondary` 字段（CSV 未单列，需在 JSON 查看）。",
        "3. **同一句可能拆出多条。** 如 `eine komplexen Fach → ein komplexes Fach` 涉及冠词词性（N1）和形容词词尾（A1），分成两条；它们不是两次独立扣分。",
        "4. **“出现稿数”看广度。** L1 和 S1 覆盖 16/16，说明这两个问题每篇都有，最值得变成固定检查动作。R1 只覆盖 6/16，是因为并非每篇都是书信；但书信题里它的代价不低。",
        "5. **任务与风格不混入。** 79 条任务缺口和 10 条风格建议另有清单（04）。例如“字数不足”“缺称呼/结尾”很致命，但它们不是语法错误。",
        "6. **严重度（CSV 的“严重度”）是另一维度。** 主要来自原报告的 🔴🟡🔵 映射，只作参考；分档只看**频次 + 覆盖面**。红黄蓝不改变本条归在哪一档。",
        "",
        "## 五、明细入口",
        "",
        "- [06_全部错误明细.md](./06_全部错误明细.md)：607 条语言错误，按“档位 → 类型 → 文章”排列。",
        "- [错误明细.csv](./错误明细.csv)：696 条全量（含 79 task + 10 style），可用表格软件筛选。",
        "- [07_文章清单与材料边界.md](./07_文章清单与材料边界.md)：14 文件 → 16 稿、报告疑点与审计处理。",
        "- [README.md](./README.md)：总览与使用建议。",
        "",
    ]
    return "\n".join(lines)


def build_full_details() -> str:
    lines = [
        "# 全部语言错误明细（607 条）",
        "",
        "> **怎么查**：按“档位 → 类型代码 → 文章”排列。每条包含：编号、你写的原文、建议改法、原报告理由与必要备注。想在 CSV 里筛选，请用 [错误明细.csv](./错误明细.csv)。",
        ">",
        "> 说明：① 这里只收 `kind=error` 的语言错误，不含 79 条任务缺口与 10 条风格建议（见 [04_附录_任务完成与风格润色.md](./04_附录_任务完成与风格润色.md)）。② 部分条目是同一报告编号拆出的独立考点，备注会写“同点拆分”。③ `original` 严格按用户原文；个别长句用 `…` 省略，源报告的引文差异见 [07_文章清单与材料边界.md](./07_文章清单与材料边界.md)。",
        "",
        "## 目录",
        "",
    ]
    for tier_code in ["T1", "T2", "T3"]:
        lines.append(f"- **{tier_code}**")
        for c in TIER_CATS[tier_code]:
            st = CATS[c]
            lines.append(f"  - [{c} · {st['name']}（{st['count']} 条）](#cat-{c})")
    lines += ["", "---", ""]
    for tier_code in ["T1", "T2", "T3"]:
        tier_name = {"T1": "第一档", "T2": "第二档", "T3": "第三档"}[tier_code]
        tier_meta = next(t for t in STATS["tiers"] if t["tier_code"] == tier_code)
        lines += [f"# {tier_name}（{tier_meta['count']} 条）", ""]
        for c in TIER_CATS[tier_code]:
            st = CATS[c]
            es = sorted([e for e in ENTRIES if e["kind"] == "error" and e["category"] == c], key=lambda e: (e["doc_no"], e["id"]))
            lines += [
                f'<a id="cat-{c}"></a>',
                "",
                f"## {c} · {st['name']}（{st['count']} 条）",
                "",
                f"> {CAT_INFO[c]['short']}。覆盖 {st['draft_count']}/16 篇；指导与避免办法见 [{TIER_FILES[tier_code]}](./{TIER_FILES[tier_code]}#{c.lower()})。",
                "",
            ]
            by_doc: dict[int, list[dict]] = defaultdict(list)
            for e in es:
                by_doc[e["doc_no"]].append(e)
            for dno in sorted(by_doc):
                d = DOC_BY_NO[dno]
                lines += [f"### {d['doc_label']}（{len(by_doc[dno])} 条）", ""]
                for e in by_doc[dno]:
                    lines.append(f"- **{e['id']}**　{code(e['original'])} → {code(e['correction'])}")
                    lines.append(f"    - 为什么：{e['why']}")
                    if e.get("note"):
                        lines.append(f"    - 备注：{e['note']}")
                lines.append("")
            lines += ["---", ""]
    lines += [
        "## 回到",
        "",
        "- [README.md](./README.md)",
        "- [05_错误类型总表与分档说明.md](./05_错误类型总表与分档说明.md)",
        "- [07_文章清单与材料边界.md](./07_文章清单与材料边界.md)",
        "",
    ]
    return "\n".join(lines)


def build_appendix() -> str:
    task_entries = [e for e in ENTRIES if e["kind"] == "task"]
    style_entries = [e for e in ENTRIES if e["kind"] == "style"]
    task_defs = {
        "T1": "任务完成与内容：漏 task point、立场不清、缺理由/例子、字数不足、没有具体方案/期限、跑题、信息不足",
        "T2": "篇章结构与论证连贯：缺引言/结尾、段落结构、逻辑链跳跃、连接重复、内容冗余、要点不平衡、缺说服力等",
        "R1": "书信格式缺失：缺称呼 / 结尾 / 落款 / 主题等（这一行是任务分类；语言明细里的 R1 指语域错误，两者不要混）",
    }
    task_order = ["T1", "T2", "R1"]
    lines = [
        "# 附录｜任务完成与风格润色",
        "",
        "> 这一份**不计入 607 条语言错误**，也不参与第一/二/三档按频次分档。它回答的是另外两个失分来源：**任务有没有完成**、**表达还能不能更好**。",
        "",
        "## 一、任务与篇章缺口（79 条）",
        "",
        "很多低分不是语法造成的：字数不够、要点没写全、缺例子、缺称呼或结尾、没有主题行，都会直接丢内容分。这里把原报告中明确指出的任务缺口单列，避免和语言错误混在一起练。",
        "",
        "| 任务代码 | 含义 | 条数 | 占任务缺口 |",
        "|---|---|---:|---:|",
    ]
    for c in task_order:
        n = sum(1 for e in task_entries if e["category"] == c)
        lines.append(f"| **{c}** | {task_defs[c]} | {n} | {n / len(task_entries) * 100:.1f}% |")
    lines += [
        f"| **合计** | | **{len(task_entries)}** | **100.0%** |",
        "",
        "### 按文章分布",
        "",
        "| # | 文章 / 稿次 | T1 内容 | T2 篇章 | R1 格式 | 合计 |",
        "|---:|---|---:|---:|---:|---:|",
    ]
    for d in DOCS:
        cs = [e for e in task_entries if e["doc_no"] == d["doc_no"]]
        cnt = {c: sum(1 for e in cs if e["category"] == c) for c in task_order}
        lines.append(f"| {d['doc_no']} | {d['doc_label']} | {cnt['T1']} | {cnt['T2']} | {cnt['R1']} | {len(cs)} |")
    lines += [
        f"| | **合计** | **{sum(1 for e in task_entries if e['category']=='T1')}** | **{sum(1 for e in task_entries if e['category']=='T2')}** | **{sum(1 for e in task_entries if e['category']=='R1')}** | **{len(task_entries)}** |",
        "",
        "> 同一个任务缺口可能既被语言错误条目引用、又有一条 task；例如“没写结尾”既是一条 R1 格式任务，也可能有对应的语气/语域语言条目。它们分属不同账本，不是重复计数。任务条目来自原报告的总体评语、任务清单、模块三/四的明确缺口，以及对照题目与原文补出的缺项；是抽取判断，不是重新打分。",
        "",
    ]
    for c in task_order:
        es = [e for e in task_entries if e["category"] == c]
        es.sort(key=lambda e: (e["doc_no"], e["id"]))
        lines += [
            f"## {c}｜{task_defs[c].split('：')[0]}（{len(es)} 条）",
            "",
            f"> {task_defs[c]}",
            "",
        ]
        by_doc: dict[int, list[dict]] = defaultdict(list)
        for e in es:
            by_doc[e["doc_no"]].append(e)
        for dno in sorted(by_doc):
            d = DOC_BY_NO[dno]
            lines += [f"### {d['doc_label']}（{len(by_doc[dno])} 条）", ""]
            for e in by_doc[dno]:
                lines.append(f"- **{e['id']}**　{code(e['original'])} → {code(e['correction'])}")
                lines.append(f"    - 说明：{e['why']}")
                if e.get("note"):
                    lines.append(f"    - 备注：{e['note']}")
            lines.append("")
        lines += ["---", ""]
    lines += [
        "## 二、风格与润色建议（10 条）",
        "",
        "> 这些是原报告列为“可以更好/更自然/更正式”的建议，**不算错误**。不参与分档与错误率。原始报告分类如下：",
        "",
        "| 类型 | 条数 |",
        "|---|---:|",
    ]
    style_cats = sorted({e["category"] for e in style_entries}, key=lambda c: (-sum(1 for e in style_entries if e["category"] == c), c))
    style_cat_names = {
        e["category"]: (CATS[e["category"]]["name"] if e["category"] in CATS else e["category_name"])
        for e in style_entries
    }
    for c in style_cats:
        n = sum(1 for e in style_entries if e["category"] == c)
        lines.append(f"| {c} · {style_cat_names[c]} | {n} |")
    lines += [
        f"| **合计** | **{len(style_entries)}** |",
        "",
        "> **小提醒**：其中 N36 `Libe Gruße.`、E106 `gefeut` 等在原报告里也带有拼写问题，但原报告主要把它们当格式/词汇选择来谈；为了不把“润色建议”混进语言错误，本档案保留在风格账本并注明。若你要做拼写听写，记得这两处也是真实拼写失误。",
        "",
    ]
    for c in style_cats:
        es = [e for e in style_entries if e["category"] == c]
        es.sort(key=lambda e: (e["doc_no"], e["id"]))
        lines += [f"### {c} · {style_cat_names[c]}（{len(es)} 条）", ""]
        for e in es:
            lines.append(f"- **{e['id']}**（{e['doc_label']}）：{code(e['original'])} → {code(e['correction'])}")
            lines.append(f"    - 说明：{e['why']}")
            if e.get("note"):
                lines.append(f"    - 备注：{e['note']}")
        lines.append("")
    lines += [
        "---",
        "",
        "## 回到",
        "",
        "- [README.md](./README.md)",
        "- [06_全部错误明细.md](./06_全部错误明细.md)",
        "- [07_文章清单与材料边界.md](./07_文章清单与材料边界.md)",
        "",
    ]
    return "\n".join(lines)


def build_boundaries() -> str:
    lines = [
        "# 文章清单与材料边界",
        "",
        "> 这份档案尽量只算“你自己写的德语正文”。源文件里同时有批改报告、范文、最小改动版、高级改写、练习及答案；有些报告还前后矛盾、引文与原文不一致。这一页把所有取舍说清楚，方便你以后回查或更新。",
        "",
        "## 一、14 个源文件 → 16 个稿次",
        "",
        "| # | 文章 / 稿次 | 源文件 | 级别 / 任务 | 报告分数（非官方） | 报告字数 / 实测 | 语言错 | 任务 | 风格 |",
        "|---:|---|---|---|---|---|---:|---:|---:|",
    ]
    perdoc = {p["doc_no"]: p for p in STATS["per_doc"]}
    for d in DOCS:
        p = perdoc[d["doc_no"]]
        lines.append(
            f"| {d['doc_no']} | {d['doc_label']} | `{d['source_file']}` | {d['level']} / {d['task_type']} | {d['reported_score']} | {d['reported_wordcount']} | {p['error']} | {p['task']} | {p['style']} |"
        )
    lines += [
        f"| | **合计** | **14 个源文件** | | | | **607** | **79** | **10** |",
        "",
        "> 两个源文件各有两稿：`eine neue Wohnung Einladung.md`（#7 第一稿、#8 第二稿）、`B1 t2 Onlinehandel und leere Innenstädte – mein Kommentar im Forum.md`（#12 第一稿、#13 第二稿），所以 14 个文件对应 16 个稿次。分数、字数均照录原报告；有疑点或实测不一致的在下面标出。",
        "",
        "## 二、共同边界规则",
        "",
        "1. **只计用户真实写出的德语正文。** 原报告里的范文、示例原稿、最小改动版、精修/高级版、练习题、参考答案、Anki 卡、写作模板、“可以这样写”的改句——一律不计。批改理由中引用的改句只作为 correction 来源，不另算原文。",
        "2. **用户原文与报告引文冲突时，`original` 以用户原文为准。** 报告在批注里写出的改写/纠偏仍保留为 correction；若报告的错误判断完全依赖一句原文里不存在的引文，则删掉该条（见下方 welche 审计）。",
        "3. **不重新批改，也不凭空补错。** 只抽原报告明确指出或可明确定位的点；报告没有编号但明确说了的缺口，可按 task 补录并注明理由。原文中报告未提及的错字/标点，不擅自加条；少数因原文核对必须拆出的拼写问题除外（如 F05）。",
        "4. **同点拆分写入 note。** 同一报告编号里有多个独立考点时拆成多条，常用“原报告第 N 点，同点拆分”标注；同一句的多条错误可以 originals 重叠。",
        "5. **“报告说 A、又说非 A”时，以更具体、可定位的诊断为准并留痕。** 典型：任务完成度的总体表扬 vs 后文具体缺口表；语域亮点 vs 后文“论坛不要书信称呼”。这些都在下表和条目 notes 里注明，供你决定要不要采纳。",
        "",
        "## 三、逐篇材料边界与疑点",
        "",
        "### #1 Homeoffice",
        "",
        "- 取模块二第 1–7 句逐句精批的全部编号点、未编号补注，以及模块一/三明确的任务缺口；范文、语法练习、最小改动版/精修版不计。",
        "- 报告称未附题目原文，任务判断按“Homeoffice 分点论述 + B2 150–180 词”的推演；若你的题目不同，4 条 task 需复核。报告自评约 32/100，非官方。",
        "",
        "### #2 Handys in der Schule",
        "",
        "- **关键边界**：文件开头第 25–29 行是已经改好的最小改动版，不是用户原稿。报告真正逐句批改的是模块六第一部分第 307 行的原始 6 句（用词粗糙、有 `Karama/rekort/leher` 等）。本档案只计这 6 句原稿上的批改。",
        "- 文件后半的“范文”“原稿逐句诊断表（报告自述是虚构 A2–B1 样稿）”“升格版”均排除；其中的故意错误不计。报告在别处又说“未提供原稿”，指的是这些演示部分，不改变开头真实原稿的批改。",
        "",
        "### #3 Leben ohne eigenes Auto",
        "",
        "- 用户原文写的是 `Ich begroße Sie meine Meinung zu Hören`，报告第 1 句②却引作 `ausern` 并批 `ausern→äußern`。本档案的 original 用真实原文，把该点记为 `Hören→äußern` 的用词错误（W1），并补了报告未单列的 `begroße→begrüße`（A101，低严重度）；若你认为不该补可删。",
        "- `Ich begrüße Sie` 在模块一被称为语体亮点，模块四又说论坛帖不要用这种书信称呼。本档案按模块四记为 R1 语域错误（A116），why 里保留了矛盾说明。",
        "- 报告未给词数；实测约 33 个空格分隔词，远低于题目约 150 词。task 缺口是据题目四点与原文比对补录。评级是 “Ausreichend / 约 30 分”，不是百分制。",
        "",
        "### #4 Altenheim（engagiert im Altenheim）",
        "",
        "- 只取文件开头第 27–33 行 8 句真实原文（112 词）；后面的“范文/示例原稿/逐句诊断表/升格版/自检”排除，报告第 597 行也自述那是按语言画像构造的示例。",
        "- 题目写至少 150 词，报告却一处说“达到 100 词最低要求”、一处说建议 150–180，标准自相矛盾；仍按实测 112<150 记一条黄色字数 task。",
        "- “es 指代不明”只作 style，不升级为错误；`ander Bauer` 的 `ander→andere` 报告只在 correction 中体现，未单独建条。",
        "",
        "### #5 Benzin im Blut",
        "",
        "- **关键边界**：只取文件开头第 23–24 行用户真实写出的德语（第 1–5 句）。第 25–27 行是中文原文；报告第 283–583 行的第 6–12 句是报告按前 5 句错误模式**推测重构**的“还原德语”，不是用户原文，全部不计（包括其 27 个编号点）。",
        "- 所以本档案对这篇只有 5 句，共 38 条记录（33 条语言错误 + 4 条 task + 1 条 style）；报告“德语部分约 110 词”与实测约 73 词也不一致。第 471 行夹有一句未编号、未批改的孤立德语，不在报告汇总的原文里，仅作疑点，未抽条。",
        "- 报告把 `baucht` 拼写、`brauchen` 裸接不定式、`hinzufügen` 缺宾语合在一个编号；本档案拆成 B68（L1）与 B69（S1）。",
        "",
        "### #6 ein komplettes Handyverbot",
        "",
        "- 只取文件第 21–24 行 4 句真实原文 + 模块二 25 个编号点；模块一的整体缺口补 8 条 task；模块三/四的示范句、练习、行动计划不计。",
        "- 报告自拟 48/100 且注明非官方；同时提示按阅卷规则处于 “Nicht bestanden 边缘”。`unvstande` 是报告标题里的“动词错形/自造词”，本档案主归 L2、次标签 V1；`geshauen` 主归 L1（不规则过去分词拼写），`kommenn` 在报告里被当拼写，保留在原始条目中。",
        "",
        "### #7 eine neue Wohnung · 第一稿",
        "",
        "- 只取第一稿（第 17–25 行）及对应报告（第 40–696 行）的 10 句编号点，另补 3 条 task（日期/时间矛盾、为什么高兴没写具体、因果链断裂）；练习、Anki 卡、最小改动版/精改版、个人总结不计。",
        "- 报告第 5 句第 3 点把动词搭配与日期矛盾写在一起，本档案拆成 W1 与 task；`Sehr geehren` 拆成 R1（语体）+L1（词形）。日期/编号行不计正文。",
        "",
        "### #8 eine neue Wohnung · 第二稿",
        "",
        "- 第二稿（第 31–37 行）单独成稿，不与第一稿合并；报告第二次重写（第 936 行起）的编号点 + 3 条 task 计入；报告明确表扬的“第 7 句零错误”“deshalb/weil 语序、Grußformel 正确”不建条。",
        "- 原文 `Ich als deine Freund`，报告引作 `als dein Freund`；本档案按批注补 `deine→dein`（C109，N1 黄色）。报告说“本卷约 24 处标注”与其编号点总数 33 不一致，可能只计红黄；未采用 24。",
        "- 原文 `Einladung.Ich`、中文全角逗号、`tüte mir leid` 等按实际原文保留；`nächst jeder tage` 按报告拆成多条（P1/A1/W1/L1）。",
        "",
        "### #9 E-Mail Homeoffice",
        "",
        "- 取文件开头 10 句原稿的 36 个编号点 + 6 条 task 缺口；最小改动版、精改版、四版对照、练习不计。",
        "- 报告说“5 处中文占位词”，原稿实际只有 4 处（适合、食物、完成、惩罚），按 4 个 L2 条目计；报告的“正文约 110 词、形式达标但有效可读词量不足”没有另立 task。",
        "",
        "### #10 Reklamation Bürostuhl · ErgoSitz 24",
        "",
        "- 开头第 15–21 行确实有真实用户原稿（9 句）；报告后文却说“没有附德语原稿”，并给出“模拟原稿”范文。本档案只取开头真实原稿及模块二的逐句批改（33 error + 9 task），范文/模拟稿全部排除。",
        "- 题目只明写 Anrede/Grußformel/≥100 词，未明写 Betreff，报告却把 Betreff 列为硬任务；按报告收为 task 并留痕。缺失的 Rücksendekosten/Frist 等与对应语言条目合并处理，不重复计 task。",
        "",
        "### #11 Arbeit neu denken",
        "",
        "- 取唯一稿（第 21–25 行）10 句编号点 + 第 2 句④的缺谓语残句 + 后文“为什么想法只有 60 分”中的 5 条 task/篇章缺口；高级改写、四版对照的改写不计。",
        "- 原文第 16–19 行有 `# Anschriben / Arbeit_Neu_Denken / 198` 等非正文，报告未批改，未建条。**用户明确要求“完全不计字数”，故无字数 task**，报告也未计。",
        "- 报告前后对任务完成度矛盾：模块一说三个任务点已覆盖，后文表格却判“回应论坛论点=❌、个人经历=⚠️、个人观点=最低限度”；task 条目以后文具体诊断为准。报告引文 `Kenzentrieren` 与原文 `Kenzentieren` 不同，original 用原文。",
        "",
        "### #12 Onlinehandel / leere Innenstädte · 第一稿",
        "",
        "- 取 “### 64” 下第一稿（第 15–18 行）7 句编号点 + 3 条 task；第二稿另立 #13。模块一/三/四/五/六的改写、方法论、练习、个人总结均不计。",
        "- “### 64”含义不明（疑为草稿/版本标记），不作词数：实测 84 词，报告约 85 词，符合题目约 80 词。报告标蓝的语法/中式结构仍属 error（severity 保留 blue）；E67 主谓一致是报告顺带“＋1”，已单列。",
        "",
        "### #13 Onlinehandel / leere Innenstädte · 第二稿",
        "",
        "- 取 “# 第二次写” 下第二稿（第 23–26 行，含中文日期行）及对应报告，共 36 条；范文段、练习、高级改写不计。",
        "- **原文与报告引文多处不一致**：原文 `gefeut`、`local`（两处）、`billiger`、`Wirkshäft`、S8 语序 `im Internet erhalten`，报告写作 `gefreut`、`lokale`、`günstiger`、`Wirtschäft` 等。original 一律用原文，correction 按报告；报告未单列的 `local→lokal`、`gefeut→gefreut` 拼写未另造条目，只在相关 note 说明。",
        "- 报告说“Vorteile 在 4 句出现 3 次”，原文实为 S4、S8 共 2 次，E140 note 已标疑。“### 145”不作词数（实测 86 词）。S2/S3 被报告判语法正确，归 style；S8 被报告称搭配不成立，归 error（severity 保留 yellow）。",
        "",
        "### #14 welche Hausaufgaben",
        "",
        "- **文件实际有三块文本**：Maria 的来信（46 词）、标“47”的回信、标“100”的回信。报告把第一块当题目来信不批；逐句精批针对的是回信，但报告引文同时与 47 版、100 版都有个别出入：报告 `Liebe Lopez` vs 实际 `Liebe Maria`；报告 `graudliere`/`glüclich` vs 47 版 `gratuliere`/`glüclichen`；报告 `zu üben` vs 实际 `zu geübt`；报告 `über Antworten` vs 47 版 `über die Antworten`。",
        "- **本档案只计报告逐句批改的那一封回信**，以报告批注为可核对底稿抽取；原始抽取有 27 条（后审计删 3 条、改 7 条，最终 24 条）。标“100”的版本只有零散对照、没有逐句批改，未单独建稿（若你视其为第二稿，需要重新批改才能抽取，不能由本档案代批）。",
        "- **审计改动**：删 F01（利用 `Liebe Lopez` 判 du/Sie 混用——实际是 `Liebe Maria`，du 路线本身可以）、F02（`graudliere→gratuliere`，实际已写对）、F24（由报告独有的 `Antworten` 无冠词引出的条目，实际 47 版有 `die Antworten`）；改 F03/F04/F05/F06/F18/F23/F25（见下一节）。F04/F18/F25 保留是因为真实存在“Liebe Maria + du/dir + Mit freundlichen Grüßen”的 du 正文 + 正式结尾混搭；若你的老师接受 du 路线，应改结尾而非改正文。",
        "- 分数 45/100 是 B1 教学模拟估分，文件开头 47、100 含义未说明，不当作字数/官方分。",
        "",
        "### #15 未命名（给 Sabine 的邮件）",
        "",
        "- 只取 Schreiben Teil 1 非正式邮件（第 23–28 行，报告模块二 S1–S9）；Teil 2/3 只有题目、无用户原文，不抽。",
        "- `Liebe Sabine` 是被报告判为正确的称呼，无错不建条；N36 `Libe Gruße.` 只在原文出现一次的笔误风格项里，保留在 style 附录，不混入错误计数。报告说约 83 词、40/100 教学模拟；开头 331、410 含义不明，不作字数。",
        "",
        "### #16 Online-Shop · ErgoSitz 24",
        "",
        "- 取开头第 20–28 行真实 Reklamation 原文（9 句 + 缺结尾）+ 模块二 38 个编号点 + 7 条 task；模块三示例、四/五练习、六最小改动/精改/全文汇总均不计。",
        "- 字数有 149（卷首）与约 115–120（报告）两个口径，均非精确实测；报告称“有效可读内容低于 B2 100 词要求”，但未单列为 task。",
        "- G36 `entgegentnehmen ich→nehme ich … entgegen` 的**可分动词语序错误成立**；报告还说“主语 ich 不能放在变位动词之后（除非疑问句或倒装）”，但本句前有条件从句，主句动词居首、主语紧随属合法倒装，该附加说法存疑，已在 why/note 保留。",
        "",
        "## 四、原始抽取的审计改动（F 组）",
        "",
        "原始 `_data/extract/group_F.json` 保留未改；最终采用 `_data/entries_final.json`。审计只动 `welche Hausaufgaben` 的 F 组，共删 3 条、修改 7 条，未触碰源文件。",
        "",
        "| 编号 | 处理 | 依据 / 结果 |",
        "|---|---|---|",
        "| F01 | 删除 | 报告用 `Liebe Lopez` 判称呼/语域；实际为 `Liebe Maria`，du 路线本身可以。 |",
        "| F02 | 删除 | 报告引 `graudliere` 并改 `gratuliere`；实际原文已写 `gratuliere`，无此拼写错。 |",
        "| F24 | 删除 | 报告据 `Antworten` 无冠词另立条；实际 47 版为 `über die Antworten`，原文无此错。 |",
        "| F03 | 修改 | original 改为实际 `gratuliere dir zu einer glüclichen Familienfeier`；correction 用报告建议 `Ich wünsche Ihnen eine schöne Familienfeier`；保留“场合用 wünschen 更自然”的搭配点（P1）。 |",
        "| F04 | 修改说明 | original `dir` 保留；why/note 明确：真实 `Liebe Maria` 是 du 路线，若统一 du 应保留 dir 并改结尾；报告按 Sie 路线要求 Ihnen。 |",
        "| F05 | 修改并改类 | original 改为实际 `glüclichen`，correction `glücklichen`；归 L1（漏 k 的拼写），不按报告的 `glüclich` 合并批改；`-en` 词尾本身对。 |",
        "| F06 | 修改 | original 改为实际 `glüclichen Familienfeier`；保留 `glücklich` 不适合修饰活动、宜用 `schöne` 的搭配点（W1）；拼写另见 F05。 |",
        "| F18 | 修改说明 | original `du` 保留；注明实际 `Liebe Maria` + du，若走 du 路线则 du 正确、应改正式结尾；只有按报告 Sie 路线才改 Sie。 |",
        "| F23 | 修改说明 | 保留 `über→auf`（sich freuen auf + A 期待未来）；original 用实际 `… über die Antworten`；删去由无冠词 `Antworten` 引出的 F24。 |",
        "| F25 | 修改 | original `Mit freundlichen Grüßen` 保留；correction 改为条件式：全文 Sie 则保留，全文 du 则改 `Viele Grüße / Liebe Grüße`；说明这是 du 正文 + 正式结尾的混搭。 |",
        "",
        "**改动后 F 组**：原始 27 条 → 24 条；F 组总计从 68 → 65；全量语言错误从 610 → 607，条目总数 699 → 696。原 `stats.json` 已按最终数据重算。",
        "",
        "## 五、待确认 / 不要误解的地方",
        "",
        "- **报告分数不是评估你的当前水平。** 它们是当时教练、报告或教学模拟给的参考，并非歌德官方成绩；同一篇里说法也会前后不一致。",
        "- **“报告说有”不等于“原文真有”。** 本档案已按原文校正了能在原文中核对的引文差异；但如果你发现老师接受不同语域路线（如 #14 的 du 路线），以老师当次要求为准。",
        "- **不把范文中的高级句当作你的错误。** 例如报告里的“高分版”“最小改动版”只用于理解建议改法；本档案没有把它们算作你的原文，也没有把其中的错编成你的错误。",
        "- **题目的精准要求以课堂原文为准。** 有的 task 是根据题目与原文对照补录的（#3、#5 等），若你手头有另一版题目，可在 04 的对应 task 中复核。",
        "",
        "---",
        "",
        "## 回到",
        "",
        "- [README.md](./README.md)",
        "- [04_附录_任务完成与风格润色.md](./04_附录_任务完成与风格润色.md)",
        "- [05_错误类型总表与分档说明.md](./05_错误类型总表与分档说明.md)",
        "",
    ]
    return "\n".join(lines)


def main() -> None:
    outputs = {
        "README.md": build_readme(),
        TIER_FILES["T1"]: tier_doc("T1"),
        TIER_FILES["T2"]: tier_doc("T2"),
        TIER_FILES["T3"]: tier_doc("T3"),
        "04_附录_任务完成与风格润色.md": build_appendix(),
        "05_错误类型总表与分档说明.md": build_overview(),
        "06_全部错误明细.md": build_full_details(),
        "07_文章清单与材料边界.md": build_boundaries(),
    }
    for name, text in outputs.items():
        (ROOT / name).write_text(text, encoding="utf-8", newline="\n")
        print(f"wrote {name}: {len(text):,} chars, {text.count(chr(10)) + 1} lines")

    # Sanity checks: every chosen example exists; docs mention all category IDs;
    # full-details has exactly one bullet per error entry.
    for cat, ids in CHOSEN.items():
        for eid in ids.split(","):
            assert eid in BY_ID, (cat, eid)
    full = outputs["06_全部错误明细.md"]
    bullet_ids = re.findall(r"^- \*\*([A-Z]\d+)\*\*　", full, flags=re.M)
    assert len(bullet_ids) == len(set(bullet_ids)) == TOTAL_ERRORS, (len(bullet_ids), len(set(bullet_ids)), TOTAL_ERRORS)
    assert set(bullet_ids) == {e["id"] for e in ENTRIES if e["kind"] == "error"}
    for tier_code in ["T1", "T2", "T3"]:
        page = outputs[TIER_FILES[tier_code]]
        for c in TIER_CATS[tier_code]:
            assert f"## {c}｜" in page, (tier_code, c)
            assert f'id="{c.lower()}"' in page, (tier_code, c)
    assert "607" in outputs["README.md"]
    print("docs validation OK")


if __name__ == "__main__":
    main()
