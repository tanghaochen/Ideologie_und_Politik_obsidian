# 语音栈副本（player_server 8792 + 启动脚本）

> 来源：`E:\obsidianData\obsidianNote-master\obsidianNote-master\政治思想文化成长\语言学习\德语\AI对话数据\训练记录\语音\`
> 导出时间：2026-12-12（Asia/Hong_Kong）｜只读复制，源目录未改动
> 本目录**只放代码与清单**；音频本体（`audio\*.mp3`、`.wavcache\*.wav`）不复制，清单见 `audio-manifest.json`。

## 1 文件清单

| 文件 | 大小 | 作用 |
| --- | ---: | --- |
| `player_server.py` | 33,952 B | 播放服务主程序（HTTP 服务，端口 8792，三引擎 winsound/MCI/ffplay） |
| `start_voice_stack.vbs` | 8,293 B | 无控制台启动/控制脚本（纯 COM `ServerXMLHTTP`，不依赖 PowerShell）；`--play <id>` 可按需起播 |
| `media_server.py` | 4,385 B | **旧件**：通用媒体服务（端口 **8794**，`GET /media?path=`，支持 Range），已被 player_server 取代，仅为完整性保留 |
| `player_launcher.vbs` | 321 B | 启动**桌面播放器**（调 `player_app.ps1`，无控制台）；与本包 `player_app.ps1` 不在一起，缺该文件时此脚本无效 |
| `audio-manifest.json` | — | 音频与 WAV 缓存的文件名/大小/时长/sha256 清单（不复制本体） |

> 同一源目录里还有 `player_app.ps1`（桌面播放器）、`_试听测试\`、`scripts\`、`组件\`、`out_*\`、`.venv` 等，均**未**纳入本包；其中 `player_app.ps1` 若需要请从原目录自取（`player_launcher.vbs` 依赖它）。

## 2 启动方式（三选一）

```bat
REM A. 推荐：无控制台后台起服务（DS Bot 内 devoice-click 走的是 via=vbs 路径）
wscript "E:\...\AI对话数据\训练记录\语音\start_voice_stack.vbs"

REM B. 带控制台看日志（调试用）
cd /d "E:\...\AI对话数据\训练记录\语音"
python player_server.py

