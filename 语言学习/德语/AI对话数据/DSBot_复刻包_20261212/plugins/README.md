# plugins/ — DS Bot 的 3 个 `@local` 插件副本

> 源：`E:\obsidianData\...\AI对话数据\_plugins\{devoice-click,devoice,chat-audio}`（**只读**复制，源未改动）
> 导出时间：2026-12-12（Asia/Hong_Kong）
> 说明文档在包根：[`../03_插件清单.md`](../03_插件清单.md)；机器可读清单：[`PLUGINS_MANIFEST.json`](PLUGINS_MANIFEST.json)

```
plugins/
├─ devoice-click/      ✅ 当前生效（v1.0.0，8 文件）— 围栏卡片 + 8792 本地播放
├─ devoice/            ⏸ 保留未启用（v1.0.0，8 文件）— 早期 /api/devoice/media 流式方案
├─ chat-audio/         ⛔ 已停用（v1.3.2，11 文件）— 旧 <audio> 方案
├─ profile/            profile 配置文本副本（cordis*.yml / package.json / pnpm-*.yaml）+ README
├─ dist/
│  └─ devoice-click-1.0.0.zip   可直接分发的插件 zip（8 条目 / 10,437 B）
├─ PLUGINS_MANIFEST.json        逐文件 sha256、大小、版本、zip 与语音栈信息
└─ README.md                    本文件
```

## 版本与文件数

| 目录 | 包名 | 版本 | 文件数 | 字节 | 状态 |
| --- | --- | --- | ---: | ---: | --- |
| `devoice-click/` | `@local/devoice-click` | 1.0.0 | 8 | 26,436 | 启用 |
| `devoice/` | `@local/devoice` | 1.0.0 | 8 | 19,852 | 未启用（备用） |
| `chat-audio/` | `@local/chat-audio` | 1.3.2 | 11 | 45,890 | 已停用 |

## 装到哪里

DS Bot 的 profile：`C:\Users\17741\.ds-bot\profiles\ds-bot\`。
插件通过 `node_modules\@local\<name>` **符号链接**指回 `_plugins\<name>` 实体目录（Windows 长路径前缀 `\\?\`）。因此：

- 直接改 `_plugins\<name>\client.js` → **刷新页面**生效；
- 改 `index.js`（宿主半）→ **重启 DS Bot**；
- 分发用 `dist/devoice-click-1.0.0.zip`，解压到 `node_modules\@local\` 并改 `package.json` 的 `link:`，步骤见 `../03_插件清单.md` §4（只给步骤，未在本包内执行）。

细节与注入机制见 [`profile/README.md`](profile/README.md)。

## 校验

```bat
node --check plugins\devoice-click\index.js
node --check plugins\devoice\index.js
node --check plugins\chat-audio\index.js
python -m zipfile -t plugins\dist\devoice-click-1.0.0.zip
```

三项 `node --check` 与 `zipfile -t` 均已通过（node v22.21.1 / Python 3.14.0）。
