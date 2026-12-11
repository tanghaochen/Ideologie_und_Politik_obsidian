# 聊天语音播放器（DS Bot 本地 UI 插件）

在聊天消息正文里显示内联语音播放器，不打开浏览器、不打开侧栏、不调用桌面播放器。

## 用法

在回复里写一个语言名为 `devoice` 的代码块，块内容为音频路径或音频 ID：

````markdown
```devoice 面包店 · 店员
训练记录/语音/audio/s02-m15.mp3
```
````

渲染结果是一个带播放键、标题、进度条和时间的内联播放器。

- 路径可以相对于会话工作区，也可以使用指向工作区内文件的绝对路径；
- 如果只写 ID（例如 `s02-m15`），默认解析为 `训练记录/语音/audio/<ID>.mp3`；
- 代码块后面的 info string（例如 `面包店 · 店员`）作为播放器标题；
- 只显示 `.mp3/.wav/.m4a/.ogg/.oga/.opus/.flac/.aac`；
- DS Bot 将有效围栏交给插件后就显示可点的播放器；消息流式期间不自动预取尚在变化的路径。

## 为什么不用 `present` / HTML / 桌面播放器

DS Bot 桌面端不使用 DSH Web 的 `conversation.chat.turnTail` 插槽；它的聊天正文由自己的 Markdown 渲染器渲染，而该渲染器为每个带语言的代码块调用 `MarkdownFenceOutlet`（`conversation.chat.markdown.fence`）。通过这个插槽替换 `devoice` 代码块，播放器就出现在消息正文里，点击一次即可播放。

`present` 的 mp3 卡片仍可用于下载/外部打开，但不是播放路径。

## 播放路径

- `index.js` 在 DS Bot 自己的 `/api` 上注册 `GET /api/chat-audio/media?path=<路径|ID>[&session=<id>]`，从本地磁盘读文件，支持 Range、ETag 和缓存。正常播放不需要额外进程。
- 客户端只用一个 `<audio>`。围栏落定后在下一次任务中预取，悬停或键盘聚焦优先准备该条；同一时间只处理一个后台候选。最多缓存 4 个 blob，每条不超过 8 MiB。预取到字节和元素 `canplay` 是不同阶段。
- 新候选可替换仅用于预加载的音频，不能打断用户加载中、播放中或暂停的语音。预加载只有 `load()`，不自动播放静音，也不会触发慢回退。
- 热点击直接 `play()`；只有 blob 时先装入元素；没缓存时在同一次点击里设置同源 URL 并调用 `play()`。用户点播失败时才按「blob（若有）→ 同源直连 → `workspace-read` → 8794」尝试下一个来源。
- 播放中可点击进度条跳转，进度只更新同一条音频的控件。旧 `media_server.py`（8794）仅为兼容兜底，不需要为插件启动它。

## 验证

```powershell
node --check client.js
node --check index.js
node _selftest.cjs
# OK client slot=conversation.chat.markdown.fence key=devoice
# OK engine ...
# OK host route=/api/chat-audio/media bytes=2048
# OK store fallback reg=no
# OK all
```

### 在实际 DS Bot 测点击延迟

在 DS Bot 的 DevTools Console 中打开打点，然后刷新当前窗口：

```js
sessionStorage.setItem('chat-audio:trace', '1'); location.reload();
```

先用 `window.__chatAudioTrace?.version` 确认客户端已加载 v1.3.2。若没有加载且当前没有任务运行，再重启 DS Bot；重启后需重新启用打点。用鼠标或键盘实际点击，分别测打开会话后的第一次播放、已出现 `canplay` 的热点击，以及切换到另一条录音。查看：

```js
console.table(window.__chatAudioTrace.read());
```

- `commit` 表示控件已提交，不等于屏幕绘制；`streaming` 区分流式与落定。`blob-ready` 是字节可用，`canplay` 才是元素可开始播放。
- `click` 的 `readiness` 区分 `canplay` / 已安装但未就绪 (`loaded`) / 只有 blob (`blob`) / 直连冷点击 (`cold`)。`first` 表示页面还没有成功开始过播放，用于单看首播样本。
- 以同一 `click` 编号的 `playing.fromClickMs` 检查非首播是否 ≤100 ms。`playing.fromPlayMs` 只算实际成功的那次 `play()` 到 `playing`；若发生回退，可从该点击的多条 `play` 记录看出。正常 `via` 为 `blob` 或 `same-origin`。`playing` 是浏览器启动播放的信号，不是扬声器实际出声的测量。
- 页面内只保留最近 256 条，默认关闭，不记录路径、来源 URL、会话 ID 或 token，不写入宿主日志。用 `window.__chatAudioTrace.clear()` 清空；用 `sessionStorage.removeItem('chat-audio:trace'); location.reload();` 关闭。

宿主读盘时间另看 `_debug.log`：在插件目录放 `_debug.on` 并重载宿主插件后，路由会记录如 `200 <文件名> <字节数> <耗时>`，不能用这个耗时替代点击测试。排查完移除 `_debug.on`，下次重载宿主插件时生效。

**根目录三级来源**（命中即停）：配置里的 `roots` → `ctx.get('workspaceRegistry').list()` → 只读解析 `%USERPROFILE%\.ds-bot\storages\workspace.json`（DS Bot 自己的持久化注册表）。第三级是 v1.3.1 加的兜底，即使 Cordis 服务对插件不可见也能解析出工作区，`_debug.on` 下日志里看 `roots=N`。

**坑：Cordis 服务不能当属性读。** 插件没有在 `inject` 里声明的服务，`ctx.xxx` 会直接抛错（被 try/catch 吞掉就等于"服务不存在"）。v1.3.0 就栽在这里：`ctx.workspaceRegistry` 读到的是 `undefined`，`roots=0`，路由一律 404，客户端只能回退到 `workspace-read` 慢路径 —— 表现和改之前一模一样。所以取服务统一走 `ctx.get(name)`（本文件里的 `service()` 就是干这个的），`_debug.log` 里也会打 `reg=yes/no` 和 `roots=N`，再排查先看这两个数。

## 版本记录

- **v1.0** — 通过 `workspace-read` 拿 `mediaUrl` 再播放；控件先出、音频后到。
- **v1.1** — 控件提前渲染，点击早于音频就绪时排队播放。
- **v1.2** — 直连本地媒体服务 8794（35ms/整文件，2ms/Range），失败才回退 `workspace-read`。
- **v1.3** — 同源路由 + 单例 `<audio>` + 落定预取。
- **v1.3.1** — 修复 `workspaceRegistry` 不可见时同源路由找不到工作区的问题；增加持久化注册表兜底。
- **v1.3.2** — 去掉预取固定 120 ms 等待，允许新候选替换纯预加载的旧音频，增加悬停/聚焦预取和 `点击 → playing` 诊断。