REM C. 只起一次播放（不常驻）：DS Bot 里点 ▶ 时 devoice-click 会自动调用
wscript start_voice_stack.vbs --play s02-m20
```

- 依赖：Python 3.14（`python` 在 PATH 中；`start_voice_stack.vbs` 默认用 `python`，可用环境变量/参数改）、ffmpeg/ffplay/ffprobe（**路径硬编码**，见 §6）。
- 停止：`curl "http://127.0.0.1:8792/shutdown"`（服务会在 150ms 后自行退出）。

## 3 端口与接口

`player_server.py` 监听 `127.0.0.1:8792`（仅本机），全部 **GET**（`do_POST` 直接复用 `do_GET`）：

| 路径 | 关键参数 | 说明 |
| --- | --- | --- |
| `/play` | `id` 或 `path`、`engine=auto/fast/ffplay/mci`、`start=秒` | 起播；`auto` = 从 0 秒起用 `fast`，需中途定位用 `ffplay` |
| `/warm` | `id` / `path` | 预转 WAV + 预量时长（命中 0.3ms，首次转码 150–180ms） |
| `/status` | 可带 `id` | 返回 `ok / id / playing / paused / seekable / position / duration / engine / mci_mode / mci_ready / finished / mci_err`；带 `id` 时附 `found` |
| `/pause` `/resume` `/toggle` `/stop` | — | 暂停/继续/切换/停止（`fast` 引擎不支持暂停） |
| `/seek`（别名 `/position`） | `pos`（或 `t`） | 定位；只有 `mci` / `ffplay` 可定位 |
| `/autoplay` `/load` `/reset` `/latest` `/list` `/prewarm` | — | 自动播放/预载/清占用记录/最新一条/列表/批量预转 |
| `/playimg`（别名 `/play.png`） | `id` | 返回 1×1 PNG，HTTP 200/404 兼作播放回执（浏览器 `<img>` 可用） |
| `/online.png` `/ping.png` | — | 探活图片 |
| `/btn` `/replay` | `id` | 返回一个“▶ 重播”HTML 页，页面内自动 `fetch('/play')` 并自关 |
| `/shutdown` | — | 退出服务 |

- `media_server.py`（旧件）监听 **8794**：`GET /media?path=<相对 AI对话数据 的路径>`，支持 `Range`，CORS 全开，MIME 覆盖 mp3/wav/m4a/ogg/opus/flac/aac。**当前链路不使用它**。

## 4 三引擎差异（为什么“快”和“能拖”不能兼得）

| 引擎 | 实现 | 首次出声 | 暂停 | 定位/seek | 备注 |
| --- | --- | ---: | :---: | :---: | --- |
| `fast` | `winsound.PlaySound(..., SND_FILENAME + SND_ASYNC + SND_NODEFAULT)`（WinMM，进程内） | **2–19 ms** | ❌ | ❌ | 服务内直接播放，最快；必须先是 WAV（见 `.wavcache`）；同一时刻只能播一个（再一次调 `PlaySound` 会顶掉上一段） |
| `mci` | `mciSendString`（waveaudio 设备，别名 `dsbwav`） | 首开约 40–60 ms | ✅ | **✅ 40–57 ms** | 支持 `seek/pause/resume`；中文路径下 MCI 打不开，所以 WAV 会**镜像**到 `%TEMP%\dsb-player\`；MCI 设备与线程绑定，全部调用串行提交到单线程执行器 |
| `ffplay` | 子进程 `ffplay -nodisp -autoexit -ss` | 200–350 ms | ✅ | ✅ | 兜底：`fast`/MCI 都不可用时用；启动慢 |

- `devoice-click` 默认请求 `engine=fast`（从 0 秒起），需要拖动进度条时客户端会改用 `seek` → 服务端走 MCI；实测徽章上的 `ID · 延迟ms · 引擎` 就是这三者。
- 实测（插件 README）：首播 2–19 ms、pause/resume 12–15 ms、seek 40–57 ms、重播 2–4 ms。

## 5 音频目录约定

```
训练记录\语音\
├─ audio\                 ← 音频本体（mp3，文件名 = 消息 ID）
│   └─ s02-m20.mp3
├─ .wavcache\             ← fast 引擎用的 WAV 缓存，键 = <id>-<mp3字节数>-<mtime整数>
│   └─ s02-m20-48213-1765432100.wav
├─ .durations.json        ← 时长缓存（键同上，值=秒）
├─ consumed.json          ← 已消费 ID（自动播放去重用）
└─ .player.lock           ← 单实例锁
```

- **ID 规则**：`s<场景号>-m<消息序号>`（如 `s02-m20`），另允许 `[A-Za-z0-9_-]{1,64}`；`devoice-click` 宿主半用同一正则校验，不合法直接 400。
- 文件名就是 ID，不带扩展名出现在 `devoice` 围栏里；`id=` 只解析 `audio\<id>.mp3`（要别的格式用 `path=`）。
- `.wavcache` **没有自动清理**，只按 key 累积；本次清单收录 15 条，共 6,581,270 B。
- 去重窗口 `DEDUPE_WINDOW = 3.0` 秒：同一 ID 3 秒内重复请求不会重播（只有 `/autoplay` 带 `dedupe=True`；`/play`、`/playimg` 显式 `dedupe=False`，点了就播）。
- `id` 只认 `audio\<id>.mp3`（`ID_RE = ^[A-Za-z0-9_\-]{1,64}$`）；其他扩展名/任意路径要走 `path=`（绝对路径、相对 ROOT，或 audio 目录下的文件名；允许 mp3/wav/m4a/ogg/opus/flac/aac）。

## 6 与 devoice-click 的关系（路由 + 回退）

```
浏览器 ──```devoice 围栏──▶ client.js 渲染 ▶ 卡片
   │  点 ▶
   ├─(1) 同源 fetch: GET /api/devoice-click/play?action=play&id=s02-m20&engine=fast
   │        └─ 宿主 index.js → GET http://127.0.0.1:8792/play?id=s02-m20&engine=fast  (超时 4s；warm 12s)
   ├─(2) 回退：直连 http://127.0.0.1:8792/play?id=...   （宿主半不可用/跨源时）
   └─(3) 最后回退：<img src="http://127.0.0.1:8792/playimg?id=...">  （1×1 PNG 回执）
```

