# extras/ 补充恢复说明（restore_extras.py）

本文件是 [restore/restore_extras.py](./restore_extras.py) 的配套说明：把复刻包 `extras/` 里
**主恢复脚本（`restore/restore.py`）不处理的那部分真实运行数据**补回 DS Bot home。

- 主恢复 `restore.py` 只从 `snapshot/` 取数，产出「能启动、能对话、能派工」的最小集合；
- `extras/` 是可选补充包（约 **88.5MB**，绝大部分是历史附件图片），默认**不**随主恢复写入；
- 两者互不重叠：先跑 `restore.py`，再跑 `restore_extras.py`，冲突数为 0。

> 数据来源：源机 `C:\Users\17741\.ds-bot`（只读快照）。`extras/` 内**不含** `.credentials.yaml`、
> 不含任何明文 API 密钥/令牌；本脚本也绝不复制凭据文件、绝不启停 DS Bot。

---

## 1. 一键命令

```powershell
# 0) 先看清要做什么（默认就是 dry-run，只读、不写任何文件）
python restore\restore_extras.py --bundle "E:\...\DSBot_复刻包_20261212" --target "D:\ds-bot-restored"

# 1) 真正落盘（只新增，冲突绝不覆盖）
python restore\restore_extras.py --bundle "E:\...\DSBot_复刻包_20261212" --target "D:\ds-bot-restored" --apply

# 2) 带完整性核对（推荐：恢复后逐条回读 attachments 的 sha256）
python restore\restore_extras.py --bundle "..." --target "..." --apply --check-manifest

# 3) 跳过 88.5MB 附件，只补 bot 增量 / storages 缓存 / llm-deepseek
python restore\restore_extras.py --bundle "..." --target "..." --apply --skip-attachments

# 4) 先主恢复、再补 extras（推荐顺序）
python restore\restore.py         --bundle "..." --target "..." --apply --include-sessions
python restore\restore_extras.py  --bundle "..." --target "..." --apply --check-manifest
```

`--bundle` 缺省为脚本上级目录（即复刻包根），`--target` 必填。只依赖 Python 3.14 标准库，
无需 pip 安装任何东西；`python` 指 Python 3.10+ 也可运行（代码未用 3.14 专有语法）。

---

## 2. 参数

| 参数 | 说明 |
| --- | --- |
| `--bundle <B>` | 复刻包根目录（含 `extras/`）；缺省 = `restore/` 的上级 |
| `--target <home>` | DS Bot home（恢复目标）；必填 |
| `--dry-run` | 只打印计划表与 JSON 摘要，**不写任何文件**（默认） |
| `--apply` | 真正创建目录、复制文件 |
| `--skip-attachments` | 跳过 `extras/attachments`（约 88.5MB 的附件对象库） |
| `--check-manifest` | 核对 `extras/attachments/MANIFEST.json`：源侧 69 条 sha256；`--apply` 时再回读目标 |
| `--force-live` | 允许写真实 DS Bot home，必须与 `--apply` 同用；非交互环境还需 `--yes`，交互终端要键入 `RESTORE-LIVE` |
| `--yes` | 非交互确认（仅与 `--force-live` 组合生效） |
| `--list-files` | 逐文件打印状态（默认只打分组表） |
| `--fail-on-conflict` | 存在 conflict 时以 exit 4 结束（默认 exit 0 并列出冲突） |
| `--plan-out <json>` | 额外把含逐文件条目的完整计划写到指定路径（默认只打印摘要，不落文件） |
| `--log <jsonl>` | 日志路径，缺省 `restore/extras-log.jsonl`（追加写，每次运行一行） |
| `--no-log` | 不写日志 |
| `--quiet` | 不打印计划表（仍打印 JSON 摘要） |

退出码：

| 码 | 含义 |
| --- | --- |
| `0` | 成功（dry-run 亦然；存在 conflict 但未加 `--fail-on-conflict` 也算成功，冲突会在表里列出） |
| `1` | 执行/校验失败（复制失败、复制后 sha256 回读不一致、`--check-manifest` 不匹配） |
| `2` | 前置失败：包根不存在、包内缺 `extras/`、`--target` 已存在但不是目录 |
| `3` | 安全门拒绝：目标为真实 DS Bot home 且未满足 `--apply --force-live [--yes]` |
| `4` | 存在 conflict 且指定了 `--fail-on-conflict` |

