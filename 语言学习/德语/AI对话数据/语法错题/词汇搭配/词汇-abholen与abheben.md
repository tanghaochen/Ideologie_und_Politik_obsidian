# 词汇搭配 · abholen vs. abheben

> 错误类别：词汇｜掌握等级：**L1**（已点破，尚未复用）
> 出现次数：1（2026-12-11）
> 关联场景：MARKET_001
> **优先级：最高（本次最关键混淆）**

## 规则一句话

| 动词 | 含义 | 例句 |
|---|---|---|
| **abheben** | 从账户里取（现金） | `Ich hebe 50 Euro ab.` / `Bargeld abheben` |
| **abholen** | 去接人；去取已经备好的东西 | `Ich hole dich ab.` / `Ich hole das Paket ab.` |

两者都带 `ab-`，但宾语类型完全不同：**钱从账户出来 = abheben；人和已备好的物 = abholen**。

## 记录 001 · 2026-12-11 · SESSION_002 / MARKET_001

| 项 | 内容 |
|---|---|
| ① 原本想表达 | 我在这儿怎么取现金？ |
| ② 实际说了 | wie soll ich Bargeld abhohlen |
| ③ 正确表达 | Wie hebe ich hier Bargeld ab? |
| ④ 错误类别 | 词汇（动词近形混淆）+ 拼写（abhohlen） |
| ⑤ 错误原因 | 把「取东西」的 abholen 套到「取钱」上；`holen` 只有一个 o |
| ⑥ 是否主动修复成功 | ❌ 否（Coach 给答案，用户未再产出） |
| ⑦ 能否无提示复用 | 待验证 —— **下次必须专门测试** |
| ⑧ 未来复测场景 | 银行取款、ATM、机场取行李（Gepäck abholen）、接人（jdn. abholen）、取快递（Paket abholen） |

## 常见搭配表

| 搭配 | 是否成立 |
|---|---|
| `Geld abheben` | ✅ |
| `Bargeld abheben` | ✅ |
| `50 Euro abheben` | ✅ |
| `am Automaten abheben` | ✅ |
| `Geld abholen` | ❌（除非指「去取别人准备好的钱」这种特殊语境） |
| `jdn. vom Bahnhof abholen` | ✅ |
| `das Paket abholen` | ✅ |

名词：`die Abhebung`（取款）｜`der Geldautomat / der Bankautomat`（取款机）

## 复测设计（避免提示泄漏）

给两个中文情境各一句，让用户自选动词：
1. 「我去机场接我朋友。」→ `Ich hole meinen Freund vom Flughafen ab.`
2. 「我在取款机取 100 欧。」→ `Ich hebe 100 Euro am Automaten ab.`
两句都对才升 L2；只在熟悉场景用对不足以升 L3。
