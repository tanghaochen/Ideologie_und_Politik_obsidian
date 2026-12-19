# -*- coding: utf-8 -*-
"""B2 错题掌握档案生成器。

数据来源（均在本目录内，只读）：
  ../../_data/entries_final.json   607 条语言错误（kind=error）
  assign.json                       607 条 -> 54 个错码 E001–E054
  state.json                        动态状态（阶段 / 连续通过 / 下次复习 / 状态 / 轮次）
输出：
  ../B2错题掌握档案.md

用法：
  python build_archive.py render
  python build_archive.py initial-pass E002 E007 E020 --date 2026-12-19
  python build_archive.py pass E002 --date 2026-12-20
  python build_archive.py fail E002 --date 2026-12-20
  python build_archive.py open-round 2 2026-12-20 E033 E011 E003
  python build_archive.py close-round 1 --date 2026-12-19 --result 见日志
"""
import json, sys, argparse, datetime
from pathlib import Path
from collections import defaultdict

HERE = Path(__file__).resolve().parent
ARCHIVE_DIR = HERE.parent
ROOT = ARCHIVE_DIR.parent
DATA = ROOT / '_data' / 'entries_final.json'
ASSIGN = HERE / 'assign.json'
STATE = HERE / 'state.json'
OUT = ARCHIVE_DIR / 'B2错题掌握档案.md'

sys.path.insert(0, str(HERE))
import classify  # noqa: E402

CODES = list(classify.CODES)          # (code, type, name, rule)
CODE_NAME = {c[0]: c for c in CODES}
CODE_ORDER = [c[0] for c in CODES]
GAP = {'D1': 1, 'D3': 3, 'D7': 7, 'D21': 21}

def add_days(date, n):
    d = datetime.date.fromisoformat(date)
    return (d + datetime.timedelta(days=n)).isoformat()

def today():
    return datetime.date.today().isoformat()

# ---------------------------------------------------------------- 数据
def load_entries():
    d = json.load(open(DATA, encoding='utf-8'))
    return [e for e in d['entries'] if e['kind'] == 'error']

def load_assign():
    return json.load(open(ASSIGN, encoding='utf-8'))

def load_state():
    return json.load(open(STATE, encoding='utf-8'))