---

## 3. 映射关系（源 → 目标）

| extras 组 | 源 | 目标 | 文件数 | 字节 | 目录数 |
| --- | --- | --- | ---: | ---: | ---: |
| `attachments` | `extras/attachments/v1/objects`、`v1/files`、`v1/file-objects`、`MANIFEST.json` | `<home>/attachments/` | 70 | 88,576,495 | 69 |
| `bot-extras` | `extras/bot/{logs,side,segment-notes}`、`telemetry.json`、`plugin-catalog-cache.json` | `<home>/bot/` | 5 | 15,505 | 4 |
| `storages` | `extras/storages/session_projcache/sessions/*.json`（44 个） | `<home>/storages/` | 44 | 418,755 | 3 |
| `llm-deepseek` | `extras/llm-deepseek/files-v3.json` | `<home>/llm-deepseek/` | 1 | 28,765 | 1 |
| **合计** | — | — | **120** | **89,039,520** | **77** |

- `extras/README.md` 是**包文档**，不写入 home（因此 extras 共 121 文件 = 119 数据 + `MANIFEST.json` + `README.md`，
  实际恢复 **120** 个：`119 数据 + attachments/MANIFEST.json`）。
- `extras/bot/` 与主恢复的 `<home>/bot/` 内容不相交：主恢复写 `state.json`、`learning/`、`memory/`、`ledger/`、
  三个 `*.sqlite`，extras 只补 `logs/`、`telemetry.json`、`plugin-catalog-cache.json`、`side/`、`segment-notes/`。
- `extras/storages/` 只含 `session_projcache/sessions/`，不含 `workspace.json`（后者由主恢复从
  `snapshot/workspace.json` 写入）；因此两组都跑完也只有一份 `workspace.json`，不会互相踩。
- 源中 `attachments/v1/tmp/` 是空目录，包内没有空壳目录，恢复时也不会创建它。

---

## 4. 「只新增」语义与冲突处理

每个文件独立决策，规则固定：

| 目标状态 | 动作 | 说明 |
| --- | --- | --- |
| 不存在 | `create` | 建目录 + 复制，**复制后回读 sha256 与源比对**，不一致即 `error`（exit 1） |
| 已存在、大小与 sha256 都相同 | `skipped` | 幂等：重复执行 `--apply` 不会重复写 |
| 已存在、内容不同 | `conflict` | **跳过，绝不覆盖**；dry-run 只读比对，不写 |
| 同名路径是目录/链接等非普通文件 | `conflict` | 同上，保留现有 |
| 源侧命中凭据/锁黑名单 | 不进入计划 | `.credentials.yaml/.yml`、`credentials.*`、`.anonymous-user-id`、`*.lock`、`*.pyc` |

`conflict` 默认不改变退出码（视为「保留用户现有数据」的正常结果），只在计划表/JSON 里计数；
CI 或批量场景可加 `--fail-on-conflict` 让其以 exit 4 失败。

**不会发生的行为**：删除、改名、写 `.credentials.yaml`、覆盖任何已存在文件、启停 DS Bot 进程。

---

## 5. 安全边界（与硬约束一一对应）

1. **不写真实 home，除非显式双确认**：目标等于/位于 `C:\Users\17741\.ds-bot` 时——
   - `--dry-run`：允许，只读打印计划（本机实测 exit 0，中途真实 home 指纹未变）；
   - `--apply` 缺 `--force-live`：直接拒绝，exit 3；
   - `--apply --force-live`：非交互环境还必须 `--yes`；交互终端会要求键入 `RESTORE-LIVE`。
2. **绝不复制凭据**：`extras/` 本身不含 `.credentials.yaml`（见 `extras/README.md` 边界声明），
   脚本另外维护黑名单做二次防御；恢复后沙箱扫描 `*credential*`、`*.lock`、`*.pyc` 均为 0。
3. **不启停 DS Bot、不碰运行中的 state**：脚本只做 `mkdir` / `copy2` / 读取 sha256，
   不访问 `bot/state.json` 的写锁，不执行任何 DS Bot 命令。**恢复真实 home 前请先自行退出 DS Bot**
   （运行中的 DS Bot 会周期性刷新 `bot/state.lock`，与本脚本无关）。
