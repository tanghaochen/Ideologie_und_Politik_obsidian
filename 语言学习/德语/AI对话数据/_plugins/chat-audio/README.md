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
- 流式输出期间显示原代码块，消息落定后替换为播放器；
- 音频文件通过 DS Bot 自己的 `workspace-read` 通道解析，拿到它给文件预览用的同源 `mediaUrl`（`api/bot/workspace-media?token=...`），再用原生 `<audio>` 播放；不需要 DSH 的 Remote，也不受媒体元素 CSP 限制。

## 为什么不用 `present` / HTML / 桌面播放器

DS Bot 桌面端不使用 DSH Web 的 `conversation.chat.turnTail` 插槽；它的聊天正文由自己的 Markdown 渲染器渲染，而该渲染器为每个带语言的代码块调用 `MarkdownFenceOutlet`（`conversation.chat.markdown.fence`）。通过这个插槽替换 `devoice` 代码块，播放器就出现在消息正文里，点击一次即可播放。

`present` 的 mp3 卡片仍可用于下载/外部打开，但不是播放路径。

## v1.1：控件先出，点击不再等

旧版要等 `workspace-read` 解析出 `mediaUrl` 之后才渲染 `<audio>`，中间只显示「语音加载中…」，所以有几秒完全点不了。

新版行为：

- 控件在消息落定后**立即渲染**，播放按钮马上可以点；
- 解析在后台进行，先点后到：点击时还没拿到地址，会排队，地址一到自动开播；
- 音频地址拿到后 `preload="auto"` 预取，之后的点击是即时的；
- 异步解析结果按 `sessionId + path` 缓存 10 分钟，重复渲染不再请求；
- 失败时按钮变成 ↻，点一下重试。

改完 `client.js` 需要重启 DS Bot（或重新加载窗口）才会用上新版本，因为客户端插件在应用启动时加载。
