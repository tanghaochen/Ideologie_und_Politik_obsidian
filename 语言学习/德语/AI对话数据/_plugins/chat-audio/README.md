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

## v1.2：本地媒体直链，点击即播

v1.1 把控件提前了，但拿到可播放地址仍要走宿主的 `workspace-read`（带 token 的认证往返），这一段才是「点下去要等几秒」的来源。

v1.2 改为：

- 优先直接播 `http://127.0.0.1:8794/media?path=<路径>`，由 `训练记录/语音/media_server.py` 提供；
- 实测：整文件 35ms，Range 请求 2ms；不需要 token，不需要宿主往返；
- 服务支持 Range，可拖动进度；
- 只有本地服务失败（没启动、文件在工作区外、被 CSP 拦）时，才退回 `workspace-read`；
- 控件仍然是立即渲染，点击早于音频就绪会自动排队播放。

`media_server.py` 已加入 `start_voice_stack.ps1`，随语音栈一起启动。

改完 `client.js` 需要重启 DS Bot（或重新加载窗口）才会用上新版本。
