# devoice 聊天语音播放器

在 DS Bot 桌面端聊天里，把语言名为 `devoice` 的代码块渲染成原生音频播放器。

## 语法

````markdown
```devoice 面包店 · 店员
s02-m15
```
````

块内容可以是音频 ID（自动在 `训练记录/语音/audio/` 下找）或相对/绝对路径。播放器加载后直接点播放键。

## 原理

- 插件 Host 半部注册同源路由 `/api/devoice/media?path=...&session=...`，从已注册的工作区根目录读音频，支持 Range，1–3ms。
- Chat 前端把 `devoice` 代码块替换为 `<audio controls preload="auto" src="api/devoice/media?...">`，同源，不经过 token、RPC、浏览器或桌面播放器。
- 音频找不到时播放器下方显示错误。

## 注意

- 只在 DS Bot 桌面端聊天里生效；IM/手机/Obsidian 里显示为代码块。
- 需要插件处于启用状态。
