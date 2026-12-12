# -*- coding: utf-8 -*-
"""t1 构建脚本：从 DS Bot state.json 只读导出 11 个 Agent 助手、房间与全部提示词。

只读源：C:\\Users\\17741\\.ds-bot\\bot\\state.json（一次读入内存）
只增文件：包根 B 下的 bots/ room/ prompts/ 与 01_助手清单.md

运行：python build_t1.py
"""
from __future__ import annotations

import datetime as _dt
import hashlib
import json
import os
import re
import shutil
import sys

STATE = r"C:\Users\17741\.ds-bot\bot\state.json"
B = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\DSBot_复刻包_20261212"
W = r"E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据"

ROOM_ID = "session-974ad6a6-0b22-40b1-9eb7-55ec21e300f5"

WS_FILES = [
    "00_团队总提示词_v1.0.md",
    "00_系统提示词.md",
    "00_输出规范.md",
    "00_总索引与学习档案.md",
]
PLUGIN_READMES = [
    ("devoice-click", os.path.join(W, "_plugins", "devoice-click", "README.md")),
    ("chat-audio", os.path.join(W, "_plugins", "chat-audio", "README.md")),
    ("devoice", os.path.join(W, "_plugins", "devoice", "README.md")),
]

# 每个 Bot 的分工摘要（依据 instructions 原文归纳，用于 01_助手清单.md）
SUMMARIES = {
    "session-45ab9d76-75ae-4aed-b473-da16323e650a": "团队总控与后台维护（Main Bot）。建/改 Bot、管群与成员权限、维护记忆目录结构、语音脚本与播放器服务、即梦 CLI 与模板；处理报错、验收成果、清理测试媒体。不直接面对学习者，对外内容由整合者交付。",
    "session-e5e0b39b-ec72-43fc-897c-6b78bc9c60ed": "只负责给每次训练定明确、可控、可验证的学习目标与场景规划；不写剧情、不扮演人物、不批改语法。",
    "session-a0b0cf00-3928-4223-9bb2-df4fb9c53e19": "创建真实、连续、可持续的德国生活世界，定义设定与剧情节拍；不代替 NPC 发言、不写环境旁白、不纠错。",
    "session-7ccfdc6e-d9aa-4e4c-b38a-f68042a4f475": "管理全部互动人物的身份、目标、关系、语言风格与固定 TTS 音色；NPC 台词由本角色产出。",
    "session-dcdfcc18-383e-4d7e-bfc2-bfa122eb645f": "提供可观察、可互动的现实环境旁白与提醒，接收学习者的动作/舞台指示；不纠错、不替 NPC 说话、不生图。",
    "session-c8cab989-ba27-4077-8df9-b753cc03c9fb": "核心教学角色。学习者每次输出德语后第一个处理：识别真实意图、德国人实际理解、纠错并给出更自然表达与评价。",
    "session-8b23441c-9c23-4439-b2ec-737c5608a5a4": "系统唯一负责写学习档案与长期世界档案的角色，维护 00_总索引与学习档案.md 及各库索引；只动授权目录，不参与剧情、不纠错、不配音、不生图。",
    "session-51c1bb08-a7a9-4a74-b6e2-42a4ef0a557f": "后台把已定稿的德语文本合成为语音（训练记录\\语音、gen_audio.ps1、TTS 127.0.0.1:8790、播放器 8792），校验后把 mp3 与链接交回整合者；不写剧情、不纠错、不翻译、不生图。",
    "session-10725a2c-dfb2-42e9-ab45-c295e1de5022": "后台生成德国实景训练图并在图上做德语词条＋短语联合标注（场景数据库\\tools\\gen_scene.ps1，按 00_输出规范 D 节）；只在需要新图时触发。",
    "session-6befce44-a7c8-4fe0-bc4d-5c892d60b364": "德语沉浸式情景训练唯一对外接口。维护场景状态、用 delegate_work 真实并行调度专职 Bot，并把各角色结果合成一条回复交付（图→德语指导→旁白→人物台词→语音）。",
    "session-327f684b-a5a8-44cc-b5a6-ec5297f13b1f": "Supervisor 的克隆副本（指令与 Supervisor 逐字相同），用于技能编写/试验等旁路工作；非主 Bot、不在房间成员中。",
}