4. **只读源包**：脚本对复刻包只做读取（日志默认写在 `restore/` 下，`--no-log` 可完全关闭）。
5. **不跟随链接**：源侧符号链接/junction 一律跳过并计入 WARN，避免把链接目标复制进 home。
6. **长路径安全**：Windows 下所有文件操作都加 `\\?\` 前缀（附件 `files/<sha>/<原名>` 最长可达 140+ 字符），
   不受 MAX_PATH 限制。

---

## 6. 为什么默认不随主恢复

- **体积**：88.5MB 里 87.4MB 是 65 张历史图片，属于「复刻对话行为」的非必要数据；
  只想要「能对话、能派工」的最小集合时整目录剔除最省事。
- **可选性**：没有 `attachments/` 时 DS Bot 照常启动，只是历史图片/粘贴文本打不开；
  没有 `session_projcache` 时会话仍可打开，项目标识需重新推断。
- **幂等与可重复**：附件按内容 sha256 寻址，随时可按 `MANIFEST.json` 单独补取；
  先把主恢复跑通、确认 bot 能起来，再按需补 extras，排障面更小。
- **顺序建议**：`restore.py`（`--include-sessions --with-profile`）→ `restore_extras.py --apply --check-manifest`。
  两组写入路径互不重叠，先后顺序不影响结果，但先主后补便于「先确认可启动，再补历史数据」。

---

## 7. 手动等价命令（不想跑脚本时）

PowerShell（复制结构与脚本一致，注意 `attachments` 要整棵保留 `v1` 层级）：

```powershell
$B = "E:\...\DSBot_复刻包_20261212"
$H = "D:\ds-bot-restored"

# attachments（88.5MB，保留 v1 层级）
Copy-Item -LiteralPath "$B\extras\attachments\v1" -Destination "$H\attachments\" -Recurse

# bot 增量（逐项合并，不覆盖已有文件）
Copy-Item -LiteralPath "$B\extras\bot\logs"            -Destination "$H\bot\" -Recurse
Copy-Item -LiteralPath "$B\extras\bot\side"            -Destination "$H\bot\" -Recurse
Copy-Item -LiteralPath "$B\extras\bot\segment-notes"   -Destination "$H\bot\" -Recurse
Copy-Item -LiteralPath "$B\extras\bot\telemetry.json"              -Destination "$H\bot\"
Copy-Item -LiteralPath "$B\extras\bot\plugin-catalog-cache.json"   -Destination "$H\bot\"