def save_state(st):
    json.dump(st, open(STATE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

def init_state(today_str):
    st = {'last_updated': today_str, 'rounds': [], 'items': {}}
    for code in CODE_ORDER:
        st['items'][code] = {
            'stage': '初学', 'streak': 0, 'next_review': None,
            'status': '待训练', 'first_record': today_str, 'last_seen': today_str,
            'rounds': [],
        }
    return st

# ---------------------------------------------------------------- 状态迁移
def _touch(it, date):
    it['last_seen'] = date

def do_initial_pass(st, code, date):
    it = st['items'][code]
    it['stage'] = 'D1'
    it['next_review'] = add_days(date, GAP['D1'])
    it['status'] = '待复测'
    it['streak'] = 0
    _touch(it, date)

def do_pass(st, code, date):
    it = st['items'][code]
    s = it['stage']
    if s == 'D1':
        it['stage'] = 'D3'; it['next_review'] = add_days(date, GAP['D3']); it['status'] = '待复测'
    elif s == 'D3':
        it['stage'] = 'D7'; it['next_review'] = add_days(date, GAP['D7']); it['status'] = '待复测'
    elif s == 'D7':
        it['stage'] = 'D21'; it['next_review'] = add_days(date, GAP['D21']); it['status'] = '待复测'
    elif s == 'D21':
        it['stage'] = '已掌握'; it['next_review'] = None; it['status'] = '已掌握'
    else:
        raise SystemExit(f'{code} 当前阶段 {s} 不能直接 pass（初学请用 initial-pass）')
    it['streak'] = it.get('streak', 0) + 1
    _touch(it, date)

def do_fail(st, code, date):
    it = st['items'][code]
    it['stage'] = 'D1'
    it['next_review'] = add_days(date, 1)
    it['status'] = '待复测'
    it['streak'] = 0
    _touch(it, date)

# ---------------------------------------------------------------- 渲染
def render(st, entries, assign):
    by_code = defaultdict(list)
    for e in entries:
        c = assign.get(e['id'])
        if c:
            by_code[c].append(e)
    counts = {c: len(by_code.get(c, [])) for c in CODE_ORDER}
    items = st['items']

    n_status = defaultdict(int)
    for c in CODE_ORDER:
        n_status[items[c]['status']] += 1
    n_stage = defaultdict(int)
    for c in CODE_ORDER:
        n_stage[items[c]['stage']] += 1

    L = []
    L.append('# B2 错题掌握档案')
    L.append('')
    L.append('> 错题来源（只读）：`E:\\obsidianData\\obsidianNote-master\\obsidianNote-master\\政治思想文化成长\\语言学习\\德语\\德语写作错误档案`')
    L.append('> 归并口径：14 个源文件 / 16 稿 / 607 条语言错误 → 54 个稳定错码 E001–E054（逐条映射见 `_build/assign.json`）')
    L.append('> 机器状态：`_build/state.json`（本文件由 `python _build/build_archive.py render` 生成；改状态请改 state.json 后重跑）')
    L.append(f'> 最近更新：{st.get("last_updated", "")}')
    L.append('')
    L.append('## 一、状态总览')
    L.append('')
    L.append('| 指标 | 数值 |')
    L.append('|---|---:|')
    L.append(f'| 错码总数 | {len(CODE_ORDER)} |')
    L.append(f'| 原始错误条数 | {sum(counts.values())} |')
    L.append(f'| 待训练 | {n_status.get("待训练", 0)} |')
    L.append(f'| 待复测 | {n_status.get("待复测", 0)} |')
    L.append(f'| 已掌握 | {n_status.get("已掌握", 0)} |')
    L.append(f'| 初学 / D1 / D3 / D7 / D21 / 已掌握 | {n_stage.get("初学",0)} / {n_stage.get("D1",0)} / {n_stage.get("D3",0)} / {n_stage.get("D7",0)} / {n_stage.get("D21",0)} / {n_stage.get("已掌握",0)} |')
    L.append('')
    L.append('**复习规则**：首次训练通过 → D1（+1 天）→ D3（+3 天）→ D7（+7 天）→ D21（+21 天）→ 已掌握。任一阶段失败：阶段重置为 D1，失败日 +1 天重测，换新语境、不重复原题。天数均从「前一次成功复测的日期」起算。')
    L.append('')
    L.append('## 二、轮次与复习日程')
    L.append('')
    L.append('| 轮次 | 日期 | 错码 | 状态 |')
    L.append('|---|---|---|---|')
    for r in st.get('rounds', []):
        L.append(f"| 第 {r['round']} 轮 | {r['date']} | {'、'.join(r['codes'])} | {r.get('status','')} |")
    L.append('')
    due = [c for c in CODE_ORDER if items[c].get('next_review')]
    if due:
        L.append('**已排期的复测**')
        L.append('')
        L.append('| 下次复习 | 错码 | 阶段 |')
        L.append('|---|---|---|')
        for c in sorted(due, key=lambda x: (items[x]['next_review'], x)):
            L.append(f"| {items[c]['next_review']} | {c} | {items[c]['stage']} |")
        L.append('')
    else:
        L.append('**已排期的复测**：暂无（首轮出题后待作答；通过后才写入 D1 日期）。')
        L.append('')
    L.append('## 三、错误总表（按错误条数降序 = 待训练优先级）')
    L.append('')
    L.append('| 错误编号 | 类型 | 考点 | 错误次数 | 掌握阶段 | 连续通过 | 下次复习 | 状态 |')
    L.append('|---|---|---|---:|---|---:|---|---|')
    for c in sorted(CODE_ORDER, key=lambda x: (-counts[x], x)):
        it = items[c]
        L.append(f"| {c} | {CODE_NAME[c][1]} | {CODE_NAME[c][2]} | {counts[c]} | {it['stage']} | {it['streak']} | {it['next_review'] or '—'} | {it['status']} |")
    L.append('')
    L.append('## 四、逐条档案')
    L.append('')
    for c in CODE_ORDER:
        t, name, rule = CODE_NAME[c][1], CODE_NAME[c][2], CODE_NAME[c][3]
        it = items[c]
        es = by_code.get(c, [])
        reps = es[:3]
        orig = '；'.join(f"`{e['original']}` → `{e['correction']}`" for e in reps) or '—'
        src = '、'.join(f"{e['id']}（{e['doc_label']}）" for e in es) or '—'
        L.append(f'### {c}｜{t} {name}')
        L.append('')
        L.append('| 字段 | 内容 |')
        L.append('|---|---|')
        L.append(f'| 错误编号 | {c} |')
        L.append(f'| 考点 | {t} {name} |')
        L.append(f'| 原始错误 | {orig} |')
        L.append(f'| 正确表达 | 见上列每条 `→` 后的改法 |')
        L.append(f'| 深层原因 | {rule} |')
        L.append(f'| 错误次数 | {counts[c]} |')
        L.append(f'| 来源 | {src} |')
        L.append(f"| 首次记录 | {it.get('first_record','')} |")
        L.append(f"| 最近出现 | {it.get('last_seen','')} |")
        L.append(f"| 掌握阶段 | {it['stage']} |")
        L.append(f"| 连续通过次数 | {it['streak']} |")
        L.append(f"| 下次复习 | {it['next_review'] or '—'} |")
        L.append(f"| 状态 | {it['status']} |")
        L.append('')
    L.append('## 五、维护说明')
    L.append('')
    L.append('- 原始材料（01–07、README.md、错误明细.csv、`_data/`）一律只读，不改、不删、不移动。')
    L.append('- 本档案、`B2训练日志.md`、`_build/` 是训练产物，可在 `B2训练档案` 内增删改查。')
    L.append('- 每次批改：先更新 `_build/state.json`（initial-pass / pass / fail），再跑 `python _build/build_archive.py render`，并把结果写入 `B2训练日志.md`。')
    L.append('- 未收到用户作答前，不得把任何条目判为通过（保持「待训练」）。')
    L.append('')
    return '\n'.join(L) + '\n'

# ---------------------------------------------------------------- CLI
def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest='cmd')

    p = sub.add_parser('render')
    p = sub.add_parser('init'); p.add_argument('--date', default=today())

    for nm in ('initial-pass', 'pass', 'fail'):
        p = sub.add_parser(nm)
        p.add_argument('codes', nargs='+')
        p.add_argument('--date', default=today())

    p = sub.add_parser('open-round')
    p.add_argument('round', type=int); p.add_argument('date'); p.add_argument('codes', nargs='+')

    p = sub.add_parser('close-round')
    p.add_argument('round', type=int); p.add_argument('--date', default=today()); p.add_argument('--result', default='已批改')

    a = ap.parse_args()
    entries = load_entries(); assign = load_assign()

    if a.cmd == 'init':
        st = init_state(a.date); save_state(st)
        OUT.write_text(render(st, entries, assign), encoding='utf-8')
        print('initialized'); return

    st = load_state()
    if a.cmd in (None, 'render'):
        pass
    elif a.cmd == 'initial-pass':
        for c in a.codes: do_initial_pass(st, c, a.date)
        st['last_updated'] = a.date
    elif a.cmd == 'pass':
        for c in a.codes: do_pass(st, c, a.date)
        st['last_updated'] = a.date
    elif a.cmd == 'fail':
        for c in a.codes: do_fail(st, c, a.date)
        st['last_updated'] = a.date
    elif a.cmd == 'open-round':
        st['rounds'].append({'round': a.round, 'date': a.date, 'codes': a.codes, 'status': '已出题，待作答'})
        for c in a.codes:
            if c not in st['items']: raise SystemExit('unknown code ' + c)
            st['items'][c].setdefault('rounds', []).append(a.round)
        st['last_updated'] = a.date
    elif a.cmd == 'close-round':
        for r in st['rounds']:
            if r['round'] == a.round:
                r['status'] = a.result; r['closed'] = a.date
        st['last_updated'] = a.date
    else:
        ap.print_help(); return

    save_state(st)
    OUT.write_text(render(st, entries, assign), encoding='utf-8')
    print('ok ->', OUT)

if __name__ == '__main__':
    if sys.stdout.encoding and sys.stdout.encoding.lower() != 'utf-8':
        try:
            sys.stdout.reconfigure(encoding='utf-8')
        except Exception:
            pass
    main()
