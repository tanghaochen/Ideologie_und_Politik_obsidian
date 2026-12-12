# profile 配置副本（`C:\Users\17741\.ds-bot\profiles\ds-bot`）

> 来源：`C:\Users\17741\.ds-bot\profiles\ds-bot`（**只读**复制，未做任何改写）
> 导出时间：2026-12-12（Asia/Hong_Kong）
> 本目录只放**配置文本**；`node_modules`、`.plugin-manager`、`sessions` 等运行期数据不入包。

## 1 文件清单

| 文件 | 大小 | sha256（前 16 位） | 作用 |
| --- | ---: | --- | --- |
| `cordis.yml` | 223 B | `c300dcf2ebc5f020` | profile 根，空条目列表；真正的树由 bundle 与 patch 组合而成 |
| `cordis.patch.yml` | 12,774 B | `cd6ae940224ebae3` | profile 级补丁层：默认模型 `deepseek-flash`、权限预设 `danger-full-access`、`llm-pi-ai`（zhi 网关 + 46 个模型） |
| `package.json` | 485 B | `0782583b1d4c6138` | `dsh.profile.bundles` 列表 + `@local/devoice-click` 的 `link:` 依赖 |
| `pnpm-workspace.yaml` | 61 B | `ae7c5b68e2f15752` | `packages: ["."]`、`nodeLinker: hoisted`、`autoInstallPeers: false` |
| `pnpm-lock.yaml` | 484 B | `89e55e7681cbd9bf` | 锁文件；**实测仅 484 B**，未达“过大”阈值，故一并复制（只需哈希时见上） |

> 任务书要求「`pnpm-lock.yaml` 过大只记大小与 sha256」。实测 484 字节，体积可忽略，因此**既记了哈希也复制了文件**，恢复时可直接使用。
> 未复制：`node_modules/`（由 `pnpm install` 重建）、`.plugin-manager/`（插件管理器运行期状态）、`sessions/`（会话数据，另有 `snapshot/`）。

## 2 `package.json` 关键内容

```json
"dsh": { "profile": { "bundles": [
  "@deepseek-ai/dsh-base",
  "dsbot-engine",
  "@deepseek-ai/dsh-experimental-voice-input-bundle",
  "ds-bot",
  "@local/devoice-click"
] } },
"dependencies": {
  "@local/devoice-click": "link:E:/obsidianData/obsidianNote-master/obsidianNote-master/政治思想文化成长/语言学习/德语/AI对话数据/_plugins/devoice-click"
}
```

- 只有 `@local/devoice-click` 在 bundles 里 → **它就是当前生效的语音插件**。
- `@local/devoice`、`@local/chat-audio` 虽在 `node_modules/@local/` 下有符号链接，但**不在 bundles**、profile 的 `cordis.patch.yml` 也没有它们的 insert 条目 → 未启用（`devoice` 为备用、`chat-audio` 为已停用的旧方案）。
- `link:` 用的是**插件实体目录的绝对路径**。换机器 / 换用户名 / 换库位置时必须改这一行，否则 `pnpm install` 会找不到包。

## 3 `node_modules/@local/*` 符号链接注入（关键机制）

实测 `profiles/ds-bot/node_modules/@local/` 下三个条目全部是**符号链接**，指向工作区 `_plugins/<插件>` 实体：

| 链接 | 指向 |
| --- | --- |
| `node_modules\@local\devoice-click` | `\\?\E:\obsidianData\...\AI对话数据\_plugins\devoice-click` |
| `node_modules\@local\devoice` | `\\?\E:\obsidianData\...\AI对话数据\_plugins\devoice` |
| `node_modules\@local\chat-audio` | `\\?\E:\obsidianData\...\AI对话数据\_plugins\chat-audio` |

- 前缀 `\\?\` 是 Windows 长路径（>260 字符）写法；本库路径接近 260 上限，必须用它。
- 手工重建等价命令（**需要管理员或“开发者模式”**；只给命令，不要在本包内执行）：
  ```bat
  mklink /D "C:\Users\17741\.ds-bot\profiles\ds-bot\node_modules\@local\devoice-click" "E:\...\AI对话数据\_plugins\devoice-click"
  ```
- 因为是链接，**改插件实体文件立即对 profile 生效**（无需复制）。
- 也可以不用链接：把插件目录实体直接放到 `node_modules\@local\<插件>`，并把 `package.json` 的 `link:` 改成该目录。两种方式二选一，不要同时存在，否则 `pnpm install` 的行为取决于 pnpm 版本。

## 4 生效规则（改代码后怎么让它生效）

| 改了什么 | 需要做什么 | 原因 |
| --- | --- | --- |
| `client.js`（浏览器半） | **刷新页面**（可硬刷新 Ctrl+F5） | 客户端包由宿主按 `dsh.bundle.patch` 注入，页面加载时取；宿主进程不用重启 |
| `index.js`（宿主半） | **重启 DS Bot** 整个应用 | 宿主半在 profile 加载时 `apply(ctx)` 注册路由，进程内不会热替换 |
| `package.json` 的 `dsh` / `version` / 文件列表 | 重启 DS Bot | 注入清单与元数据在启动时读取 |
| `cordis.patch.yml`（插件自带） | 重启 DS Bot | bundle patch 在启动时插入 loader 条目 |
| profile 的 `cordis.patch.yml` / `package.json` | 重启 DS Bot | 同上 |

> 这条规则来自插件 README 原文：`devoice-click/README.md` “改 `index.js` 后要**重启 DS Bot** 才生效；只改 `client.js` 时刷新页面即可。”

## 5 恢复时的最小步骤（不执行，只说明）

1. 把本目录 5 个文件覆盖/新建到 `C:\Users\17741\.ds-bot\profiles\ds-bot\`。
2. 按本机实际路径修改 `package.json` 里 `@local/devoice-click` 的 `link:`。
3. 在该 profile 目录执行 `pnpm install`（`nodeLinker: hoisted` 会重建 `node_modules`）。
4. 插件实体按 `plugins/README.md` 的说明放到 `_plugins\` 或 `node_modules\@local\`。
5. 重启 DS Bot；语音栈按 `voice-stack/README.md` 启动。

> `cordis.patch.yml` 里含 API 网关配置（`apiKeyEnv: ZHI_API_KEY`，不含明文密钥）。恢复后需确保环境变量 `ZHI_API_KEY` 已设置，否则模型不可用。