# storages 缓存 / llm-deepseek
Copy-Item -LiteralPath "$B\extras\storages\session_projcache" -Destination "$H\storages\" -Recurse
Copy-Item -LiteralPath "$B\extras\llm-deepseek\files-v3.json" -Destination "$H\llm-deepseek\"
```

`Copy-Item` 在目标已存在同名文件时**会覆盖**（与脚本的「冲突跳过」不同）；要严格只新增，
可先加 `-WhatIf` 预览，或改用 `robocopy /XN /XC`：

```powershell
robocopy "$B\extras\attachments\v1" "$H\attachments\v1" /E /XN /XC /NFL /NDL /NP
robocopy "$B\extras\storages\session_projcache" "$H\storages\session_projcache" /E /XN /XC
```

---

## 8. 校验方法

### 8.1 脚本内置：`--check-manifest`

```powershell
python restore\restore_extras.py --bundle "..." --target "..." --apply --check-manifest
# [extras] MANIFEST 核对 PASS：69/69 条一致（含恢复后目标回读）
```

- 源侧：逐条比对 `extras/attachments/MANIFEST.json` 的 `path/size/sha256` 与磁盘实际值；
- 目标侧（`--apply` 且未 `--skip-attachments`）：再回读恢复产物逐条比对；
- 任一条不一致 → 退出码 1，明细打印前 5 条（JSON 里保留前 10 条）。

### 8.2 手工抽样（PowerShell，独立于 Python 工具链）

```powershell
$B = "E:\...\DSBot_复刻包_20261212"
$H = "D:\ds-bot-restored"
$man = Get-Content "$B\extras\attachments\MANIFEST.json" -Raw | ConvertFrom-Json
$man.files | Select-Object -First 5 | ForEach-Object {
    $p = Join-Path "$H\attachments" $_.path
    $got = (Get-FileHash -LiteralPath $p -Algorithm SHA256).Hash.ToLower()
    [pscustomobject]@{ path = $_.path; ok = ($got -eq $_.sha256) }
}
```

等价命令行版（单文件）：

```powershell
(Get-FileHash -LiteralPath "$H\attachments\v1\objects\46\46da…f21469" -Algorithm SHA256).Hash
certutil -hashfile "$H\attachments\v1\objects\46\46da…f21469" SHA256
```

`MANIFEST.json` 自身的 sha256 应为
`5d07354bc93d445759a7446530bea6f1a48299b7d6d7ec674e3417b78f176bab`（可用来确认清单没被动过）。

### 8.3 非 attachments 组

`bot/`、`storages/`、`llm-deepseek/` 没有逐文件清单，用「与源包逐文件 sha256 比对」即可
（源包在 `extras/<组>/`，可用 `Get-ChildItem -Recurse | Get-FileHash` 或任意 diff 工具）。

---

## 9. 本机实测记录（2026-12-12，Python 3.14.0 / Windows）

测试一律在 `%TEMP%` 沙箱，真实 home 全程只读。

| # | 命令要点 | 结果 |
| --- | --- | --- |
| 1 | dry-run 真实包（目标不存在） | `create=120`，`bytes=89,039,520`，**不创建 target**，exit **0** |
| 2 | `--apply --check-manifest` 到空沙箱 | `create=120 skipped=0 conflict=0 mkdir=77`，120 文件 / 89,039,520 B，MANIFEST **69/69 PASS**，exit **0**，耗时 1.6s |
| 3 | 全量逐文件 sha256 比对（源 extras ↔ 沙箱） | **120/120 一致**，mismatch 0；顶层只有 `attachments bot llm-deepseek storages`；`README.md` 未被恢复 |
| 4 | 幂等重跑 `--apply` | `create=0 skipped=120`，exit **0** |
| 5 | 篡改 `bot/telemetry.json` 后 `--apply --fail-on-conflict` | `conflict=1`，现有文件未被覆盖（追加内容仍在），exit **4** |
| 6 | `--skip-attachments --apply` | `create=50`（5+44+1）、`bytes=463,025`、3 组，exit **0** |
| 7 | `--apply --target C:\Users\17741\.ds-bot`（无 `--force-live`） | 拒绝，exit **3** |
| 8 | `--dry-run --target C:\Users\17741\.ds-bot` | 允许只读，exit **0**，真实 home 指纹未变（唯一变化是 DS Bot 自身 `bot/state.lock` 心跳时间，脚本未写入） |
| 9 | `--bundle <无 extras 的目录>` | `[extras][FAIL] 包内缺少 extras/ 目录`，exit **2** |
| 10 | `--check-manifest` 抽样复核 | PowerShell `Get-FileHash` **6/6 PASS**（含 `v1/files/.../Pasted text (19671 characters).txt` 带空格路径与 `v1/file-objects` 重复内容组），`certutil` 3/3 PASS |
| 11 | 日志 | `extras-log.jsonl` 每次运行追加 1 行（mode / exit_code / create / skipped / manifest_ok） |
| 12 | 沙箱凭据扫描 | `*credential*`、`*.lock`、`*.pyc` 命中 **0** |
| 13 | 推荐顺序合并测试：`restore.py --include-sessions` → `restore_extras.py --apply --check-manifest`（同一沙箱） | 主恢复 148 文件 / 23,734,573 B，extras 120 文件 / 89,039,520 B，**conflict=0**；合计 268 文件，`bot/state.json`、`storages/workspace.json`、`bot/telemetry.json`、`session_projcache`、`attachments/v1/objects`、`llm-deepseek/files-v3.json` 并存 |
| 14 | `--apply --force-live` 但非交互未给 `--yes` | 拒绝（未键入 `RESTORE-LIVE`），exit **3**，未写入真实 home |

> 测试结束已清理 `%TEMP%` 沙箱；`restore/` 下不保留运行期产物（`extras-log.jsonl`、`__pycache__`
> 在首次真实使用/导入时才会生成）。真实 home 的 `.credentials.yaml`、`bot/state.json`
> 与 DS Bot 进程全程未被触碰或启停。

---

## 10. 已知限制

1. **没有 `--overwrite`**：已存在且内容不同的文件永远跳过。要更新请人工确认后删除旧文件再跑，或手动复制。
2. **不跟随符号链接/junction**：源侧链接会被跳过并 WARN；源包的 extras 目前无链接（实测 0 个），不影响本包。
3. **不恢复空目录**：只建「至少含一个文件」的目录树（`attachments/v1/tmp/` 源中即空，不会创建）。
4. **保留源 mtime**：用 `copy2`，因此恢复后的文件时间与快照一致，不是「当前时间」；若之后 DS Bot 改写会自动更新。
5. **`--check-manifest` 只覆盖 attachments**：其他三组无清单，需与源包做全量 sha256 比对。
6. **大文件/慢盘**：88.5MB 复制 + 回读校验约 1–3 秒（本机 SSD）；机械盘或网络盘会明显变慢，可先 `--skip-attachments`。
7. **不能替代主恢复**：`restore_extras.py` 不写 `bot/state.json`、`workspace.json`、sqlite、bots/room/prompts/workflow；
   新机器必须先用 `restore.py` 恢复主体。
8. **真实 home 恢复建议停机**：DS Bot 运行时可能持有 sqlite/state 锁，本脚本虽不写这些文件，
   但 extras 中的 `plugin-catalog-cache.json`、`telemetry.json` 等写入仍建议在 DS Bot 退出后进行。
9. **日志在 `restore/` 下**：默认 `restore/extras-log.jsonl` 会写进复刻包目录（便于审计）；
   要求「包目录只读」时用 `--no-log` 或 `--log %TEMP%\extras-log.jsonl`。
10. **非 Windows 也能干跑**：路径与复制逻辑跨平台，但 `\\?\` 前缀与 junction 检测仅在 Windows 生效；
   真实目标 `C:\Users\17741\.ds-bot` 只在本机存在。

---

## 11. 故障排查

| 现象 | 原因 / 处理 |
| --- | --- |
| `[extras][FAIL] 包内缺少 extras/ 目录（exit 2）` | `--bundle` 指错了；确认 `<B>\extras` 存在 |
| `[extras][REFUSE] 拒绝写入真实 DS Bot home（exit 3）` | 目标确实是真实 home；确认要用 `--apply --force-live`（非交互再加 `--yes`） |
| 大量 `conflict` | 目标已有同名但内容不同的文件（常见于二次恢复/手工改过）；按提示人工决策，脚本不会覆盖 |
| `error` + `sha256 回读不一致` | 磁盘/杀软拦截或空间不足；清理目标后重跑，检查磁盘剩余 ≥ 100MB |
| `--check-manifest FAIL` | 源包附件被改动/复制损坏；`mismatch` 明细会指出具体文件，用 `Get-FileHash` 复核 |
| 恢复后图片仍打不开 | 附件文件名即 sha256、无扩展名，DS Bot 按内容寻址；确认 `attachments/v1/objects/<2位前缀>/<sha>` 层级完整 |
| 想撤销本次恢复 | 脚本只新增不覆盖：按 `--plan-out` 的 JSON 列出本次 `create` 的路径逐个删除即可（不会误删原有文件） |

---

## 12. 与其他文档的关系

| 文件 | 内容 |
| --- | --- |
| `restore/restore.py` | 主恢复：bots/room/prompts/workflow/snapshot → DS Bot home（含 sessions/profile） |
| `restore/verify_bundle.py` | 复刻包结构体检（31 项），不涉及 extras |
| `restore/sandbox_selftest.py` | 主恢复的 `%TEMP%` 沙箱端到端自测（extras 不含在内） |
| `restore/restore_extras.py` | 本脚本：extras 补充恢复（dry-run 默认，只新增，冲突跳过） |
| `04_恢复与测试说明.md` | 主恢复的命令/参数/安全边界/自测记录 |
| `extras/README.md` | extras 数据来源、目录总表与校验结论（由快照生成方维护） |

> extras 的沙箱自测没有并入 `sandbox_selftest.py`（保持既有 11 步用例不变、纪律为「只新增不改」）；
> 需要回归时单独执行：
> `python restore\restore_extras.py --bundle B --target %TEMP%\DSBot_extras_test --apply --check-manifest`。