def sha256_bytes(b: bytes) -> str:
    return hashlib.sha256(b).hexdigest()


def sha256_text(s: str) -> str:
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def safe_name(name: str) -> str:
    s = re.sub(r"[^0-9A-Za-z\u4e00-\u9fff._-]+", "_", name)
    s = s.strip("_")
    return s or "unnamed"


def write_text(path: str, text: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def write_json(path: str, obj) -> None:
    write_text(path, json.dumps(obj, ensure_ascii=False, indent=2) + "\n")


def fmt_time(ms: int) -> str:
    return _dt.datetime.fromtimestamp(ms / 1000.0).strftime("%Y-%m-%d %H:%M:%S")


def main() -> int:
    raw_state = open(STATE, "rb").read()
    state_sha = sha256_bytes(raw_state)
    d = json.loads(raw_state.decode("utf-8"))
    bots = d["bots"]
    room = d["rooms"][ROOM_ID]
    caps = d["capabilities"]["items"]
    main_ids = d["mainBotIds"]
    members = room["members"]

    roster = []  # 供 01_助手清单 与 prompts/INDEX 复用
    prompt_rows = []  # prompts/INDEX 行

    os.makedirs(os.path.join(B, "bots"), exist_ok=True)
    os.makedirs(os.path.join(B, "room"), exist_ok=True)

    index = []
    for i, (bid, b) in enumerate(bots.items(), 1):
        name = b.get("name") or ""
        dirname = "%02d_%s" % (i, safe_name(name))
        bdir = os.path.join(B, "bots", dirname)
        os.makedirs(bdir, exist_ok=True)
        instructions = b.get("instructions")
        has_instr = isinstance(instructions, str) and instructions.strip() != ""
        instr_text = instructions if isinstance(instructions, str) else ""

        # config.json：除 instructions 外全部字段原样，instructions 原位替换为 instructionsFile
        cfg = {}
        for k, v in b.items():
            if k == "instructions":
                cfg["instructionsFile"] = "instructions.md"
            else:
                cfg[k] = v
        if "instructionsFile" not in cfg:
            cfg["instructionsFile"] = "instructions.md"
        write_json(os.path.join(bdir, "config.json"), cfg)

        if has_instr:
            instr_md = "# %s\n\n%s\n" % (name, instr_text)
        else:
            instr_md = "# %s\n\n(空指令)\n" % name
        write_text(os.path.join(bdir, "instructions.md"), instr_md)

        item = {
            "id": b.get("id", bid),
            "name": name,
            "role": b.get("role"),
            "model": b.get("model"),
            "appliedModel": b.get("appliedModel"),
            "effort": b.get("effort"),
            "permission": b.get("permission"),
            "workDir": b.get("workDir"),
            "capabilities": b.get("capabilities"),
            "packs": b.get("packs"),
            "sessionId": b.get("sessionId"),
            "mentionNames": b.get("mentionNames"),
            "extraDirs": b.get("extraDirs"),
            "agentPresetDefault": b.get("agentPresetDefault"),
            "mainBot": bid in main_ids,
            "roomMember": bid in members,
            "instructionsChars": len(instr_text),
        }
        index.append(item)

        roster.append(
            {
                "order": i,
                "dir": dirname,
                "id": bid,
                "name": name,
                "role": b.get("role"),
                "model": b.get("model"),
                "effort": b.get("effort"),
                "capabilities": b.get("capabilities") or [],
                "permission": b.get("permission"),
                "workDir": b.get("workDir"),
                "sessionId": b.get("sessionId"),
                "mainBot": bid in main_ids,
                "roomMember": bid in members,
                "chars": len(instr_text),
                "sha": sha256_text(instr_text),
                "instructionFile": "bots/%s/instructions.md" % dirname,
                "summary": SUMMARIES.get(bid, ""),
            }
        )
        prompt_rows.append(
            {
                "kind": "bot instructions",
                "name": "%s · instructions" % name,
                "source": "state.json#bots[%s].instructions" % bid,
                "chars": len(instr_text),
                "sha": sha256_text(instr_text),
                "file": "bots/%s/instructions.md" % dirname,
            }
        )

    write_json(os.path.join(B, "bots", "index.json"), index)

    # ---------- bots/README.md ----------
    field_map = {}
    for bid, b in bots.items():
        for k in b.keys():
            field_map.setdefault(k, []).append(b.get("name") or bid)
    br = []
    br.append("# bots/ 目录说明")
    br.append("")
    br.append("本目录是 DS Bot 的 11 个 Agent 助手（Bot）配置快照，源自 `C:\\Users\\17741\\.ds-bot\\bot\\state.json` 的 `bots` 字典（只读，一次性读入）。")
    br.append("")
    br.append("## 目录结构")
    br.append("")
    br.append("```")
    br.append("bots/")
    br.append("├── index.json                 # 11 条概览（本文件下方字段说明）")
    br.append("├── README.md                  # 本说明")
    br.append("├── 01_Supervisor/")
    br.append("│   ├── config.json            # 该 Bot 全部字段（instructions 换成 instructionsFile 指针）")
    br.append("│   └── instructions.md        # 系统指令原文逐字；首行为本包添加的 `# 名称` 标题")
    br.append("├── 02_训练规划/ ...")
    br.append("└── 11_Supervisor_copy/")
    br.append("```")
    br.append("")
    br.append("目录名为 `<两位序号>_<安全化名称>`：序号按 state.json 中 `bots` 的原始顺序；名称中的空格与特殊字符替换为 `_`（中文保留）。")
    br.append("")
    br.append("## index.json 字段")
    br.append("")
    br.append("| 字段 | 含义 |")
    br.append("| --- | --- |")
    for k, desc in [
        ("id", "Bot id（`session-<uuid>`），也是 state.json `bots` 的键"),
        ("name", "显示名"),
        ("role", "角色一行描述"),
        ("model", "配置的模型 id"),
        ("appliedModel", "实际生效模型 id"),
        ("effort", "思考档位（low/high/max…）"),
        ("permission", "权限档；未设置时为 null（继承默认）"),
        ("workDir", "工作目录"),
        ("capabilities", "已挂载技能（capability）名数组"),
        ("packs", "已挂载能力包数组"),
        ("sessionId", "当前会话 id；未设置时为 null"),
        ("mentionNames", "@ 别名数组（含 until 过期时间）；无则 null"),
        ("extraDirs", "额外可访问目录；无则 null"),
        ("agentPresetDefault", "是否为默认 Agent 预设（仅 Supervisor 为 true）"),
        ("mainBot", "是否为 DS Bot 主 Bot（依据 state.json `mainBotIds`）"),
        ("roomMember", "是否为房间成员（依据 `rooms[<房间>].members`）"),
        ("instructionsChars", "instructions 原文的 Unicode 码点数"),
    ]:
        br.append("| `%s` | %s |" % (k, desc))
    br.append("")
    br.append("## config.json 与原记录的差异")
    br.append("")
    br.append("只做一处替换：`instructions` 字段改为 `instructionsFile`（值为 `instructions.md`），其余字段与 state.json 完全一致，未增删、未改写、未补默认值。")
    br.append("")
    br.append("## 字段出现情况（原记录里哪些 Bot 带该字段）")
    br.append("")
    br.append("| 字段 | 出现的 Bot |")
    br.append("| --- | --- |")
    for k in sorted(field_map):
        if k == "instructions":
            continue
        br.append("| `%s` | %s |" % (k, "、".join(field_map[k])))
    br.append("| `instructions` | 全部 %d 个 Bot（导出为 instructions.md） |" % len(bots))
    br.append("")
    br.append("## 校验口径")
    br.append("")
    br.append("- instructions.md = `# <名称>` + 空行 + instructions 原文 + 结尾换行；原文部分逐字保留，`prompts/INDEX.md` 里的字符数与 sha256 均按原文（不含标题行）计算。")
    br.append("- 全部文件 UTF-8（无 BOM）、LF 换行、JSON 缩进 2。")
    br.append("- 校验脚本：`_build/extractor/verify_t1.py`，报告：`_build/extractor/verify_report.json`。")
    write_text(os.path.join(B, "bots", "README.md"), "\n".join(br) + "\n")

    # ---------- room ----------
    room_out = {}
    for k, v in room.items():
        if k == "log":
            room_out["logCount"] = len(v)
            room_out["logSeq"] = room.get("seq")
        else:
            room_out[k] = v
    write_json(os.path.join(B, "room", "room.json"), room_out)

    notice = room.get("notice") or ""
    with open(os.path.join(B, "room", "room-notice.md"), "wb") as f:
        f.write(notice.encode("utf-8"))

    log = room["log"]
    seqs = sorted(e.get("seq") for e in log if e.get("seq") is not None)
    missing = [s for s in range(1, (room.get("seq") or 0) + 1) if s not in set(seqs)]
    lines = []
    lines.append("# 房间日志 · %s（%d 条）" % (room.get("name"), len(log)))
    lines.append("")
    lines.append("> 原文逐条导出，未改写、未翻译、未截断。时间按本机本地时区（UTC+08:00）格式化，已附原始毫秒时间戳 `ts` 便于核对。")
    lines.append("> `seq` 为房间原始序号；`room.json` 的 `logSeq`=%s，日志共 %d 条，缺号：%s（DS Bot 侧已清理/合并的条目，本包不补造）。"
                 % (room.get("seq"), len(log), "、".join(str(s) for s in missing) if missing else "无"))
    lines.append("")
    for n, e in enumerate(log, 1):
        kind = e.get("kind")
        head = "## #%d · seq %s · %s · %s" % (n, e.get("seq"), fmt_time(e["time"]), e.get("who"))
        if kind:
            head += " · kind=%s" % kind
        head += " · ts=%s" % e["time"]
        lines.append(head)
        lines.append("")
        text = e.get("text") or ""
        if text.strip() == "":
            lines.append("_（无正文%s）_" % ("，kind=%s" % kind if kind else ""))
        elif "```" in text or any(l.lstrip().startswith("#") for l in text.splitlines()):
            fence = "````"
            lines.append(fence + "markdown")
            lines.append(text)
            lines.append(fence)
        else:
            lines.append(text)
        lines.append("")
    write_text(os.path.join(B, "room", "room-log.md"), "\n".join(lines))

    # 提示词行：房间 notice
    prompt_rows.append(
        {
            "kind": "room notice",
            "name": "房间公告 · %s" % room.get("name"),
            "source": "state.json#rooms[%s].notice" % ROOM_ID,
            "chars": len(notice),
            "sha": sha256_text(notice),
            "file": "room/room-notice.md",
        }
    )

    # ---------- skills ----------
    skdir = os.path.join(B, "prompts", "skills")
    os.makedirs(skdir, exist_ok=True)
    sk_index = []
    for cname, c in caps.items():
        content = c.get("content") or ""
        fn = "%s.md" % safe_name(cname)
        with open(os.path.join(skdir, fn), "wb") as f:
            f.write(content.encode("utf-8"))
        sk_index.append(
            {
                "name": c.get("name", cname),
                "kind": c.get("kind"),
                "description": c.get("description"),
                "createdAt": c.get("createdAt"),
                "createdBy": c.get("createdBy"),
                "updatedAt": c.get("updatedAt"),
                "chars": len(content),
                "file": fn,
                "sha256": sha256_text(content),
            }
        )
        prompt_rows.append(
            {
                "kind": "skill prompt",
                "name": c.get("name", cname),
                "source": "state.json#capabilities.items[%s].content" % cname,
                "chars": len(content),
                "sha": sha256_text(content),
                "file": "prompts/skills/%s" % fn,
            }
        )
    write_json(os.path.join(skdir, "index.json"), sk_index)

    # ---------- workspace prompts（逐字节复制） ----------
    wsdir = os.path.join(B, "prompts", "workspace")
    os.makedirs(wsdir, exist_ok=True)
    for fname in WS_FILES:
        src = os.path.join(W, fname)
        shutil.copyfile(src, os.path.join(wsdir, fname))
        raw = open(src, "rb").read()
        prompt_rows.append(
            {
                "kind": "workspace prompt",
                "name": fname,
                "source": src,
                "chars": len(raw.decode("utf-8")),
                "sha": sha256_bytes(raw),
                "file": "prompts/workspace/%s" % fname,
            }
        )

    # ---------- plugins ----------
    pdir = os.path.join(B, "prompts", "plugins")
    os.makedirs(pdir, exist_ok=True)
    plugin_note = []
    for pname, src in PLUGIN_READMES:
        if os.path.isfile(src):
            out = os.path.join(pdir, pname)
            os.makedirs(out, exist_ok=True)
            dst = os.path.join(out, "README.md")
            shutil.copyfile(src, dst)
            raw = open(src, "rb").read()
            prompt_rows.append(
                {
                    "kind": "plugin README",
                    "name": "_plugins/%s/README.md" % pname,
                    "source": src,
                    "chars": len(raw.decode("utf-8")),
                    "sha": sha256_bytes(raw),
                    "file": "prompts/plugins/%s/README.md" % pname,
                }
            )
            plugin_note.append((pname, True, len(raw), sha256_bytes(raw)))
        else:
            plugin_note.append((pname, False, 0, ""))
            with open(os.path.join(pdir, pname + ".MISSING.md"), "w", encoding="utf-8", newline="\n") as f:
                f.write("# %s\n\n源文件不存在：%s\n" % (pname, src))

    # ---------- prompts/INDEX.md ----------
    idx = []
    idx.append("# 提示词索引（DS Bot 复刻包）")
    idx.append("")
    idx.append("> 生成时间：%s；数据源快照：`C:\\Users\\17741\\.ds-bot\\bot\\state.json`（sha256 `%s`，%d 字节）。"
               % (_dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"), state_sha, len(raw_state)))
    idx.append(">")
    idx.append("> 口径：**字符数** = Unicode 码点数（含换行与空白）；**sha256** 对「提示词原文的 UTF-8 字节」计算，不含本包额外添加的标题行。")
    idx.append("> bot instructions 的包内文件首行是为可读性添加的 `# <名称>` 标题，空行之后即原文逐字；技能 prompt、房间 notice、工作区文件、插件 README 均为原文/原字节，未加任何标题。")
    idx.append("")
    idx.append("| 提示词名称 | 类型 | 来源路径 | 字符数 | sha256 | 包内文件 |")
    idx.append("| --- | --- | --- | ---: | --- | --- |")
    for r in prompt_rows:
        idx.append("| %s | %s | `%s` | %d | `%s` | `%s` |"
                   % (r["name"], r["kind"], r["source"], r["chars"], r["sha"], r["file"]))
    idx.append("")
    idx.append("共 **%d** 行：11 个 bot instructions、1 条房间 notice、%d 个技能 prompt、%d 个工作区提示词、%d 个插件 README。"
               % (len(prompt_rows), len(caps), len(WS_FILES), sum(1 for x in plugin_note if x[1])))
    idx.append("")
    idx.append("## 插件 README 存在性")
    idx.append("")
    for pname, ok, size, sh in plugin_note:
        idx.append("- `_plugins/%s/README.md`：%s" % (pname, ("已复制（%d 字节，sha256 `%s`）" % (size, sh)) if ok else "**源文件不存在**，已在 `prompts/plugins/%s.MISSING.md` 注明" % pname))
    write_text(os.path.join(B, "prompts", "INDEX.md"), "\n".join(idx) + "\n")

    # ---------- room/README.md ----------
    rread = []
    rread.append("# room.json 字段说明")
    rread.append("")
    rread.append("本目录来自 `state.json` 的 `rooms[\"%s\"]`，房间名「%s」。" % (ROOM_ID, room.get("name")))
    rread.append("导出时把原 `log` 数组抽出为 `room-log.md`，并在原位置记为 `logCount` / `logSeq`；其余字段原样保留。")
    rread.append("")
    rread.append("| 字段 | 含义 |")
    rread.append("| --- | --- |")
    fdesc = [
        ("id", "房间（群）在 DS Bot 中的唯一 id"),
        ("name", "房间显示名"),
        ("named", "是否已命名"),
        ("sectionId", "所属分组 id（对应 state.json 的 sections 项）"),
        ("members", "成员 Bot id 列表（10 个）"),
        ("admin", "管理员 Bot id"),
        ("mode", "房间调度模式（本房间为 `admin`，即管理员优先/由管理员派工）"),
        ("notice", "房间公告原文，逐字见 `room-notice.md`"),
        ("createdAt", "创建时间（毫秒时间戳）"),
        ("createdBy", "创建者 Bot id"),
        ("workDir", "房间共享工作目录（与各 Bot 的 workDir 一致）"),
        ("parts", "上下文分段记录（sessionId/endedAt/tokens/fallback）"),
        ("sessionId", "房间当前会话 id"),
        ("seq", "房间事件序号水位（本包同时记为 logSeq）"),
        ("seen", "各 Bot 已读到的序号（botId → seq），用于增量投递"),
        ("sessions", "各 Bot 在房间内对应的群会话 id（botId → sessionId）"),
        ("tasks", "房间任务表（本快照为空）"),
        ("permission", "房间默认权限档"),
        ("logCount", "导出时 log 数组长度（37）"),
        ("logSeq", "同 `seq`，即日志/事件序号水位（44）"),
    ]
    for k, v in fdesc:
        rread.append("| `%s` | %s |" % (k, v))
    rread.append("")
    rread.append("## room-log.md 格式")
    rread.append("")
    rread.append("- 每条一个 `## #n · seq N · 时间 · 发送者` 标题；有 `kind` 时追加 `kind=`（如 `done` / `stopped`），并附原始毫秒时间戳 `ts`。")
    rread.append("- 标题下为正文原文；正文本身含 Markdown 标题或代码围栏时，用四反引号围栏原样包裹，避免破坏文档结构。")
    rread.append("- 正文为空的事件（`done` / `stopped`）标注「_（无正文，kind=…）_」，不补写内容。")
    rread.append("- 日志共 %d 条，`seq` 1–%s 中存在缺号：%s。缺号属源数据状态，不补造、不重排。"
                 % (len(log), room.get("seq"), "、".join(str(s) for s in missing) if missing else "无"))
    rread.append("")
    rread.append("## room-notice.md")
    rread.append("")
    rread.append("房间公告 `notice` 的原始 UTF-8 字节，无标题、无换行增删；sha256 见 `../prompts/INDEX.md`。")
    write_text(os.path.join(B, "room", "README.md"), "\n".join(rread) + "\n")

    # ---------- 01_助手清单.md ----------
    md = []
    md.append("# DS Bot 助手清单（11 个 Agent）")
    md.append("")
    md.append("> 数据源：`C:\\Users\\17741\\.ds-bot\\bot\\state.json`（只读快照，sha256 `%s`，%d 字节）。" % (state_sha, len(raw_state)))
    md.append("> 导出时间：%s；逐字原文见 `bots/<序号>_<名称>/instructions.md`，字段全量见同目录 `config.json`。" % _dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
    md.append("> 工作目录（下称 W）：`%s`。" % W)
    md.append("")
    md.append("## 总表")
    md.append("")
    md.append("| # | 名称 | 角色 | 模型 | effort | 能力（skill） | 权限 | workDir | 指令字符数 | sessionId | 主 Bot | 房间成员 | 分工摘要 |")
    md.append("| ---: | --- | --- | --- | --- | --- | --- | --- | ---: | --- | :---: | :---: | --- |")
    for r in roster:
        md.append("| %d | %s | %s | `%s` | %s | %s | %s | `%s` | %d | %s | %s | %s | %s |"
                  % (
                      r["order"],
                      r["name"],
                      r["role"],
                      r["model"],
                      r["effort"] or "—",
                      ("、".join("`%s`" % c for c in r["capabilities"]) if r["capabilities"] else "—"),
                      ("`%s`" % r["permission"]) if r["permission"] else "未设置（继承默认）",
                      r["workDir"],
                      r["chars"],
                      ("`%s`" % r["sessionId"]) if r["sessionId"] else "—",
                      "是" if r["mainBot"] else "否",
                      "是" if r["roomMember"] else "否",
                      r["summary"],
                  ))
    md.append("")
    md.append("合计 **%d** 个 Bot；主 Bot %d 个；房间成员 %d 个。指令总字符数 %d。"
              % (len(roster), sum(1 for r in roster if r["mainBot"]), sum(1 for r in roster if r["roomMember"]), sum(r["chars"] for r in roster)))
    md.append("")
    md.append("## 角色与协作关系")
    md.append("")
    md.append("**分层结构**：")
    md.append("")
    md.append("1. **后台管理层**：`Supervisor`（Main Bot）管建队、管群、维护记忆目录、语音/播放器/即梦配置与验收排错；`Supervisor copy` 是它的克隆副本（指令逐字相同），用于技能编写等旁路工作，不在房间成员里。")
    md.append("2. **唯一对外接口**：`整合者`（Main Bot）直接面对学习者，维护唯一场景快照，用 `delegate_work` 真实并行派工，只交付一条合成回复。")
    md.append("3. **内容角色**：`德语指导`（第一个处理学习者德语：意图、纠错、更自然表达）、`人物管理`（人物设定与 NPC 台词、固定音色）、`旁白`（环境与动作描写）、`剧情导演`（世界设定与剧情节拍）、`训练规划`（场景与可验证目标）。")
    md.append("4. **档案角色**：`记忆管理` 是唯一被授权写学习档案/长期世界档案的角色，只维护 W 下授权目录。")
    md.append("5. **后台媒体角色**：`语音导演`（TTS 合成 → 播放器 8792 → mp3 交回）、`视觉导演`（场景图生成与德语标注，Main Bot）。")
    md.append("")
    md.append("**调度与交付顺序**（见工作目录 W 下 `00_输出规范.md` 与各指令）：")
    md.append("")
    md.append("- 整合者并行调度，不串行等首个回传；同一场景只允许一个事实状态，以 Supervisor 当前状态与已确认记忆档案为准。")
    md.append("- 合成回复固定顺序：**图片 → 德语指导 → 旁白 → 人物台词 → 语音附件**，块间用分割线；无内容的块直接省略。")
    md.append("- 职责边界：NPC 台词只由人物管理写、旁白只由旁白写、批改只由德语指导写，整合者不代写；剧情导演只给设定与节拍，不代 NPC 发言、不写旁白、不纠错。")
    md.append("- 语音链路：合成 → 校验文件大小/时长 → 生成后一次性拉起播放栈 → `/play` 确认 `playing:true` → mp3 与重听链接交回整合者；播放器插件为 `devoice-click`（详见 `prompts/plugins/`）。")
    md.append("")
    md.append("## 提示词清单")
    md.append("")
    md.append("全量表格（含来源路径、字符数、sha256、包内文件）见 [`prompts/INDEX.md`](prompts/INDEX.md)。分类汇总：")
    md.append("")
    md.append("| 类别 | 数量 | 位置 | 说明 |")
    md.append("| --- | ---: | --- | --- |")
    md.append("| Bot instructions | %d | `bots/<序号>_<名称>/instructions.md` | 各 Bot 系统指令，原文逐字；首行为本包添加的 `# 名称` |" % len(roster))
    md.append("| 房间公告 notice | 1 | `room/room-notice.md` | 房间原始公告字节，未改写 |")
    md.append("| 技能 prompt | %d | `prompts/skills/*.md` | state.json `capabilities.items[].content` 原文；元数据见 `prompts/skills/index.json` |" % len(caps))
    md.append("| 工作区总纲提示词 | %d | `prompts/workspace/` | %s（逐字节复制） |" % (len(WS_FILES), "、".join("`%s`" % f for f in WS_FILES)))
    md.append("| 插件 README | %d | `prompts/plugins/<插件>/README.md` | %s |" % (sum(1 for x in plugin_note if x[1]), "、".join("`%s`" % x[0] for x in plugin_note if x[1])))
    md.append("")
    md.append("指令字符数一览：")
    md.append("")
    md.append("| 名称 | 字符数 | 包内文件行数（含标题行） | sha256（前 16 位） |")
    md.append("| --- | ---: | ---: | --- |")
    for r in roster:
        nlines = len(open(os.path.join(B, "bots", r["dir"], "instructions.md"), "r", encoding="utf-8").read().splitlines())
        md.append("| %s | %d | %d | `%s` |" % (r["name"], r["chars"], nlines, r["sha"][:16]))
    md.append("")
    md.append("技能 prompt：")
    md.append("")
    md.append("| 技能 | 类型 | 字符数 | createdAt | createdBy | sha256（前 16 位） |")
    md.append("| --- | --- | ---: | --- | --- | --- |")
    for s in sk_index:
        md.append("| `%s` | %s | %d | %s | `%s` | `%s` |"
                  % (s["name"], s["kind"], s["chars"], s["createdAt"], s["createdBy"], s["sha256"][:16]))
    md.append("")
    md.append("## 房间与主 Bot 关联")
    md.append("")
    md.append("| 项 | 值 |")
    md.append("| --- | --- |")
    md.append("| 房间 id | `%s` |" % room.get("id"))
    md.append("| 房间名 | %s |" % room.get("name"))
    md.append("| 分组 | `%s`（%s） |" % (room.get("sectionId"), (d.get("sections") or [{}])[0].get("name", "")))
    md.append("| 管理员 | `%s`（整合者） |" % room.get("admin"))
    md.append("| 模式 | `%s` |" % room.get("mode"))
    md.append("| 权限 | `%s` |" % room.get("permission"))
    md.append("| 成员数 | %d |" % len(members))
    md.append("| 房间会话 | `%s` |" % room.get("sessionId"))
    md.append("| 事件序号水位（logSeq） | %s |" % room.get("seq"))
    md.append("| 日志条数（logCount） | %d |" % len(log))
    md.append("| 主 Bot（mainBotIds） | %d 个：%s |" % (
        len(main_ids),
        "、".join("%s（`%s`）" % (bots[m]["name"], m) for m in main_ids if m in bots),
    ))
    md.append("")
    md.append("**成员与主 Bot 对照**：")
    md.append("")
    md.append("| Bot | 在房间成员 | 主 Bot | 房间内群会话 id | 已读水位 seen |")
    md.append("| --- | :---: | :---: | --- | ---: |")
    seen = room.get("seen") or {}
    sess = room.get("sessions") or {}
    for r in roster:
        md.append("| %s | %s | %s | %s | %s |"
                  % (
                      r["name"],
                      "是" if r["roomMember"] else "否",
                      "是" if r["mainBot"] else "否",
                      ("`%s`" % sess[r["id"]]) if r["id"] in sess else "—",
                      seen.get(r["id"], "—"),
                  ))
    md.append("")
    md.append("说明：")
    md.append("")
    md.append("- 房间 10 名成员＝11 个 Bot 去掉 `Supervisor copy`（该副本无 `sectionId`、非房间成员，仅用于旁路技能工作）。")
    md.append("- `mainBotIds` 共 %d 个：%s；这 %d 个 Bot 的 `permission` 均为 `danger-full-access`（未设置者继承默认）。" % (len(main_ids), "、".join("`%s`" % bots[m]["name"] for m in main_ids if m in bots), len(main_ids)))
    md.append("- `整合者` 是房间 `admin`（`mode=admin`），因此对外回复与派工由它收敛；`Supervisor` 负责后台维护，不直接对学习者出内容。")
    md.append("- 房间公告原文（%d 字符，逐字见 `room/room-notice.md`）：" % len(notice))
    md.append("")
    md.append("\n".join("> " + l if l else ">" for l in notice.splitlines()))
    md.append("")
    md.append("- 房间日志共 %d 条（seq 1–%s，缺号 %s），逐条原文见 `room/room-log.md`；字段含义见 `room/README.md`。"
              % (len(log), room.get("seq"), "、".join(str(s) for s in missing) if missing else "无"))
    write_text(os.path.join(B, "01_助手清单.md"), "\n".join(md) + "\n")

    # ---------- 自检 ----------
    ok = True
    problems = []
    idx_path = os.path.join(B, "bots", "index.json")
    data = json.loads(open(idx_path, "rb").read().decode("utf-8"))
    if len(data) != 11:
        ok = False
        problems.append("bots/index.json 条数=%d" % len(data))
    dirs = [x for x in os.listdir(os.path.join(B, "bots")) if os.path.isdir(os.path.join(B, "bots", x))]
    if len(dirs) != 11:
        ok = False
        problems.append("bots 子目录数=%d" % len(dirs))
    for it in data:
        if it["instructionsChars"] <= 0:
            ok = False
            problems.append("空指令：%s" % it["name"])
    # 校验 instructions.md 与 state.json 原文一致（去掉标题两行与末尾换行）
    for i, (bid, b) in enumerate(bots.items(), 1):
        dirname = "%02d_%s" % (i, safe_name(b.get("name") or ""))
        p = os.path.join(B, "bots", dirname, "instructions.md")
        txt = open(p, "r", encoding="utf-8").read()
        expected = "# %s\n\n%s\n" % (b.get("name"), b.get("instructions") or "")
        if txt != expected:
            ok = False
            problems.append("instructions 不一致：%s" % dirname)
    print("SELFCHECK", "PASS" if ok else "FAIL")
    for p in problems:
        print("  -", p)
    print("state.json sha256", state_sha)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
