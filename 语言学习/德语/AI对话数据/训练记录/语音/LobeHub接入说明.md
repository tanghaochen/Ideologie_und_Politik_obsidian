# 语音接口 · LobeHub 接入说明

> 仅用于 LobeHub 群组。消息里不再放 iframe，语音由桌面播放器自动播放。

## 一、组成

| 组件 | 位置 | 作用 |
| --- | --- | --- |
| 生成 | `gen_audio.ps1` | 剧本 JSON → `audio\<ID>.mp3` |
| 播放服务 | `player_server.py` @ `http://127.0.0.1:8792` | ffplay 播放、暂停、状态 |
| 播放器 | `player_app.ps1` | 置顶小窗；发现新音频自动定位播放；支持列表、上一句/下一句、Mic 口语识别（结果写剪贴板） |

## 二、开启

- 开机自启已配置：启动文件夹里的 `DE Player.lnk` → `start_voice_stack.vbs`
- 桌面快捷方式：`DE Player 语音播放器`（指向 `start_voice_stack.vbs`，自动确认 8790 并启动播放器，无终端）
- 手动启动：双击 `player_launcher.vbs`（无终端；会自动拉起 8792）
- 直接运行 `player_app.ps1` 也会自动隐藏控制台并脱离终端，关闭终端不会关闭播放器
- 检查：
  - `curl http://127.0.0.1:8790/health` → 语音中转站在线
  - `curl http://127.0.0.1:8792/status` → 播放服务在线

## 三、每轮生成与推送（标准流程）

1. 写剧本 JSON：

```json
{
  "cast": {
    "beamter": { "voice": "multi_male_yizhipiannan_v3_uranus_bigtts", "language": "de", "instructions": "公事公办" }
  },
  "lines": [
    { "speaker": "beamter", "text": "Was ist Ihnen lieber?" }
  ]
}
```

2. 生成（ID 规则 `s<场景>-m<消息>`）：

```powershell
powershell -ExecutionPolicy Bypass -File gen_audio.ps1 -Script <剧本JSON> -Id s01-m05
```

3. 需要立即起播可加 `-Play`；否则播放器会在 `audio\s01-m05.mp3` 出现后自动定位播放
4. 消息正文末尾只写一行：

```text
🎧 `s01-m05` · 0:35
```

不要再嵌入 iframe / HTML 预览。

## 四、播放控制（GET）

| 接口 | 作用 |
| --- | --- |
| `/status` | 当前 ID、播放状态、位置、总长 |
| `/play?id=<ID>&start=<秒>` | 强制播放 / 定位 |
| `/pause` `/resume` `/stop` | 暂停 / 继续 / 停止 |
| `/latest` | 最新音频 ID（发现新消息） |
| `/load?id=<ID>` | 只载入为就绪，不播放 |
| `/autoplay?id=<ID>` | 旧组件：未播过才播 |
| `/list` | 已归档音频列表 |
| `/reset?id=<ID>` | 清除「已播放」标记 |

命令示例：`curl "http://127.0.0.1:8792/play?id=s01-m05&start=0"`

## 五、规则

- 只给**场景人物台词**配音；旁白、中文提示、批改不出声
- 音色：Kowalski 用 `multi_male_yizhipiannan_v3_uranus_bigtts`，Berger 用 `multi_female_xinlingjitang_v3_uranus_bigtts`
- 一条消息 = 一个 ID = 一个 mp3
- 新音频出现后播放器自动切换；没切换时依次检查：播放器是否在运行 → `/latest` 是否为新 ID → 音频文件是否存在

## 六、前提

- LobeHub 设备 `tang` 必须在线（`lh connect`），否则 `gen_audio.ps1` 无法执行
- 设备网关：`http://[::1]:8788`（已持久化）