- 宿主半还支持 `via=vbs`：**不**直接 HTTP，而是 `spawn('wscript.exe', [start_voice_stack.vbs, '--play', id])`（`detached` + `windowsHide`），返回 202。用于服务没起、或需要“一次性起播”的场景；`start_voice_stack.vbs` 内部再用 `MSXML2.ServerXMLHTTP` 连 8792，连不上就自己把服务拉起来。
- 因此 **`http` 与 `vbs` 是两条并行通道**：`http` 快、可拿完整状态；`vbs` 稳、不依赖宿主网络栈，代价是拿不到播放位置（只返回 202）。
- 服务端若有 `/status` 可达，客户端卡片会显示实时进度；不可达则只显示“已发送”。

## 7 验证

```bat
REM 服务是否在线
curl http://127.0.0.1:8792/status

REM 期望（JSON，缩进由服务端输出决定）：
REM {"ok": true, "mci_err": "", "id": "...", "playing": true, "paused": false,
REM  "seekable": false, "position": 1.23, "duration": 6.84, "engine": "fast",
REM  "mci_mode": "", "mci_ready": false, "finished": false}

REM 直接播一条（服务端会自行转码）
curl "http://127.0.0.1:8792/play?id=s02-m20&engine=fast"

REM 探活图片（200 即在线）
curl -o nul -w "%%{http_code}\n" http://127.0.0.1:8792/online.png
```

本次打包的静态校验（不启动服务）：

| 命令 | 结果 |
| --- | --- |
| `PYTHONPYCACHEPREFIX=... python -m py_compile voice-stack/player_server.py` | 通过 |
| `PYTHONPYCACHEPREFIX=... python -m py_compile voice-stack/media_server.py` | 通过 |

> 未在此包内启动 8792（遵守“不启停 DS Bot、不动运行时”的约束）；上表为语法级校验。

## 8 依赖与硬编码（换机必改）

`player_server.py` 顶部硬编码了三处本机路径，迁移到别的机器要改：

| 常量 | 当前值 |
| --- | --- |
| `FFMPEG` / `FFPLAY` / `FFPROBE` | `D:\Program Files\ffmpeg-2025-11-12-git-6cdd2cbe32-full_build\bin\{ffmpeg,ffplay,ffprobe}.exe` |
| `ROOT` | `Path(__file__).parent`（= 本文件所在目录，可随目录整体搬迁） |
| `PORT` | `8792` |

`start_voice_stack.vbs` 里的播放服务地址同样写死 `http://127.0.0.1:8792`；`devoice-click/index.js` 里写死 `PLAYER = 'http://127.0.0.1:8792'` 与 `VBS = '...\训练记录\语音\start_voice_stack.vbs'` 的绝对路径 —— **换库位置后这三处要一起改**。

## 9 audio-manifest.json

结构（JSON 缩进 2，`audio` / `wavcache` 都是“分组对象”，不是裸数组）：

```json
{
  "generated_at": "2026-12-12T12:44:34+0800",
  "source_root": "E:\\...\\训练记录\\语音",
  "note": "只登记文件名/大小/时长/sha256，音频本体不入包（体积大且可再生产）。…",
  "audio": {
    "dir": "audio",
    "count": 15,
    "bytes": 1510532,
    "files": [
      {"name": "s02-m20.mp3", "size_bytes": 66395, "duration_sec": 3.264014, "sha256": "8bcb7aa3…"}
    ]
  },
  "wavcache": {
    "dir": ".wavcache",
    "count": 15,
    "bytes": 6581270,
    "files": [
      {"name": "s02-m15-78411-1796995638.wav", "size_bytes": 340884, "duration_sec": 3.864014, "sha256": "39a71b82…"}
    ]
  },
  "excluded_dirs": ["out_*（每 ID 的分句合成中间产物）", "dsb-player（MCI 镜像）", "_试听测试", "组件", "scripts"]
}
```

- `duration_sec` 来自 `.durations.json`（找不到则为 `null`，不在打包时调用 ffprobe，避免跑外部进程）。
- `sha256` 用于恢复后核对音频是否同一份；音频本体**不复制**，恢复时按文件名从原目录拷回 `audio\` 即可（`count` / `bytes` 可用来快速比对总量）。
- 本包实测：`audio` 15 条 / 1,510,532 B；`.wavcache` 15 条 / 6,581,270 B；两者 `duration_sec` 全部非空。
