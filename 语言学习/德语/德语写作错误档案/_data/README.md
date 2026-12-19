# `_data` 说明：数据从哪里来，怎么重建

这个目录保存机器可读数据和生成脚本。给读者看的说明在上一级的 [`README.md`](../README.md)；逐篇材料取舍在 [`07_文章清单与材料边界.md`](../07_文章清单与材料边界.md)。

## 文件

| 文件 / 目录 | 作用 |
|---|---|
| `extract/group_A.json` … `group_G.json` | 七组原始抽取稿。**保留原始状态，包括 F 组审计前的条目**；不要直接拿它们做统计。 |
| `entries_final.json` | 最终数据：`documents`（16 稿元数据）、`entries`（696 条）、`counts`、`statistics`。含 `secondary`、`severity`、报告位置、备注等 CSV 没有的字段。 |
| `stats.json` | 由最终数据重算的统计快照（分档、分类、按稿、任务与风格分布等）。 |
| `../错误明细.csv` | 696 条全量表的方便筛选版；UTF-8 BOM，可直接用 Excel 打开。**没有 `secondary` 列**，需查次要标签时用 JSON。 |
| `extraction_brief.md` | 最初给抽取小组的口径和字段说明；有冲突时以 `07` 和最终数据为准。 |
| `build_data.py` | 读取 `extract/` 和源文件，应用已记录的 F 组审计改动，生成 `entries_final.json`、`stats.json`、`错误明细.csv`。 |
| `build_docs.py` | 从 `entries_final.json` 生成上级目录的 8 个 Markdown 文件。 |

## 数量对账

- 原始抽取 699 条 → 审计删除 3 条（F01、F02、F24）、修改 7 条 → 最终 696 条。
- 最终：语言错误 607 条（第一档 413 / 第二档 160 / 第三档 34）+ 任务缺口 79 条 + 风格建议 10 条。
- 来源：14 个源文件、16 个稿次。源文件位于 `E:/obsidianData/obsidianNote-master/obsidianNote-master/政治思想文化成长/语言学习/德语/学习记录日记-技巧/Lerntagbuch/`，未被本任务修改。

## 重建

只使用 Python 标准库（本次用 Python 3.14）。在本目录下执行：

```powershell
$env:PYTHONIOENCODING='utf-8'; $env:PYTHONUTF8='1'
python build_data.py   # 重新生成 entries_final.json、stats.json、../错误明细.csv
python build_docs.py   # 重新生成上级目录的 8 个 Markdown（内含断言校验）
```

- `build_data.py` 只读 `extract/` 和源文件，不会改动原始抽取稿或源文件。
- `build_docs.py` 会覆盖生成的 Markdown；若要手改文章内容，应先改数据或脚本中的编辑文字再重跑，避免手改被覆盖。
- 若要更新语料，建议保留本次归档整体不动，复制一份再追加；新增文章需先有批改依据，不能从范文中提取错误。
