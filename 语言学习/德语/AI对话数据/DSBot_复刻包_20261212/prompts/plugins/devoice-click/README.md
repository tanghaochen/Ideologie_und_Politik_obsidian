# devoice-click 内联语音按钮（v3）

把回复里 `devoice` 围栏渲染成一行播放卡片：点一下，声音从**本地播放器进程**出来（不走浏览器音频栈）。

v3 新增：**进度条可点击/拖动定位**、**按钮可暂停/继续**、**播完点一下重播**。

## 实测延迟

| 动作 | 路径 | 耗时 |
|---|---|---|
| 首次出声 | 同源路由 → Node → 本地播放器 `/play?engine=fast`（winsound 常驻） | 2–19 ms |
| 暂停 / 继续 | `/pause`、`/resume` | 12–15 ms |
| 定位（拖动进度条） | `/seek?pos=`（MCI 引擎，首开多 40–60 ms） | 40–57 ms |
| 重播 | `/play` | 2–4 ms |
| 预转码 | 挂载时自动 `/warm` 转 WAV 缓存 | 命中 0.3 ms / 转码 150–180 ms（后台） |

回退链：同源路由 → 直连 `127.0.0.1:8792` → 1×1 图片 `/playimg`（CSP 安全，只负责起播）。

## 语法

````markdown
```devoice 标题 · 角色
s02-m15
```
````

第二行可写音频 ID 或路径，取文件名去掉扩展名当 ID。

## 宿主路由（`index.js`）

```
GET /api/devoice-click/play?action=warm|play|status|pause|resume|seek|toggle&id=<ID>[&pos=<秒>][&via=http|vbs]
```

- `action=seek` 需要 `pos`（秒，小数），返回 `position/duration/playing/engine`。
- `via=vbs`：`wscript.exe start_voice_stack.vbs --play <ID>`，一次性进程，无控制台窗口。

> 改 `index.js` 后要**重启 DS Bot** 才生效；只改 `client.js` 时刷新页面即可。
> 宿主路由缺失时，起播会自动退回「直连 / 图片」链，但暂停/定位/重播需要路由存在（否则卡片会提示离线）。

## 卡片交互

- **▶** 起播；播放中变 **❚❚** 可暂停；暂停后再点是**继续**；播完变 **↻**，点一下从头重播。
- 进度条：单击跳到该位置，按住可拖动，松手定位；播放中每 200 ms 同步一次真实进度。
- 徽章：`ID · 延迟ms · 引擎`（`fast`=winsound，`mci`=可定位引擎，`ffplay`=兜底）。

## 文件位置

- 实体：本项目 `_plugins/devoice-click/`
- 生效：`C:\Users\17741\.ds-bot\profiles\ds-bot\node_modules\@local\devoice-click`（符号链接）
- 播放器：`训练记录\语音\player_server.py`（8792 端口，`/play` `/seek` `/pause` `/resume` `/toggle` `/status` `/warm` `/position`）
- 已停用 `@local/chat-audio`（`<audio>` 方案，加载慢且不能定位）。

## 验证

```powershell
curl.exe "http://127.0.0.1:8792/play?id=s02-m15&engine=fast"
curl.exe "http://127.0.0.1:8792/seek?pos=3.2"
curl.exe "http://127.0.0.1:8792/status?id=s02-m15"
wscript.exe "E:\...\训练记录\语音\start_voice_stack.vbs" --play s02-m15 --start 3
```
