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

- 路径可以是相对于 Session 工作区的路径，也可以是绝对路径；
- 如果只写 ID（例如 `s02-m15`），默认解析为 `训练记录/语音/audio/<ID>.mp3`；
- 代码块后面的 info string（例如 `面包店 · 店员`）作为播放器标题；
- 只显示 `.mp3/.wav/.m4a/.ogg/.oga/.opus/.flac/.aac`；
- 流式输出期间显示原代码块，消息落定后替换为播放器。

## 为什么不用 `present` / HTML / 桌面播放器

DS Bot 桌面端不使用 DSH Web 的 `conversation.chat.turnTail` 插槽；它的聊天正文由自己的 Markdown 渲染器渲染，而该渲染器为每个带语言的代码块调用 `MarkdownFenceOutlet`（`conversation.chat.markdown.fence`）。通过这个插槽替换 `devoice` 代码块，播放器就出现在消息正文里，点击一次即可播放。

`present` 的 mp3 卡片仍可用于下载/外部打开，但不是播放路径。

## v1.3：同源路由 + 预取，组件一出现就能点播

v1.2 的播放路径是 `http://127.0.0.1:8794/media?path=...`（外部 Python 媒体服务）。慢和卡的原因不在播放本身：

- 每个 `devoice` 代码块挂载时都会 `new Audio(src)` 且 `preload='auto'`，即**每条语音各自**向 8794 发起跨源请求，多个播放器抢连接、抢解码器；
- 8794 是另一个进程、另一个源，首包要经历跨源连接建立，外部服务没启动时还要先失败再回退到带 token 的 `workspace-read`；
- 只有点击时才真正 `play()`，此前没有任何预取，所以"点下去要等几秒"。

v1.3 改成：

- **宿主半新增同源路由** `GET /api/chat-audio/media?path=<路径|ID>[&session=<id>]`（`index.js`），在 DS Bot 自己的 `/api` 表上注册，直接从本地磁盘读文件，无 token、无跨源、无外部进程依赖；支持 `Range`（可拖动进度）与 ETag/`max-age` 缓存；
- **客户端只用一个 `<audio>` 实例**（模块级单例），不再给每个播放器建元素，也不再有 N 个并发请求；
- **预取**：消息落定后（以及鼠标悬停在播放器上时）把音频字节 `fetch` 成 blob URL，最多缓存 4 条；点击时只是 `play()` 一个已在内存里的源，通常几十毫秒出声；
- **保留用户手势**：没有预取命中时，点击处理函数里同步 `el.src = 同源 URL` 并同步 `play()`，不会因为等待 Promise 而丢掉浏览器的自动播放授权；
- **三级回退**（只在同源路由不可用时）：`workspace-read` 的 `mediaUrl` → 8794 本地服务；
- 进度条可点击跳转；`timeupdate` 只推给当前正在播放的那个播放器，其他播放器不重渲染。

`media_server.py`（8794）仍可作为兜底，但已不是主路径，不再需要随语音栈启动。

### 验证

```powershell
node _selftest.cjs
# OK client slot=conversation.chat.markdown.fence key=devoice
# OK host route=/api/chat-audio/media bytes=2048
```

需要看路由实际被调用了几次、耗时多少时，在插件目录放一个空文件 `_debug.on`，路由会把每次请求写进同目录的 `_debug.log`（`200 <文件名> <字节数> <耗时>`），排查完删掉 `_debug.on` 即可关闭。

改完 `client.js` / `index.js` 需要重启 DS Bot 才会用上新版本。

**根目录三级来源**（命中即停）：配置里的 `roots` → `ctx.get('workspaceRegistry').list()` → 只读解析 `%USERPROFILE%\.ds-bot\storages\workspace.json`（DS Bot 自己的持久化注册表）。第三级是 v1.3.1 加的兜底，即使 Cordis 服务对插件不可见也能解析出工作区，`_debug.on` 下日志里看 `roots=N`。

**坑：Cordis 服务不能当属性读。** 插件没有在 `inject` 里声明的服务，`ctx.xxx` 会直接抛错（被 try/catch 吞掉就等于"服务不存在"）。v1.3.0 就栽在这里：`ctx.workspaceRegistry` 读到的是 `undefined`，`roots=0`，路由一律 404，客户端只能回退到 `workspace-read` 慢路径 —— 表现和改之前一模一样。所以取服务统一走 `ctx.get(name)`（本文件里的 `service()` 就是干这个的），`_debug.log` 里也会打 `reg=yes/no` 和 `roots=N`，再排查先看这两个数。

## 版本记录

- **v1.0** — 通过 `workspace-read` 拿 `mediaUrl` 再播放；控件先出、音频后到。
- **v1.1** — 控件提前渲染，点击早于音频就绪时排队播放。
- **v1.2** — 直连本地媒体服务 8794（35ms/整文件，2ms/Range），失败才回退 `workspace-read`。
- **v1.3** — 同源路由 + 单例 `<audio>` + 悬停/落定预取，解决"组件出现后要等几秒才能点、点了还卡"。
- **v1.3.1** — 修 v1.3.0 的致命回归：`ctx.workspaceRegistry` 取不到（Cordis 未注入的服务只能用 `ctx.get()` 读），导致 `roots=0`、路由 404、回退慢路径；同时优先用会话所属工作区做根，404 日志补 `reg=`/`services=` 便于定位。
