"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ExcalidrawMindMapPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian4 = require("obsidian");

// src/actions.ts
var import_obsidian = require("obsidian");

// src/excalidraw.ts
var VIEW_TYPE_EXCALIDRAW = "excalidraw";
function isExcalidrawView(v) {
  return !!v && typeof v.getViewType === "function" && v.getViewType() === VIEW_TYPE_EXCALIDRAW;
}
function getEA(view) {
  const global = window.ExcalidrawAutomate;
  if (!global?.getAPI) return null;
  return global.getAPI(view);
}
var randomNonce = () => Math.floor(Math.random() * 2 ** 31);
var SceneTx = class {
  constructor(view) {
    this.view = view;
    this.cur = /* @__PURE__ */ new Map();
    this.dirty = /* @__PURE__ */ new Set();
    this.added = [];
    this.changes = 0;
    this.api = view.excalidrawAPI;
    const els = this.api.getSceneElementsIncludingDeleted();
    this.order = els.map((e) => e.id);
    for (const e of els) this.cur.set(e.id, e);
  }
  get(id) {
    return this.cur.get(id);
  }
  /** Current state of all non-deleted elements, including pending changes. */
  live() {
    return [...this.cur.values()].filter((e) => !e.isDeleted);
  }
  /** Counts every change, so a caller can tell whether a step changed anything. */
  get revision() {
    return this.changes;
  }
  patch(id, p) {
    const e = this.cur.get(id);
    if (!e) return;
    this.cur.set(id, { ...e, ...p });
    this.dirty.add(id);
    this.changes++;
  }
  add(el) {
    this.cur.set(el.id, el);
    this.added.push(el.id);
    this.changes++;
  }
  /** Position in the z-order, -1 for elements added in this transaction. */
  indexOf(id) {
    return this.order.indexOf(id);
  }
  /** Adds elements at the given z-order position instead of on top. */
  insert(els, index) {
    for (const el of els) this.cur.set(el.id, el);
    this.order.splice(index, 0, ...els.map((e) => e.id));
    this.changes++;
  }
  /** Adds the element right behind another one, which may itself be added in this transaction. */
  addBehind(el, id) {
    const i = this.order.indexOf(id);
    if (i >= 0) return this.insert([el], i);
    this.cur.set(el.id, el);
    const j = this.added.indexOf(id);
    this.added.splice(j < 0 ? this.added.length : j, 0, el.id);
    this.changes++;
  }
  delete(id) {
    if (this.cur.has(id)) this.patch(id, { isDeleted: true });
  }
  get changed() {
    return this.dirty.size > 0 || this.added.length > 0;
  }
  commit(captureUpdate = "IMMEDIATELY") {
    if (!this.changed) return;
    const fresh = (e) => this.dirty.has(e.id) ? { ...e, version: (e.version ?? 0) + 1, versionNonce: randomNonce(), updated: Date.now() } : e;
    const elements = this.order.map((id) => fresh(this.cur.get(id)));
    const added = this.added.map((id) => fresh(this.cur.get(id)));
    added.sort((a, b) => (a.type === "text" ? 1 : 0) - (b.type === "text" ? 1 : 0));
    this.api.updateScene({ elements: [...elements, ...added], captureUpdate });
  }
};

// src/layout.ts
var ROOT_H_GAP = 70;
var H_GAP = 40;
var V_GAP_L1 = 24;
var V_GAP = 12;
var BRACE_GAP = 10;
var BRACE_W = 18;
var SUMMARY_GAP = 12;
var BOUNDARY_PAD = 10;
var TITLE_INSET = 14;
var TITLE_OVERLAP = 2;
var MOVE_EPSILON = 0.5;
var CALLOUT_GAP = 16;
var TAIL_HALF = 7;
var TAIL_INSET = 6;
var vGap = (depth) => depth <= 1 ? V_GAP_L1 : V_GAP;
function rangeIn(kids, covers) {
  const idx = covers.map((id) => kids.findIndex((k) => k.id === id));
  if (!idx.length || idx.some((i) => i < 0)) return null;
  return { from: Math.min(...idx), to: Math.max(...idx) };
}
function segments(kids, summaries) {
  const ranges = [];
  for (const s of summaries ?? []) {
    const r2 = rangeIn(kids, s.covers);
    if (r2) ranges.push({ ...r2, s });
  }
  ranges.sort((a, b) => a.from - b.from);
  const out = [];
  let i = 0;
  let r = 0;
  while (i < kids.length) {
    if (r < ranges.length && ranges[r].from === i) {
      let to = ranges[r].to;
      const ss = [];
      while (r < ranges.length && ranges[r].from <= to) {
        to = Math.max(to, ranges[r].to);
        ss.push(ranges[r++].s);
      }
      out.push({ kids: kids.slice(i, to + 1), summaries: ss });
      i = to + 1;
    } else {
      out.push({ kids: [kids[i++]], summaries: [] });
    }
  }
  return out;
}
function shown(n) {
  if (n.folded) return { id: n.id, side: n.side, children: [], callout: n.callout };
  return {
    id: n.id,
    side: n.side,
    callout: n.callout,
    children: n.children.map(shown),
    summaries: n.summaries?.map((s) => ({ node: shown(s.node), covers: s.covers })),
    boundaries: n.boundaries
  };
}
function updateOffsets(tree, info) {
  const root = shown(tree);
  const result = /* @__PURE__ */ new Map();
  const observed = (id) => {
    const i = info(id);
    if (i.lx === void 0 || i.ly === void 0) return { x: 0, y: 0 };
    return { x: i.x - i.lx, y: i.y - i.ly };
  };
  const visit = (n, parentObs) => {
    const i = info(n.id);
    const obs = observed(n.id);
    const moved2 = Math.abs(obs.x) > MOVE_EPSILON || Math.abs(obs.y) > MOVE_EPSILON;
    result.set(n.id, moved2 ? { x: i.ox + obs.x - parentObs.x, y: i.oy + obs.y - parentObs.y } : { x: i.ox, y: i.oy });
    for (const c of n.children) visit(c, obs);
    for (const s of n.summaries ?? []) visit(s.node, obs);
  };
  const rootObs = observed(root.id);
  for (const c of root.children) visit(c, rootObs);
  for (const s of root.summaries ?? []) visit(s.node, rootObs);
  return result;
}
function computeLayout(tree, size, offset, rootCenter) {
  const root = shown(tree);
  const subtreeHeight = /* @__PURE__ */ new Map();
  const above = /* @__PURE__ */ new Map();
  const margins = (owner, kids) => {
    const top = /* @__PURE__ */ new Map();
    const bottom = /* @__PURE__ */ new Map();
    for (const b of owner.boundaries ?? []) {
      const r = rangeIn(kids, b.covers);
      if (!r) continue;
      const first = kids[r.from].id;
      const last = kids[r.to].id;
      top.set(first, (top.get(first) ?? 0) + BOUNDARY_PAD + size(b.id).h - TITLE_OVERLAP);
      bottom.set(last, (bottom.get(last) ?? 0) + BOUNDARY_PAD);
    }
    return { top: (id) => top.get(id) ?? 0, bottom: (id) => bottom.get(id) ?? 0 };
  };
  const kidsHeight = (kids, m, depth) => kids.reduce((a, k) => a + m.top(k.id) + subtreeHeight.get(k.id) + m.bottom(k.id), 0) + vGap(depth) * (kids.length - 1);
  const segmentHeight = (g, m, depth) => Math.max(kidsHeight(g.kids, m, depth), ...g.summaries.map((s) => subtreeHeight.get(s.node.id)));
  const stackHeight = (segs, m, depth) => segs.reduce((a, g) => a + segmentHeight(g, m, depth), 0) + vGap(depth) * (segs.length - 1);
  const measure = (n, depth) => {
    for (const c of n.children) measure(c, depth + 1);
    for (const s of n.summaries ?? []) measure(s.node, depth + 1);
    const own = size(n.id).h;
    const lift = n.callout ? size(n.callout).h + CALLOUT_GAP : 0;
    const kids = n.children;
    const stack = kids.length ? stackHeight(segments(kids, n.summaries), margins(n, kids), depth + 1) : 0;
    const up = Math.max(stack / 2, own / 2 + lift);
    const h = up + Math.max(stack / 2, own / 2);
    subtreeHeight.set(n.id, h);
    above.set(n.id, up);
    return h;
  };
  for (const c of root.children) measure(c, 1);
  for (const s of root.summaries ?? []) measure(s.node, 1);
  const boxes = /* @__PURE__ */ new Map();
  const braces = /* @__PURE__ */ new Map();
  const boundaries = /* @__PURE__ */ new Map();
  const callouts = /* @__PURE__ */ new Map();
  const decorations = /* @__PURE__ */ new Map();
  const placeCallout = (n, box) => {
    if (n.callout) callouts.set(n.id, calloutBox(box, size(n.callout), n.side));
  };
  const reach = (n, box) => {
    const c = callouts.get(n.id);
    if (!c) return box;
    const x = Math.min(box.x, c.x);
    return { ...box, x, w: Math.max(box.x + box.w, c.x + c.w) - x };
  };
  const rs = size(root.id);
  const rootBox = { x: rootCenter.x - rs.w / 2, y: rootCenter.y - rs.h / 2, w: rs.w, h: rs.h };
  boxes.set(root.id, rootBox);
  placeCallout(root, rootBox);
  const subtreeBoxes = (n) => [
    boxes.get(n.id),
    ...callouts.has(n.id) ? [callouts.get(n.id)] : [],
    ...n.children.flatMap(subtreeBoxes),
    ...(n.summaries ?? []).flatMap((s) => decorations.get(s.node.id) ?? []),
    ...(n.boundaries ?? []).flatMap((b) => decorations.get(b.id) ?? [])
  ];
  const bounds = (bs) => {
    const x = Math.min(...bs.map((b) => b.x));
    const y = Math.min(...bs.map((b) => b.y));
    return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y };
  };
  const placeSummary = (s, covered, side, depth) => {
    const c = bounds(covered);
    const brace = side === "R" ? { x: c.x + c.w + BRACE_GAP, y: c.y, w: BRACE_W, h: c.h, side } : { x: c.x - BRACE_GAP - BRACE_W, y: c.y, w: BRACE_W, h: c.h, side };
    braces.set(s.node.id, brace);
    const sz = size(s.node.id);
    const o = offset(s.node.id);
    const x = side === "R" ? brace.x + brace.w + SUMMARY_GAP : brace.x - SUMMARY_GAP - sz.w;
    const box = { x: x + o.x, y: c.y + c.h / 2 - sz.h / 2 + o.y, w: sz.w, h: sz.h };
    boxes.set(s.node.id, box);
    placeCallout(s.node, box);
    place2(reach(s.node, box), s.node, s.node.children, side, depth + 1);
    decorations.set(s.node.id, [brace, ...subtreeBoxes(s.node)]);
  };
  const placeBoundary = (b, covered) => {
    const c = bounds(covered);
    const frame = { x: c.x - BOUNDARY_PAD, y: c.y - BOUNDARY_PAD, w: c.w + 2 * BOUNDARY_PAD, h: c.h + 2 * BOUNDARY_PAD };
    const t = size(b.id);
    const title = { x: frame.x + TITLE_INSET, y: frame.y - t.h + TITLE_OVERLAP, w: t.w, h: t.h };
    boundaries.set(b.id, { frame, title });
    decorations.set(b.id, [frame, title]);
  };
  const place2 = (parent, owner, kids, side, depth) => {
    if (!kids.length) return;
    const gap = vGap(depth);
    const m = margins(owner, kids);
    const segs = segments(kids, owner.summaries);
    let top = parent.y + parent.h / 2 - stackHeight(segs, m, depth) / 2;
    const hGap = depth === 1 ? ROOT_H_GAP : H_GAP;
    for (const g of segs) {
      const gh = segmentHeight(g, m, depth);
      let t = top + (gh - kidsHeight(g.kids, m, depth)) / 2;
      for (const k of g.kids) {
        t += m.top(k.id);
        const s = size(k.id);
        const sh = subtreeHeight.get(k.id);
        const o = offset(k.id);
        const x = side === "R" ? parent.x + parent.w + hGap : parent.x - hGap - s.w;
        const box = { x: x + o.x, y: t + above.get(k.id) - s.h / 2 + o.y, w: s.w, h: s.h };
        boxes.set(k.id, box);
        placeCallout(k, box);
        place2(reach(k, box), k, k.children, side, depth + 1);
        t += sh + m.bottom(k.id) + gap;
      }
      top += gh + gap;
    }
    const fits = (covers) => !!rangeIn(kids, covers);
    const decos = [
      ...(owner.boundaries ?? []).filter((b) => fits(b.covers)).map((b) => ({ id: b.id, covers: b.covers, boundary: b })),
      ...(owner.summaries ?? []).filter((s) => fits(s.covers)).map((s) => ({ id: s.node.id, covers: s.covers, summary: s }))
    ];
    decos.sort((a, b) => a.covers.length - b.covers.length || (a.boundary ? 0 : 1) - (b.boundary ? 0 : 1));
    const done = [];
    for (const d of decos) {
      const covered = [
        ...kids.filter((k) => d.covers.includes(k.id)).flatMap(subtreeBoxes),
        ...done.filter((x) => x.covers.every((id) => d.covers.includes(id))).flatMap((x) => decorations.get(x.id))
      ];
      if (d.summary) placeSummary(d.summary, covered, side, depth);
      else placeBoundary(d.boundary, covered);
      done.push(d);
    }
  };
  place2(reach(root, rootBox), root, root.children.filter((c) => c.side !== "L"), "R", 1);
  place2(reach(root, rootBox), root, root.children.filter((c) => c.side === "L"), "L", 1);
  return { boxes, braces, boundaries, callouts };
}
function calloutBox(topic, s, side = null) {
  const centered = topic.x + topic.w / 2 - s.w / 2;
  const x = s.w <= topic.w || side === null ? centered : side === "R" ? topic.x : topic.x + topic.w - s.w;
  return { x, y: topic.y - CALLOUT_GAP - s.h, w: s.w, h: s.h };
}
function tailPoints(bubble, topic) {
  const half = Math.min(TAIL_HALF, bubble.w / 4);
  const tip = { x: topic.x + topic.w / 2, y: topic.y - 2 };
  const cx = Math.min(Math.max(tip.x, bubble.x + half), bubble.x + bubble.w - half);
  const x = cx - half;
  const y = bubble.y + bubble.h - TAIL_INSET;
  return { x, y, points: [[0, 0], [2 * half, 0], [tip.x - x, tip.y - y], [0, 0]] };
}
function bracePoints(b) {
  const r = Math.min(8, b.h / 4);
  const mid = b.w * 0.45;
  const pts = [[0, 0], [mid, r], [mid, b.h / 2 - r], [b.w, b.h / 2], [mid, b.h / 2 + r], [mid, b.h - r], [0, b.h]];
  return b.side === "R" ? pts : pts.map(([x, y]) => [b.w - x, y]);
}
function edgePoints(parent, child, side) {
  const pcy = parent.y + parent.h / 2;
  const ccy = child.y + child.h / 2;
  return side === "R" ? { start: { x: parent.x + parent.w, y: pcy }, end: { x: child.x, y: ccy } } : { start: { x: parent.x, y: pcy }, end: { x: child.x + child.w, y: ccy } };
}
var RELATION_GAP = 6;
var RELATION_BEND = 0.2;
function exitPoint(b, toward, gap) {
  const c = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const dx = toward.x - c.x;
  const dy = toward.y - c.y;
  const hw = b.w / 2 + gap;
  const hh = b.h / 2 + gap;
  if (Math.abs(dx) <= hw && Math.abs(dy) <= hh) return c;
  const t = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
  return { x: c.x + dx * t, y: c.y + dy * t };
}
function relationPoints(a, b, bend) {
  const ca = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const cb = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const len = Math.hypot(cb.x - ca.x, cb.y - ca.y) || 1;
  const n = { x: -(cb.y - ca.y) / len, y: (cb.x - ca.x) / len };
  const control = { x: (ca.x + cb.x) / 2 + n.x * bend * len, y: (ca.y + cb.y) / 2 + n.y * bend * len };
  const start = exitPoint(a, control, RELATION_GAP);
  const end = exitPoint(b, control, RELATION_GAP);
  const l = Math.hypot(end.x - start.x, end.y - start.y) || 1;
  const m = { x: -(end.y - start.y) / l, y: (end.x - start.x) / l };
  const mid = { x: (start.x + end.x) / 2 + m.x * bend * l, y: (start.y + end.y) / 2 + m.y * bend * l };
  return { start, mid, end };
}
function relationBend(points) {
  if (points.length !== 3) return null;
  const [[x0, y0], [x1, y1], [x2, y2]] = points;
  const len = Math.hypot(x2 - x0, y2 - y0);
  if (len < 1) return null;
  const n = { x: -(y2 - y0) / len, y: (x2 - x0) / len };
  return ((x1 - (x0 + x2) / 2) * n.x + (y1 - (y0 + y2) / 2) * n.y) / len;
}
function dropsOnto(p, b) {
  return p.x >= b.x && p.x <= b.x + b.w && Math.abs(p.y - (b.y + b.h / 2)) <= b.h / 4;
}
var overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
function findFreeSpot(view, obstacles, size, gap) {
  const center = { x: view.x + view.w / 2, y: view.y + view.h / 2 };
  const free = (c) => {
    const b = { x: c.x - size.w / 2 - gap, y: c.y - size.h / 2 - gap, w: size.w + 2 * gap, h: size.h + 2 * gap };
    return !obstacles.some((o) => overlaps(b, o));
  };
  if (!obstacles.length || free(center)) return center;
  const stepX = size.w / 4;
  const stepY = size.h / 4;
  const nx = Math.max(0, Math.floor((view.w - size.w) / 2 / stepX));
  const ny = Math.max(0, Math.floor((view.h - size.h) / 2 / stepY));
  const candidates = [];
  for (let i = -nx; i <= nx; i++)
    for (let j = -ny; j <= ny; j++) candidates.push({ x: center.x + i * stepX, y: center.y + j * stepY });
  candidates.sort((a, b) => Math.hypot(a.x - center.x, a.y - center.y) - Math.hypot(b.x - center.x, b.y - center.y));
  const spot = candidates.find(free);
  if (spot) return spot;
  const right = Math.max(...obstacles.map((o) => o.x + o.w));
  return { x: right + gap + size.w / 2, y: center.y };
}

// src/model.ts
var KEY = "mindmap";
var HIDDEN_KEY = "mindmapHidden";
var STRUCTURES = {
  balanced: "Balanced",
  free: "Free",
  right: "Right",
  left: "Left"
};
function stored(el) {
  const d = el?.customData?.[KEY];
  return d && typeof d === "object" ? d : null;
}
function nodeData(el) {
  const d = stored(el);
  if (!d || d.edge || d.boundary || d.boundaryTitle || d.badge || d.relation || d.callout || d.self !== el?.id) return null;
  return d;
}
function edgeData(el) {
  const d = stored(el);
  return d?.edge ? d : null;
}
function boundaryData(el) {
  const d = stored(el);
  return d?.boundary === true && d.self === el?.id ? d : null;
}
function titleData(el) {
  const d = stored(el);
  return d?.boundaryTitle && d.self === el?.id ? d : null;
}
function relationData(el) {
  const d = stored(el);
  return d?.relation && d.self === el?.id ? d : null;
}
function badgeData(el) {
  const d = stored(el);
  return d?.badge && d.self === el?.id ? d : null;
}
function calloutData(el) {
  const d = stored(el);
  return d?.callout && d.self === el?.id ? d : null;
}
function tailData(el) {
  const d = stored(el);
  return d?.calloutTail ? d : null;
}
function isRelationLabel(el) {
  return !!stored(el)?.relationLabel;
}
function hiddenState(el) {
  const h = el?.customData?.[HIDDEN_KEY];
  return h && typeof h === "object" ? h : null;
}
function rootIdOf(el) {
  return nodeData(el)?.root ?? boundaryData(el)?.root ?? titleData(el)?.root ?? calloutData(el)?.root ?? tailData(el)?.root ?? null;
}
function braceData(el) {
  const d = stored(el);
  return d?.brace ? d : null;
}
function boundTextId(el) {
  return el.boundElements?.find((b) => b.type === "text")?.id;
}
var isStructure = (s) => typeof s === "string" && Object.prototype.hasOwnProperty.call(STRUCTURES, s);
var structureIn = (root) => isStructure(root.structure) ? root.structure : "free";
var structureOf = (root) => structureIn(root.data);
var autoAligned = (root) => root.autoAlign === true;
var twoSided = (s) => s === "balanced" || s === "free";
var byOrder = (a, b) => a.data.order - b.data.order;
function orderLine(n) {
  const p = n.parent;
  if (!p.parent && structureOf(p) === "balanced") return { line: [...p.children].sort(byOrder), reversed: n.side === "L" };
  return { line: p.children.filter((c) => c.side === n.side), reversed: false };
}
function rangesIn(line, lists2) {
  return lists2.map((ids) => ids.map((id) => line.findIndex((n) => n.id === id)).filter((i) => i >= 0)).filter((idx) => idx.length).map((idx) => [Math.min(...idx), Math.max(...idx)]);
}
function balancedSplit(count, ranges) {
  const half = Math.ceil(count / 2);
  const cuts = (k) => ranges.some(([from, to]) => from < k && k <= to);
  for (let d = 0; ; d++) for (const k of [half + d, half - d]) if (k >= 0 && k <= count && !cuts(k)) return k;
}
function resolveNodeElement(el, byId) {
  if (!el) return null;
  if (el.type === "text" && el.containerId) el = byId.get(el.containerId);
  return el && !el.isDeleted && nodeData(el) ? el : null;
}
function buildMap(elements, rootId) {
  const byId = new Map(elements.map((e) => [e.id, e]));
  const rootEl = byId.get(rootId);
  const rootData = nodeData(rootEl);
  if (!rootEl || rootEl.isDeleted || !rootData || rootData.parent !== null) return null;
  const nodes = /* @__PURE__ */ new Map();
  for (const el of elements) {
    if (el.isDeleted) continue;
    const data = nodeData(el);
    if (!data || data.root !== rootId) continue;
    if (data.parent === null && el.id !== rootId) continue;
    const tid = boundTextId(el);
    const text = tid ? byId.get(tid) : void 0;
    nodes.set(el.id, {
      id: el.id,
      el,
      data,
      text: text && !text.isDeleted ? text : null,
      parent: null,
      children: [],
      summaries: [],
      boundaries: [],
      covers: null,
      depth: 0,
      side: null
    });
  }
  const root = nodes.get(rootId);
  const summaries = [];
  for (const n of nodes.values()) {
    if (n === root) continue;
    let p = n.data.parent ? nodes.get(n.data.parent) : void 0;
    if (!p || p === n) p = root;
    n.parent = p;
    if (n.data.summary && p.id === n.data.parent) summaries.push(n);
    else p.children.push(n);
  }
  const structure = structureOf(root);
  const fixed = structure === "right" ? "R" : structure === "left" ? "L" : null;
  const sides = /* @__PURE__ */ new Map();
  if (structure === "balanced") {
    const mains = [...root.children].sort(byOrder);
    const lists2 = [
      ...elements.filter((e) => !e.isDeleted && boundaryData(e)?.root === rootId && boundaryData(e)?.parent === rootId).map((e) => boundaryData(e).topics),
      ...summaries.filter((s) => s.parent === root).map((s) => s.data.summary)
    ];
    const half = balancedSplit(mains.length, rangesIn(mains, lists2));
    mains.forEach((c, i) => sides.set(c.id, i < half ? "R" : "L"));
  }
  const sideOf = (n) => fixed ?? sides.get(n.id) ?? n.data.side ?? "R";
  const topDown = (p) => (a, b) => p === root && structure === "balanced" && sideOf(a) === "L" ? b.data.order - a.data.order : a.data.order - b.data.order;
  for (const s of summaries) {
    const p = s.parent;
    const listed = p === root ? s.data.summary.map((id) => nodes.get(id)).find((c) => c?.parent === root) : void 0;
    if (listed) sides.set(s.id, sideOf(listed));
    const sibs = p.children.filter((c) => p !== root || sideOf(c) === sideOf(s)).sort(topDown(p));
    const idx = s.data.summary.map((id) => sibs.findIndex((c) => c.id === id)).filter((i) => i >= 0);
    if (!idx.length) {
      p.children.push(s);
      continue;
    }
    s.covers = sibs.slice(Math.min(...idx), Math.max(...idx) + 1).map((c) => c.id);
    p.summaries.push({ node: s, covers: s.covers });
  }
  const reached = /* @__PURE__ */ new Set();
  const walk = (n) => {
    reached.add(n.id);
    n.children.forEach(walk);
    n.summaries.forEach((s) => walk(s.node));
  };
  walk(root);
  for (const n of nodes.values()) {
    if (reached.has(n.id)) continue;
    n.parent.children = n.parent.children.filter((c) => c !== n);
    n.parent.summaries = n.parent.summaries.filter((s) => s.node !== n);
    n.covers = null;
    n.parent = root;
    root.children.push(n);
    walk(n);
  }
  const finish = (n, depth, side) => {
    n.depth = depth;
    n.side = side;
    n.folded = depth > 0 && !!n.data.folded && (n.children.length > 0 || n.summaries.length > 0);
    const order = topDown(n);
    n.children.sort((a, b) => depth > 0 || sideOf(a) === sideOf(b) ? order(a, b) : sideOf(a) === "R" ? -1 : 1);
    for (const c of n.children) finish(c, depth + 1, depth === 0 ? sideOf(c) : side);
    for (const s of n.summaries) finish(s.node, depth + 1, depth === 0 ? sideOf(s.node) : side);
  };
  finish(root, 0, null);
  const edges = /* @__PURE__ */ new Map();
  const strayEdges = [];
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = edgeData(el);
    if (!d || d.root !== rootId) continue;
    const child = nodes.get(d.child);
    if (child && !child.covers && child.parent?.id === d.parent && !edges.has(d.child)) edges.set(d.child, el);
    else strayEdges.push(el);
  }
  const braces = /* @__PURE__ */ new Map();
  const strayBraces = [];
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = braceData(el);
    if (!d || d.root !== rootId) continue;
    if (nodes.get(d.summary)?.covers && !braces.has(d.summary)) braces.set(d.summary, el);
    else strayBraces.push(el);
  }
  const boundaries = /* @__PURE__ */ new Map();
  const strayBoundaries = [];
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = boundaryData(el);
    if (!d || d.root !== rootId) continue;
    const p = nodes.get(d.parent);
    const listed = p ? p.children.filter((c) => d.topics.includes(c.id)) : [];
    if (!p || !listed.length) {
      strayBoundaries.push(el);
      continue;
    }
    const sibs = p.children.filter((c) => c.side === listed[0].side);
    const idx = listed.map((c) => sibs.indexOf(c)).filter((i) => i >= 0);
    const b = {
      id: el.id,
      el,
      parent: p,
      title: null,
      titleText: null,
      covers: sibs.slice(Math.min(...idx), Math.max(...idx) + 1).map((c) => c.id)
    };
    boundaries.set(el.id, b);
    p.boundaries.push(b);
  }
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = titleData(el);
    if (!d || d.root !== rootId) continue;
    const b = boundaries.get(d.boundary);
    if (!b || b.title) {
      strayBoundaries.push(el);
      continue;
    }
    const tid = boundTextId(el);
    const text = tid ? byId.get(tid) : void 0;
    b.title = el;
    b.titleText = text && !text.isDeleted ? text : null;
  }
  const badges = /* @__PURE__ */ new Map();
  const strayBadges = [];
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = badgeData(el);
    if (!d || d.root !== rootId) continue;
    if (!nodes.get(d.node)?.folded || badges.has(d.node)) {
      strayBadges.push(el);
      continue;
    }
    const tid = boundTextId(el);
    const text = tid ? byId.get(tid) : void 0;
    badges.set(d.node, { el, text: text && !text.isDeleted ? text : null });
  }
  const callouts = /* @__PURE__ */ new Map();
  const strayCallouts = [];
  const bubbles = /* @__PURE__ */ new Map();
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = calloutData(el);
    if (!d || d.root !== rootId) continue;
    const n = nodes.get(d.node);
    if (!n || n.covers || callouts.has(d.node)) {
      strayCallouts.push(el);
      continue;
    }
    const tid = boundTextId(el);
    const text = tid ? byId.get(tid) : void 0;
    const c = { el, text: text && !text.isDeleted ? text : null, tail: null };
    callouts.set(d.node, c);
    bubbles.set(el.id, c);
    n.callout = el.id;
  }
  for (const el of elements) {
    if (el.isDeleted) continue;
    const d = tailData(el);
    if (!d || d.root !== rootId) continue;
    const c = bubbles.get(d.callout);
    if (!c || c.tail) strayCallouts.push(el);
    else c.tail = el;
  }
  return { root, nodes, edges, strayEdges, braces, strayBraces, boundaries, strayBoundaries, badges, strayBadges, callouts, strayCallouts };
}
function isHidden(n) {
  for (let p = n.parent; p; p = p.parent) if (p.folded) return true;
  return false;
}
function subtree(n) {
  const out = [];
  const walk = (x) => {
    out.push(x);
    x.children.forEach(walk);
    x.summaries.forEach((s) => walk(s.node));
  };
  walk(n);
  return out;
}

// src/outline.ts
var HEADING = /^(#{1,6})\s+(.*?)(?:\s+#+)?$/;
var BULLET = /^(?:[-*+]|\d+[.)])\s+(.*)$/;
var RULE = /^([-*_])(?:\s*\1){2,}$/;
var QUOTE = /^>\s?(.*)$/;
var LIST_LEVEL = 10;
function indentOf(line) {
  let w = 0;
  for (const ch of line) {
    if (ch === " ") w++;
    else if (ch === "	") w += 4;
    else break;
  }
  return w;
}
function parseOutline(md) {
  const top = [];
  const open = [];
  let indents = [];
  let last = null;
  let heading = null;
  const notes = /* @__PURE__ */ new Map();
  const add = (level, text) => {
    const item = { text, children: [] };
    while (open.length && open[open.length - 1].level >= level) open.pop();
    (open.length ? open[open.length - 1].item.children : top).push(item);
    open.push({ level, item });
    return item;
  };
  for (const raw of md.replace(/\r\n?/g, "\n").split("\n")) {
    const content = raw.trim();
    if (!content || RULE.test(content)) continue;
    const indent = indentOf(raw);
    const q = QUOTE.exec(content);
    const noted = q && (last && indent > last.indent ? last.item : heading);
    if (q && noted) {
      notes.set(noted, [...notes.get(noted) ?? [], q[1]]);
      continue;
    }
    heading = null;
    const h = indent < 4 ? HEADING.exec(content) : null;
    if (h) {
      heading = add(h[1].length, h[2]);
      indents = [];
      last = null;
      continue;
    }
    const b = BULLET.exec(content);
    if (b) {
      while (indents.length && indents[indents.length - 1] > indent) indents.pop();
      if (!indents.length || indents[indents.length - 1] < indent) indents.push(indent);
      last = { item: add(LIST_LEVEL + indents.length - 1, b[1].trim()), indent };
      continue;
    }
    if (last && indent > last.indent) {
      last.item.text += "\n" + content;
      continue;
    }
    add(LIST_LEVEL, content);
    indents = [];
    last = null;
  }
  for (const [item, lines] of notes) {
    const note = lines.join("\n").replace(/^\s*\n|\n\s*$/g, "");
    if (note.trim()) item.note = note;
  }
  return top;
}
function toMarkdown(items) {
  const out = [];
  const walk = (it, depth) => {
    const pad = "	".repeat(depth);
    const [first, ...rest] = it.text.split("\n");
    out.push(`${pad}- ${first}`);
    for (const line of rest) if (line.trim()) out.push(`${pad}  ${line}`);
    if (it.note?.trim()) for (const line of it.note.split("\n")) out.push(line.trim() ? `${pad}  > ${line}` : `${pad}  >`);
    for (const c of it.children) walk(c, depth + 1);
  };
  for (const it of items) walk(it, 0);
  return out.join("\n");
}
function outlineTexts(items) {
  return items.flatMap((it) => [it.text, ...outlineTexts(it.children)]);
}
function isOutline(text) {
  const t = text.trim();
  if (!t) return false;
  if (t.startsWith("{") || t.startsWith("[")) {
    try {
      JSON.parse(t);
      return false;
    } catch {
    }
  }
  return true;
}

// src/styles.ts
var DEFAULT_COLORS = {
  central: { text: "#ffffff", border: "#1e1e1e", fill: "#1e1e1e" },
  topicText: "#1e1e1e",
  summary: { text: "#1e1e1e", border: "#1e1e1e", fill: "#ffffff" },
  boundary: { line: "#868e96", fill: "#e9ecef", title: "#1e1e1e", titleFill: "#adb5bd" },
  relationship: { line: "#495057", text: "#495057" },
  callout: { text: "#ffffff", fill: "#e8590c" },
  highlight: { text: "#1e1e1e", fill: "#ffd43b" },
  branches: [
    { stroke: "#e03131", fill: "#ffc9c9" },
    { stroke: "#1971c2", fill: "#a5d8ff" },
    { stroke: "#2f9e44", fill: "#b2f2bb" },
    { stroke: "#f08c00", fill: "#ffec99" },
    { stroke: "#9c36b5", fill: "#eebefa" },
    { stroke: "#0c8599", fill: "#99e9f2" }
  ]
};
var PRESETS = {
  classic: "Classic",
  pastel: "Pastel",
  ocean: "Ocean",
  sunset: "Sunset",
  forest: "Forest",
  monochrome: "Monochrome"
};
var CUSTOM_THEME = "custom";
var PALETTES = {
  classic: DEFAULT_COLORS,
  pastel: {
    central: { text: "#343a40", border: "#9775fa", fill: "#e5dbff" },
    topicText: "#343a40",
    summary: { text: "#343a40", border: "#adb5bd", fill: "#f8f9fa" },
    boundary: { line: "#ced4da", fill: "#f8f9fa", title: "#495057", titleFill: "#e9ecef" },
    relationship: { line: "#868e96", text: "#868e96" },
    callout: { text: "#ffffff", fill: "#9775fa" },
    highlight: { text: "#343a40", fill: "#ffe066" },
    branches: [
      { stroke: "#ff8787", fill: "#fff5f5" },
      { stroke: "#74c0fc", fill: "#e7f5ff" },
      { stroke: "#8ce99a", fill: "#ebfbee" },
      { stroke: "#ffd43b", fill: "#fff9db" },
      { stroke: "#e599f7", fill: "#f8f0fc" },
      { stroke: "#66d9e8", fill: "#e3fafc" }
    ]
  },
  ocean: {
    central: { text: "#ffffff", border: "#0b7285", fill: "#0b7285" },
    topicText: "#102a43",
    summary: { text: "#102a43", border: "#1864ab", fill: "#e7f5ff" },
    boundary: { line: "#74c0fc", fill: "#e7f5ff", title: "#102a43", titleFill: "#a5d8ff" },
    relationship: { line: "#1864ab", text: "#1864ab" },
    callout: { text: "#ffffff", fill: "#1864ab" },
    highlight: { text: "#102a43", fill: "#ffd43b" },
    branches: [
      { stroke: "#1864ab", fill: "#d0ebff" },
      { stroke: "#0b7285", fill: "#c5f6fa" },
      { stroke: "#087f5b", fill: "#c3fae8" },
      { stroke: "#364fc7", fill: "#dbe4ff" },
      { stroke: "#5f3dc4", fill: "#e5dbff" },
      { stroke: "#1971c2", fill: "#a5d8ff" }
    ]
  },
  sunset: {
    central: { text: "#ffffff", border: "#c92a2a", fill: "#c92a2a" },
    topicText: "#3b1f1f",
    summary: { text: "#3b1f1f", border: "#d9480f", fill: "#fff4e6" },
    boundary: { line: "#ffa94d", fill: "#fff4e6", title: "#3b1f1f", titleFill: "#ffd8a8" },
    relationship: { line: "#a61e4d", text: "#a61e4d" },
    callout: { text: "#ffffff", fill: "#c2255c" },
    highlight: { text: "#3b1f1f", fill: "#ffd43b" },
    branches: [
      { stroke: "#e8590c", fill: "#ffe8cc" },
      { stroke: "#c2255c", fill: "#ffdeeb" },
      { stroke: "#f08c00", fill: "#fff3bf" },
      { stroke: "#e03131", fill: "#ffe3e3" },
      { stroke: "#a61e4d", fill: "#fcc2d7" },
      { stroke: "#d9480f", fill: "#ffd8a8" }
    ]
  },
  forest: {
    central: { text: "#ffffff", border: "#2b8a3e", fill: "#2b8a3e" },
    topicText: "#1b2e1f",
    summary: { text: "#1b2e1f", border: "#5c940d", fill: "#f4fce3" },
    boundary: { line: "#8ce99a", fill: "#ebfbee", title: "#1b2e1f", titleFill: "#b2f2bb" },
    relationship: { line: "#5c940d", text: "#5c940d" },
    callout: { text: "#ffffff", fill: "#2b8a3e" },
    highlight: { text: "#1b2e1f", fill: "#ffd43b" },
    branches: [
      { stroke: "#2b8a3e", fill: "#d3f9d8" },
      { stroke: "#5c940d", fill: "#e9fac8" },
      { stroke: "#087f5b", fill: "#c3fae8" },
      { stroke: "#e67700", fill: "#fff3bf" },
      { stroke: "#7c5a2e", fill: "#f1e3d3" },
      { stroke: "#0b7285", fill: "#c5f6fa" }
    ]
  },
  monochrome: {
    central: { text: "#ffffff", border: "#212529", fill: "#212529" },
    topicText: "#212529",
    summary: { text: "#212529", border: "#495057", fill: "#ffffff" },
    boundary: { line: "#adb5bd", fill: "#f8f9fa", title: "#212529", titleFill: "#dee2e6" },
    relationship: { line: "#495057", text: "#495057" },
    callout: { text: "#ffffff", fill: "#343a40" },
    highlight: { text: "#ffffff", fill: "#212529" },
    branches: [
      { stroke: "#343a40", fill: "#dee2e6" },
      { stroke: "#495057", fill: "#e9ecef" },
      { stroke: "#212529", fill: "#ced4da" },
      { stroke: "#868e96", fill: "#f1f3f5" }
    ]
  }
};
var isPreset = (t) => typeof t === "string" && Object.prototype.hasOwnProperty.call(PRESETS, t);
var themeIn = (root) => typeof root?.theme === "string" && root.theme ? root.theme : CUSTOM_THEME;
var userThemes = [];
function setUserThemes(t) {
  userThemes = t;
}
var colorsOf = (theme) => isPreset(theme) ? PALETTES[theme] : userThemes.find((t) => t.id === theme)?.colors ?? DEFAULT_COLORS;
function themeOptions() {
  return [
    ...Object.keys(PRESETS).map((id) => ({ id, name: PRESETS[id], user: false })),
    ...userThemes.map((t) => ({ id: t.id, name: t.name, user: true }))
  ];
}
var themeName = (theme) => isPreset(theme) ? PRESETS[theme] : userThemes.find((t) => t.id === theme)?.name ?? null;
function newThemeId(taken) {
  for (; ; ) {
    const id = `theme-${Math.random().toString(36).slice(2, 10)}`;
    if (!taken.includes(id)) return id;
  }
}
function uniqueName(name, taken) {
  if (!taken.includes(name)) return name;
  for (let i = 2; ; i++) if (!taken.includes(`${name} ${i}`)) return `${name} ${i}`;
}
function mergeColors(value) {
  const c = value && typeof value === "object" ? value : {};
  const str = (v, d) => typeof v === "string" && v.trim() ? v.trim() : d;
  const group = (v, d) => {
    const o = v && typeof v === "object" ? v : {};
    return Object.fromEntries(Object.entries(d).map(([k, dv]) => [k, str(o[k], dv)]));
  };
  const relationship = typeof c.relationship === "string" ? { line: c.relationship, text: c.relationship } : c.relationship;
  const defaults = DEFAULT_COLORS.branches;
  const branches = Array.isArray(c.branches) ? c.branches.map((b, i) => group(b, defaults[i % defaults.length])) : [];
  return {
    central: group(c.central, DEFAULT_COLORS.central),
    topicText: str(c.topicText, DEFAULT_COLORS.topicText),
    summary: group(c.summary, DEFAULT_COLORS.summary),
    boundary: group(c.boundary, DEFAULT_COLORS.boundary),
    relationship: group(relationship, DEFAULT_COLORS.relationship),
    // Callouts with a border were pale bubbles, unreadable without it: they get the new colors.
    callout: group(c.callout?.border ? {} : c.callout, DEFAULT_COLORS.callout),
    highlight: group(c.highlight, DEFAULT_COLORS.highlight),
    branches: branches.length ? branches : structuredClone(defaults)
  };
}
var THEME_FILE = "excalidraw-mindmap-themes";
function themesToJson(themes) {
  return JSON.stringify({ type: THEME_FILE, version: 1, themes: themes.map(({ name, colors }) => ({ name, colors })) }, null, 2);
}
function parseThemes(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  const themes = data?.themes;
  const list = Array.isArray(data) ? data : Array.isArray(themes) ? themes : [data];
  const out = list.filter((t) => !!t && typeof t === "object" && !!t.colors && typeof t.colors === "object").map((t) => ({ name: typeof t.name === "string" && t.name.trim() ? t.name.trim() : "Imported theme", colors: mergeColors(t.colors) }));
  return out.length ? out : null;
}
var arrows = false;
function setArrows(v) {
  arrows = v;
}
var connectorArrowhead = () => arrows ? "arrow" : null;
var mapDefaults = { structure: "balanced", autoAlign: true, theme: CUSTOM_THEME };
function setMapDefaults(d) {
  mapDefaults = d;
}
var newMapDefaults = () => mapDefaults;
function branchColor(i, c) {
  const b = c.branches.length ? c.branches : DEFAULT_COLORS.branches;
  return b[i % b.length];
}
var DEFAULT_TEXT = ["Central Topic", "Main Topic", "Subtopic"];
var SUMMARY_TEXT = "Summary";
var BOUNDARY_TEXT = "Boundary";
var CALLOUT_TEXT = "Callout";
var MIN_TEXT_WIDTH = 24;
function paddingFor(depth) {
  if (depth === 0) return { padX: 24, padY: 14 };
  if (depth === 1) return { padX: 16, padY: 10 };
  return { padX: 12, padY: 6 };
}
function styleFor(depth, branch, c) {
  const pad = paddingFor(depth);
  if (depth === 0)
    return { fontSize: 28, textColor: c.central.text, borderColor: c.central.border, backgroundColor: c.central.fill, strokeWidth: 2, edgeWidth: 2, ...pad };
  if (depth === 1)
    return { fontSize: 20, textColor: c.topicText, borderColor: branch.stroke, backgroundColor: branch.fill, strokeWidth: 2, edgeWidth: 2, ...pad };
  return { fontSize: 16, textColor: c.topicText, borderColor: branch.stroke, backgroundColor: "transparent", strokeWidth: 1, edgeWidth: 1, ...pad };
}
var SUMMARY_PADDING = { padX: 16, padY: 8 };
var TITLE_PADDING = { padX: 12, padY: 4 };
var TITLE_FONT_SIZE = 16;
var CALLOUT_PADDING = { padX: 10, padY: 6 };
var CALLOUT_FONT_SIZE = 14;
var CALLOUT_TEXT_WIDTH = 220;
var BADGE_PADDING = { padX: 5, padY: 2 };
var BADGE_FONT_SIZE = 12;
var BADGE_GAP = 6;
var HIGHLIGHT_WIDTH = 2;
var highlightStyle = (st, c) => ({ ...st, textColor: c.highlight.text, backgroundColor: c.highlight.fill, strokeWidth: st.strokeWidth + HIGHLIGHT_WIDTH });
function summaryStyle(c) {
  const s = c.summary;
  return { fontSize: 16, textColor: s.text, borderColor: s.border, backgroundColor: s.fill, strokeWidth: 2, edgeWidth: 2, ...SUMMARY_PADDING };
}

// src/actions.ts
var nextFrame = () => new Promise((r) => window.requestAnimationFrame(() => r()));
var near = (a, b) => a !== void 0 && Math.abs(a - b) < 0.01;
async function waitFor(probe, frames) {
  for (let i = 0; i < frames; i++) {
    const v = probe();
    if (v) return v;
    await nextFrame();
  }
  return probe();
}
function selectedNodes(view) {
  const api = view.excalidrawAPI;
  if (!api) return [];
  const sel = api.getAppState().selectedElementIds ?? {};
  const ids = Object.keys(sel).filter((k) => sel[k]);
  const byId = new Map(api.getSceneElements().map((e) => [e.id, e]));
  const nodes = /* @__PURE__ */ new Map();
  for (const id of ids) {
    const n = resolveNodeElement(byId.get(id), byId);
    if (!n) return [];
    nodes.set(n.id, n);
  }
  return [...nodes.values()];
}
function selectedNode(view) {
  const nodes = selectedNodes(view);
  return nodes.length === 1 ? nodes[0] : null;
}
function selectedTopics(view) {
  const api = view.excalidrawAPI;
  if (!api) return [];
  const sel = api.getAppState().selectedElementIds ?? {};
  const byId = new Map(api.getSceneElements().map((e) => [e.id, e]));
  const nodes = /* @__PURE__ */ new Map();
  for (const id of Object.keys(sel).filter((k) => sel[k])) {
    let el = byId.get(id);
    if (el?.type === "text" && el.containerId) el = byId.get(el.containerId);
    if (nodeData(el)) nodes.set(el.id, el);
    else if (!edgeData(el) && !braceData(el) && !badgeData(el) && !boundaryData(el) && !titleData(el) && !relationData(el) && !calloutData(el) && !tailData(el)) return [];
  }
  return [...nodes.values()];
}
function relationEnd(el, get) {
  if (el?.type === "text" && el.containerId) el = get(el.containerId);
  const title = titleData(el);
  if (title) el = get(title.boundary);
  return el && !el.isDeleted && (nodeData(el) || boundaryData(el)) ? el : null;
}
function selectedEnds(view) {
  const api = view.excalidrawAPI;
  if (!api) return [];
  const sel = api.getAppState().selectedElementIds ?? {};
  const byId = new Map(api.getSceneElements().map((e) => [e.id, e]));
  const ends = [];
  for (const id of Object.keys(sel).filter((k) => sel[k])) {
    const end = relationEnd(byId.get(id), (i) => byId.get(i));
    if (!end) return [];
    if (!ends.includes(end.id)) ends.push(end.id);
  }
  return ends;
}
function selectedBoundary(view) {
  const api = view.excalidrawAPI;
  if (!api) return null;
  const sel = api.getAppState().selectedElementIds ?? {};
  const byId = new Map(api.getSceneElements().map((e) => [e.id, e]));
  const found = /* @__PURE__ */ new Set();
  for (const id of Object.keys(sel).filter((k) => sel[k])) {
    let el = byId.get(id);
    if (el?.type === "text" && el.containerId) el = byId.get(el.containerId);
    const b = boundaryData(el) ? el.id : titleData(el)?.boundary;
    if (!b) return null;
    found.add(b);
  }
  return found.size === 1 ? [...found][0] : null;
}
function selectedCallout(view) {
  const api = view.excalidrawAPI;
  if (!api) return null;
  const sel = api.getAppState().selectedElementIds ?? {};
  const byId = new Map(api.getSceneElements().map((e) => [e.id, e]));
  const found = /* @__PURE__ */ new Set();
  for (const id of Object.keys(sel).filter((k) => sel[k])) {
    let el = byId.get(id);
    if (el?.type === "text" && el.containerId) el = byId.get(el.containerId);
    const c = calloutData(el) ? el.id : tailData(el)?.callout;
    if (!c) return null;
    found.add(c);
  }
  return found.size === 1 ? [...found][0] : null;
}
function selectedBadge(view) {
  const api = view.excalidrawAPI;
  if (!api) return null;
  const sel = api.getAppState().selectedElementIds ?? {};
  const ids = Object.keys(sel).filter((k) => sel[k]);
  if (!ids.length || ids.length > 2) return null;
  const byId = new Map(api.getSceneElements().map((e) => [e.id, e]));
  let found = null;
  for (const id of ids) {
    let el = byId.get(id);
    if (el?.type === "text" && el.containerId) el = byId.get(el.containerId);
    const node = badgeData(el)?.node;
    if (!node || found && found !== node) return null;
    found = node;
  }
  return found;
}
function editingTitle(view) {
  const api = view.excalidrawAPI;
  const cid = api?.getAppState().editingTextElement?.containerId;
  return !!cid && !!titleData(api.getSceneElements().find((e) => e.id === cid));
}
function editingCallout(view) {
  const api = view.excalidrawAPI;
  const cid = api?.getAppState().editingTextElement?.containerId;
  return !!cid && !!calloutData(api.getSceneElements().find((e) => e.id === cid));
}
function editingNode(view) {
  const api = view.excalidrawAPI;
  const cid = api?.getAppState().editingTextElement?.containerId;
  if (!cid) return null;
  const el = api.getSceneElements().find((e) => e.id === cid);
  return el && nodeData(el) ? el : null;
}
function select(view, id) {
  const api = view.excalidrawAPI;
  const group = api.getSceneElements().find((e) => e.id === id)?.groupIds?.[0];
  if (group) {
    api.updateScene({ appState: { selectedElementIds: { [id]: true }, selectedGroupIds: {}, editingGroupId: group }, captureUpdate: "NEVER" });
  } else {
    const ea = getEA(view);
    ea?.selectElementsInView([id]);
    ea?.destroy?.();
  }
  ensureVisible(view, id);
}
function ensureVisible(view, id) {
  const api = view.excalidrawAPI;
  const el = api.getSceneElements().find((e) => e.id === id);
  if (!el) return;
  const st = api.getAppState();
  const z = st.zoom?.value ?? 1;
  const m = 60 / z;
  const scroll = (pos, size, scrollPos, viewSize) => {
    if (pos - m < -scrollPos) return -(pos - m);
    if (pos + size + m > -scrollPos + viewSize / z) return -(pos + size + m - viewSize / z);
    return scrollPos;
  };
  const scrollX = scroll(el.x, el.width, st.scrollX, st.width);
  const scrollY = scroll(el.y, el.height, st.scrollY, st.height);
  if (scrollX !== st.scrollX || scrollY !== st.scrollY) api.updateScene({ appState: { scrollX, scrollY }, captureUpdate: "NEVER" });
}
async function startEditing(view, selectAll) {
  const host = view.contentEl.querySelector(".excalidraw");
  if (!host) return;
  host.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }));
  const ta = await waitFor(() => view.contentEl.querySelector("textarea.excalidraw-wysiwyg"), 30);
  if (ta && selectAll) {
    ta.focus();
    ta.select();
  }
}
function commitEditing(view) {
  const ta = view.contentEl.querySelector("textarea.excalidraw-wysiwyg");
  if (!ta) return false;
  ta.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true }));
  return true;
}
function startTextFit(view, editing) {
  const fit = { textId: editing.id, topic: null, size: { w: 0, h: 0 }, ea: null, input: null };
  const api = view.excalidrawAPI;
  const cid = editing.containerId;
  if (!api || !cid) return fit;
  const els = api.getSceneElements();
  const el = els.find((e) => e.id === cid);
  const d = nodeData(el);
  if (!el || !d || d.summary) return fit;
  const node = buildMap(els, d.root)?.nodes.get(cid);
  if (!node) return fit;
  fit.ea = getEA(view);
  if (!fit.ea) return fit;
  fit.topic = { id: cid, root: d.root, pad: padOf(node) };
  fit.size = { w: el.width, h: el.height };
  return fit;
}
function fitText(view, fit, editing) {
  const { topic, ea } = fit;
  if (!topic || !ea) return;
  if (!fit.input?.isConnected) fit.input = view.contentEl.querySelector("textarea.excalidraw-wysiwyg");
  const raw = fit.input?.value ?? editing.originalText ?? editing.text ?? "";
  const next = measureBox(ea, editing, topic.pad, raw);
  if (near(fit.size.w, next.w) && near(fit.size.h, next.h)) return;
  fit.size = { w: next.w, h: next.h };
  const tx = new SceneTx(view);
  layoutMap(tx, ea, topic.root, { id: editing.id, raw });
  syncHalos(tx, ea);
  const input = fit.input;
  const typed = input && { value: input.value, start: input.selectionStart, end: input.selectionEnd, dir: input.selectionDirection };
  tx.commit("EVENTUALLY");
  if (input && typed && input.value !== typed.value) {
    input.value = typed.value;
    input.setSelectionRange(typed.start, typed.end, typed.dir ?? void 0);
  }
}
function endTextFit(fit) {
  fit.ea?.destroy?.();
  fit.ea = null;
  fit.input = null;
}
async function focusNode(view, id, edit) {
  await nextFrame();
  select(view, id);
  if (!edit) return;
  await nextFrame();
  await startEditing(view, true);
}
var shownText = (shown2, source) => ({ text: shown2, originalText: shown2, hasTextLink: shown2 !== source });
async function parsedTexts(view, texts) {
  const parsed = /* @__PURE__ */ new Map();
  const ea = getEA(view);
  if (!ea) return parsed;
  try {
    for (const t of new Set(texts)) {
      const shown2 = await ea.parseText(t);
      if (shown2) parsed.set(t, shown2);
    }
  } catch {
  } finally {
    ea.destroy?.();
  }
  return parsed;
}
function createNode(tx, ea, n) {
  const st = n.style ?? styleFor(n.depth, n.branch, n.colors);
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: st.textColor,
    backgroundColor: st.backgroundColor,
    fillStyle: "solid",
    strokeWidth: st.strokeWidth,
    strokeStyle: "solid",
    roughness: n.roughness,
    roundness: { type: 3 },
    opacity: 100,
    angle: 0,
    fontFamily: n.fontFamily,
    fontSize: st.fontSize,
    textAlign: "center",
    verticalAlign: "middle"
  });
  const source = n.text ?? DEFAULT_TEXT[Math.min(n.depth, 2)];
  const id = ea.addText(n.at.x, n.at.y, source, {
    box: true,
    boxPadding: st.padX,
    boxStrokeColor: st.borderColor,
    textAlign: "center",
    textVerticalAlign: "middle"
  });
  for (const el of ea.getElements()) {
    if (el.id === id) el.customData = { ...el.customData ?? {}, [KEY]: { ...n.data, self: id, root: n.data.root || id } };
    else if (n.shown !== void 0 && el.type === "text") Object.assign(el, shownText(n.shown, source));
    tx.add(el);
  }
  ea.clear();
  return id;
}
function addBound(tx, elId, arrowId) {
  const el = tx.get(elId);
  if (!el || el.boundElements?.some((b) => b.id === arrowId)) return;
  tx.patch(elId, { boundElements: [...el.boundElements ?? [], { type: "arrow", id: arrowId }] });
}
function removeBound(tx, elId, arrowId) {
  const el = elId ? tx.get(elId) : void 0;
  if (!el?.boundElements?.some((b) => b.id === arrowId)) return;
  tx.patch(el.id, { boundElements: el.boundElements.filter((b) => b.id !== arrowId) });
}
function removeEdge(tx, edge) {
  tx.delete(edge.id);
  removeBound(tx, edge.startBinding?.elementId, edge.id);
  removeBound(tx, edge.endBinding?.elementId, edge.id);
}
var gluePoints = (side) => side === "R" ? { start: [1, 0.5], end: [0, 0.5] } : { start: [0, 0.5], end: [1, 0.5] };
function createEdge(tx, ea, rootId, n, start, end) {
  const parent = n.parent;
  const glue = gluePoints(n.side);
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: n.el.strokeColor,
    strokeWidth: n.depth === 1 ? 2 : 1.5,
    strokeStyle: "solid",
    roughness: n.el.roughness,
    roundness: null,
    opacity: 100
  });
  const id = ea.addArrow(
    [[start.x, start.y], [end.x, end.y]],
    {
      startArrowHead: null,
      endArrowHead: connectorArrowhead(),
      startObjectId: parent.id,
      endObjectId: n.id,
      startFixedPoint: glue.start,
      endFixedPoint: glue.end
    }
  );
  const el = ea.getElement(id);
  el.customData = { [KEY]: { edge: true, root: rootId, parent: parent.id, child: n.id } };
  tx.add(el);
  addBound(tx, parent.id, id);
  addBound(tx, n.id, id);
  ea.clear();
}
function createBrace(tx, ea, rootId, summary, b) {
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: summary.el.strokeColor,
    strokeWidth: 2,
    strokeStyle: "solid",
    roughness: summary.el.roughness,
    roundness: { type: 2 },
    // smooth curve through the points
    opacity: 100
  });
  const id = ea.addLine(bracePoints(b).map(([x, y]) => [b.x + x, b.y + y]));
  const el = ea.getElement(id);
  el.customData = { [KEY]: { brace: true, root: rootId, summary: summary.id } };
  tx.add(el);
  ea.clear();
}
function createTitle(ea, rootId, boundaryId, at, roughness, fontFamily, colors, groupIds) {
  const c = colors.boundary;
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: c.title,
    backgroundColor: c.titleFill,
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness,
    roundness: { type: 3 },
    opacity: 100,
    angle: 0,
    fontFamily,
    fontSize: TITLE_FONT_SIZE,
    textAlign: "center",
    verticalAlign: "middle"
  });
  const id = ea.addText(at.x, at.y, BOUNDARY_TEXT, {
    box: true,
    boxPadding: TITLE_PADDING.padX,
    boxStrokeColor: c.titleFill,
    textAlign: "center",
    textVerticalAlign: "middle"
  });
  const els = ea.getElements();
  for (const el of els) if (el.id === id) el.customData = { [KEY]: { boundaryTitle: true, self: id, root: rootId, boundary: boundaryId } };
  for (const el of els) el.groupIds = [...groupIds];
  els.sort((a, b) => (a.type === "text" ? 1 : 0) - (b.type === "text" ? 1 : 0));
  ea.clear();
  return els;
}
function createBoundary(ea, rootId, parentId, topics2, first, colors) {
  const c = colors.boundary;
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: c.line,
    backgroundColor: c.fill,
    fillStyle: "solid",
    strokeWidth: 2,
    strokeStyle: "dashed",
    roughness: first.el.roughness,
    roundness: { type: 3 },
    opacity: 100,
    angle: 0
  });
  const id = ea.addRect(first.el.x, first.el.y, first.el.width, first.el.height);
  const frame = ea.getElement(id);
  frame.customData = { [KEY]: { boundary: true, self: id, root: rootId, parent: parentId, topics: topics2 } };
  frame.groupIds = [Math.random().toString(36).slice(2, 10)];
  ea.clear();
  const font = first.text?.fontFamily ?? 1;
  return [frame, ...createTitle(ea, rootId, id, { x: first.el.x, y: first.el.y - 30 }, first.el.roughness, font, colors, frame.groupIds)];
}
function createCallout(ea, rootId, nodeId, topic, fontFamily, text, colors) {
  const c = colors.callout;
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: c.text,
    backgroundColor: c.fill,
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: topic.roughness,
    roundness: { type: 3 },
    opacity: 100,
    angle: 0,
    fontFamily,
    fontSize: CALLOUT_FONT_SIZE,
    textAlign: "center",
    verticalAlign: "middle"
  });
  const id = ea.addText(topic.x, topic.y - 40, text, {
    box: true,
    boxPadding: CALLOUT_PADDING.padX,
    boxStrokeColor: c.fill,
    // no border, like XMind's
    textAlign: "center",
    textVerticalAlign: "middle"
  });
  const els = ea.getElements();
  for (const el of els) if (el.id === id) el.customData = { [KEY]: { callout: true, self: id, root: rootId, node: nodeId } };
  const group = Math.random().toString(36).slice(2, 10);
  for (const el of els) el.groupIds = [group];
  els.sort((a, b) => (a.type === "text" ? 1 : 0) - (b.type === "text" ? 1 : 0));
  ea.clear();
  return els;
}
function createTail(ea, rootId, calloutId, roughness, colors, groupIds) {
  const c = colors.callout;
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: c.fill,
    // the bubble's color, so they make one shape
    backgroundColor: c.fill,
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness,
    roundness: null,
    opacity: 100
  });
  const id = ea.addLine([[0, 0], [2, 0], [1, 2], [0, 0]]);
  const el = ea.getElement(id);
  el.polygon = true;
  el.customData = { [KEY]: { calloutTail: true, root: rootId, callout: calloutId } };
  el.groupIds = [...groupIds];
  ea.clear();
  return el;
}
function createBadge(tx, ea, rootId, n, count) {
  ea.clear();
  Object.assign(ea.style, {
    strokeColor: "#ffffff",
    backgroundColor: n.el.strokeColor,
    fillStyle: "solid",
    strokeWidth: 1,
    strokeStyle: "solid",
    roughness: n.el.roughness,
    roundness: null,
    opacity: 100,
    angle: 0,
    fontFamily: n.text?.fontFamily ?? 1,
    fontSize: BADGE_FONT_SIZE,
    textAlign: "center",
    verticalAlign: "middle"
  });
  const id = ea.addText(n.el.x + n.el.width, n.el.y, count, {
    box: "ellipse",
    boxPadding: BADGE_PADDING.padX,
    boxStrokeColor: n.el.strokeColor,
    textAlign: "center",
    textVerticalAlign: "middle"
  });
  const els = ea.getElements();
  for (const el of els) if (el.id === id) el.customData = { [KEY]: { badge: true, self: id, root: rootId, node: n.id } };
  els.sort((a, b) => (a.type === "text" ? 1 : 0) - (b.type === "text" ? 1 : 0));
  els.forEach((el) => tx.add(el));
  ea.clear();
  return [els[0], els[1]];
}
function setHidden(tx, id, hidden) {
  const el = tx.get(id);
  if (!el) return;
  const saved = hiddenState(el);
  if (hidden) {
    if (saved && el.opacity === 0 && el.locked && !el.link && !el.hasTextLink) return;
    const keep = saved ?? { opacity: el.opacity ?? 100, locked: !!el.locked, link: el.link ?? null, hasTextLink: !!el.hasTextLink };
    tx.patch(id, { opacity: 0, locked: true, link: null, hasTextLink: false, customData: { ...el.customData, [HIDDEN_KEY]: keep } });
  } else if (saved) {
    const { [HIDDEN_KEY]: _, ...rest } = el.customData ?? {};
    const link = saved.link === void 0 ? {} : { link: saved.link, hasTextLink: !!saved.hasTextLink };
    tx.patch(id, { opacity: saved.opacity, locked: saved.locked, ...link, customData: rest });
  }
}
function deleteWithText(tx, el) {
  tx.delete(el.id);
  const tid = boundTextId(el);
  if (tid) tx.delete(tid);
}
function deleteBoundaryEls(tx, b) {
  deleteWithText(tx, b.el);
  if (b.title) deleteWithText(tx, b.title);
}
function deleteCalloutEls(tx, c) {
  deleteWithText(tx, c.el);
  if (c.tail) tx.delete(c.tail.id);
}
var colorsIn = (map) => colorsOf(themeIn(map.root.data));
function colorsAt(tx, id) {
  const r = id ? rootIdOf(tx.get(id)) : null;
  return colorsOf(themeIn(nodeData(r ? tx.get(r) : null)));
}
var padOf = (n) => n.data.summary ? SUMMARY_PADDING : paddingFor(n.depth);
var misplaced = (c, topic, side) => {
  const b = calloutBox(boxOf(topic), { w: c.width, h: c.height }, side);
  return isMove({ x: c.x - b.x, y: c.y - b.y });
};
var resized = (c) => !!c.text && (!near(c.el.width, c.text.width + 2 * CALLOUT_PADDING.padX) || !near(c.el.height, c.text.height + 2 * CALLOUT_PADDING.padY));
var sideAt = (topic, byId) => {
  const p = nodeData(topic)?.parent;
  const parent = p ? byId.get(p) : void 0;
  return parent ? middle(topic).x < middle(parent).x ? "L" : "R" : null;
};
function wrapText(ea, raw, width) {
  const fits = (s) => ea.measureText(s).width <= width;
  return raw.split("\n").map((para) => {
    const lines = [];
    let line = "";
    for (const word of para.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (line && !fits(next)) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    return lines.join("\n");
  }).join("\n");
}
function placeTail(tx, tail, bubble, topic) {
  const t = tailPoints(bubble, topic);
  const cur = tail.points;
  const same = near(tail.x, t.x) && near(tail.y, t.y) && cur?.length === t.points.length && t.points.every((p, i) => near(cur[i][0], p[0]) && near(cur[i][1], p[1]));
  if (same) return;
  const xs = t.points.map((p) => p[0]);
  const ys = t.points.map((p) => p[1]);
  tx.patch(tail.id, { x: t.x, y: t.y, points: t.points, width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) });
}
function measureBox(ea, text, pad, typed, wrap) {
  let tw = MIN_TEXT_WIDTH;
  let th = 20;
  let shown2;
  if (text) {
    ea.style.fontFamily = text.fontFamily;
    ea.style.fontSize = text.fontSize;
    const raw = typed ?? text.originalText ?? text.text ?? "";
    if (wrap) shown2 = wrapText(ea, raw, wrap);
    const m = ea.measureText((shown2 ?? raw) || " ");
    tw = Math.max(MIN_TEXT_WIDTH, Math.ceil(m.width));
    th = Math.ceil(m.height);
  }
  return { w: tw + 2 * pad.padX, h: th + 2 * pad.padY, tw, th, shown: shown2 };
}
function textPosition(text, box, s, pad) {
  const x = text.textAlign === "left" ? box.x + pad.padX : text.textAlign === "right" ? box.x + box.w - pad.padX - s.tw : box.x + (box.w - s.tw) / 2;
  const y = text.verticalAlign === "top" ? box.y + pad.padY : text.verticalAlign === "bottom" ? box.y + box.h - pad.padY - s.th : box.y + (box.h - s.th) / 2;
  return { x, y };
}
function placeBox(tx, el, text, b, s, pad, patch = {}) {
  const geomChanged = !near(el.x, b.x) || !near(el.y, b.y) || !near(el.width, b.w) || !near(el.height, b.h);
  if (geomChanged || Object.keys(patch).length) tx.patch(el.id, { x: b.x, y: b.y, width: b.w, height: b.h, ...patch });
  if (!text) return;
  const p = textPosition(text, b, s, pad);
  const shown2 = s.shown ?? text.originalText ?? text.text;
  if (!near(text.x, p.x) || !near(text.y, p.y) || !near(text.width, s.tw) || !near(text.height, s.th) || text.text !== shown2)
    tx.patch(text.id, { x: p.x, y: p.y, width: s.tw, height: s.th, text: shown2 });
}
var sameData = (a, b) => a.parent === b.parent && a.side === b.side && a.order === b.order && near(a.lx, b.lx) && near(a.ly, b.ly) && near(a.ox ?? 0, b.ox) && near(a.oy ?? 0, b.oy);
function layoutMap(tx, ea, rootId, typing) {
  let m = buildMap(tx.live(), rootId);
  if (!m) return null;
  const dropped = /* @__PURE__ */ new Set();
  const reparent2 = (t, mm) => reparentDropped(t, ea, mm);
  for (const step of [reparent2, moveBoundaries, fitBoundaries, leaveBoundaries, leaveSummaries, crossSides, joinBoundaries, joinSummaries, reorderDropped]) {
    const rev = tx.revision;
    for (const id of step(tx, m) ?? []) dropped.add(id);
    if (tx.revision === rev) continue;
    const next = buildMap(tx.live(), rootId);
    if (!next) return null;
    m = next;
  }
  const map = m;
  const aligned = autoAligned(map.root.data);
  const colors = colorsIn(map);
  for (const b of map.boundaries.values()) {
    if (b.title) continue;
    const first = map.nodes.get(b.covers[0]);
    const els = createTitle(ea, rootId, b.id, { x: b.el.x, y: b.el.y - 30 }, b.el.roughness, first.text?.fontFamily ?? 1, colors, b.el.groupIds ?? []);
    tx.insert(els, tx.indexOf(b.id) + 1);
    [b.title, b.titleText] = els;
  }
  for (const c of map.callouts.values()) {
    if (c.tail) continue;
    const tail = createTail(ea, rootId, c.el.id, c.el.roughness, colors, c.el.groupIds ?? []);
    const i = tx.indexOf(c.el.id);
    if (i >= 0) tx.insert([tail], i);
    else tx.add(tail);
    c.tail = tail;
  }
  const sizes = /* @__PURE__ */ new Map();
  const typed = (n) => typing && n.text?.id === typing.id ? typing.raw : void 0;
  for (const n of map.nodes.values()) sizes.set(n.id, measureBox(ea, n.text, padOf(n), typed(n)));
  for (const b of map.boundaries.values()) sizes.set(b.id, measureBox(ea, b.titleText, TITLE_PADDING));
  for (const c of map.callouts.values()) sizes.set(c.el.id, measureBox(ea, c.text, CALLOUT_PADDING, void 0, CALLOUT_TEXT_WIDTH));
  const offsets = aligned ? /* @__PURE__ */ new Map() : updateOffsets(map.root, (id) => {
    const n = map.nodes.get(id);
    return { x: n.el.x, y: n.el.y, lx: n.data.lx, ly: n.data.ly, ox: n.data.ox ?? 0, oy: n.data.oy ?? 0 };
  });
  const r = map.root.el;
  const place2 = () => computeLayout(
    map.root,
    (id) => sizes.get(id),
    (id) => offsets.get(id) ?? { x: 0, y: 0 },
    { x: r.x + r.width / 2, y: r.y + r.height / 2 }
  );
  if (dropped.size && !aligned) {
    for (const id of dropped) offsets.set(id, { x: 0, y: 0 });
    const auto = place2().boxes;
    for (const id of dropped) {
      const el = map.nodes.get(id).el;
      offsets.set(id, { x: el.x - auto.get(id).x, y: el.y - auto.get(id).y });
    }
  }
  const { boxes, braces, boundaries, callouts } = place2();
  const sided = twoSided(structureOf(map.root));
  for (const n of map.nodes.values()) {
    const b = boxes.get(n.id);
    if (!b) continue;
    const s = sizes.get(n.id);
    const o = offsets.get(n.id) ?? { x: 0, y: 0 };
    const data = { ...n.data, parent: n.parent?.id ?? null, lx: b.x, ly: b.y, ox: o.x, oy: o.y };
    if (n.depth === 1 && sided) data.side = n.side;
    const text = typed(n) === void 0 ? n.text : null;
    placeBox(tx, n.el, text, b, s, padOf(n), sameData(n.data, data) ? {} : { customData: { ...n.el.customData, [KEY]: data } });
  }
  for (const [id, { frame, title }] of boundaries) {
    const b = map.boundaries.get(id);
    const d = boundaryData(b.el);
    const placed = near(d.lx, frame.x) && near(d.ly, frame.y) && near(d.lw, frame.w) && near(d.lh, frame.h);
    const data = { ...d, lx: frame.x, ly: frame.y, lw: frame.w, lh: frame.h };
    placeBox(tx, b.el, null, frame, sizes.get(id), TITLE_PADDING, placed ? {} : { customData: { ...b.el.customData, [KEY]: data } });
    placeBox(tx, b.title, b.titleText, title, sizes.get(id), TITLE_PADDING);
  }
  for (const el of map.strayBoundaries) deleteWithText(tx, el);
  for (const [id, bubble] of callouts) {
    const c = map.callouts.get(id);
    placeBox(tx, c.el, c.text, bubble, sizes.get(c.el.id), CALLOUT_PADDING);
    placeTail(tx, tx.get(c.tail.id), bubble, boxes.get(id));
  }
  for (const el of map.strayCallouts) deleteWithText(tx, el);
  for (const n of map.nodes.values()) {
    if (!n.parent || n.covers || !boxes.has(n.id)) continue;
    const { start, end } = edgePoints(boxes.get(n.parent.id), boxes.get(n.id), n.side);
    const edge = map.edges.get(n.id);
    if (!edge) {
      createEdge(tx, ea, rootId, n, start, end);
      continue;
    }
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const pts = edge.points;
    const same = near(edge.x, start.x) && near(edge.y, start.y) && pts?.length === 2 && near(pts[1][0], dx) && near(pts[1][1], dy);
    if (!same)
      tx.patch(edge.id, { x: start.x, y: start.y, points: [[0, 0], [dx, dy]], width: Math.abs(dx), height: Math.abs(dy) });
    const glue = gluePoints(n.side);
    const reglue = (b, p) => b?.fixedPoint && !(near(b.fixedPoint[0], p[0]) && near(b.fixedPoint[1], p[1])) ? { ...b, fixedPoint: p } : null;
    const sb = reglue(edge.startBinding, glue.start);
    const eb = reglue(edge.endBinding, glue.end);
    if (sb || eb) tx.patch(edge.id, { ...sb ? { startBinding: sb } : {}, ...eb ? { endBinding: eb } : {} });
  }
  for (const e of map.strayEdges) removeEdge(tx, e);
  for (const [id, b] of braces) {
    const brace = map.braces.get(id);
    if (!brace) {
      createBrace(tx, ea, rootId, map.nodes.get(id), b);
      continue;
    }
    const pts = bracePoints(b);
    const cur = brace.points;
    const same = near(brace.x, b.x) && near(brace.y, b.y) && cur?.length === pts.length && pts.every((p, i) => near(cur[i][0], p[0]) && near(cur[i][1], p[1]));
    if (!same) tx.patch(brace.id, { x: b.x, y: b.y, points: pts, width: b.w, height: b.h });
  }
  for (const e of map.strayBraces) tx.delete(e.id);
  for (const n of map.nodes.values()) {
    const box = boxes.get(n.id);
    const badge = map.badges.get(n.id);
    if (n.folded && box) placeBadge(tx, ea, rootId, n, box, badge);
    else if (badge) deleteWithText(tx, badge.el);
  }
  for (const el of map.strayBadges) deleteWithText(tx, el);
  for (const n of map.nodes.values()) {
    const hidden = !boxes.has(n.id);
    const c = map.callouts.get(n.id);
    for (const el of [n.el, n.text, map.edges.get(n.id), map.braces.get(n.id), c?.el, c?.text, c?.tail]) if (el) setHidden(tx, el.id, hidden);
    for (const b of n.boundaries) {
      const h = !boundaries.has(b.id);
      for (const el of [b.el, b.title, b.titleText]) if (el) setHidden(tx, el.id, h);
    }
  }
  layoutRelations(tx, map);
  return map;
}
function renumber(tx, line, more = () => ({})) {
  line.forEach((n, i) => {
    const m = more(n);
    if (n.data.order !== i || Object.keys(m).length)
      tx.patch(n.id, { customData: { ...n.el.customData, [KEY]: { ...n.data, order: i, ...m } } });
  });
}
var rangesOf = (p) => [...p.boundaries, ...p.summaries];
function relist(tx, r, ids) {
  const id = "node" in r ? r.node.id : r.id;
  const el = tx.get(id);
  const d = el.customData[KEY];
  tx.patch(id, { customData: { ...el.customData, [KEY]: { ...d, ["node" in r ? "summary" : "topics"]: ids } } });
}
function clearOfRanges(at, sibs, ranges, y) {
  for (const covers of ranges) {
    const from = sibs.findIndex((c) => c.id === covers[0]);
    const to = sibs.findIndex((c) => c.id === covers[covers.length - 1]);
    if (from < 0 || to < 0 || at <= from || at > to) continue;
    at = y > (middle(sibs[from].el).y + middle(sibs[to].el).y) / 2 ? to + 1 : from;
  }
  return at;
}
var middle = (el) => ({ x: el.x + el.width / 2, y: el.y + el.height / 2 });
var middleIn = (el, area) => {
  const c = middle(el);
  const [w, h] = "w" in area ? [area.w, area.h] : [area.width, area.height];
  return c.x >= area.x && c.x <= area.x + w && c.y >= area.y && c.y <= area.y + h;
};
var shiftOf = (el, at) => at.lx === void 0 || at.ly === void 0 ? null : { x: el.x - at.lx, y: el.y - at.ly };
var isMove = (v) => Math.max(Math.abs(v.x), Math.abs(v.y)) >= MOVE_EPSILON;
function crossedTopics(map) {
  if (!twoSided(structureOf(map.root))) return [];
  const cx = middle(map.root.el).x;
  return map.root.children.filter((n) => {
    const shift = shiftOf(n.el, n.data);
    return !!shift && isMove(shift) && middle(n.el).x < cx !== (n.side === "L");
  });
}
var moved = (map) => [...map.nodes.values()].some((n) => {
  const s = shiftOf(n.el, n.data);
  return !!s && isMove(s);
}) || [...map.boundaries.values()].some(reshaped) || [...map.callouts].some(([id, c]) => {
  const n = map.nodes.get(id);
  return !c.el.customData?.[HIDDEN_KEY] && (misplaced(c.el, n.el, n.side) || resized(c));
});
function afterDrag(view, fonts) {
  const api = view.excalidrawAPI;
  if (!api) return;
  const els = api.getSceneElements();
  const byId = new Map(els.map((e) => [e.id, e]));
  const sel = api.getAppState().selectedElementIds ?? {};
  const roots = /* @__PURE__ */ new Set();
  for (const id of Object.keys(sel).filter((k) => sel[k])) {
    const el = byId.get(id);
    const r = rootIdOf(el?.type === "text" && el.containerId ? byId.get(el.containerId) : el);
    if (r) roots.add(r);
  }
  for (const r of roots) {
    const map = buildMap(els, r);
    if (!map) continue;
    const scaled = [...map.callouts.values()].flatMap(({ text }) => {
      const size = text && fonts?.get(text.id);
      return text && size && !near(text.fontSize, size) ? [{ id: text.id, fontSize: size }] : [];
    });
    if (scaled.length) {
      run(view, (tx, ea) => {
        for (const { id, fontSize } of scaled) tx.patch(id, { fontSize });
        layoutMap(tx, ea, r);
      });
    } else if (moved(map)) relayout(view, r);
  }
}
function calloutFonts(view) {
  const fonts = /* @__PURE__ */ new Map();
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const callouts = new Set(els.filter((e) => calloutData(e)).map((e) => e.id));
  for (const e of els) if (e.type === "text" && e.fontSize && e.containerId && callouts.has(e.containerId)) fonts.set(e.id, e.fontSize);
  return fonts;
}
function dropTargetBox(view) {
  const api = view.excalidrawAPI;
  if (!api) return null;
  const els = api.getSceneElements();
  const byId = new Map(els.map((e) => [e.id, e]));
  const sel = api.getAppState().selectedElementIds ?? {};
  const roots = /* @__PURE__ */ new Set();
  for (const id of Object.keys(sel).filter((k) => sel[k])) {
    const r = rootIdOf(resolveNodeElement(byId.get(id), byId));
    if (r) roots.add(r);
  }
  for (const r of roots) {
    const map = buildMap(els, r);
    const found = map && dropTarget(els, map);
    if (found) return boxOf(found.target.el);
  }
  return null;
}
function shifted(b) {
  const d = boundaryData(b.el);
  const shift = shiftOf(b.el, d);
  if (!shift || !isMove(shift) || d.lw === void 0 || d.lh === void 0 || b.el.customData?.[HIDDEN_KEY]) return null;
  return isMove({ x: b.el.width - d.lw, y: b.el.height - d.lh }) ? null : shift;
}
function moveBoundaries(tx, map) {
  for (const b of map.boundaries.values()) {
    const shift = shifted(b);
    if (!shift) continue;
    const ids = new Set(b.covers);
    const by = (el) => el && tx.patch(el.id, { x: el.x + shift.x, y: el.y + shift.y });
    for (const id of ids) {
      const n = map.nodes.get(id);
      const own = shiftOf(n.el, n.data);
      if (own && isMove(own)) continue;
      by(n.el);
      by(n.text);
    }
    for (const o of b.parent.boundaries) {
      if (o === b || !o.covers.every((id) => ids.has(id))) continue;
      by(o.el);
      by(o.title);
      by(o.titleText);
      const d = boundaryData(o.el);
      tx.patch(o.id, { customData: { ...tx.get(o.id).customData, [KEY]: { ...d, lx: (d.lx ?? 0) + shift.x, ly: (d.ly ?? 0) + shift.y } } });
    }
    for (const sm of b.parent.summaries) if (sm.covers.every((id) => ids.has(id))) by(map.braces.get(sm.node.id));
    tx.patch(b.id, { customData: { ...b.el.customData, [KEY]: { ...boundaryData(b.el), lx: b.el.x, ly: b.el.y } } });
    const p = b.parent;
    const members = b.covers.map((id) => map.nodes.get(id));
    const side = members[0].side;
    const crosses = !p.parent && twoSided(structureOf(p)) && middle(b.el).x < middle(p.el).x !== (side === "L");
    if (crosses || !autoAligned(map.root.data)) continue;
    const y = middle(b.el).y;
    const sibs = p.children.filter((c) => c.side === side && !ids.has(c.id));
    const index = (cid) => sibs.findIndex((c) => c.id === cid);
    let at = sibs.findIndex((c) => middle(c.el).y > y);
    if (at < 0) at = sibs.length;
    const around = rangesOf(p).filter((r) => r !== b && r.covers.length > ids.size && b.covers.every((id) => r.covers.includes(id)));
    for (const r of around) if (!b.covers.every((id) => lists(r, id))) relist(tx, r, r.covers);
    if (around.length) {
      const inner = around.reduce((a, c) => c.covers.length < a.covers.length ? c : a).covers.filter((id) => !ids.has(id));
      at = Math.min(Math.max(at, index(inner[0])), index(inner[inner.length - 1]) + 1);
    }
    at = clearOfRanges(at, sibs, rangesOf(p).filter((r) => !r.covers.some((id) => ids.has(id))).map((r) => r.covers), y);
    sibs.splice(at, 0, ...members);
    place(tx, members, sibs);
  }
}
function reshaped(b) {
  const d = boundaryData(b.el);
  const shift = shiftOf(b.el, d);
  if (!shift || d.lw === void 0 || d.lh === void 0 || b.el.customData?.[HIDDEN_KEY]) return false;
  return isMove(shift) || isMove({ x: b.el.width - d.lw, y: b.el.height - d.lh });
}
function fitBoundaries(tx, map) {
  for (const b of map.boundaries.values()) {
    if (!reshaped(b)) continue;
    const side = map.nodes.get(b.covers[0])?.side;
    const sibs = b.parent.children.filter((c) => c.side === side);
    const inside = sibs.flatMap((c, i) => middleIn(c.el, b.el) ? [i] : []);
    if (!inside.length) continue;
    let from = Math.min(...inside);
    let to = Math.max(...inside);
    const others = [...b.parent.boundaries.filter((o) => o !== b), ...b.parent.summaries].map((o) => o.covers);
    for (let grown = true; grown; ) {
      grown = false;
      for (const covers2 of others) {
        const idx = covers2.map((id) => sibs.findIndex((c) => c.id === id));
        if (idx.some((i) => i < 0)) continue;
        const [lo, hi] = [Math.min(...idx), Math.max(...idx)];
        const partly = lo <= to && hi >= from && !(lo >= from && hi <= to) && !(lo <= from && hi >= to);
        if (!partly) continue;
        [from, to] = [Math.min(from, lo), Math.max(to, hi)];
        grown = true;
      }
    }
    const covers = sibs.slice(from, to + 1).map((c) => c.id);
    if (covers.length === b.covers.length && covers.every((id, i) => id === b.covers[i])) continue;
    relist(tx, b, covers);
  }
}
function dragged(n) {
  const own = shiftOf(n.el, n.data);
  const base = (n.parent && shiftOf(n.parent.el, n.parent.data)) ?? { x: 0, y: 0 };
  return !!own && isMove({ x: own.x - base.x, y: own.y - base.y });
}
function dropTarget(els, map) {
  const drag = [...map.nodes.values()].filter((n) => !n.covers && !isHidden(n) && dragged(n));
  if (!drag.length) return null;
  const maps = [map, ...rootsIn(els).filter((r) => r !== map.root.id).map((r) => buildMap(els, r)).filter((m) => !!m)];
  const targets = maps.flatMap((m) => [...m.nodes.values()].filter((t) => !isHidden(t) && !drag.includes(t)).map((t) => ({ t, m })));
  const dist = (t, at) => {
    const c = middle(t.el);
    return Math.hypot(c.x - at.x, c.y - at.y);
  };
  for (const n of drag) {
    const at = middle(n.el);
    const below = subtree(n);
    const hits = targets.filter(({ t }) => t !== n.parent && !below.includes(t) && dropsOnto(at, boxOf(t.el)));
    if (!hits.length) continue;
    const { t: target, m: into } = hits.reduce((a, b) => dist(b.t, at) < dist(a.t, at) ? b : a);
    const going = drag.filter((d) => d.parent !== target && !subtree(d).includes(target));
    const nodes = going.filter((d) => !going.some((o) => o !== d && subtree(o).includes(d)));
    return { nodes, target, into, at };
  }
  return null;
}
function mainOf(map, n) {
  while (n.depth > 1) n = n.parent;
  return n.covers ? map.nodes.get(n.covers[0]) : n;
}
function reparentDropped(tx, ea, map) {
  const found = dropTarget(tx.live(), map);
  if (!found) return;
  const { target, into, nodes, at } = found;
  const across = into !== map;
  const moving = new Set(nodes.map((n) => n.id));
  for (const p of new Set(nodes.flatMap((n) => n.parent ? [n.parent] : []))) {
    for (const r of rangesOf(p)) {
      const rest = r.covers.filter((id) => !moving.has(id));
      if (rest.length === r.covers.length) continue;
      if (rest.length) relist(tx, r, rest);
      else if (!("node" in r)) deleteBoundaryEls(tx, r);
      else if (!subtree(r.node).includes(target)) deleteSubtree(tx, map, r.node);
    }
  }
  const t = nodeData(tx.get(target.id));
  if (t.folded) {
    const { folded: _, ...rest } = t;
    tx.patch(target.id, { customData: { ...tx.get(target.id).customData, [KEY]: rest } });
  }
  const central = !target.parent;
  const structure = structureOf(into.root);
  const side = !central ? target.side : structure === "right" ? "R" : structure === "left" ? "L" : at.x < middle(target.el).x ? "L" : "R";
  const cy = (n) => middle(n.el).y;
  const run2 = [...nodes].sort((a, b) => cy(a) - cy(b));
  const sibs = target.children.filter((c) => c.side === side);
  let i = sibs.findIndex((c) => cy(c) > at.y);
  if (i < 0) i = sibs.length;
  const ranges = rangesOf(target).map((r) => r.covers);
  let line = sibs;
  if (central && structure === "balanced") {
    const other = target.children.filter((c) => c.side !== side);
    const [right, left] = side === "R" ? [sibs, other] : [other, sibs];
    line = [...right, ...[...left].reverse()];
    const ordered2 = side === "R" ? run2 : [...run2].reverse();
    line.splice(balancedPlace(line, side === "R" ? i : line.length - i, ordered2, side, ranges), 0, ...ordered2);
  } else {
    line.splice(clearOfRanges(i, sibs, ranges, at.y), 0, ...run2);
  }
  let branches = target.children.length;
  const colors = colorsIn(into);
  line.forEach((n, order) => {
    if (!moving.has(n.id)) {
      if (n.data.order !== order) tx.patch(n.id, { customData: { ...n.el.customData, [KEY]: { ...n.data, order } } });
      return;
    }
    if (across) moveToMap(tx, map, n, into.root.id);
    reparent(tx, n, target, order, central ? side : void 0);
    if (central) restyle(tx, map, n, 1, branchColor(branches++, colors), colors);
    else if (across || n.depth === 1 || mainOf(map, n) !== mainOf(into, target)) restyle(tx, map, n, target.depth + 1, branchOf(mainOf(into, target)), colors);
  });
  if (across) layoutMap(tx, ea, into.root.id);
}
function moveToMap(tx, map, n, rootId) {
  const ids = new Set(subtree(n).map((x) => x.id));
  const whole = !n.parent;
  const own = map.edges.get(n.id);
  if (own) removeEdge(tx, own);
  const frames = new Set([...map.boundaries.values()].filter((b) => ids.has(b.parent.id)).map((b) => b.id));
  const bubbles = new Set([...map.callouts].filter(([id]) => ids.has(id)).map(([, c]) => c.el.id));
  for (const el of tx.live()) {
    const d = el.customData?.[KEY];
    if (!d || d.root !== map.root.id || el.id === own?.id) continue;
    const goes = whole || ids.has(nodeData(el)?.self ?? "") || ids.has(edgeData(el)?.child ?? "") || ids.has(braceData(el)?.summary ?? "") || frames.has(boundaryData(el)?.self ?? "") || frames.has(titleData(el)?.boundary ?? "") || ids.has(badgeData(el)?.node ?? "") || ids.has(calloutData(el)?.node ?? "") || bubbles.has(tailData(el)?.callout ?? "");
    if (goes) tx.patch(el.id, { customData: { ...el.customData, [KEY]: { ...d, root: rootId } } });
  }
  if (whole) {
    const { structure: _, autoAlign: __, theme: ___, ...rest } = nodeData(tx.get(n.id));
    tx.patch(n.id, { customData: { ...tx.get(n.id).customData, [KEY]: rest } });
  }
}
function boundaryLeaver(map) {
  for (const n of map.nodes.values()) {
    if (!n.parent || n.covers || isHidden(n) || !dragged(n)) continue;
    const left = n.parent.boundaries.filter((b) => b.covers.includes(n.id) && !middleIn(n.el, b.el));
    if (left.length) return { node: n, left };
  }
  return null;
}
function leaveBoundaries(tx, map) {
  const out = [];
  let m = map;
  for (let found = boundaryLeaver(m); found && out.length < m.nodes.size; found = boundaryLeaver(m)) {
    const { node: n, left } = found;
    out.push(n.id);
    const p = n.parent;
    for (const b of p.boundaries) {
      if (left.includes(b)) {
        if (b.covers.every((id) => id === n.id)) deleteBoundaryEls(tx, b);
        else relist(tx, b, b.covers.filter((id) => id !== n.id));
      } else if (b.covers.includes(n.id) && !boundaryData(b.el).topics.includes(n.id)) {
        relist(tx, b, b.covers);
      }
    }
    const widest = left.reduce((a, b) => b.covers.length > a.covers.length ? b : a);
    const rest = widest.covers.filter((id) => id !== n.id);
    for (const sm of p.summaries) {
      if (!sm.covers.includes(n.id) || sm.covers.length === 1 || !sm.covers.every((id) => widest.covers.includes(id))) continue;
      relist(tx, sm, sm.covers.filter((id) => id !== n.id));
    }
    if (rest.length) {
      const sibs = p.children.filter((c) => c.side === n.side && c !== n);
      const below = middle(n.el).y > middle(widest.el).y;
      const at = below ? sibs.findIndex((c) => c.id === rest[rest.length - 1]) + 1 : sibs.findIndex((c) => c.id === rest[0]);
      sibs.splice(at, 0, n);
      place(tx, [n], sibs, left);
    }
    m = buildMap(tx.live(), m.root.id);
  }
  return out;
}
function summaryLeaver(map) {
  for (const n of map.nodes.values()) {
    if (!n.parent || n.covers || isHidden(n) || !dragged(n)) continue;
    const y = middle(n.el).y;
    for (const sm of n.parent.summaries) {
      const brace = map.braces.get(sm.node.id);
      if (brace && sm.covers.length > 1 && sm.covers.includes(n.id) && (y < brace.y || y > brace.y + brace.height)) return { node: n, summary: sm };
    }
  }
  return null;
}
function leaveSummaries(tx, map) {
  const out = [];
  let m = map;
  for (let found = summaryLeaver(m); found && out.length < m.nodes.size; found = summaryLeaver(m)) {
    const { node: n, summary: sm } = found;
    out.push(n.id);
    const p = n.parent;
    const rest = sm.covers.filter((id) => id !== n.id);
    relist(tx, sm, rest);
    for (const b of p.boundaries) if (b.covers.includes(n.id) && !boundaryData(b.el).topics.includes(n.id)) relist(tx, b, b.covers);
    const sibs = p.children.filter((c) => c.side === n.side && c !== n);
    const below = middle(n.el).y > middle(m.braces.get(sm.node.id)).y;
    const at = below ? sibs.findIndex((c) => c.id === rest[rest.length - 1]) + 1 : sibs.findIndex((c) => c.id === rest[0]);
    sibs.splice(at, 0, n);
    place(tx, [n], sibs, [sm]);
    m = buildMap(tx.live(), m.root.id);
  }
  return out;
}
function summaryJoiner(map) {
  for (const n of map.nodes.values()) {
    if (!n.parent || n.covers || isHidden(n) || !dragged(n)) continue;
    if (n.parent.summaries.some((sm) => sm.covers.includes(n.id))) continue;
    for (const sm of n.parent.summaries) {
      const brace = map.braces.get(sm.node.id);
      const topics2 = sm.covers.map((id) => map.nodes.get(id));
      if (!brace || topics2[0].side !== n.side) continue;
      const area = [brace, ...topics2.map((t) => t.el)].map(boxOf).reduce((a, b) => {
        const x = Math.min(a.x, b.x);
        const y = Math.min(a.y, b.y);
        return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
      });
      if (middleIn(n.el, area)) return { node: n, summary: sm };
    }
  }
  return null;
}
function joinSummaries(tx, map) {
  const out = [];
  let m = map;
  for (let found = summaryJoiner(m); found && out.length < m.nodes.size; found = summaryJoiner(m)) {
    const { node: n, summary: sm } = found;
    out.push(n.id);
    const p = n.parent;
    const y = middle(n.el).y;
    const sibs = p.children.filter((c) => c.side === n.side && c !== n);
    const from = sibs.findIndex((c) => c.id === sm.covers[0]);
    const to = sibs.findIndex((c) => c.id === sm.covers[sm.covers.length - 1]);
    let at = sibs.findIndex((c, i) => i >= from && i <= to && middle(c.el).y > y);
    if (at < 0) at = to + 1;
    at = clearOfRanges(at, sibs, p.boundaries.filter((b) => !b.covers.includes(n.id)).map((b) => b.covers), y);
    sibs.splice(at, 0, n);
    reorder(tx, n, sibs);
    relist(tx, sm, [...sm.covers, n.id]);
    m = buildMap(tx.live(), m.root.id);
  }
  return out;
}
var lists = (r, id) => ("node" in r ? r.node.data.summary : boundaryData(r.el).topics).includes(id);
function reorderDropped(tx, map) {
  if (!autoAligned(map.root.data)) return;
  const ids = [...map.nodes.values()].filter((n) => n.parent && !n.covers && !isHidden(n) && dragged(n)).map((n) => n.id);
  let m = map;
  for (const id of ids) {
    const n = m.nodes.get(id);
    const p = n.parent;
    const y = middle(n.el).y;
    const sibs = p.children.filter((c) => c.side === n.side && c !== n);
    const index = (cid) => sibs.findIndex((c) => c.id === cid);
    let at = sibs.findIndex((c) => middle(c.el).y > y);
    if (at < 0) at = sibs.length;
    const mine = rangesOf(p).filter((r) => r.covers.includes(n.id) && r.covers.length > 1);
    for (const r of mine) if (!lists(r, n.id)) relist(tx, r, r.covers);
    if (mine.length) {
      const inner = mine.reduce((a, b) => b.covers.length < a.covers.length ? b : a).covers.filter((c) => c !== n.id);
      at = Math.min(Math.max(at, index(inner[0])), index(inner[inner.length - 1]) + 1);
    }
    at = clearOfRanges(at, sibs, rangesOf(p).filter((r) => !r.covers.includes(n.id)).map((r) => r.covers), y);
    sibs.splice(at, 0, n);
    place(tx, [n], sibs);
    m = buildMap(tx.live(), m.root.id);
  }
}
function reorder(tx, n, sibs) {
  const { line, reversed } = orderLine(n);
  const slots = line.flatMap((c, i) => c.side === n.side ? [i] : []);
  const shown2 = reversed ? [...sibs].reverse() : sibs;
  slots.forEach((i, k) => line[i] = shown2[k]);
  renumber(tx, line);
}
function place(tx, group, sibs, leaving = []) {
  const n = group[0];
  const p = n.parent;
  const inGroup = (id) => group.some((g) => g.id === id);
  const covers = rangesOf(p).map((r) => leaving.includes(r) ? r.covers.filter((id) => !inGroup(id)) : r.covers);
  const enclosed = covers.some((c) => c.length > group.length && group.every((g) => c.includes(g.id)));
  if (p.parent || structureOf(p) !== "balanced" || enclosed) return reorder(tx, n, sibs);
  const other = p.children.filter((c) => c.side !== n.side);
  const [right, left] = n.side === "R" ? [sibs, other] : [other, sibs];
  const line = [...right, ...[...left].reverse()];
  const run2 = line.filter((c) => group.includes(c));
  const rest = line.filter((c) => !group.includes(c));
  const ranges = covers.filter((c) => !c.some(inGroup));
  rest.splice(balancedPlace(rest, line.indexOf(run2[0]), run2, n.side, ranges), 0, ...run2);
  renumber(tx, rest);
}
function balancedPlace(line, at, run2, side, ranges) {
  const inside = rangesIn(line, ranges);
  const together = [...ranges, run2.map((n) => n.id)];
  const fits = (i) => {
    if (inside.some(([from, to]) => from < i && i <= to)) return false;
    const l = [...line.slice(0, i), ...run2, ...line.slice(i)];
    const split = balancedSplit(l.length, rangesIn(l, together));
    return side === "R" ? i + run2.length <= split : i >= split;
  };
  for (let d = 0; d <= line.length; d++) for (const i of [at - d, at + d]) if (i >= 0 && i <= line.length && fits(i)) return i;
  return at;
}
function boundaryJoiner(map) {
  for (const n of map.nodes.values()) {
    if (!n.parent || n.covers || isHidden(n) || !dragged(n)) continue;
    const join = n.parent.boundaries.filter(
      (b) => !b.covers.includes(n.id) && map.nodes.get(b.covers[0])?.side === n.side && middleIn(n.el, b.el)
    );
    if (join.length) return { node: n, join };
  }
  return null;
}
function joinBoundaries(tx, map) {
  const out = [];
  let m = map;
  for (let found = boundaryJoiner(m); found && out.length < m.nodes.size; found = boundaryJoiner(m)) {
    const { node: n, join } = found;
    out.push(n.id);
    const p = n.parent;
    const cy = (c) => middle(c.el).y;
    const sibs = p.children.filter((c) => c.side === n.side && c !== n);
    const range = (ids) => ({ from: sibs.findIndex((c) => c.id === ids[0]), to: sibs.findIndex((c) => c.id === ids[ids.length - 1]) });
    const narrowest = join.reduce((a, b) => b.covers.length < a.covers.length ? b : a);
    const r = range(narrowest.covers);
    let at = sibs.findIndex((c, i) => i >= r.from && i <= r.to && cy(c) > cy(n));
    if (at < 0) at = r.to + 1;
    const others = rangesOf(p).filter((o) => !join.includes(o) && !o.covers.includes(n.id));
    at = clearOfRanges(at, sibs, others.map((o) => o.covers), cy(n));
    sibs.splice(at, 0, n);
    reorder(tx, n, sibs);
    for (const b of join) relist(tx, b, [...b.covers, n.id]);
    m = buildMap(tx.live(), m.root.id);
  }
  return out;
}
function crossSides(tx, map) {
  const structure = structureOf(map.root);
  const crossed = crossedTopics(map);
  if (!crossed.length) return [];
  const cy = (n) => middle(n.el).y;
  const isCrossed = (id) => crossed.some((c) => c.id === id);
  for (const sm of map.root.summaries) {
    const staying = sm.covers.filter((id) => !isCrossed(id));
    if (staying.length && staying.length < sm.covers.length) relist(tx, sm, staying);
  }
  const ranges = rangesOf(map.root).map((r) => r.covers.filter((id) => !isCrossed(id))).filter((c) => c.length);
  const runs = [];
  for (const n of [...crossed].sort((a, b) => cy(a) - cy(b))) {
    if (runs.some((r) => r.includes(n))) continue;
    const whole = rangesOf(map.root).map((r) => r.covers).filter((c) => c.includes(n.id) && c.every(isCrossed));
    runs.push(whole.reduce((a, b) => b.length > a.length ? b : a, [n.id]).map((id) => map.nodes.get(id)));
  }
  const target = (n) => crossed.includes(n) ? n.side === "L" ? "R" : "L" : n.side;
  const side = (s) => {
    const line2 = map.root.children.filter((n) => !crossed.includes(n) && n.side === s);
    for (const run2 of runs.filter((r) => target(r[0]) === s)) {
      const i = line2.findIndex((m) => cy(m) > cy(run2[0]));
      line2.splice(clearOfRanges(i < 0 ? line2.length : i, line2, ranges, cy(run2[0])), 0, ...run2);
    }
    return line2;
  };
  const right = side("R");
  const left = side("L");
  if (structure === "free") {
    for (const line2 of [right, left]) renumber(tx, line2, (n) => crossed.includes(n) ? { side: target(n) } : {});
    return crossed.map((n) => n.id);
  }
  let line = [...right, ...left.reverse()];
  for (const run2 of runs) {
    const ordered2 = line.filter((c) => run2.includes(c));
    const rest = line.filter((c) => !run2.includes(c));
    rest.splice(balancedPlace(rest, line.indexOf(ordered2[0]), ordered2, target(run2[0]), ranges), 0, ...ordered2);
    line = rest;
  }
  renumber(tx, line);
  return crossed.map((n) => n.id);
}
var boxOf = (el) => ({ x: el.x, y: el.y, w: el.width, h: el.height });
function layoutRelations(tx, map) {
  for (const el of tx.live()) {
    const stored2 = relationData(el);
    const d = stored2 && relationEnds(tx, el, stored2);
    if (!d || !inMap(map, d)) continue;
    const a = tx.get(d.from);
    const b = tx.get(d.to);
    const valid = (x) => !!x && !x.isDeleted && (!!nodeData(x) || !!boundaryData(x));
    if (!valid(a) || !valid(b) || a === b) {
      deleteWithText(tx, el);
      continue;
    }
    const label = labelOf(tx, el);
    const hidden = !!a.customData?.[HIDDEN_KEY] || !!b.customData?.[HIDDEN_KEY];
    if (!hidden) routeRelation(tx, el, label, a, b);
    setHidden(tx, el.id, hidden);
    if (label) setHidden(tx, label.id, hidden);
  }
}
var inMap = (map, d) => map.nodes.has(d.from) || map.nodes.has(d.to) || map.boundaries.has(d.from) || map.boundaries.has(d.to);
function relationEnds(tx, el, d) {
  const end = (key, cur) => {
    const b = tx.get(el.id)[key];
    const t = b ? relationEnd(tx.get(b.elementId), (id) => tx.get(id)) : null;
    if (!b || !t) return cur;
    if (t.id !== b.elementId) {
      tx.patch(el.id, { [key]: { ...b, elementId: t.id } });
      removeBound(tx, b.elementId, el.id);
      addBound(tx, t.id, el.id);
    }
    return t.id;
  };
  const from = end("startBinding", d.from);
  const to = end("endBinding", d.to);
  if (from === d.from && to === d.to || from === to) return d;
  const ends = { ...d, from, to };
  tx.patch(el.id, { customData: { ...tx.get(el.id).customData, [KEY]: ends } });
  return ends;
}
function labelOf(tx, el) {
  const tid = boundTextId(el);
  const t = tid ? tx.get(tid) : void 0;
  if (!t || t.isDeleted) return null;
  if (!isRelationLabel(t))
    tx.patch(t.id, { strokeColor: colorsAt(tx, relationData(el)?.from).relationship.text, customData: { ...t.customData, [KEY]: { relationLabel: true } } });
  return tx.get(t.id);
}
function routeRelation(tx, el, label, a, b) {
  const { start, mid, end } = relationPoints(boxOf(a), boxOf(b), relationData(el)?.bend ?? RELATION_BEND);
  const pts = [[0, 0], [mid.x - start.x, mid.y - start.y], [end.x - start.x, end.y - start.y]];
  const cur = el.points;
  const same = near(el.x, start.x) && near(el.y, start.y) && cur?.length === 3 && pts.every((p, i) => near(cur[i][0], p[0]) && near(cur[i][1], p[1]));
  if (!same) {
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    tx.patch(el.id, {
      x: start.x,
      y: start.y,
      points: pts,
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys)
    });
  }
  if (label && (!near(label.x, mid.x - label.width / 2) || !near(label.y, mid.y - label.height / 2)))
    tx.patch(label.id, { x: mid.x - label.width / 2, y: mid.y - label.height / 2 });
}
function followRelations(view) {
  const api = view.excalidrawAPI;
  if (!api) return;
  const els = api.getSceneElements();
  if (!els.some((e) => relationData(e))) return;
  const sel = api.getAppState().selectedElementIds ?? {};
  const tx = new SceneTx(view);
  for (const el of els) {
    const stored2 = relationData(el);
    if (!stored2 || el.customData?.[HIDDEN_KEY]) continue;
    const d = relationEnds(tx, el, stored2);
    if (sel[el.id]) {
      labelOf(tx, el);
      const bend = relationBend(el.points ?? []);
      if (bend !== null && !near(bend, d.bend ?? RELATION_BEND))
        tx.patch(el.id, { customData: { ...tx.get(el.id).customData, [KEY]: { ...d, bend } } });
      continue;
    }
    const a = tx.get(d.from);
    const b = tx.get(d.to);
    if (!a || a.isDeleted || !b || b.isDeleted || a === b) continue;
    routeRelation(tx, el, labelOf(tx, el), a, b);
  }
  tx.commit("NEVER");
}
async function addRelationship(view, fromId, toId) {
  const id = run(view, (tx, ea) => {
    const get = (i) => tx.get(i);
    const a = relationEnd(tx.get(fromId), get);
    const b = relationEnd(tx.get(toId), get);
    if (!a || !b || a === b) return null;
    fromId = a.id;
    toId = b.id;
    const { start, mid, end } = relationPoints(boxOf(a), boxOf(b), RELATION_BEND);
    ea.clear();
    Object.assign(ea.style, {
      strokeColor: colorsAt(tx, fromId).relationship.line,
      strokeWidth: 1.5,
      strokeStyle: "dashed",
      roughness: a.roughness,
      roundness: { type: 2 },
      // smooth curve through the points
      opacity: 100
    });
    const id2 = ea.addArrow([[start.x, start.y], [mid.x, mid.y], [end.x, end.y]], {
      startArrowHead: null,
      endArrowHead: "arrow",
      startObjectId: fromId,
      endObjectId: toId
    });
    const el = ea.getElement(id2);
    el.customData = { [KEY]: { relation: true, self: id2, from: fromId, to: toId, bend: RELATION_BEND } };
    tx.add(el);
    addBound(tx, fromId, id2);
    addBound(tx, toId, id2);
    ea.clear();
    return id2;
  });
  if (!id) return;
  await nextFrame();
  select(view, id);
}
function placeBadge(tx, ea, rootId, n, box, badge) {
  const count = String(subtree(n).length - 1);
  let el = badge?.el;
  let text = badge?.text ?? null;
  if (!el || !text) {
    if (el) deleteWithText(tx, el);
    [el, text] = createBadge(tx, ea, rootId, n, count);
  } else if (text.originalText !== count) {
    tx.patch(text.id, { text: count, originalText: count });
    text = tx.get(text.id);
  }
  const s = measureBox(ea, text, BADGE_PADDING);
  const w = Math.max(s.w, s.h);
  const x = n.side === "L" ? box.x - BADGE_GAP - w : box.x + box.w + BADGE_GAP;
  const c = n.el.strokeColor;
  const color = el.backgroundColor === c && el.strokeColor === c ? {} : { backgroundColor: c, strokeColor: c };
  placeBox(tx, el, text, { x, y: box.y + box.h / 2 - s.h / 2, w, h: s.h }, s, BADGE_PADDING, color);
}
function run(view, fn) {
  if (!view.excalidrawAPI) return null;
  const ea = getEA(view);
  if (!ea) {
    new import_obsidian.Notice("Excalidraw plugin is not available.");
    return null;
  }
  try {
    const tx = new SceneTx(view);
    const result = fn(tx, ea);
    syncHalos(tx, ea);
    tx.commit();
    return result;
  } finally {
    ea.destroy?.();
  }
}
function mapOf(tx, id) {
  const d = nodeData(tx.get(id));
  if (!d) return null;
  const map = buildMap(tx.live(), d.root);
  const node = map?.nodes.get(id);
  return map && node ? { map, node } : null;
}
var branchOf = (n) => ({ stroke: n.el.strokeColor, fill: n.data.highlight?.backgroundColor ?? n.el.backgroundColor });
function boundsOf(el) {
  const pts = el.points;
  if (!pts?.length) return { x: el.x, y: el.y, w: el.width, h: el.height };
  const xs = pts.map((p) => el.x + p[0]);
  const ys = pts.map((p) => el.y + p[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}
var NEW_MAP_AREA = { w: 480, h: 160 };
var NEW_MAP_GAP = 40;
async function newMap(view) {
  const id = run(view, (tx, ea) => createMap(tx, ea));
  if (id) await focusNode(view, id, true);
}
function createMap(tx, ea, text, items = [], parsed = /* @__PURE__ */ new Map(), note) {
  const st = tx.api.getAppState();
  const z = st.zoom?.value ?? 1;
  const visible = { x: -st.scrollX, y: -st.scrollY, w: st.width / z, h: st.height / z };
  const obstacles = tx.live().filter((e) => !e.customData?.[HIDDEN_KEY]).map(boundsOf);
  const c = findFreeSpot(visible, obstacles, NEW_MAP_AREA, NEW_MAP_GAP);
  const colors = colorsOf(newMapDefaults().theme);
  const id = createNode(tx, ea, {
    depth: 0,
    branch: branchColor(0, colors),
    colors,
    text,
    shown: text === void 0 ? void 0 : parsed.get(text),
    data: { root: "", parent: null, order: 0, ...newMapDefaults(), ...note ? { note } : {} },
    at: { x: c.x - 90, y: c.y - 30 },
    fontFamily: st.currentItemFontFamily,
    roughness: st.currentItemRoughness
  });
  if (items.length) {
    const found = mapOf(tx, id);
    addOutline(tx, ea, found.map, found.node, items, parsed);
  }
  layoutMap(tx, ea, id);
  return id;
}
async function addChild(view, parentId) {
  const id = run(view, (tx, ea) => {
    const found = mapOf(tx, parentId);
    if (!found) return null;
    const { map, node } = found;
    setFolded(tx, node, false);
    const colors = colorsIn(map);
    let side;
    let branch;
    if (node.depth === 0) {
      const right = node.children.filter((c) => (c.data.side ?? "R") === "R").length;
      side = right <= node.children.length - right ? "R" : "L";
      branch = branchColor(node.children.length, colors);
    } else {
      branch = branchOf(node.covers ? map.nodes.get(node.covers[0]) : node);
    }
    const order = node.children.length ? Math.max(...node.children.map((c) => c.data.order)) + 1 : 0;
    const id2 = createNode(tx, ea, {
      depth: node.depth + 1,
      branch,
      colors,
      data: { root: map.root.id, parent: node.id, order, ...side ? { side } : {} },
      at: { x: node.el.x + node.el.width + 40, y: node.el.y },
      fontFamily: node.text?.fontFamily ?? tx.api.getAppState().currentItemFontFamily,
      roughness: node.el.roughness
    });
    layoutMap(tx, ea, map.root.id);
    return id2;
  });
  if (id) await focusNode(view, id, true);
}
async function addSibling(view, nodeId, above) {
  const d = nodeData(view.excalidrawAPI?.getSceneElements().find((e) => e.id === nodeId));
  if (!d) return;
  if (d.parent === null) return addChild(view, nodeId);
  const id = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found?.node.parent || found.node.covers) return null;
    const { map, node } = found;
    const parent = node.parent;
    const { line, reversed } = orderLine(node);
    const after = above === reversed;
    const i = line.indexOf(node);
    const neighbour = after ? line[i + 1] : line[i - 1];
    const order = neighbour ? (node.data.order + neighbour.data.order) / 2 : node.data.order + (after ? 1 : -1);
    const colors = colorsIn(map);
    const id2 = createNode(tx, ea, {
      depth: node.depth,
      branch: node.depth === 1 ? branchColor(parent.children.length, colors) : branchOf(node),
      colors,
      data: { root: map.root.id, parent: parent.id, order, ...node.depth === 1 ? { side: node.data.side ?? node.side } : {} },
      at: { x: node.el.x, y: node.el.y + node.el.height + 10 },
      fontFamily: node.text?.fontFamily ?? tx.api.getAppState().currentItemFontFamily,
      roughness: node.el.roughness
    });
    for (const s of parent.summaries) {
      if (!s.covers.includes(node.id)) continue;
      tx.patch(s.node.id, { customData: { ...s.node.el.customData, [KEY]: { ...s.node.data, summary: [...s.covers, id2] } } });
    }
    for (const b of parent.boundaries) {
      if (!b.covers.includes(node.id)) continue;
      tx.patch(b.id, { customData: { ...b.el.customData, [KEY]: { ...boundaryData(b.el), topics: [...b.covers, id2] } } });
    }
    layoutMap(tx, ea, map.root.id);
    return id2;
  });
  if (id) await focusNode(view, id, true);
}
function deleteSubtree(tx, map, node) {
  for (const x of subtree(node)) {
    tx.delete(x.id);
    if (x.text) tx.delete(x.text.id);
    const edge = map.edges.get(x.id);
    if (edge) removeEdge(tx, edge);
    const brace = map.braces.get(x.id);
    if (brace) tx.delete(brace.id);
    for (const b of x.boundaries) deleteBoundaryEls(tx, b);
    const badge = map.badges.get(x.id);
    if (badge) deleteWithText(tx, badge.el);
    const callout = map.callouts.get(x.id);
    if (callout) deleteCalloutEls(tx, callout);
    for (const b of x.el.boundElements ?? []) {
      const a = tx.get(b.id);
      if (b.type !== "arrow" || !a || a.isDeleted || edgeData(a)) continue;
      if (relationData(a)) {
        deleteWithText(tx, a);
        continue;
      }
      const p = {};
      if (a.startBinding?.elementId === x.id) p.startBinding = null;
      if (a.endBinding?.elementId === x.id) p.endBinding = null;
      tx.patch(a.id, p);
    }
  }
}
function isLoneCentral(view, nodeId) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  return nodeData(els.find((e) => e.id === nodeId))?.parent === null && buildMap(els, nodeId)?.nodes.size === 1;
}
function deleteNode(view, nodeId, allowRoot) {
  return deleteNodes(view, [nodeId], allowRoot);
}
async function deleteNodes(view, nodeIds, allowRoot) {
  const next = run(view, (tx, ea) => {
    let next2 = null;
    const alone = new Set(nodeIds.filter((id) => mapOf(tx, id)?.map.nodes.size === 1));
    for (const id of nodeIds) {
      const found = mapOf(tx, id);
      if (found) next2 = removeTopic(tx, ea, found.map, found.node, allowRoot || alone.has(id)) ?? next2;
    }
    return next2 && !tx.get(next2)?.isDeleted ? next2 : null;
  });
  if (next) await focusNode(view, next, false);
}
function removeTopic(tx, ea, map, node, allowRoot) {
  if (!node.parent) {
    if (!allowRoot) {
      new import_obsidian.Notice("Deleting the central topic is disabled. Enable it in the plugin settings.");
      return null;
    }
    deleteSubtree(tx, map, node);
    for (const e of map.strayEdges) removeEdge(tx, e);
    for (const e of map.strayBraces) tx.delete(e.id);
    for (const e of map.strayBoundaries) deleteWithText(tx, e);
    for (const e of map.strayBadges) deleteWithText(tx, e);
    for (const e of map.strayCallouts) deleteWithText(tx, e);
    tx.api.updateScene({ appState: { selectedElementIds: {} }, captureUpdate: "NEVER" });
    return null;
  }
  const parent = node.parent;
  let next;
  if (node.covers) {
    next = map.nodes.get(node.covers[0]);
  } else {
    const sibs = parent.children.filter((c) => c.side === node.side);
    const i = sibs.indexOf(node);
    next = sibs[i + 1] ?? sibs[i - 1] ?? parent;
  }
  const gone = new Set(subtree(node).map((x) => x.id));
  deleteSubtree(tx, map, node);
  for (const s of parent.summaries)
    if (s.node !== node && s.covers.every((id) => gone.has(id))) deleteSubtree(tx, map, s.node);
  for (const b of parent.boundaries) if (b.covers.every((id) => gone.has(id))) deleteBoundaryEls(tx, b);
  layoutMap(tx, ea, map.root.id);
  return next.id;
}
async function moveNode(view, nodeId, up) {
  const moved2 = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found?.node.parent || found.node.covers || !moveRun(tx, [found.node], up)) return false;
    layoutMap(tx, ea, found.map.root.id);
    return true;
  });
  if (moved2) await focusNode(view, nodeId, false);
}
async function moveBoundary(view, boundaryId, up) {
  const moved2 = run(view, (tx, ea) => {
    const root = rootIdOf(tx.get(boundaryId));
    const map = root ? buildMap(tx.live(), root) : null;
    const b = map?.boundaries.get(boundaryId);
    if (!map || !b || !moveRun(tx, b.covers.map((id) => map.nodes.get(id)), up)) return false;
    layoutMap(tx, ea, map.root.id);
    return true;
  });
  if (moved2) await focusNode(view, boundaryId, false);
}
function moveRun(tx, run2, up) {
  const p = run2[0].parent;
  const ids = new Set(run2.map((n) => n.id));
  const sibs = p.children.filter((c) => c.side === run2[0].side);
  const ranges = rangesOf(p).filter((r) => sibs.some((c) => c.id === r.covers[0]));
  const front = (covers) => covers[up ? 0 : covers.length - 1];
  const back = (covers) => covers[up ? covers.length - 1 : 0];
  const lead = front(run2.map((n) => n.id));
  const around = ranges.filter((r) => r.covers.length > ids.size && [...ids].every((id) => r.covers.includes(id)));
  if (around.some((r) => front(r.covers) === lead)) return false;
  const other = sibs[sibs.findIndex((c) => c.id === lead) + (up ? -1 : 1)];
  if (!other) return false;
  const blocks = ranges.filter((r) => !r.covers.some((id) => ids.has(id)) && back(r.covers) === other.id);
  const widest = blocks.reduce((a, b) => !a || b.covers.length > a.covers.length ? b : a, null);
  const past = widest ? front(widest.covers) : other.id;
  for (const r of around) if (![...ids].every((id) => lists(r, id))) relist(tx, r, r.covers);
  const rest = sibs.filter((c) => !ids.has(c.id));
  const k = rest.findIndex((c) => c.id === past);
  rest.splice(up ? k : k + 1, 0, ...run2);
  place(tx, run2, rest);
  return true;
}
function areSiblingTopics(view, nodes) {
  const ds = nodes.map(nodeData);
  const first = ds[0];
  if (!first || ds.some((d) => !d || d.parent === null || d.summary)) return false;
  if (!ds.every((d) => d.root === first.root && d.parent === first.parent)) return false;
  if (first.parent !== first.root || nodes.length === 1) return true;
  const map = buildMap(view.excalidrawAPI?.getSceneElements() ?? [], first.root);
  const sides = nodes.map((n) => map?.nodes.get(n.id)?.side);
  return !!sides[0] && sides.every((s) => s === sides[0]);
}
async function addSummary(view, nodeIds) {
  const id = run(view, (tx, ea) => {
    const found = nodeIds.length ? mapOf(tx, nodeIds[0]) : null;
    if (!found) return null;
    const { map, node: first } = found;
    const parent = first.parent;
    const nodes = nodeIds.map((id3) => map.nodes.get(id3));
    if (!parent || nodes.some((n) => !n || n.parent !== parent || n.covers || n.side !== first.side)) {
      new import_obsidian.Notice("Select one or more sibling topics to summarize.");
      return null;
    }
    const sibs = parent.children.filter((c) => c.side === first.side);
    const idx = nodes.map((n) => sibs.indexOf(n));
    const covers = sibs.slice(Math.min(...idx), Math.max(...idx) + 1).map((c) => c.id);
    if (parent.summaries.some((s) => s.covers.some((c) => covers.includes(c)))) {
      new import_obsidian.Notice("Some of these topics already have a summary.");
      return null;
    }
    const top = map.nodes.get(covers[0]);
    const colors = colorsIn(map);
    const id2 = createNode(tx, ea, {
      depth: top.depth,
      branch: branchOf(top),
      colors,
      style: summaryStyle(colors),
      text: SUMMARY_TEXT,
      data: { root: map.root.id, parent: parent.id, order: 0, summary: covers, ...top.depth === 1 ? { side: top.side } : {} },
      at: { x: top.el.x + top.el.width + 40, y: top.el.y },
      fontFamily: top.text?.fontFamily ?? tx.api.getAppState().currentItemFontFamily,
      roughness: top.el.roughness
    });
    layoutMap(tx, ea, map.root.id);
    return id2;
  });
  if (id) await focusNode(view, id, true);
}
async function addBoundary(view, nodeIds) {
  const title = run(view, (tx, ea) => {
    const found = nodeIds.length ? mapOf(tx, nodeIds[0]) : null;
    if (!found) return null;
    const { map, node: first } = found;
    const parent = first.parent;
    const nodes = nodeIds.map((id) => map.nodes.get(id));
    if (!parent || nodes.some((n) => !n || n.parent !== parent || n.covers || n.side !== first.side)) {
      new import_obsidian.Notice("Select one or more sibling topics to put a boundary around.");
      return null;
    }
    const sibs = parent.children.filter((c) => c.side === first.side);
    const idx = nodes.map((n) => sibs.indexOf(n));
    const covered = sibs.slice(Math.min(...idx), Math.max(...idx) + 1);
    const ids = covered.map((c) => c.id);
    for (const b of parent.boundaries) {
      const inside = b.covers.every((id) => ids.includes(id));
      const around = ids.every((id) => b.covers.includes(id));
      if (inside && around) return void new import_obsidian.Notice("These topics already have a boundary.");
      if (!inside && !around && b.covers.some((id) => ids.includes(id)))
        return void new import_obsidian.Notice("A boundary can't partly overlap another one.");
    }
    const enclosed = new Set(covered.flatMap((c) => subtree(c).map((n) => n.id)));
    const below = [
      ...[...map.nodes.values()].flatMap((n) => [n.el, n.text]),
      ...map.edges.values(),
      ...map.braces.values(),
      ...[...map.boundaries.values()].filter((b) => b.covers.every((id) => enclosed.has(id))).flatMap((b) => [b.el, b.title])
    ];
    const indexes = below.map((el) => el ? tx.indexOf(el.id) : -1).filter((i) => i >= 0);
    const els = createBoundary(ea, map.root.id, parent.id, ids, covered[0], colorsIn(map));
    if (indexes.length) tx.insert(els, Math.min(...indexes));
    else els.forEach((el) => tx.add(el));
    layoutMap(tx, ea, map.root.id);
    return els[1].id;
  });
  if (title) await focusNode(view, title, true);
}
async function deleteBoundary(view, boundaryId) {
  const next = run(view, (tx, ea) => {
    const root = rootIdOf(tx.get(boundaryId));
    const b = root ? buildMap(tx.live(), root)?.boundaries.get(boundaryId) : void 0;
    if (!root || !b) return null;
    deleteBoundaryEls(tx, b);
    layoutMap(tx, ea, root);
    return b.covers[0];
  });
  if (next) await focusNode(view, next, false);
}
async function editBoundaryTitle(view, boundaryId) {
  const title = view.excalidrawAPI?.getSceneElements().find((e) => titleData(e)?.boundary === boundaryId);
  if (!title) return;
  select(view, title.id);
  await nextFrame();
  await startEditing(view, true);
}
async function editNode(view, nodeId) {
  select(view, nodeId);
  await nextFrame();
  await startEditing(view, true);
}
async function addCallout(view, nodeId) {
  const id = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found) return null;
    const { map, node } = found;
    if (node.covers) {
      new import_obsidian.Notice("A summary can't have a callout.");
      return null;
    }
    const existing = map.callouts.get(node.id);
    if (existing) return existing.el.id;
    const { bubble } = attachCallout(tx, ea, map.root.id, node.id, CALLOUT_TEXT, colorsIn(map));
    layoutMap(tx, ea, map.root.id);
    return bubble.id;
  });
  if (id) await focusNode(view, id, true);
}
function attachCallout(tx, ea, rootId, nodeId, text, colors) {
  const topic = tx.get(nodeId);
  const tid = boundTextId(topic);
  const [bubble, label] = createCallout(ea, rootId, nodeId, topic, tid && tx.get(tid)?.fontFamily || 1, text, colors);
  const tail = createTail(ea, rootId, bubble.id, topic.roughness, colors, bubble.groupIds);
  for (const el of [tail, bubble, label]) tx.add(el);
  return { bubble, label, tail };
}
async function editCallout(view, calloutId) {
  select(view, calloutId);
  await nextFrame();
  await startEditing(view, true);
}
async function deleteCallout(view, calloutId) {
  const node = run(view, (tx, ea) => {
    const d = calloutData(tx.get(calloutId));
    const c = d ? buildMap(tx.live(), d.root)?.callouts.get(d.node) : void 0;
    if (!d || !c) return null;
    deleteCalloutEls(tx, c);
    layoutMap(tx, ea, d.root);
    return d.node;
  });
  if (node) await focusNode(view, node, false);
}
function isEmptyCallout(view, calloutId) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const el = els.find((e) => e.id === calloutId);
  if (!calloutData(el)) return false;
  const tid = boundTextId(el);
  return !textOf(els.find((e) => e.id === tid) ?? null).trim();
}
function canAddCallout(view, nodeId) {
  return !nodeData(view.excalidrawAPI?.getSceneElements().find((e) => e.id === nodeId))?.summary;
}
function followCallouts(view) {
  const api = view.excalidrawAPI;
  if (!api) return;
  const els = api.getSceneElements();
  if (!els.some((e) => calloutData(e))) return;
  const sel = api.getAppState().selectedElementIds ?? {};
  const byId = new Map(els.map((e) => [e.id, e]));
  const tails = new Map(els.flatMap((e) => {
    const d = tailData(e);
    return d ? [[d.callout, e]] : [];
  }));
  const tx = new SceneTx(view);
  for (const el of els) {
    const d = calloutData(el);
    const topic = d ? byId.get(d.node) : void 0;
    if (!d || !topic || topic.isDeleted || el.customData?.[HIDDEN_KEY]) continue;
    const tid = boundTextId(el);
    if (sel[el.id] || tid && sel[tid]) continue;
    const side = sideAt(topic, byId);
    const bubble = calloutBox(boxOf(topic), { w: el.width, h: el.height }, side);
    if (misplaced(el, topic, side)) {
      tx.patch(el.id, { x: bubble.x, y: bubble.y });
      const text = tid ? byId.get(tid) : void 0;
      if (text) tx.patch(text.id, { x: text.x + bubble.x - el.x, y: text.y + bubble.y - el.y });
    }
    const tail = tails.get(el.id);
    if (tail) placeTail(tx, tail, bubble, boxOf(topic));
  }
  tx.commit("NEVER");
}
var marksCache = /* @__PURE__ */ new WeakMap();
function noteMarks(view, writing) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const cache = marksCache.get(els) ?? /* @__PURE__ */ new Map();
  marksCache.set(els, cache);
  const cached = cache.get(writing ?? "");
  if (cached) return cached;
  const roots = /* @__PURE__ */ new Set();
  for (const e of els) {
    const d = !e.isDeleted ? nodeData(e) : null;
    if (d && (d.note || e.id === writing)) roots.add(d.root);
  }
  const marks = [];
  for (const r of roots) {
    const map = buildMap(els, r);
    if (!map) continue;
    for (const n of map.nodes.values()) {
      if (!n.data.note && n.id !== writing || isHidden(n) || n.el.customData?.[HIDDEN_KEY]) continue;
      marks.push({ id: n.id, note: n.data.note ?? "", box: boxOf(n.el), left: n.side === "L" });
    }
  }
  cache.set(writing ?? "", marks);
  return marks;
}
function noteOf(view, nodeId) {
  return nodeData(view.excalidrawAPI?.getSceneElements().find((e) => e.id === nodeId))?.note ?? "";
}
function setNote(view, nodeId, note) {
  if (!view.excalidrawAPI) return;
  const tx = new SceneTx(view);
  const el = tx.get(nodeId);
  const d = nodeData(el);
  if (!el || !d) return;
  const next = note.replace(/\s+$/, "");
  const { note: old, ...rest } = d;
  if ((old ?? "") === next) return;
  tx.patch(nodeId, { customData: { ...el.customData, [KEY]: next.trim() ? { ...rest, note: next } : rest } });
  tx.commit();
}
var plainLook = (st) => ({ backgroundColor: st.backgroundColor, textColor: st.textColor, strokeWidth: st.strokeWidth });
function setHighlight(tx, id, look) {
  const el = tx.get(id);
  const { highlight: _, ...rest } = nodeData(el);
  patchChanged(tx, el, { customData: { ...el.customData, [KEY]: look ? { ...rest, highlight: look } : rest } });
}
function highlightState(view, nodeIds) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const ds = nodeIds.map((id) => nodeData(els.find((e) => e.id === id))).filter((d) => !!d && d.parent !== null);
  return { highlightable: ds.length > 0, highlighted: ds.length > 0 && ds.every((d) => !!d.highlight) };
}
function toggleHighlight(view, nodeIds) {
  run(view, (tx) => {
    const found = nodeIds.map((id) => mapOf(tx, id)).filter((f) => !!f?.node.parent);
    const on = found.some((f) => !f.node.data.highlight);
    for (const { map, node: n } of found) {
      if (on === !!n.data.highlight) continue;
      const colors = colorsIn(map);
      const plain = n.data.highlight ?? { backgroundColor: n.el.backgroundColor, textColor: n.text?.strokeColor ?? colors.topicText, strokeWidth: n.el.strokeWidth ?? 1 };
      setHighlight(tx, n.id, on ? plain : null);
      const look = on ? highlightStyle(plain, colors) : plain;
      tx.patch(n.id, { backgroundColor: look.backgroundColor, fillStyle: "solid", strokeWidth: look.strokeWidth });
      if (n.text) tx.patch(n.text.id, { strokeColor: look.textColor });
    }
  });
}
var HALO_KEY = "mindmapHalo";
var HALO_PAD = 8;
var HALO_OPACITY = 25;
function syncHalos(tx, ea) {
  const live = tx.live();
  const halos = /* @__PURE__ */ new Map();
  for (const el of live) {
    const d = el.customData?.[HALO_KEY];
    if (!d) continue;
    if (halos.has(d.node)) tx.delete(el.id);
    else halos.set(d.node, el);
  }
  for (const topic of live) {
    const d = nodeData(topic);
    if (!d?.highlight) continue;
    const halo = halos.get(topic.id);
    halos.delete(topic.id);
    const box = { x: topic.x - HALO_PAD, y: topic.y - HALO_PAD, width: topic.width + 2 * HALO_PAD, height: topic.height + 2 * HALO_PAD };
    const color = colorsOf(themeIn(nodeData(tx.get(d.root)))).highlight.fill;
    const opacity = topic.customData?.[HIDDEN_KEY] ? 0 : HALO_OPACITY;
    if (halo) {
      patchChanged(tx, halo, { ...box, strokeColor: color, backgroundColor: color, opacity });
      continue;
    }
    ea.clear();
    Object.assign(ea.style, {
      strokeColor: color,
      backgroundColor: color,
      fillStyle: "solid",
      strokeWidth: 1,
      strokeStyle: "solid",
      roughness: 0,
      roundness: { type: 3 },
      opacity,
      angle: 0
    });
    const el = ea.getElement(ea.addRect(box.x, box.y, box.width, box.height));
    el.locked = true;
    el.customData = { [HALO_KEY]: { node: topic.id } };
    ea.clear();
    tx.addBehind(el, topic.id);
  }
  for (const h of halos.values()) tx.delete(h.id);
}
function followHalos(view) {
  const api = view.excalidrawAPI;
  if (!api?.getSceneElements().some((e) => nodeData(e)?.highlight || e.customData?.[HALO_KEY])) return;
  const ea = getEA(view);
  if (!ea) return;
  try {
    const tx = new SceneTx(view);
    syncHalos(tx, ea);
    tx.commit("NEVER");
  } finally {
    ea.destroy?.();
  }
}
function navigate(view, nodeId, dir) {
  const api = view.excalidrawAPI;
  if (!api) return;
  const els = api.getSceneElements();
  const d = nodeData(els.find((e) => e.id === nodeId));
  const map = d ? buildMap(els, d.root) : null;
  const n = map?.nodes.get(nodeId);
  if (!map || !n) return;
  const cy = (m) => m.el.y + m.el.height / 2;
  const closest = (cands) => cands.reduce((best, c) => !best || Math.abs(cy(c) - cy(n)) < Math.abs(cy(best) - cy(n)) ? c : best, void 0);
  let target;
  if (dir === "left" || dir === "right") {
    const side = dir === "right" ? "R" : "L";
    if (n.depth === 0 || n.side === side) {
      const summaries = n.parent?.summaries.filter((s) => s.covers.includes(n.id)).map((s) => s.node) ?? [];
      target = closest((n.folded ? [] : n.children).filter((c) => c.side === side)) ?? closest(summaries);
    } else {
      target = n.covers ? closest(n.covers.map((id) => map.nodes.get(id))) : n.parent;
    }
  } else if (n.depth > 0) {
    const up = dir === "up";
    const peers = [...map.nodes.values()].filter(
      (m) => m !== n && m.depth === n.depth && m.side === n.side && !m.covers === !n.covers && !isHidden(m)
    );
    target = closest(peers.filter((m) => up ? cy(m) < cy(n) - 1 : cy(m) > cy(n) + 1));
  }
  if (target) select(view, target.id);
}
function setFolded(tx, n, folded) {
  if (!!n.data.folded === folded) return;
  const { folded: _, ...rest } = n.data;
  tx.patch(n.id, { customData: { ...n.el.customData, [KEY]: folded ? { ...rest, folded } : rest } });
}
var canFold = (n) => !!n.parent && (n.children.length > 0 || n.summaries.length > 0);
var topics = (n) => [...n.children, ...n.summaries.map((s) => s.node)];
var foldable = (n) => n.parent ? canFold(n) : topics(n).some(canFold);
var collapsed = (n) => n.parent ? !!n.folded : topics(n).filter(canFold).every((c) => c.folded);
function topicState(view, nodeId) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const d = nodeData(els.find((e) => e.id === nodeId));
  const n = d ? buildMap(els, d.root)?.nodes.get(nodeId) : void 0;
  if (!n) return { foldable: false, collapsed: false, promote: false, demote: false };
  const f = foldable(n);
  return { foldable: f, collapsed: f && collapsed(n), promote: canPromote(n), demote: canDemote(n) };
}
function foldSubtree(tx, ea, map, node, folded) {
  for (const n of subtree(node)) setFolded(tx, n, folded && canFold(n));
  layoutMap(tx, ea, map.root.id);
}
async function toggleFold(view, nodeId) {
  const done = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found || !foldable(found.node)) return false;
    foldSubtree(tx, ea, found.map, found.node, !collapsed(found.node));
    return true;
  });
  if (done) await focusNode(view, nodeId, false);
}
async function unfold(view, nodeId) {
  run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (found) foldSubtree(tx, ea, found.map, found.node, false);
  });
  await focusNode(view, nodeId, false);
}
function siblingAbove(n) {
  const sibs = n.parent.children.filter((c) => c.side === n.side);
  return sibs[sibs.indexOf(n) - 1];
}
var canPromote = (n) => !n.covers && !!n.parent?.parent;
var canDemote = (n) => !n.covers && !!n.parent && !!siblingAbove(n);
function leaveRanges(tx, map, node) {
  const p = node.parent;
  for (const s of p.summaries) if (s.covers.length === 1 && s.covers[0] === node.id) deleteSubtree(tx, map, s.node);
  for (const b of p.boundaries) if (b.covers.length === 1 && b.covers[0] === node.id) deleteBoundaryEls(tx, b);
}
function reparent(tx, node, parent, order, side) {
  const el = tx.get(node.id);
  const { side: _, ox, oy, lx, ly, ...rest } = nodeData(el);
  tx.patch(node.id, { customData: { ...el.customData, [KEY]: { ...rest, parent: parent.id, order, ...side ? { side } : {} } } });
}
function restyle(tx, map, node, depth, branch, colors) {
  const level = (d) => Math.min(d, 2);
  const look = (x, d) => {
    const plain = styleFor(d, branch, colors);
    const st = x.data.highlight ? highlightStyle(plain, colors) : plain;
    tx.patch(x.id, { strokeColor: st.borderColor, backgroundColor: st.backgroundColor, strokeWidth: st.strokeWidth });
    if (x.text) tx.patch(x.text.id, { fontSize: st.fontSize, strokeColor: st.textColor });
    if (x.data.highlight) setHighlight(tx, x.id, plainLook(plain));
  };
  look(node, depth);
  for (const x of subtree(node)) {
    if (x === node) continue;
    const d = x.depth + depth - node.depth;
    const relevel = level(d) !== level(x.depth);
    if (relevel && !x.data.summary) look(x, d);
    else if (!x.data.summary) tx.patch(x.id, { strokeColor: branch.stroke });
    const edge = map.edges.get(x.id);
    if (edge) tx.patch(edge.id, { strokeColor: branch.stroke, ...relevel ? { strokeWidth: d === 1 ? 2 : 1.5 } : {} });
  }
}
async function promote(view, nodeId) {
  const done = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found || !canPromote(found.node)) return false;
    const { map, node } = found;
    const parent = node.parent;
    const target = parent.parent;
    const anchor = parent.covers ? map.nodes.get(parent.covers[parent.covers.length - 1]) : parent;
    const { line, reversed } = orderLine(anchor);
    const i = line.indexOf(anchor);
    const next = reversed ? line[i - 1] : line[i + 1];
    const order = next ? (anchor.data.order + next.data.order) / 2 : anchor.data.order + (reversed ? -1 : 1);
    leaveRanges(tx, map, node);
    if (target === map.root) {
      const colors = colorsIn(map);
      reparent(tx, node, target, order, anchor.data.side ?? anchor.side);
      restyle(tx, map, node, 1, branchColor(target.children.length, colors), colors);
    } else {
      reparent(tx, node, target, order);
    }
    for (const r of rangesOf(target)) if (r.covers.includes(anchor.id) && !("node" in r && r.node === parent)) relist(tx, r, [...r.covers, node.id]);
    layoutMap(tx, ea, map.root.id);
    return true;
  });
  if (done) await focusNode(view, nodeId, false);
}
async function demote(view, nodeId) {
  const done = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found || !canDemote(found.node)) return false;
    const { map, node } = found;
    const target = siblingAbove(node);
    const order = target.children.length ? Math.max(...target.children.map((c) => c.data.order)) + 1 : 0;
    leaveRanges(tx, map, node);
    setFolded(tx, target, false);
    reparent(tx, node, target, order);
    if (node.depth === 1) restyle(tx, map, node, 2, branchOf(target), colorsIn(map));
    layoutMap(tx, ea, map.root.id);
    return true;
  });
  if (done) await focusNode(view, nodeId, false);
}
function changeLevel(view, nodeId, dir) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const d = nodeData(els.find((e) => e.id === nodeId));
  const side = d ? buildMap(els, d.root)?.nodes.get(nodeId)?.side : null;
  if (!side) return;
  return side === "R" === (dir === "right") ? demote(view, nodeId) : promote(view, nodeId);
}
var LOOK = ["strokeColor", "backgroundColor", "fillStyle", "strokeWidth", "strokeStyle", "roughness", "roundness"];
var TEXT_LOOK = ["strokeColor", "fontSize", "fontFamily", "textAlign", "verticalAlign"];
var lookOf = (el, keys) => {
  const from = el;
  return Object.fromEntries(keys.filter((k) => k in from).map((k) => [k, from[k]]));
};
function copyBranch(tx, ea, map, n, parentId, data, at) {
  const ids = /* @__PURE__ */ new Map();
  let root = parentId === null ? "" : map.root.id;
  const colors = colorsIn(map);
  for (const x of subtree(n)) {
    const top = x === n;
    const { self: _, lx, ly, ox, oy, ...rest } = x.data;
    const id = createNode(tx, ea, {
      depth: x.depth,
      branch: branchOf(x),
      colors,
      text: topicText(x),
      shown: x.text?.originalText,
      data: {
        ...rest,
        root,
        parent: top ? parentId : ids.get(x.parent.id),
        ...top ? data : { ox, oy },
        // under the copy, topics keep their manual moves
        ...x.data.summary ? { summary: x.data.summary.flatMap((s) => ids.get(s) ?? []) } : {}
      },
      at,
      fontFamily: x.text?.fontFamily ?? 1,
      roughness: x.el.roughness
    });
    ids.set(x.id, id);
    root || (root = id);
    tx.patch(id, lookOf(x.el, LOOK));
    const tid = boundTextId(tx.get(id));
    if (tid && x.text) tx.patch(tid, lookOf(x.text, TEXT_LOOK));
    const c = map.callouts.get(x.id);
    if (c) {
      const copy = attachCallout(tx, ea, root, id, calloutText(c), colors);
      tx.patch(copy.bubble.id, lookOf(c.el, LOOK));
      if (c.text) tx.patch(copy.label.id, { ...lookOf(c.text, TEXT_LOOK), ...shownText(c.text.originalText ?? calloutText(c), calloutText(c)) });
      if (c.tail) tx.patch(copy.tail.id, lookOf(c.tail, LOOK));
    }
  }
  for (const b of map.boundaries.values()) {
    const parent = ids.get(b.parent.id);
    const topics2 = boundaryData(b.el).topics.flatMap((id) => ids.get(id) ?? []);
    if (!parent || !topics2.length) continue;
    const els = createBoundary(ea, root, parent, topics2, map.nodes.get(b.covers[0]), colors);
    Object.assign(els[0], lookOf(b.el, LOOK));
    if (b.title) Object.assign(els[1], lookOf(b.title, LOOK));
    const title = b.titleText?.rawText ?? b.titleText?.originalText ?? b.titleText?.text;
    if (b.titleText && title !== void 0) Object.assign(els[2], { ...lookOf(b.titleText, TEXT_LOOK), ...shownText(b.titleText.originalText ?? title, title), rawText: title });
    tx.insert(els, tx.indexOf(b.id));
  }
  return ids.get(n.id);
}
function duplicate(tx, ea, nodeIds) {
  const copies = [];
  const found = nodeIds.map((id) => mapOf(tx, id)).filter((f) => !!f && !f.node.covers);
  const tops = found.filter((f) => !found.some((o) => o !== f && o.map.root.id === f.map.root.id && o.node !== f.node && subtree(o.node).includes(f.node)));
  for (const { node: original } of tops) {
    const { map, node } = mapOf(tx, original.id);
    if (!node.parent) {
      const boxes = [...map.nodes.values()].filter((x) => !isHidden(x)).map((x) => boxOf(x.el));
      const left = Math.min(...boxes.map((b) => b.x));
      const right = Math.max(...boxes.map((b) => b.x + b.w));
      const id2 = copyBranch(tx, ea, map, node, null, {}, { x: node.el.x + right - left + 2 * NEW_MAP_GAP, y: node.el.y });
      layoutMap(tx, ea, id2);
      copies.push(id2);
      continue;
    }
    const parent = node.parent;
    const { line, reversed } = orderLine(node);
    const i = line.indexOf(node);
    const below = reversed ? line[i - 1] : line[i + 1];
    const order = below ? (node.data.order + below.data.order) / 2 : node.data.order + (reversed ? -1 : 1);
    const side = node.depth === 1 ? { side: node.data.side ?? node.side } : {};
    const id = copyBranch(tx, ea, map, node, parent.id, { order, ...side }, { x: node.el.x, y: node.el.y + node.el.height + 10 });
    for (const r of rangesOf(parent)) if (r.covers.includes(node.id)) relist(tx, r, [...r.covers, id]);
    layoutMap(tx, ea, map.root.id);
    copies.push(id);
  }
  return copies;
}
async function duplicateNodes(view, nodeIds) {
  const copies = run(view, (tx, ea2) => duplicate(tx, ea2, nodeIds)) ?? [];
  if (!copies.length) return;
  await nextFrame();
  if (copies.length === 1) return select(view, copies[0]);
  const ea = getEA(view);
  ea?.selectElementsInView(copies);
  ea?.destroy?.();
}
var textOf = (t) => t?.rawText ?? t?.originalText ?? t?.text ?? "";
var topicText = (n) => textOf(n.text);
var calloutText = (c) => textOf(c.text);
var ordered = (n) => n.parent ? n.children : structureOf(n) === "balanced" ? [...n.children].sort(byOrder) : [...n.children.filter((c) => c.side !== "L"), ...n.children.filter((c) => c.side === "L")];
var outlineOf = (n) => ({ text: topicText(n), ...n.data.note ? { note: n.data.note } : {}, children: ordered(n).map(outlineOf) });
function outlineMarkdown(view, nodeIds) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const ids = new Set(nodeIds);
  const roots = new Set(nodeIds.map((id) => nodeData(els.find((e) => e.id === id))?.root).filter((r) => !!r));
  const items = [];
  for (const r of roots) {
    const map = buildMap(els, r);
    if (!map) continue;
    const walk = (n) => {
      if (ids.has(n.id)) return void items.push(outlineOf(n));
      ordered(n).forEach(walk);
      n.summaries.forEach((s) => walk(s.node));
    };
    walk(map.root);
  }
  return items.length ? toMarkdown(items) : null;
}
function addOutline(tx, ea, map, node, items, parsed) {
  const fontFamily = node.text?.fontFamily ?? tx.api.getAppState().currentItemFontFamily;
  const at = { x: node.el.x + node.el.width + 40, y: node.el.y };
  let right = node.children.filter((c) => (c.data.side ?? "R") === "R").length;
  let count = node.children.length;
  const colors = colorsIn(map);
  const inherited = node.parent ? branchOf(node.covers ? map.nodes.get(node.covers[0]) : node) : null;
  const add = (parent, depth, branch, it, order, side) => {
    const data = { root: map.root.id, parent, order, ...side ? { side } : {}, ...it.note ? { note: it.note } : {} };
    const id = createNode(tx, ea, { depth, branch, colors, text: it.text, shown: parsed.get(it.text), data, at, fontFamily, roughness: node.el.roughness });
    it.children.forEach((c, i) => add(id, depth + 1, branch, c, i));
    return id;
  };
  const first = node.children.length ? Math.max(...node.children.map((c) => c.data.order)) + 1 : 0;
  return items.map((it, i) => {
    if (inherited) return add(node.id, node.depth + 1, inherited, it, first + i);
    const side = right <= count - right ? "R" : "L";
    if (side === "R") right++;
    return add(node.id, 1, branchColor(count++, colors), it, first + i, side);
  });
}
async function pasteOutline(view, nodeId, md) {
  const items = parseOutline(md);
  if (!items.length) return false;
  const parsed = await parsedTexts(view, outlineTexts(items));
  const first = run(view, (tx, ea) => {
    const found = mapOf(tx, nodeId);
    if (!found) return null;
    setFolded(tx, found.node, false);
    const ids = addOutline(tx, ea, found.map, found.node, items, parsed);
    layoutMap(tx, ea, found.map.root.id);
    return ids[0];
  });
  if (first) await focusNode(view, first, false);
  return true;
}
async function newMapFromOutline(view, md) {
  const items = parseOutline(md);
  if (!items.length) return false;
  const single = items.length === 1;
  const parsed = await parsedTexts(view, outlineTexts(items));
  const id = run(view, (tx, ea) => createMap(tx, ea, single ? items[0].text : void 0, single ? items[0].children : items, parsed, single ? items[0].note : void 0));
  if (id) await focusNode(view, id, false);
  return true;
}
function rootsIn(els) {
  return els.filter((e) => !e.isDeleted && nodeData(e)?.parent === null).map((e) => e.id);
}
function relayout(view, nodeId) {
  run(view, (tx, ea) => {
    const r = nodeId ? rootIdOf(tx.get(nodeId)) : null;
    for (const root of r ? [r] : rootsIn(tx.live())) layoutMap(tx, ea, root);
  });
}
function settledMap(tx, ea, rootId) {
  return layoutMap(tx, ea, rootId) && buildMap(tx.live(), rootId);
}
function resetLayout(view, nodeId) {
  run(view, (tx, ea) => {
    const r = nodeId ? rootIdOf(tx.get(nodeId)) : null;
    if (nodeId && !r) return;
    for (const root of r ? [r] : rootsIn(tx.live())) {
      const map = settledMap(tx, ea, root);
      const node = map && (nodeId ? map.nodes.get(nodeId) : map.root);
      if (!node) continue;
      dropOffsets(tx, subtree(node));
      layoutMap(tx, ea, root);
    }
  });
}
function setStructure(view, nodeId, structure) {
  run(view, (tx, ea) => {
    const r = rootIdOf(tx.get(nodeId));
    const settled = r ? settledMap(tx, ea, r) : null;
    if (!r || !settled) return;
    dropOffsets(tx, [...settled.nodes.values()]);
    const map = buildMap(tx.live(), r);
    const right = map.root.children.filter((c) => c.side === "R");
    const left = map.root.children.filter((c) => c.side === "L");
    renumber(tx, structure === "balanced" ? [...right, ...left.reverse()] : [...right, ...left]);
    tx.patch(r, { customData: { ...map.root.el.customData, [KEY]: { ...map.root.data, structure } } });
    layoutMap(tx, ea, r);
  });
}
function onlyMap(view) {
  const roots = rootsIn(view.excalidrawAPI?.getSceneElements() ?? []);
  return roots.length === 1 ? roots[0] : null;
}
function layoutOf(view, nodeId) {
  const els = view.excalidrawAPI?.getSceneElements() ?? [];
  const root = nodeData(els.find((e) => e.id === nodeId))?.root;
  const d = root ? nodeData(els.find((e) => e.id === root)) : null;
  return d ? { structure: structureIn(d), autoAlign: autoAligned(d), theme: themeIn(d) } : null;
}
function setTheme(view, nodeId, theme) {
  run(view, (tx) => {
    const r = rootIdOf(tx.get(nodeId));
    const map = r ? buildMap(tx.live(), r) : null;
    if (!r || !map) return;
    tx.patch(r, { customData: { ...map.root.el.customData, [KEY]: { ...map.root.data, theme } } });
    restyleMap(tx, map, colorsOf(theme), false);
  });
}
function toggleAutoAlign(view, nodeId) {
  run(view, (tx, ea) => {
    const r = rootIdOf(tx.get(nodeId));
    const map = r ? settledMap(tx, ea, r) : null;
    if (!r || !map) return;
    const autoAlign = !autoAligned(map.root.data);
    if (autoAlign) dropOffsets(tx, [...map.nodes.values()]);
    const el = tx.get(r);
    tx.patch(r, { customData: { ...el.customData, [KEY]: { ...nodeData(el), autoAlign } } });
    layoutMap(tx, ea, r);
  });
}
function dropOffsets(tx, nodes) {
  for (const n of nodes) {
    const { ox, oy, lx, ly, ...rest } = n.data;
    if ([ox, oy, lx, ly].some((v) => v !== void 0)) tx.patch(n.id, { customData: { ...n.el.customData, [KEY]: rest } });
  }
}
function patchChanged(tx, el, p) {
  if (!el) return;
  const changed = Object.entries(p).filter(([k, v]) => JSON.stringify(el[k]) !== JSON.stringify(v));
  if (changed.length) tx.patch(el.id, Object.fromEntries(changed));
}
function applyNodeStyle(tx, n, st, full) {
  patchChanged(tx, n.el, {
    strokeColor: st.borderColor,
    backgroundColor: st.backgroundColor,
    ...full ? { fillStyle: "solid", strokeWidth: st.strokeWidth, strokeStyle: "solid" } : {}
  });
  patchChanged(tx, n.text, { strokeColor: st.textColor, ...full ? { fontSize: st.fontSize } : {} });
}
function resetAll(view, nodeId) {
  run(view, (tx, ea) => {
    const r = nodeId ? rootIdOf(tx.get(nodeId)) : null;
    for (const root of r ? [r] : rootsIn(tx.live())) {
      const map = settledMap(tx, ea, root);
      if (!map) continue;
      restyleMap(tx, map, colorsIn(map), true);
      dropOffsets(tx, [...map.nodes.values()]);
      layoutMap(tx, ea, root);
    }
  });
}
function restyleMap(tx, map, colors, full) {
  const branches = /* @__PURE__ */ new Map();
  [...map.root.children].sort(byOrder).forEach((c2, i) => branches.set(c2.id, branchColor(i, colors)));
  const visit = (n, branch) => {
    const st = n.depth === 0 ? styleFor(0, branch, colors) : n.covers ? summaryStyle(colors) : styleFor(n.depth, branch, colors);
    const h = n.data.highlight;
    applyNodeStyle(tx, n, h ? highlightStyle(st, colors) : st, full);
    if (h) setHighlight(tx, n.id, { ...plainLook(st), ...full ? {} : { strokeWidth: h.strokeWidth } });
    for (const c2 of n.children) visit(c2, branches.get(c2.id) ?? branch);
    for (const s of n.summaries) visit(s.node, branches.get(s.covers[0]) ?? branch);
  };
  visit(map.root, branchColor(0, colors));
  const lines = (p) => full ? p : {};
  for (const n of map.nodes.values()) {
    const edge = map.edges.get(n.id);
    const color = tx.get(n.id).strokeColor;
    patchChanged(tx, edge, {
      strokeColor: color,
      ...lines({ strokeWidth: n.depth === 1 ? 2 : 1.5, strokeStyle: "solid", startArrowhead: null, endArrowhead: connectorArrowhead() })
    });
    patchChanged(tx, map.braces.get(n.id), { strokeColor: color, ...lines({ strokeWidth: 2, strokeStyle: "solid" }) });
  }
  const r = colors.relationship;
  for (const el of tx.live()) {
    const d = relationData(el);
    if (!d || !inMap(map, d)) continue;
    patchChanged(tx, el, { strokeColor: r.line, ...lines({ strokeWidth: 1.5, strokeStyle: "dashed", startArrowhead: null, endArrowhead: "arrow" }) });
    if (full && d.bend !== RELATION_BEND) tx.patch(el.id, { customData: { ...el.customData, [KEY]: { ...d, bend: RELATION_BEND } } });
    const tid = boundTextId(el);
    patchChanged(tx, tid ? tx.get(tid) : null, { strokeColor: r.text });
  }
  const b = colors.boundary;
  for (const x of map.boundaries.values()) {
    patchChanged(tx, x.el, { strokeColor: b.line, backgroundColor: b.fill, ...lines({ fillStyle: "solid", strokeWidth: 2, strokeStyle: "dashed" }) });
    patchChanged(tx, x.title, { strokeColor: b.titleFill, backgroundColor: b.titleFill, ...lines({ fillStyle: "solid", strokeWidth: 1, strokeStyle: "solid" }) });
    patchChanged(tx, x.titleText, { strokeColor: b.title, ...lines({ fontSize: TITLE_FONT_SIZE }) });
  }
  const c = colors.callout;
  for (const x of map.callouts.values()) {
    const shape = lines({ fillStyle: "solid", strokeWidth: 1, strokeStyle: "solid" });
    patchChanged(tx, x.el, { strokeColor: c.fill, backgroundColor: c.fill, ...shape });
    patchChanged(tx, x.tail, { strokeColor: c.fill, backgroundColor: c.fill, ...shape });
    patchChanged(tx, x.text, { strokeColor: c.text, ...lines({ fontSize: CALLOUT_FONT_SIZE }) });
  }
}

// src/keys.ts
var DEFAULT_SHORTCUTS = {
  addChild: ["Tab", "Insert"],
  addSibling: ["Enter"],
  addSiblingAbove: ["Shift+Enter"],
  edit: ["F2", "Space"],
  editNote: ["Mod+Shift+N"],
  finishEditing: ["Enter"],
  remove: ["Delete", "Backspace"],
  duplicate: ["Mod+D"],
  toggleFold: ["Mod+/"],
  selectUp: ["ArrowUp"],
  selectDown: ["ArrowDown"],
  selectLeft: ["ArrowLeft"],
  selectRight: ["ArrowRight"],
  moveUp: ["Alt+ArrowUp"],
  moveDown: ["Alt+ArrowDown"],
  levelLeft: ["Alt+ArrowLeft"],
  levelRight: ["Alt+ArrowRight"]
};
var SHORTCUT_GROUPS = [
  {
    heading: "Topics",
    actions: [
      { id: "addChild", name: "Add child", desc: "While editing a topic too: commits the text and adds a child." },
      { id: "addSibling", name: "Add sibling below" },
      { id: "addSiblingAbove", name: "Add sibling above" },
      { id: "edit", name: "Edit text", desc: "Of the topic, or of the selected boundary's title or callout. The keys that add a sibling edit a boundary or callout too." },
      { id: "editNote", name: "Add or edit note", desc: "Opens the note of the topic, a sticky note next to it, for writing. While editing a topic too: commits the text first." },
      { id: "remove", name: "Delete", desc: "The selected topics with their subtopics, or the selected boundary or callout." },
      { id: "duplicate", name: "Duplicate", desc: "The selected topics with their subtopics." },
      { id: "toggleFold", name: "Collapse or expand" }
    ]
  },
  {
    heading: "Selection",
    actions: [
      { id: "selectUp", name: "Select the topic above" },
      { id: "selectDown", name: "Select the topic below" },
      { id: "selectLeft", name: "Select the topic to the left", desc: "The parent on the right side, a child on the left side." },
      { id: "selectRight", name: "Select the topic to the right", desc: "A child on the right side, the parent on the left side." }
    ]
  },
  {
    heading: "Moving",
    actions: [
      { id: "moveUp", name: "Move up among siblings", desc: "The topic, or the selected boundary with its topics." },
      { id: "moveDown", name: "Move down among siblings", desc: "The topic, or the selected boundary with its topics." },
      { id: "levelLeft", name: "Move a level to the left", desc: "Promotes the topic on the right side, demotes it on the left side." },
      { id: "levelRight", name: "Move a level to the right", desc: "Demotes the topic on the right side, promotes it on the left side." }
    ]
  },
  {
    heading: "Editing text",
    actions: [{ id: "finishEditing", name: "Finish editing", desc: "Commits the text of a topic, boundary title or callout. Keys that type a character can't be used." }]
  }
];
var KEY_ACTIONS = Object.keys(DEFAULT_SHORTCUTS);
var CONTEXTS = { finishEditing: ["editing"], addChild: ["selection", "editing"], editNote: ["selection", "editing"] };
var contexts = (a) => CONTEXTS[a] ?? ["selection"];
function parseShortcut(s) {
  if (typeof s !== "string" || !s) return null;
  const plus = s.endsWith("+");
  const parts = (plus ? s.slice(0, -1) : s).split("+");
  const key = plus ? "+" : parts.pop();
  if (plus && parts[parts.length - 1] === "") parts.pop();
  if (!key || parts.some((p) => !["Mod", "Alt", "Shift"].includes(p))) return null;
  return { mod: parts.includes("Mod"), alt: parts.includes("Alt"), shift: parts.includes("Shift"), key };
}
var toString = (p) => [p.mod && "Mod", p.alt && "Alt", p.shift && "Shift", p.key].filter(Boolean).join("+");
var isChar = (key) => key.length === 1 && key.toLowerCase() === key.toUpperCase();
var CODE_CHARS = {
  Slash: "/",
  Backslash: "\\",
  Period: ".",
  Comma: ",",
  Semicolon: ";",
  Quote: "'",
  BracketLeft: "[",
  BracketRight: "]",
  Minus: "-",
  Equal: "=",
  Backquote: "`"
};
function codeChar(code) {
  const m = /^(?:Key([A-Z])|Digit(\d))$/.exec(code);
  return m ? m[1] ?? m[2] : CODE_CHARS[code] ?? null;
}
var IGNORED = /* @__PURE__ */ new Set(["Control", "Shift", "Alt", "Meta", "AltGraph", "CapsLock", "NumLock", "ScrollLock", "OS", "Fn", "FnLock", "Hyper", "Super", "Dead", "Unidentified", "Process", "Escape"]);
function eventKey(e) {
  if (e.key === " ") return "Space";
  return e.key.length === 1 ? e.key.toUpperCase() : e.key;
}
function shortcutOf(e) {
  if (IGNORED.has(e.key)) return null;
  const mod = e.ctrlKey || e.metaKey;
  let key = eventKey(e);
  if ((mod || e.altKey) && (key.length !== 1 || !/^[\x21-\x7e]$/.test(key))) key = codeChar(e.code) ?? key;
  if (!key) return null;
  return toString({ mod, alt: e.altKey, shift: e.shiftKey && !isChar(key), key });
}
function matchesShortcut(e, shortcut) {
  const p = parseShortcut(shortcut);
  if (!p || (e.ctrlKey || e.metaKey) !== p.mod || e.altKey !== p.alt) return false;
  if (!isChar(p.key) && e.shiftKey !== p.shift) return false;
  return eventKey(e) === p.key || (p.mod || p.alt) && codeChar(e.code) === p.key;
}
function typesText(shortcut) {
  const p = parseShortcut(shortcut);
  return !!p && !p.mod && !p.alt && (p.key.length === 1 || p.key === "Space");
}
var KEY_NAMES = { ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right" };
function formatShortcut(shortcut, mac) {
  const p = parseShortcut(shortcut);
  if (!p) return shortcut;
  return [p.mod && (mac ? "Cmd" : "Ctrl"), p.alt && (mac ? "Option" : "Alt"), p.shift && "Shift", KEY_NAMES[p.key] ?? p.key].filter(Boolean).join("+");
}
function formatShortcuts(shortcuts, mac) {
  return shortcuts.map((s) => formatShortcut(s, mac)).join(" / ");
}
function mergeShortcuts(saved) {
  const out = structuredClone(DEFAULT_SHORTCUTS);
  if (!saved || typeof saved !== "object") return out;
  for (const a of KEY_ACTIONS) {
    const list = saved[a];
    if (!Array.isArray(list)) continue;
    const valid = list.map((s) => typeof s === "string" ? parseShortcut(s) : null).filter((p) => !!p).map(toString);
    out[a] = [...new Set(valid)];
  }
  return out;
}
function conflicts(shortcuts, action, shortcut) {
  const mine = contexts(action);
  return KEY_ACTIONS.filter((a) => a !== action && shortcuts[a].includes(shortcut) && contexts(a).some((c) => mine.includes(c)));
}
var sameShortcuts = (a, b) => a.length === b.length && a.every((s, i) => s === b[i]);

// src/mode.ts
var MODE_KEY = "dzoukr-diagram-kind";
var MODE = "mindmap";
var CONVENTION_VERSION = 1;
var REGISTRY = "dzoukrDiagramKinds";
function ownerOf(kind, hasOwnElements2, alone) {
  if (typeof kind === "string" && kind.trim()) return kind.trim().toLowerCase() === MODE ? "mine" : "other";
  return hasOwnElements2 || alone ? "mine" : "none";
}
function registry(host = window) {
  const h = host;
  if (!(h[REGISTRY] instanceof Map)) h[REGISTRY] = /* @__PURE__ */ new Map();
  return h[REGISTRY];
}
function register(host = window) {
  registry(host).set(MODE, { version: CONVENTION_VERSION });
  return () => void registry(host).delete(MODE);
}
var isAlone = (host = window) => [...registry(host).keys()].every((m) => m === MODE);

// src/chooser.ts
var ROW = "dzoukr-diagram-chooser";
var CHOICE = "dzoukr-diagram-choice";
var PLAIN = "excalidraw";
function button(kind, label, title, onClick) {
  const b = createEl("button", { cls: CHOICE, text: label, attr: { "data-kind": kind, "aria-label": title } });
  b.addEventListener("mousedown", (e) => e.preventDefault());
  b.addEventListener("click", (e) => {
    e.preventDefault();
    onClick();
  });
  return b;
}
var choice = (row, kind) => row.querySelector(`:scope > .${CHOICE}[data-kind="${kind}"]`);
function offer(host, kind, label, title, onClick, keepPlain) {
  let row = host.querySelector(`:scope > .${ROW}`);
  if (!row) {
    row = host.createDiv({ cls: ROW });
    const intro = row.createSpan({ cls: `${ROW}-label`, text: "Use " });
    intro.createSpan({ cls: `${ROW}-label-long`, text: "this drawing " });
    intro.appendText("for");
  }
  let plain = choice(row, PLAIN);
  if (!plain) {
    plain = row.appendChild(button(PLAIN, "Excalidraw", "Keep this drawing plain Excalidraw", keepPlain));
    plain.dataset.owner = kind;
  }
  if (choice(row, kind)) return;
  const after = Array.from(row.querySelectorAll(`:scope > .${CHOICE}`)).find((c) => c === plain || (c.dataset.kind ?? "") > kind);
  row.insertBefore(button(kind, label, title, onClick), after ?? null);
}
function withdraw(host, kind) {
  const row = host.querySelector(`:scope > .${ROW}`);
  if (!row) return;
  choice(row, kind)?.remove();
  const plain = choice(row, PLAIN);
  if (plain?.dataset.owner === kind) plain.remove();
  if (!row.querySelector(`:scope > .${CHOICE}:not([data-kind="${PLAIN}"])`)) row.remove();
}

// src/note.ts
var import_obsidian2 = require("obsidian");
var MARK = 9;
var MARK_ICON = "sticky-note";
var GAP = 12;
var MARGIN = 8;
var NoteLayer = class {
  // of what is rendered, unloaded when it is rendered again
  constructor(app, h) {
    this.app = app;
    this.h = h;
    this.marks = /* @__PURE__ */ new Map();
    this.editor = null;
    this.editing = "";
    // the topic whose note the editor is for
    this.shown = "";
    // what the card shows, not to render it again for every change of the drawing
    this.shownId = "";
    // the topic whose note the card shows rendered
    this.path = "";
    // of the drawing, which the links of the note shown are resolved from
    this.anchor = null;
    this.svg = createSvg("svg", { cls: "mm-note-marks" });
    this.svg.addEventListener("pointerdown", (e) => {
      if (e.target instanceof Element && e.target.closest(".mm-note-mark")) e.stopPropagation();
    });
    this.svg.addEventListener("click", (e) => {
      const id = e.target instanceof Element ? e.target.closest(".mm-note-mark")?.getAttribute("data-id") : null;
      if (!id) return;
      e.preventDefault();
      e.stopPropagation();
      this.h.toggle(id);
    });
    this.card = createDiv({ cls: "mm-note mm-hidden" });
    this.card.addEventListener("pointerdown", (e) => e.stopPropagation());
    this.body = this.card.createDiv({ cls: "mm-note-body markdown-rendered" });
    this.body.addEventListener("click", (e) => {
      const a = e.target instanceof HTMLElement ? e.target.closest("a") : null;
      if (!a) {
        if (!this.body.win.getSelection()?.toString() && this.shownId) this.h.edit(this.shownId);
        return;
      }
      const internal = a.hasClass("internal-link");
      const href = internal ? a.getAttr("data-href") ?? a.getAttr("href") : null;
      if (!internal || !href) return;
      e.preventDefault();
      void this.app.workspace.openLinkText(href, this.path, import_obsidian2.Keymap.isModEvent(e));
    });
  }
  mount(parent) {
    if (this.svg.parentElement !== parent) parent.appendChild(this.svg);
    if (this.card.parentElement !== parent) parent.appendChild(this.card);
  }
  /** What is written in the editor, or null when no note is being written. */
  draft() {
    return this.editor ? this.editor.value : null;
  }
  /**
   * Draws the marks of the topics, the one open lit, and the note open next to its mark. The marks are in drawing
   * coordinates; the canvas element says where the drawing is over the host.
   */
  update(marks, open, st, host, canvas, path) {
    const z = st.zoom?.value ?? 1;
    const hr = host.getBoundingClientRect();
    const cr = canvas?.getBoundingClientRect() ?? hr;
    const px = (x, y) => ({ x: cr.left - hr.left + (x + st.scrollX) * z, y: cr.top - hr.top + (y + st.scrollY) * z });
    const seen = /* @__PURE__ */ new Set();
    let anchor = null;
    for (const m of marks) {
      const p = px(m.left ? m.box.x : m.box.x + m.box.w, m.box.y);
      seen.add(m.id);
      const g = this.mark(m.id);
      g.setAttribute("transform", `translate(${p.x} ${p.y})`);
      g.toggleClass("is-open", m.id === open?.id);
      g.setAttribute("aria-label", m.id === open?.id ? "Hide note" : "Show note");
      if (m.id === open?.id) anchor = { x: p.x - MARK, y: p.y - MARK, w: 2 * MARK, h: 2 * MARK };
    }
    for (const [id, g] of this.marks) {
      if (seen.has(id)) continue;
      g.remove();
      this.marks.delete(id);
    }
    const note = open && anchor ? marks.find((m) => m.id === open.id) : null;
    this.render(note, !!open?.edit, path);
    this.anchor = note ? anchor : null;
    this.place();
  }
  /** The mark of the topic, made the first time it has one. */
  mark(id) {
    let g = this.marks.get(id);
    if (g) return g;
    g = this.svg.createSvg("g", { cls: "mm-note-mark", attr: { "data-id": id, role: "button" } });
    g.createSvg("circle", { cls: "mm-note-mark-dot", attr: { cx: 0, cy: 0, r: MARK } });
    const icon = (0, import_obsidian2.getIcon)(MARK_ICON);
    if (icon) {
      const size = MARK * 1.2;
      icon.addClass("mm-note-mark-icon");
      for (const [k, v] of Object.entries({ x: -size / 2, y: -size / 2, width: size, height: size })) icon.setAttribute(k, String(v));
      g.appendChild(icon);
    }
    this.marks.set(id, g);
    return g;
  }
  /** Shows the note rendered, or the editor for it; nothing for null. */
  render(note, edit, path) {
    if (note && edit) {
      if (this.editor && this.editing === note.id) return;
      this.clear();
      this.editing = note.id;
      this.shown = `edit:${note.id}`;
      this.card.addClass("is-editing");
      const ta = this.editor = this.card.createEl("textarea", { cls: "mm-note-editor", attr: { placeholder: "Markdown supported note", spellcheck: "true" } });
      ta.value = note.note;
      ta.addEventListener("input", () => this.place());
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && import_obsidian2.Keymap.isModEvent(e)) {
          e.preventDefault();
          e.stopPropagation();
          this.h.finish();
        } else if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          ta.setRangeText("	", ta.selectionStart, ta.selectionEnd, "end");
          this.place();
        }
      });
      ta.win.requestAnimationFrame(() => {
        if (this.editor !== ta) return;
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
      });
      return;
    }
    const key = note ? JSON.stringify([note.id, note.note, path]) : "";
    if (key === this.shown && !this.editor) return;
    this.clear();
    this.shown = key;
    if (!note) return;
    this.shownId = note.id;
    this.path = path;
    const component = this.component = new import_obsidian2.Component();
    component.load();
    void import_obsidian2.MarkdownRenderer.render(this.app, note.note, this.body, path, component).then(() => {
      if (this.component === component) this.place();
    });
    this.body.scrollTop = 0;
  }
  clear() {
    this.component?.unload();
    this.component = void 0;
    this.body.empty();
    this.editor?.remove();
    this.editor = null;
    this.editing = "";
    this.shownId = "";
    this.shown = "";
    this.card.removeClass("is-editing");
  }
  /**
   * Next to its mark: on its right, else on its left, else below or above it, kept on the drawing. Hidden while the
   * mark is out of view, unless the note is being written.
   */
  place() {
    const host = this.card.parentElement;
    const a = this.anchor;
    const w = host?.clientWidth ?? 0;
    const h = host?.clientHeight ?? 0;
    const inView = !!a && a.x + a.w > 0 && a.y + a.h > 0 && a.x < w && a.y < h;
    const visible = !!a && !!this.shown && (inView || !!this.editor);
    this.card.toggleClass("mm-hidden", !visible);
    if (!visible || !a) return;
    const cw = this.card.offsetWidth;
    const ch = this.card.offsetHeight;
    const clamp = (v, max) => Math.max(MARGIN, Math.min(v, max - MARGIN));
    const room = (space, size) => space - GAP - MARGIN >= size;
    let x = a.x;
    let y = a.y;
    if (room(w - a.x - a.w, cw)) x = a.x + a.w + GAP;
    else if (room(a.x, cw)) x = a.x - GAP - cw;
    else y = room(h - a.y - a.h, ch) || !room(a.y, ch) ? a.y + a.h + GAP : a.y - GAP - ch;
    this.card.setCssProps({ "--mm-note-x": `${clamp(x, w - cw)}px`, "--mm-note-y": `${clamp(y, h - ch)}px` });
  }
  destroy() {
    this.clear();
    this.svg.remove();
    this.card.remove();
  }
};

// src/panel.ts
var import_obsidian3 = require("obsidian");
var PANEL_POSITIONS = { bottom: "Bottom", top: "Top", left: "Left side", right: "Right side" };
var isPanelPosition = (p) => typeof p === "string" && Object.prototype.hasOwnProperty.call(PANEL_POSITIONS, p);
var PANEL_STYLES = {
  default: "Default",
  accent: "Accent color",
  contrast: "High contrast",
  translucent: "Translucent",
  colorful: "Colorful icons"
};
var isPanelStyle = (p) => typeof p === "string" && Object.prototype.hasOwnProperty.call(PANEL_STYLES, p);
function themeTitle(t) {
  const c = colorsOf(t);
  return createFragment((f) => {
    const swatches = f.createSpan({ cls: "mm-swatches" });
    for (const color of [c.central.fill, ...c.branches.slice(0, 4).map((b) => b.stroke)])
      swatches.createSpan({ cls: "mm-swatch" }).setCssProps({ "--mm-swatch": color });
    f.appendText(themeName(t) ?? "Missing theme");
  });
}
var FloatingPanel = class {
  constructor(a, compact) {
    this.a = a;
    this.buttons = /* @__PURE__ */ new Map();
    this.labels = /* @__PURE__ */ new Map();
    // of the buttons whose label names a shortcut
    this.state = null;
    this.position = "bottom";
    this.style = "default";
    this.el = createDiv({ cls: "mm-panel mm-pos-bottom mm-style-default" });
    const group = () => this.el.createDiv({ cls: "mm-group" });
    const button2 = (g, key, icon, label, fn) => {
      const b = g.createEl("button", { cls: "mm-btn clickable-icon" });
      if (typeof label === "string") b.setAttr("aria-label", label);
      else this.labels.set(key, label);
      (0, import_obsidian3.setIcon)(b, icon);
      b.addEventListener("mousedown", (e) => e.preventDefault());
      b.addEventListener("click", (e) => {
        e.preventDefault();
        fn(b);
      });
      this.buttons.set(key, b);
    };
    const g1 = group();
    button2(g1, "newMap", "network", "New mind map", a.newMap);
    const g2 = group();
    const hinted = (label, ...actions) => () => withHint(label, a.shortcut(...actions));
    button2(g2, "child", "corner-down-right", hinted("Add child", "addChild"), a.addChild);
    button2(g2, "sibling", "plus", hinted("Add sibling", "addSibling"), a.addSibling);
    button2(g2, "summary", "braces", "Add summary of the selected topics", a.addSummary);
    button2(g2, "boundary", "square-dashed", "Add boundary around the selected topics", a.addBoundary);
    button2(g2, "relation", "spline", "Add relationship from the first to the second selected topic or boundary", a.addRelationship);
    if (!compact) button2(g2, "callout", "message-square", "Add callout, a note above the topic", a.addCallout);
    if (!compact) button2(g2, "note", "sticky-note", () => withHint(this.state?.noted ? "Edit note" : "Add note, a sticky note not drawn", a.shortcut("editNote")), a.editNote);
    if (!compact) button2(g2, "highlight", "highlighter", "Highlight", a.toggleHighlight);
    button2(g2, "edit", "pencil", hinted("Edit text", "edit"), a.edit);
    button2(g2, "remove", "trash-2", hinted("Delete with subtopics", "remove"), a.remove);
    if (compact) {
      button2(group(), "more", "more-horizontal", "More", (b) => this.showMenu(this.moreMenu(), b));
      this.refreshLabels();
      return;
    }
    const gc = group();
    button2(gc, "copy", "copy", "Copy as Markdown (Ctrl+C)", a.copy);
    button2(gc, "paste", "clipboard-paste", "Paste Markdown as subtopics (Ctrl+V), or as a new map with nothing selected", a.paste);
    button2(gc, "duplicate", "copy-plus", hinted("Duplicate with subtopics", "duplicate"), a.duplicate);
    const gl = group();
    const level = (label, way) => () => {
      const keys = a.shortcut("levelLeft", "levelRight");
      return keys ? `${label} (${keys} ${way} the central topic)` : label;
    };
    button2(gl, "promote", "indent-decrease", level("Promote to the parent's level", "toward"), a.promote);
    button2(gl, "demote", "indent-increase", level("Demote under the topic above", "away from"), a.demote);
    const g4 = group();
    button2(g4, "fold", "chevrons-down-up", () => withHint(this.state?.collapsed ? "Expand" : "Collapse", a.shortcut("toggleFold")), a.toggleFold);
    button2(g4, "layout", "sliders-horizontal", "Layout settings", (b) => {
      const menu = new import_obsidian3.Menu();
      this.layoutItems(menu);
      this.showMenu(menu, b);
    });
    button2(g4, "theme", "palette", "Theme", (b) => {
      const menu = new import_obsidian3.Menu();
      this.themeItems(menu);
      this.showMenu(menu, b);
    });
    button2(group(), "pause", "pause", "", a.togglePause);
    this.refreshLabels();
  }
  /** Labels the buttons with their shortcuts, again after the user changes them. */
  refreshLabels() {
    for (const [k, label] of this.labels) this.buttons.get(k)?.setAttr("aria-label", label());
  }
  /** The themes, the presets and then the user's own, the one of the selected topic's map checked. */
  themeItems(menu) {
    const l = this.state?.layout ?? null;
    menu.addItem((i) => i.setTitle(l ? "Theme" : "Theme (select a topic of the map)").setIsLabel(true));
    const themes = themeOptions();
    for (const t of themes) {
      if (t.user && !themes[themes.indexOf(t) - 1].user) menu.addSeparator();
      menu.addItem((i) => i.setTitle(themeTitle(t.id)).setChecked(l?.theme === t.id).setDisabled(!l).onClick(() => this.a.setTheme(t.id)));
    }
  }
  /** Structure, auto-align and the resets of the selected topic's map. */
  layoutItems(menu) {
    const a = this.a;
    const l = this.state?.layout ?? null;
    menu.addItem((i) => i.setTitle(l ? "Structure" : "Structure (select a topic of the map)").setIsLabel(true));
    for (const [s, name] of Object.entries(STRUCTURES))
      menu.addItem((i) => i.setTitle(name).setChecked(l?.structure === s).setDisabled(!l).onClick(() => a.setStructure(s)));
    menu.addSeparator();
    menu.addItem((i) => i.setTitle("Auto-align").setChecked(!!l?.autoAlign).setDisabled(!l).onClick(a.toggleAutoAlign));
    menu.addSeparator();
    menu.addItem((i) => i.setTitle("Reset layout").setIcon("rotate-ccw").setDisabled(!!l?.autoAlign).onClick(a.reset));
    menu.addItem((i) => i.setTitle("Reset all").setIcon("eraser").onClick(a.resetAll));
  }
  /** The ⋯ menu of the compact bar: clipboard, levels, collapse, layout and pause. Paused, only Resume. */
  moreMenu() {
    const a = this.a;
    const menu = new import_obsidian3.Menu();
    const s = this.state;
    const item = (title, icon, enabled, fn) => menu.addItem((i) => i.setTitle(title).setIcon(icon).setDisabled(!enabled).onClick(fn));
    if (s?.paused) {
      item("Resume mind map editing", "play", true, a.togglePause);
      return menu;
    }
    item("Copy as Markdown", "copy", !!s?.topics, a.copy);
    item(s?.node ? "Paste Markdown as subtopics" : "Paste Markdown as a new map", "clipboard-paste", true, a.paste);
    item("Duplicate with subtopics", "copy-plus", !!s && (s.topics || s.node) && !s.summary, a.duplicate);
    item("Add callout", "message-square", !!s?.calloutable, a.addCallout);
    item(s?.noted ? "Edit note" : "Add note", "sticky-note", !!s?.node, a.editNote);
    item(s?.highlighted ? "Remove highlight" : "Highlight", "highlighter", !!s?.highlightable, a.toggleHighlight);
    menu.addSeparator();
    item("Promote to the parent's level", "indent-decrease", !!s?.promote, a.promote);
    item("Demote under the topic above", "indent-increase", !!s?.demote, a.demote);
    item(s?.collapsed ? "Expand" : "Collapse", s?.collapsed ? "chevrons-up-down" : "chevrons-down-up", !!s?.foldable, a.toggleFold);
    menu.addSeparator();
    this.layoutItems(menu);
    menu.addSeparator();
    this.themeItems(menu);
    menu.addSeparator();
    item("Pause mind map editing (use Excalidraw's own shortcuts)", "pause", true, a.togglePause);
    return menu;
  }
  mount(parent) {
    parent.addClass("mm-host");
    if (this.el.parentElement !== parent) parent.appendChild(this.el);
  }
  setPosition(p) {
    if (p === this.position && this.el.hasClass(`mm-pos-${p}`)) return;
    this.el.removeClass(`mm-pos-${this.position}`);
    this.el.addClass(`mm-pos-${p}`);
    this.position = p;
  }
  setStyle(s) {
    if (s === this.style) return;
    this.el.removeClass(`mm-style-${this.style}`);
    this.el.addClass(`mm-style-${s}`);
    this.style = s;
  }
  /** Opens the menu from the button, toward the canvas rather than off the edge the panel is docked on. */
  showMenu(menu, b) {
    const r = b.getBoundingClientRect();
    if (this.position === "top") menu.showAtPosition({ x: r.left, y: r.bottom }, b.doc);
    else if (this.position === "bottom") menu.showAtPosition({ x: r.left, y: r.top }, b.doc);
    else menu.showAtPosition({ x: r.left, y: r.top, width: r.width, left: this.position === "right" }, b.doc);
  }
  setVisible(visible) {
    this.el.toggleClass("mm-hidden", !visible);
  }
  update(s) {
    this.state = s;
    const pause = this.buttons.get("pause");
    const resume = pause ?? this.buttons.get("more");
    if (pause && pause.hasClass("is-active") !== s.paused) (0, import_obsidian3.setIcon)(pause, s.paused ? "play" : "pause");
    resume.toggleClass("is-active", s.paused);
    if (pause) pause.setAttr("aria-label", s.paused ? "Resume mind map editing" : "Pause mind map editing (use Excalidraw's own shortcuts)");
    else resume.setAttr("aria-label", s.paused ? "Resume mind map editing" : "More");
    this.el.toggleClass("mm-paused", s.paused);
    if (s.paused) {
      for (const b of this.buttons.values()) b.disabled = b !== resume;
      return;
    }
    const set = (k, enabled) => {
      const b = this.buttons.get(k);
      if (b) b.disabled = !enabled;
    };
    for (const k of ["newMap", "paste", "layout", "theme", "pause", "more"]) set(k, true);
    set("child", s.node);
    set("sibling", s.node && !s.root && !s.summary);
    set("summary", s.siblings);
    set("boundary", s.siblings);
    set("relation", s.pair);
    set("callout", s.calloutable);
    set("note", s.node);
    const note = this.buttons.get("note");
    if (note && note.dataset.noted !== String(s.noted)) {
      note.dataset.noted = String(s.noted);
      note.setAttr("aria-label", this.labels.get("note")());
    }
    set("highlight", s.highlightable);
    this.buttons.get("highlight")?.setAttr("aria-label", s.highlighted ? "Remove highlight" : "Highlight");
    set("edit", s.node || s.boundary || s.callout);
    set("remove", s.node && (!s.root || s.canDeleteRoot) || s.boundary || s.callout);
    set("copy", s.topics);
    set("duplicate", (s.topics || s.node) && !s.summary);
    set("promote", s.promote);
    set("demote", s.demote);
    set("fold", s.foldable);
    const fold = this.buttons.get("fold");
    if (fold && fold.dataset.collapsed !== String(s.collapsed)) {
      fold.dataset.collapsed = String(s.collapsed);
      (0, import_obsidian3.setIcon)(fold, s.collapsed ? "chevrons-up-down" : "chevrons-down-up");
      fold.setAttr("aria-label", this.labels.get("fold")());
    }
  }
  destroy() {
    this.el.parentElement?.removeClass("mm-host");
    this.el.remove();
  }
};
var withHint = (label, hint) => hint ? `${label} (${hint})` : label;

// src/main.ts
var DEFAULT_SETTINGS = {
  showPanelOnDesktop: true,
  panelPosition: "bottom",
  panelStyle: "default",
  allowDeleteCentralTopic: false,
  arrows: false,
  structure: "balanced",
  autoAlign: true,
  theme: CUSTOM_THEME,
  themes: [{ id: CUSTOM_THEME, name: "Custom", colors: DEFAULT_COLORS }],
  shortcuts: DEFAULT_SHORTCUTS,
  askKind: false
};
function mergeSettings(saved) {
  const { colors: legacy, ...rest } = saved ?? {};
  const merged = { ...DEFAULT_SETTINGS, ...rest };
  const themes = Array.isArray(saved?.themes) ? saved.themes : [{ id: CUSTOM_THEME, name: "Custom", colors: legacy }];
  merged.themes = [];
  for (const t of themes) {
    if (!t || typeof t.id !== "string" || !t.id || isPreset(t.id) || merged.themes.some((x) => x.id === t.id)) continue;
    merged.themes.push({ id: t.id, name: typeof t.name === "string" && t.name.trim() ? t.name : "Theme", colors: mergeColors(t.colors) });
  }
  if (!isStructure(merged.structure)) merged.structure = DEFAULT_SETTINGS.structure;
  if (!isPanelPosition(merged.panelPosition)) merged.panelPosition = DEFAULT_SETTINGS.panelPosition;
  if (!isPanelStyle(merged.panelStyle)) merged.panelStyle = DEFAULT_SETTINGS.panelStyle;
  merged.theme = validTheme(merged.theme, merged.themes);
  merged.shortcuts = mergeShortcuts(saved?.shortcuts);
  merged.askKind = merged.askKind === true;
  return merged;
}
function validTheme(theme, themes) {
  if (typeof theme === "string" && (isPreset(theme) || themes.some((t) => t.id === theme))) return theme;
  return themes.some((t) => t.id === CUSTOM_THEME) ? CUSTOM_THEME : "classic";
}
var SELECT = [["selectUp", "up"], ["selectDown", "down"], ["selectLeft", "left"], ["selectRight", "right"]];
var ATTACH_RETRIES = 50;
var ExcalidrawMindMapPlugin = class extends import_obsidian4.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
    this.states = /* @__PURE__ */ new Map();
    this.retries = /* @__PURE__ */ new WeakMap();
    this.retryTimer = 0;
    this.scopeKeys = [];
    this.scopePushed = false;
    // A key reaches both the scope and the window listener: the second one leaves a key the first one took.
    this.handled = /* @__PURE__ */ new WeakSet();
    // While paused, keys and text edits are left to Excalidraw. Not saved: a restart resumes. It only matters on the
    // drawings that are the mind map's: the plugin leaves the others alone anyway.
    this.paused = false;
    this.pointerDown = false;
    this.fonts = null;
    /** Excalidraw wraps the text when the input reaches its editor, so a topic has to fit it before that. */
    this.onInput = (e) => {
      const view = this.activeView();
      const s = view && this.states.get(view);
      if (s && view.containerEl.contains(e.target)) this.fitText(s);
    };
    /**
     * Ctrl+C / Ctrl+X on selected topics copies their branches as a Markdown bullet list (cut deletes them),
     * Ctrl+V on a selected topic adds the pasted outline or text as its subtopics. Anything else is left to Excalidraw.
     */
    this.onClipboard = (e) => {
      if (this.paused || !e.isTrusted || !e.clipboardData) return;
      const view = this.activeView();
      if (!view || !this.isMine(view)) return;
      const target = e.target;
      if (!view.containerEl.contains(target) && target !== target.ownerDocument?.body) return;
      if (target.isContentEditable || target.instanceOf(HTMLInputElement) || target.instanceOf(HTMLTextAreaElement)) return;
      const appState = view.excalidrawAPI.getAppState();
      if (appState.viewModeEnabled || appState.editingTextElement) return;
      if (e.type === "paste") {
        const node = selectedNode(view);
        const text = e.clipboardData.getData("text/plain");
        if (!node || e.clipboardData.files.length || !isOutline(text)) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        void pasteOutline(view, node.id, text);
        return;
      }
      const ids = selectedTopics(view).map((n) => n.id);
      const md = outlineMarkdown(view, ids);
      if (!md) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      e.clipboardData.setData("text/plain", md);
      if (e.type === "cut") void deleteNodes(view, ids, this.settings.allowDeleteCentralTopic);
      else new import_obsidian4.Notice("Topics copied as Markdown.");
    };
    /** Lays out the maps where something was just moved, so subtopics follow and the drop takes effect. */
    this.onPointerUp = () => {
      this.pointerDown = false;
      const fonts = this.fonts;
      this.fonts = null;
      for (const s of this.states.values()) s.drop.addClass("mm-hidden");
      const view = this.activeView();
      if (!view || this.silent(view)) return;
      window.setTimeout(() => {
        const st = view.excalidrawAPI?.getAppState();
        if (st && !st.viewModeEnabled && !st.editingTextElement) afterDrag(view, fonts);
      }, 0);
    };
    /** A press anywhere on the drawing but on the note open, the marks or the panel closes the note. */
    this.onPointerDown = (e) => {
      this.pointerDown = true;
      const target = e.target;
      if (!target) return;
      const view = this.activeView();
      this.fonts = view && !this.silent(view) && target.instanceOf(HTMLCanvasElement) && view.contentEl.contains(target) ? calloutFonts(view) : null;
      const at = target.instanceOf(Element) ? target : target.parentElement;
      if (at?.closest(".mm-note, .mm-note-mark, .mm-panel")) return;
      for (const s of this.states.values()) if (s.note && s.view.contentEl.contains(target)) this.closeNote(s);
    };
    // ---------- keyboard ----------
    this.onKeyDown = (e) => {
      if (e.key === "Escape" && !e.isComposing) {
        const view = this.activeView();
        const s = view && this.states.get(view);
        if (s?.note) {
          const writing = s.note.edit;
          this.closeNote(s);
          if (writing) {
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
          }
        }
      }
      this.handleKey(e);
    };
  }
  // font sizes of the callouts when the press on the canvas started
  async onload() {
    this.settings = mergeSettings(await this.loadData());
    this.applySettings();
    this.addSettingTab(new MindMapSettingTab(this.app, this));
    this.register(register());
    this.registerEvent(this.app.metadataCache.on("changed", (file) => {
      for (const s of this.states.values()) {
        if (s.view.file !== file) continue;
        s.claimed = false;
        s.plain = false;
        this.refreshPanel(s);
      }
    }));
    this.keyScope = new import_obsidian4.Scope(this.app.scope);
    this.registerScopeKeys();
    const listen = (win) => {
      this.registerDomEvent(win, "keydown", this.onKeyDown, { capture: true });
      for (const type of ["copy", "cut", "paste"]) this.registerDomEvent(win, type, this.onClipboard, { capture: true });
      this.registerDomEvent(win, "input", this.onInput, { capture: true });
      this.registerDomEvent(win, "pointerdown", this.onPointerDown, { capture: true });
      this.registerDomEvent(win, "pointerup", this.onPointerUp, { capture: true });
      this.registerDomEvent(win, "pointercancel", this.onPointerUp, { capture: true });
    };
    listen(window);
    this.registerEvent(this.app.workspace.on("window-open", (_w, win) => listen(win)));
    this.registerEvent(this.app.workspace.on("layout-change", () => this.syncViews()));
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => {
        this.syncViews();
        this.syncKeyScope();
      })
    );
    this.registerEvent(this.app.workspace.on("file-open", () => this.syncViews()));
    this.app.workspace.onLayoutReady(() => {
      this.syncViews();
      this.syncKeyScope();
    });
    this.addCommand({
      id: "use-for-mind-maps",
      name: "Use this drawing for mind maps",
      checkCallback: (checking) => {
        const v = this.activeView();
        if (!v || this.ownerOfView(v) === "mine") return false;
        if (!checking) void this.claim(v);
        return true;
      }
    });
    this.addCommand({
      id: "keep-plain",
      name: "Keep this drawing plain Excalidraw",
      checkCallback: (checking) => {
        const v = this.activeView();
        if (!v || this.kindOf(v) === PLAIN) return false;
        if (!checking) void this.keepPlain(v);
        return true;
      }
    });
    this.addCommand({
      id: "toggle-pause",
      name: "Pause or resume mind map editing",
      callback: () => this.togglePause()
    });
    this.addCommand({
      id: "new-mind-map",
      name: "Insert new mind map",
      checkCallback: (checking) => this.withActiveView(checking, (v) => newMap(v))
    });
    this.addCommand({
      id: "copy-outline",
      name: "Copy selected topics as Markdown",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.copyCommand(v))
    });
    this.addCommand({
      id: "paste-outline",
      name: "Paste Markdown outline as subtopics of the selected topic",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.pasteCommand(v, false))
    });
    this.addCommand({
      id: "new-mind-map-from-outline",
      name: "Insert new mind map from Markdown outline in the clipboard",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.pasteCommand(v, true))
    });
    this.addCommand({
      id: "duplicate",
      name: "Duplicate selected topics with their subtopics",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.duplicate(v))
    });
    this.addCommand({
      id: "add-summary",
      name: "Add summary to selected topics",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.summarize(v))
    });
    this.addCommand({
      id: "add-relationship",
      name: "Add relationship between the two selected topics or boundaries",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.relate(v))
    });
    this.addCommand({
      id: "add-boundary",
      name: "Add boundary around selected topics",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.bound(v))
    });
    this.addCommand({
      id: "add-callout",
      name: "Add callout to selected topic",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnNode(v, (id) => addCallout(v, id)))
    });
    this.addCommand({
      id: "edit-note",
      name: "Add or edit note of selected topic",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnNode(v, (id) => this.writeNote(v, id)))
    });
    this.addCommand({
      id: "toggle-highlight",
      name: "Highlight selected topics, or turn their highlight off",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.highlight(v))
    });
    this.addCommand({
      id: "toggle-fold",
      name: "Collapse or expand selected topic",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnNode(v, (id) => toggleFold(v, id)))
    });
    this.addCommand({
      id: "promote",
      name: "Promote selected topic to its parent's level",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnNode(v, (id) => promote(v, id)))
    });
    this.addCommand({
      id: "demote",
      name: "Demote selected topic under the topic above",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnNode(v, (id) => demote(v, id)))
    });
    this.addCommand({
      id: "change-structure",
      name: "Change structure of the mind map",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnMap(v, (id) => this.chooseStructure(v, id)))
    });
    this.addCommand({
      id: "change-theme",
      name: "Change theme of the mind map",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnMap(v, (id) => this.chooseTheme(v, id)))
    });
    this.addCommand({
      id: "toggle-auto-align",
      name: "Turn auto-align of the mind map on or off",
      checkCallback: (checking) => this.withActiveView(checking, (v) => this.runOnMap(v, (id) => toggleAutoAlign(v, id)))
    });
    this.addCommand({
      id: "relayout",
      name: "Refresh mind map layout (keep moved topics)",
      checkCallback: (checking) => this.withActiveView(checking, (v) => relayout(v, selectedNode(v)?.id))
    });
    this.addCommand({
      id: "reset-layout",
      name: "Reset mind map layout (discard moved topics)",
      checkCallback: (checking) => this.withActiveView(checking, (v) => resetLayout(v, selectedNode(v)?.id))
    });
    this.addCommand({
      id: "reset-all",
      name: "Reset all: layout, colors and styles of the mind map from its theme",
      checkCallback: (checking) => this.withActiveView(checking, (v) => resetAll(v, selectedNode(v)?.id))
    });
  }
  onunload() {
    window.clearTimeout(this.retryTimer);
    if (this.scopePushed) this.app.keymap.popScope(this.keyScope);
    for (const s of this.states.values()) this.detach(s);
    this.states.clear();
  }
  async saveSettings() {
    this.applySettings();
    await this.saveData(this.settings);
    this.registerScopeKeys();
    for (const s of this.states.values()) {
      s.panel.refreshLabels();
      this.refreshPanel(s);
    }
  }
  /** The actions' shortcuts as the user reads them, "" when they have none. */
  shortcutHint(...actions) {
    return formatShortcuts(actions.flatMap((a) => this.settings.shortcuts[a]), import_obsidian4.Platform.isMacOS);
  }
  /**
   * Claims the shortcuts through the keymap scope too, so the ones that are also Obsidian hotkeys (F2 renames the file)
   * work on a selected topic. Keys the plugin doesn't take then go on to Obsidian.
   */
  registerScopeKeys() {
    for (const h of this.scopeKeys) this.keyScope.unregister(h);
    this.scopeKeys = [];
    const keys = /* @__PURE__ */ new Set();
    for (const a of KEY_ACTIONS) {
      if (a === "finishEditing") continue;
      for (const s of this.settings.shortcuts[a]) {
        const key = parseShortcut(s)?.key;
        if (!key) continue;
        const k = key === "Space" ? " " : key;
        keys.add(k).add(k.toLowerCase());
      }
    }
    for (const k of keys) this.scopeKeys.push(this.keyScope.register(null, k, (e) => this.handleKey(e) ? false : true));
  }
  applySettings() {
    setUserThemes(this.settings.themes);
    setArrows(this.settings.arrows);
    setMapDefaults({ structure: this.settings.structure, autoAlign: this.settings.autoAlign, theme: this.settings.theme });
  }
  activeView() {
    const v = this.app.workspace.getActiveViewOfType(import_obsidian4.ItemView);
    return isExcalidrawView(v) && v.excalidrawAPI ? v : null;
  }
  /**
   * Runs the command on the active drawing; a command is only offered while one is open and the drawing is not another
   * plugin's. On a drawing nobody's yet, it takes the drawing over for mind maps.
   */
  withActiveView(checking, fn) {
    const v = this.activeView();
    if (!v) return false;
    const owner = this.ownerOfView(v);
    if (owner === "other") return false;
    if (!checking) {
      if (owner === "none") void this.claim(v);
      fn(v);
    }
    return true;
  }
  // ---------- whose drawing ----------
  /** Whom the drawing belongs to: the mind map, another plugin drawing its own kind of diagram, or none yet. */
  ownerOfView(view) {
    const s = this.states.get(view);
    if (s && s.file !== view.file) {
      s.file = view.file;
      s.ownElements = s.claimed = s.plain = s.keyWritten = void 0;
    }
    if (s?.plain) return "other";
    if (s?.claimed) return "mine";
    const kind = this.kindOf(view);
    const alone = isAlone() && !this.settings.askKind;
    const hasKind = typeof kind === "string" && !!kind.trim();
    return ownerOf(kind, !hasKind && !alone && this.hasOwnElements(view), alone);
  }
  /** The kind in the drawing's frontmatter, if any. */
  kindOf(view) {
    return view.file ? this.app.metadataCache.getFileCache(view.file)?.frontmatter?.[MODE_KEY] : void 0;
  }
  /** Whether the drawing has mind map elements in it; kept until its scene changes. */
  hasOwnElements(view) {
    const s = this.states.get(view);
    if (s) return s.ownElements ?? (s.ownElements = hasOwnElements(s.api.getSceneElements()));
    return hasOwnElements(view.excalidrawAPI?.getSceneElements() ?? []);
  }
  isMine(view) {
    return this.ownerOfView(view) === "mine";
  }
  /** Whether the plugin leaves the drawing to Excalidraw: paused, or the drawing is not the mind map's. */
  silent(view) {
    return this.paused || !this.isMine(view);
  }
  /** Takes the drawing over for mind maps: its frontmatter says so, for this plugin and the others. */
  async claim(view) {
    const s = this.states.get(view);
    if (s) {
      s.claimed = true;
      s.plain = false;
      this.refreshPanel(s);
    }
    await this.writeKind(view);
  }
  /** Leaves the drawing to Excalidraw: its frontmatter says it is plain, so neither this plugin nor the others take it. */
  async keepPlain(view) {
    const s = this.states.get(view);
    if (s) {
      s.claimed = false;
      s.plain = true;
      this.refreshPanel(s);
    }
    await this.writeKind(view, PLAIN);
  }
  /** Writes the drawing's kind to its frontmatter; false when it could not. */
  async writeKind(view, kind = MODE) {
    if (!view.file) return false;
    try {
      await this.app.fileManager.processFrontMatter(view.file, (fm) => {
        fm[MODE_KEY] = kind;
      });
      return true;
    } catch {
      return false;
    }
  }
  /**
   * Writes the kind of a mind map drawing to its frontmatter when it has none, for the other plugins drawing their own
   * kind of diagram to leave it alone: once its first topic is drawn, or when one drawn before kinds is open. Only when
   * the drawing has no unsaved changes, which writing the file under it could interfere with.
   */
  keepKind(s) {
    if (s.keyWritten || !s.view.file || !this.isMine(s.view)) return;
    if (this.app.metadataCache.getFileCache(s.view.file)?.frontmatter?.[MODE_KEY]) return void (s.keyWritten = true);
    if (!this.hasOwnElements(s.view) || s.view.isDirty?.()) return;
    s.keyWritten = true;
    void this.writeKind(s.view).then((ok) => {
      if (!ok) s.keyWritten = false;
    });
  }
  // ---------- view tracking ----------
  /** The scope is active only while a node is selected in the active drawing, so F2 renames the file otherwise. */
  syncKeyScope() {
    const view = this.activeView();
    const active = !!view && !this.silent(view) && !view.excalidrawAPI.getAppState().editingTextElement && (!!selectedNode(view) || !!selectedBoundary(view) || !!selectedCallout(view));
    if (active && !this.scopePushed) this.app.keymap.pushScope(this.keyScope);
    if (!active && this.scopePushed) this.app.keymap.popScope(this.keyScope);
    this.scopePushed = active;
  }
  togglePause() {
    this.paused = !this.paused;
    this.syncKeyScope();
    for (const s of this.states.values()) this.refreshPanel(s);
  }
  syncViews() {
    const views = this.app.workspace.getLeavesOfType(VIEW_TYPE_EXCALIDRAW).map((l) => l.view).filter(isExcalidrawView);
    for (const [v, s] of this.states) {
      if (!views.includes(v)) {
        this.detach(s);
        this.states.delete(v);
      }
    }
    for (const v of views) this.attach(v);
  }
  attach(view) {
    const api = view.excalidrawAPI;
    if (!api) {
      const n = this.retries.get(view) ?? 0;
      if (n < ATTACH_RETRIES) {
        this.retries.set(view, n + 1);
        window.clearTimeout(this.retryTimer);
        this.retryTimer = window.setTimeout(() => this.syncViews(), 200);
      }
      return;
    }
    this.retries.delete(view);
    const existing = this.states.get(view);
    if (existing?.api === api) {
      existing.panel.mount(view.contentEl);
      existing.notes.mount(view.contentEl);
      this.refreshPanel(existing);
      this.refreshNotes(existing);
      return;
    }
    if (existing) this.detach(existing);
    const s = {
      view,
      api,
      panel: new FloatingPanel(this.panelActions(view), import_obsidian4.Platform.isMobile),
      editing: null,
      fit: null,
      pending: null,
      raf: 0,
      badge: null,
      drop: createDiv({ cls: "mm-drop-target mm-hidden" }),
      file: view.file,
      note: null,
      notes: new NoteLayer(this.app, {
        toggle: (id) => this.toggleNote(view, id),
        edit: (id) => this.writeNote(view, id),
        finish: () => this.finishNote(view)
      })
    };
    s.panel.mount(view.contentEl);
    s.notes.mount(view.contentEl);
    s.unsubscribe = api.onChange?.((_els, appState) => this.onSceneChange(s, appState));
    this.states.set(view, s);
    this.refreshPanel(s);
    this.keepKind(s);
  }
  detach(s) {
    s.unsubscribe?.();
    withdraw(s.view.contentEl, MODE);
    if (s.raf) window.cancelAnimationFrame(s.raf);
    if (s.fit) endTextFit(s.fit);
    s.fit = null;
    s.panel.destroy();
    s.drop.remove();
    s.notes.destroy();
  }
  onSceneChange(s, appState) {
    s.ownElements = void 0;
    const editing = appState.editingTextElement ?? null;
    if (s.editing && !editing) {
      const containerId = s.editing.containerId;
      s.editing = null;
      if (containerId) window.setTimeout(() => this.afterEdit(s, containerId), 0);
    } else if (editing) {
      s.editing = editing;
    }
    if (!s.raf) {
      s.raf = window.requestAnimationFrame(() => {
        s.raf = 0;
        this.checkBadge(s);
        this.fitText(s);
        this.keepKind(s);
        if (!this.silent(s.view) && !s.api.getAppState().editingTextElement) {
          followRelations(s.view);
          followCallouts(s.view);
          followHalos(s.view);
        }
        this.showDropTarget(s);
        this.refreshPanel(s);
        this.refreshNotes(s);
      });
    }
  }
  /** Clicking a fold badge selects it: expand its topic, like XMind's expand button. */
  checkBadge(s) {
    const node = this.silent(s.view) || s.api.getAppState().viewModeEnabled ? null : selectedBadge(s.view);
    if (node && node !== s.badge) void unfold(s.view, node);
    s.badge = node;
  }
  /** While topics are dragged, outlines the topic they become subtopics of when dropped now. */
  showDropTarget(s) {
    const box = this.pointerDown && !this.silent(s.view) ? dropTargetBox(s.view) : null;
    const canvas = s.view.contentEl.querySelector(".excalidraw");
    s.drop.toggleClass("mm-hidden", !box || !canvas);
    if (!box || !canvas) return;
    if (s.drop.parentElement !== s.view.contentEl) s.view.contentEl.appendChild(s.drop);
    const st = s.api.getAppState();
    const z = st.zoom?.value ?? 1;
    const host = s.view.contentEl.getBoundingClientRect();
    const c = canvas.getBoundingClientRect();
    const pad = 4;
    s.drop.setCssStyles({
      left: `${c.left - host.left + (box.x + st.scrollX) * z - pad}px`,
      top: `${c.top - host.top + (box.y + st.scrollY) * z - pad}px`,
      width: `${box.w * z + 2 * pad}px`,
      height: `${box.h * z + 2 * pad}px`
    });
  }
  /** Text editing of a node ended: re-layout to fit the new text, then run a queued action. */
  afterEdit(s, containerId) {
    const pending = s.pending;
    s.pending = null;
    if (this.silent(s.view)) return;
    const el = s.api.getSceneElements().find((e) => e.id === containerId);
    if (!nodeData(el) && !titleData(el) && !calloutData(el)) return;
    if (isEmptyCallout(s.view, containerId)) return void deleteCallout(s.view, containerId);
    relayout(s.view, containerId);
    pending?.(containerId);
  }
  refreshPanel(s) {
    if (s.view === this.activeView()) this.syncKeyScope();
    const owner = this.ownerOfView(s.view);
    const viewMode = !!s.api.getAppState().viewModeEnabled;
    const visible = (import_obsidian4.Platform.isMobile || this.settings.showPanelOnDesktop) && !viewMode && owner === "mine";
    if (owner === "none" && !viewMode) offer(s.view.contentEl, MODE, "Mind map", "Use this drawing for mind maps", () => void this.claim(s.view), () => void this.keepPlain(s.view));
    else withdraw(s.view.contentEl, MODE);
    s.panel.setVisible(visible);
    s.panel.setPosition(this.settings.panelPosition);
    s.panel.setStyle(this.settings.panelStyle);
    if (!visible) return;
    const editing = editingNode(s.view);
    const selected = editing ? [editing] : selectedNodes(s.view);
    const node = selected.length === 1 ? selected[0] : null;
    const t = node ? topicState(s.view, node.id) : { foldable: false, collapsed: false, promote: false, demote: false };
    s.panel.update({
      node: !!node,
      root: !!node && nodeData(node)?.parent === null,
      summary: !!node && !!nodeData(node)?.summary,
      topics: !editing && selectedTopics(s.view).length > 0,
      pair: !editing && selectedEnds(s.view).length === 2,
      siblings: areSiblingTopics(s.view, selected),
      layout: layoutOf(s.view, node?.id ?? onlyMap(s.view)),
      boundary: !editing && !!selectedBoundary(s.view),
      callout: !editing && !!selectedCallout(s.view),
      calloutable: !!node && canAddCallout(s.view, node.id),
      noted: !!node && !!noteOf(s.view, node.id),
      ...highlightState(s.view, editing ? [editing.id] : selectedTopics(s.view).map((n) => n.id)),
      ...t,
      canDeleteRoot: this.settings.allowDeleteCentralTopic || !!node && isLoneCentral(s.view, node.id),
      paused: this.paused
    });
  }
  // ---------- commands on the selected node ----------
  /**
   * Runs an action on the selected node. While a node's text is being edited,
   * the edit is committed first and the action runs once Excalidraw has applied the text.
   */
  runOnNode(view, action) {
    const editing = editingNode(view);
    if (editing) {
      const s = this.states.get(view);
      if (s) s.pending = action;
      commitEditing(view);
      return;
    }
    const node = selectedNode(view);
    if (node) action(node.id);
  }
  /**
   * Runs an action on the map of the selected topic, or on the drawing's only map when no topic is selected;
   * with several maps, a topic has to say which.
   */
  runOnMap(view, action) {
    if (editingNode(view) || selectedNode(view)) return this.runOnNode(view, action);
    const root = onlyMap(view);
    if (root) action(root);
    else new import_obsidian4.Notice("Select a topic of the mind map to change.");
  }
  /** Lets the user pick a structure for the node's map. */
  chooseStructure(view, nodeId) {
    new StructureModal(this.app, layoutOf(view, nodeId)?.structure ?? null, (s) => setStructure(view, nodeId, s)).open();
  }
  /** Lets the user pick a theme for the node's map. */
  chooseTheme(view, nodeId) {
    new ThemeModal(this.app, layoutOf(view, nodeId)?.theme ?? null, (t) => setTheme(view, nodeId, t)).open();
  }
  /** Adds a summary spanning the selected topics, or the topic being edited. */
  summarize(view) {
    if (editingNode(view)) return this.runOnNode(view, (id) => addSummary(view, [id]));
    void addSummary(view, selectedNodes(view).map((n) => n.id));
  }
  /** Duplicates the selected topics, or the topic being edited. */
  duplicate(view) {
    if (editingNode(view)) return this.runOnNode(view, (id) => duplicateNodes(view, [id]));
    const ids = selectedTopics(view).map((n) => n.id);
    if (!ids.length) return void new import_obsidian4.Notice("Select one or more topics to duplicate.");
    void duplicateNodes(view, ids);
  }
  /** Highlights the selected topics, or the topic being edited, or turns their highlight off. */
  highlight(view) {
    if (editingNode(view)) return this.runOnNode(view, (id) => toggleHighlight(view, [id]));
    const ids = selectedTopics(view).map((n) => n.id);
    if (!highlightState(view, ids).highlightable) return void new import_obsidian4.Notice("Select one or more topics, other than a central one, to highlight.");
    toggleHighlight(view, ids);
  }
  /** Puts a boundary around the selected topics, or the topic being edited. */
  bound(view) {
    if (editingNode(view)) return this.runOnNode(view, (id) => addBoundary(view, [id]));
    void addBoundary(view, selectedNodes(view).map((n) => n.id));
  }
  /** Connects the two selected topics or boundaries with a relationship, from the first selected to the second. */
  relate(view) {
    const ends = selectedEnds(view);
    if (ends.length !== 2) return void new import_obsidian4.Notice("Select two topics or boundaries to connect.");
    void addRelationship(view, ends[0], ends[1]);
  }
  /** Edits the selected node's text, the selected boundary's title or the selected callout's text. */
  edit(view) {
    const boundary = selectedBoundary(view);
    if (boundary) return editBoundaryTitle(view, boundary);
    const callout = selectedCallout(view);
    if (callout) return editCallout(view, callout);
    this.runOnNode(view, (id) => editNode(view, id));
  }
  /** Deletes the selected node with its subtopics, or the selected boundary or callout. */
  remove(view) {
    const boundary = selectedBoundary(view);
    if (boundary) return deleteBoundary(view, boundary);
    const callout = selectedCallout(view);
    if (callout) return deleteCallout(view, callout);
    this.runOnNode(view, (id) => deleteNode(view, id, this.settings.allowDeleteCentralTopic));
  }
  // ---------- markdown outlines ----------
  async copyCommand(view) {
    const md = outlineMarkdown(view, selectedTopics(view).map((n) => n.id));
    if (!md) return void new import_obsidian4.Notice("Select one or more topics to copy.");
    try {
      await navigator.clipboard.writeText(md);
    } catch {
      return void new import_obsidian4.Notice("Can't write to the clipboard.");
    }
    new import_obsidian4.Notice("Topics copied as Markdown.");
  }
  /** Pastes the clipboard's outline under the selected topic, or as a new map. */
  async pasteCommand(view, asNewMap) {
    const node = selectedNode(view);
    if (!asNewMap && !node) return void new import_obsidian4.Notice("Select the topic to paste under.");
    await this.pasteFromClipboard(view, asNewMap ? null : node.id);
  }
  /** Panel paste: under the selected topic (or the one being edited), as a new map when no topic is selected. */
  paste(view) {
    if (editingNode(view)) return this.runOnNode(view, (id) => this.pasteFromClipboard(view, id));
    void this.pasteFromClipboard(view, selectedNode(view)?.id ?? null);
  }
  async pasteFromClipboard(view, nodeId) {
    let text = "";
    try {
      text = await navigator.clipboard.readText();
    } catch {
      return void new import_obsidian4.Notice("Can't read the clipboard.");
    }
    if (!isOutline(text)) return void new import_obsidian4.Notice("The clipboard has no text to paste as topics.");
    if (nodeId) await pasteOutline(view, nodeId, text);
    else await newMapFromOutline(view, text);
  }
  /**
   * Keeps the topic being typed in as wide as its text. It runs on every input, and on every scene change for
   * text that arrives without one, such as a picked link suggestion; both are cheap, as the topic is looked up
   * only once per edit.
   */
  fitText(s) {
    const editing = this.silent(s.view) ? null : s.api.getAppState().editingTextElement;
    if (s.fit && s.fit.textId !== editing?.id) {
      endTextFit(s.fit);
      s.fit = null;
    }
    if (!editing) return;
    s.fit ?? (s.fit = startTextFit(s.view, editing));
    fitText(s.view, s.fit, editing);
  }
  panelActions(view) {
    const on = (action) => () => this.runOnNode(view, action);
    return {
      newMap: () => void newMap(view),
      addChild: on((id) => addChild(view, id)),
      addSibling: on((id) => addSibling(view, id, false)),
      addSummary: () => this.summarize(view),
      addBoundary: () => this.bound(view),
      addRelationship: () => this.relate(view),
      addCallout: on((id) => addCallout(view, id)),
      editNote: on((id) => this.writeNote(view, id)),
      toggleHighlight: () => this.highlight(view),
      edit: () => void this.edit(view),
      remove: () => void this.remove(view),
      toggleFold: () => this.runOnNode(view, (id) => toggleFold(view, id)),
      copy: () => void this.copyCommand(view),
      paste: () => void this.paste(view),
      duplicate: () => this.duplicate(view),
      promote: () => this.runOnNode(view, (id) => promote(view, id)),
      demote: () => this.runOnNode(view, (id) => demote(view, id)),
      reset: () => resetLayout(view, selectedNode(view)?.id),
      resetAll: () => resetAll(view, selectedNode(view)?.id),
      setStructure: (st) => this.runOnMap(view, (id) => setStructure(view, id, st)),
      setTheme: (t) => this.runOnMap(view, (id) => setTheme(view, id, t)),
      toggleAutoAlign: () => this.runOnMap(view, (id) => toggleAutoAlign(view, id)),
      togglePause: () => this.togglePause(),
      shortcut: (...actions) => this.shortcutHint(...actions)
    };
  }
  // ---------- notes ----------
  /** Draws the marks of the notes and the note open, as the drawing and the view now are. */
  refreshNotes(s) {
    const st = s.api.getAppState();
    if (s.note?.edit && st.viewModeEnabled) this.closeNote(s, true);
    const marks = this.silent(s.view) ? [] : noteMarks(s.view, s.note?.edit ? s.note.id : void 0);
    if (s.note && !marks.some((m) => m.id === s.note.id)) this.closeNote(s, false);
    s.notes.update(marks, s.note, st, s.view.contentEl, s.view.contentEl.querySelector(".excalidraw"), s.view.file?.path ?? "");
  }
  /** Opens the note of a topic next to its mark, or closes it when it is open. */
  toggleNote(view, id) {
    const s = this.states.get(view);
    if (!s) return;
    const same = s.note?.id === id;
    this.closeNote(s, false);
    if (!same) s.note = { id, edit: false };
    this.refreshNotes(s);
  }
  /** Opens the note of a topic for writing; it has a mark while it is written, even with no note yet. */
  writeNote(view, id) {
    const s = this.states.get(view);
    if (!s || s.api.getAppState().viewModeEnabled) return;
    if (s.note?.edit && s.note.id === id) return;
    this.closeNote(s, false);
    s.note = { id, edit: true };
    this.refreshNotes(s);
  }
  /** Keeps what is written in the note open and shows it. */
  finishNote(view) {
    const s = this.states.get(view);
    if (!s?.note) return;
    const id = s.note.id;
    this.closeNote(s, false);
    s.note = { id, edit: false };
    this.refreshNotes(s);
  }
  /** Closes the note open on the drawing, keeping what is written in it. */
  closeNote(s, refresh = true) {
    if (!s.note) return;
    const draft = s.note.edit ? s.notes.draft() : null;
    const id = s.note.id;
    s.note = null;
    if (draft !== null) setNote(s.view, id, draft);
    if (refresh) this.refreshNotes(s);
  }
  /** Runs the mind map action the key is a shortcut for; true when it took the key. */
  handleKey(e) {
    if (this.handled.has(e)) return true;
    if (this.paused || !e.isTrusted || e.isComposing) return false;
    const view = this.activeView();
    if (!view || !this.isMine(view)) return false;
    const target = e.target;
    if (!view.containerEl.contains(target) && target !== target.ownerDocument?.body) return false;
    const appState = view.excalidrawAPI.getAppState();
    if (appState.viewModeEnabled) return false;
    const run2 = this.keyAction(view, e, target, appState);
    if (!run2) return false;
    this.handled.add(e);
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    void run2();
    return true;
  }
  /** What the key does in the drawing, or null when it is no shortcut there and goes on to Excalidraw. */
  keyAction(view, e, target, appState) {
    const shortcuts = this.settings.shortcuts;
    const is = (a) => shortcuts[a].some((s) => matchesShortcut(e, s));
    const onNode = (action) => () => this.runOnNode(view, action);
    if (appState.editingTextElement) {
      if (e.defaultPrevented || target.ownerDocument.body.querySelector(":scope > .suggestion-container")) return null;
      const editorIs = (a) => shortcuts[a].some((s) => !typesText(s) && matchesShortcut(e, s));
      if (editingTitle(view) || editingCallout(view)) return editorIs("finishEditing") ? () => commitEditing(view) : null;
      if (!editingNode(view)) return null;
      if (editorIs("finishEditing")) return onNode(() => void 0);
      if (editorIs("addChild")) return onNode((id) => addChild(view, id));
      if (editorIs("editNote")) return onNode((id) => this.writeNote(view, id));
      return null;
    }
    if (target.isContentEditable || target.instanceOf(HTMLInputElement) || target.instanceOf(HTMLTextAreaElement)) return null;
    if (is("duplicate")) {
      const ids = selectedTopics(view).map((n) => n.id);
      return ids.length ? () => duplicateNodes(view, ids) : null;
    }
    const boundary = selectedBoundary(view);
    if (boundary) {
      if (is("moveUp") || is("moveDown")) {
        const up = is("moveUp");
        return () => moveBoundary(view, boundary, up);
      }
      if (is("remove")) return () => deleteBoundary(view, boundary);
      if ((is("edit") || is("addSibling")) && !e.repeat) return () => editBoundaryTitle(view, boundary);
      return null;
    }
    const callout = selectedCallout(view);
    if (callout) {
      if (is("remove")) return () => deleteCallout(view, callout);
      if ((is("edit") || is("addSibling")) && !e.repeat) return () => editCallout(view, callout);
      return null;
    }
    if (!selectedNode(view)) {
      const topics2 = is("remove") ? selectedTopics(view) : [];
      return topics2.length ? () => deleteNodes(view, topics2.map((n) => n.id), this.settings.allowDeleteCentralTopic) : null;
    }
    if (is("addChild")) return onNode((id) => addChild(view, id));
    if (is("addSibling")) return onNode((id) => addSibling(view, id, false));
    if (is("addSiblingAbove")) return onNode((id) => addSibling(view, id, true));
    if (is("remove")) return onNode((id) => deleteNode(view, id, this.settings.allowDeleteCentralTopic));
    if (is("edit")) return e.repeat ? null : onNode((id) => editNode(view, id));
    if (is("toggleFold")) return onNode((id) => toggleFold(view, id));
    if (is("editNote")) return e.repeat ? null : onNode((id) => this.writeNote(view, id));
    if (is("moveUp")) return onNode((id) => moveNode(view, id, true));
    if (is("moveDown")) return onNode((id) => moveNode(view, id, false));
    if (is("levelLeft")) return onNode((id) => changeLevel(view, id, "left"));
    if (is("levelRight")) return onNode((id) => changeLevel(view, id, "right"));
    const dir = SELECT.find(([a]) => is(a))?.[1];
    return dir ? onNode((id) => navigate(view, id, dir)) : null;
  }
};
var hasOwnElements = (els) => els.some((e) => !e.isDeleted && !!e.customData?.[KEY]);
var StructureModal = class extends import_obsidian4.FuzzySuggestModal {
  constructor(app, current, choose) {
    super(app);
    this.current = current;
    this.choose = choose;
    this.setPlaceholder("Structure of the mind map");
  }
  getItems() {
    return Object.keys(STRUCTURES);
  }
  getItemText(s) {
    return s === this.current ? `${STRUCTURES[s]} (current)` : STRUCTURES[s];
  }
  onChooseItem(s) {
    this.choose(s);
  }
};
var ThemeModal = class extends import_obsidian4.FuzzySuggestModal {
  constructor(app, current, choose) {
    super(app);
    this.current = current;
    this.choose = choose;
    this.setPlaceholder("Theme of the mind map");
  }
  getItems() {
    return themeOptions();
  }
  getItemText(t) {
    return t.id === this.current ? `${t.name} (current)` : t.name;
  }
  onChooseItem(t) {
    this.choose(t.id);
  }
};
var ConfirmModal = class extends import_obsidian4.Modal {
  constructor(app, heading, text, confirm, onConfirm) {
    super(app);
    this.heading = heading;
    this.text = text;
    this.confirm = confirm;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    this.setTitle(this.heading);
    this.contentEl.createEl("p", { text: this.text });
    new import_obsidian4.Setting(this.contentEl).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close())).addButton((b) => b.setButtonText(this.confirm).setDestructive().setCta().onClick(() => {
      this.close();
      this.onConfirm();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var RenameModal = class extends import_obsidian4.Modal {
  constructor(app, name, rename) {
    super(app);
    this.name = name;
    this.rename = rename;
  }
  onOpen() {
    this.setTitle("Rename theme");
    let value = this.name;
    const submit = () => {
      if (!value.trim()) return;
      this.rename(value.trim());
      this.close();
    };
    new import_obsidian4.Setting(this.contentEl).setName("Name").addText((t) => {
      t.setValue(value).onChange((v) => value = v);
      t.inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") submit();
      });
      window.setTimeout(() => t.inputEl.select(), 0);
    });
    new import_obsidian4.Setting(this.contentEl).addButton((b) => b.setButtonText("Rename").setCta().onClick(submit));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var MindMapSettingTab = class extends import_obsidian4.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  // Control keys are paths into the settings, such as "themes.0.colors.central.text".
  getControlValue(key) {
    return key.split(".").reduce((o, k) => o?.[k], this.plugin.settings);
  }
  async setControlValue(key, value) {
    const path = key.split(".");
    const last = path.pop();
    const target = path.reduce((o, k) => o[k], this.plugin.settings);
    target[last] = value;
    await this.plugin.saveSettings();
  }
  getSettingDefinitions() {
    return [
      {
        name: "Show control panel on desktop",
        desc: "The floating panel is always shown on mobile.",
        control: { type: "toggle", key: "showPanelOnDesktop" }
      },
      {
        name: "Control panel position",
        desc: "A row at the bottom or top of the drawing, or a column on its left or right side. On phones, where Excalidraw's own toolbars take the bottom, Bottom shows it at the top.",
        control: { type: "dropdown", key: "panelPosition", options: PANEL_POSITIONS }
      },
      {
        name: "Control panel style",
        desc: "How the panel looks: like Obsidian's own toolbars, in the accent color, standing out from the theme, see-through over the drawing, or with colored icons.",
        control: { type: "dropdown", key: "panelStyle", options: PANEL_STYLES }
      },
      {
        name: "Allow deleting the central topic",
        desc: "Deleting the central topic removes the whole mind map: every topic and connector. A central topic with no other topics can be deleted either way.",
        control: { type: "toggle", key: "allowDeleteCentralTopic" }
      },
      {
        name: "Ask what a new drawing is for",
        desc: "On a drawing without mind maps that is not yet anybody's, offer mind maps or plain Excalidraw instead of taking it over. With another plugin drawing its own kind of diagram enabled, the plugins always ask.",
        control: { type: "toggle", key: "askKind" }
      },
      {
        name: "Structure of new maps",
        desc: "How main topics are placed around the central topic. Each map keeps its own, changed from the panel's layout settings or the command palette.",
        control: { type: "dropdown", key: "structure", options: STRUCTURES }
      },
      {
        name: "Auto-align new maps",
        desc: "Topics always keep their automatic places: dropping a topic moves it among its siblings instead of leaving it where it is dropped. Each map keeps its own, changed from the panel's layout settings or the command palette.",
        control: { type: "toggle", key: "autoAlign" }
      },
      {
        name: "Theme of new maps",
        desc: "The colors of a map: a built-in theme or one of your own. Each map keeps its own, changed from the panel's theme menu or the command palette.",
        control: { type: "dropdown", key: "theme", options: Object.fromEntries(themeOptions().map((t) => [t.id, t.name])) }
      },
      {
        name: "Arrows instead of lines",
        desc: "Connectors point to the subtopic with an arrowhead. Used for connectors created from now on, and when you reset all.",
        control: { type: "toggle", key: "arrows" }
      },
      {
        type: "page",
        name: "Themes",
        desc: "Your own themes, which the panel's theme menu offers after the built-in ones. Add, edit, import and export them.",
        displayValue: () => String(this.plugin.settings.themes.length),
        items: [this.themeList(), this.themeTransfer()]
      },
      this.shortcutPage()
    ];
  }
  /** The keys of the mind map actions in the drawing, each changed like Obsidian's own hotkeys. */
  shortcutPage() {
    const shortcuts = this.plugin.settings.shortcuts;
    const changed = KEY_ACTIONS.filter((a) => !sameShortcuts(shortcuts[a], DEFAULT_SHORTCUTS[a])).length;
    return {
      type: "page",
      name: "Keyboard shortcuts",
      desc: "The keys that build and edit a map in the drawing. Copy, cut and paste stay on the system's keys; the commands, such as Add boundary, get hotkeys in Obsidian's Hotkeys settings.",
      displayValue: () => changed ? `${changed} changed` : "",
      items: [
        ...SHORTCUT_GROUPS.map((g) => ({ type: "group", heading: g.heading, items: g.actions.map((a) => this.shortcutRow(a)) })),
        {
          type: "group",
          items: [
            {
              name: "Restore all defaults",
              desc: "The shortcuts the mind map comes with, like XMind's.",
              disabled: () => !changed,
              action: () => {
                this.plugin.settings.shortcuts = structuredClone(DEFAULT_SHORTCUTS);
                void this.saveAndUpdate();
              }
            }
          ]
        }
      ]
    };
  }
  /** An action's shortcuts, each removable, a button that records another one, and one that restores its defaults. */
  shortcutRow(info) {
    const settings = this.plugin.settings;
    const mac = import_obsidian4.Platform.isMacOS;
    return {
      name: info.name,
      desc: info.desc,
      render: (s) => {
        const keys = s.controlEl.createDiv({ cls: "setting-command-hotkeys" });
        const list = settings.shortcuts[info.id];
        for (const k of list) {
          const chip = keys.createSpan({ cls: "setting-hotkey", text: formatShortcut(k, mac) });
          const del = chip.createSpan({ cls: "setting-hotkey-icon setting-delete-hotkey", attr: { "aria-label": "Remove this shortcut" } });
          (0, import_obsidian4.setIcon)(del, "x");
          del.addEventListener("click", () => {
            settings.shortcuts[info.id] = list.filter((x) => x !== k);
            void this.saveAndUpdate();
          });
        }
        if (!list.length) keys.createSpan({ cls: "setting-hotkey mod-empty", text: "Blank" });
        let stop = null;
        if (!sameShortcuts(list, DEFAULT_SHORTCUTS[info.id]))
          s.addExtraButton(
            (b) => b.setIcon("rotate-ccw").setTooltip("Restore default").onClick(() => {
              settings.shortcuts[info.id] = [...DEFAULT_SHORTCUTS[info.id]];
              void this.saveAndUpdate();
            })
          );
        s.addExtraButton(
          (b) => b.setIcon("circle-plus").setTooltip("Add shortcut").onClick(() => {
            if (stop) return;
            const chip = keys.createSpan({ cls: "setting-hotkey mod-active", text: "Press the keys\u2026" });
            stop = this.recordShortcut(keys.doc, (shortcut) => {
              stop = null;
              chip.remove();
              if (shortcut) this.addShortcut(info.id, shortcut);
            });
          })
        );
        return () => stop?.();
      }
    };
  }
  /**
   * Waits for the keys of a shortcut, taking them from Obsidian and the settings, which Escape would close.
   * Escape or a click elsewhere cancels. Returns a function that cancels it.
   */
  recordShortcut(doc, done) {
    const scope = new import_obsidian4.Scope();
    const finish = (shortcut) => {
      this.app.keymap.popScope(scope);
      doc.removeEventListener("pointerdown", cancel, true);
      done(shortcut);
    };
    const cancel = () => finish(null);
    scope.register(null, null, (e) => {
      if (e.key === "Escape") finish(null);
      else {
        const shortcut = shortcutOf(e);
        if (shortcut) finish(shortcut);
      }
      return false;
    });
    this.app.keymap.pushScope(scope);
    doc.addEventListener("pointerdown", cancel, true);
    return cancel;
  }
  /** Adds the shortcut to the action, taking it from the actions that would share the key. */
  addShortcut(action, shortcut) {
    const shortcuts = this.plugin.settings.shortcuts;
    const mac = import_obsidian4.Platform.isMacOS;
    if (action === "finishEditing" && typesText(shortcut))
      return void new import_obsidian4.Notice(`${formatShortcut(shortcut, mac)} types text, so it can't finish editing.`);
    if (shortcuts[action].includes(shortcut)) return;
    const taken = conflicts(shortcuts, action, shortcut);
    for (const a of taken) shortcuts[a] = shortcuts[a].filter((x) => x !== shortcut);
    shortcuts[action] = [...shortcuts[action], shortcut];
    if (taken.length) {
      const names = taken.map((a) => SHORTCUT_GROUPS.flatMap((g) => g.actions).find((x) => x.id === a).name);
      new import_obsidian4.Notice(`${formatShortcut(shortcut, mac)} no longer does: ${names.join(", ")}.`);
    }
    void this.saveAndUpdate();
  }
  /** The user's themes, each a page of its colors. */
  themeList() {
    const themes = this.plugin.settings.themes;
    return {
      type: "list",
      heading: "Your themes",
      emptyState: "No themes of your own. Add one, starting from any theme, or import one.",
      items: themes.map((t, i) => this.themePage(t, i)),
      onReorder: (from, to) => {
        themes.splice(to, 0, ...themes.splice(from, 1));
        void this.saveAndUpdate();
      },
      addItem: { name: "Add theme", action: (el) => this.chooseStart(el) }
    };
  }
  /** Lets the user pick the theme a new one starts as a copy of. */
  chooseStart(el) {
    const menu = new import_obsidian4.Menu();
    menu.addItem((i) => i.setTitle("Start from").setIsLabel(true));
    const options = themeOptions();
    for (const t of options) {
      if (t.user && !options[options.indexOf(t) - 1].user) menu.addSeparator();
      menu.addItem((i) => i.setTitle(themeTitle(t.id)).onClick(() => this.addThemes([{ name: `${t.name} copy`, colors: structuredClone(colorsOf(t.id)) }])));
    }
    const r = el.getBoundingClientRect();
    menu.showAtPosition({ x: r.left, y: r.bottom }, el.doc);
  }
  /** Adds themes with new ids, renamed when another theme has their name. */
  addThemes(added) {
    const themes = this.plugin.settings.themes;
    for (const t of added)
      themes.push({ id: newThemeId(themes.map((x) => x.id)), name: uniqueName(t.name, themes.map((x) => x.name)), colors: t.colors });
    void this.saveAndUpdate();
  }
  /** Deletes the theme after asking, and leaves its page. */
  deleteTheme(t) {
    new ConfirmModal(this.app, `Delete theme ${t.name}?`, "Maps with this theme keep their colors; topics added to them get the Classic colors.", "Delete", () => {
      const settings = this.plugin.settings;
      settings.themes = settings.themes.filter((x) => x !== t);
      settings.theme = validTheme(settings.theme, settings.themes);
      void this.plugin.saveSettings().then(() => {
        this.setting?.closePage?.();
        this.update();
      });
    }).open();
  }
  /** A theme's page: renaming and deleting it, then its colors. */
  themePage(t, i) {
    const color = (name, key) => ({ name, control: { type: "color", key: `themes.${i}.colors.${key}` } });
    const page = {
      type: "page",
      id: t.id,
      // Obsidian finds the open page by its id, the name by default, so renaming the theme keeps the page open
      name: t.name,
      desc: t.id === this.plugin.settings.theme ? "New maps get this theme." : void 0,
      items: [
        {
          type: "group",
          items: [
            {
              name: "Rename",
              desc: `Called ${t.name}.`,
              action: () => new RenameModal(this.app, t.name, (name) => {
                t.name = name;
                void this.saveAndUpdate();
              }).open()
            },
            { name: "Delete theme", desc: "Maps with this theme keep their colors.", action: () => this.deleteTheme(t) }
          ]
        },
        {
          type: "group",
          heading: "Central topic",
          items: [color("Text", "central.text"), color("Border", "central.border"), color("Background", "central.fill")]
        },
        {
          type: "group",
          heading: "Topics",
          items: [{ ...color("Text", "topicText"), desc: "Text of main topics and subtopics." }]
        },
        {
          type: "group",
          heading: "Summary",
          items: [color("Text", "summary.text"), color("Border and brace", "summary.border"), color("Background", "summary.fill")]
        },
        {
          type: "group",
          heading: "Boundary",
          items: [color("Line", "boundary.line"), color("Background", "boundary.fill"), color("Title text", "boundary.title"), color("Title background", "boundary.titleFill")]
        },
        {
          type: "group",
          heading: "Relationship",
          items: [color("Line and arrowhead", "relationship.line"), color("Label text", "relationship.text")]
        },
        {
          type: "group",
          heading: "Callout",
          items: [color("Text", "callout.text"), color("Background and tail", "callout.fill")]
        },
        {
          type: "group",
          heading: "Highlight",
          items: [color("Text", "highlight.text"), color("Background and halo", "highlight.fill")]
        },
        this.branchList(t.colors),
        {
          name: "Reset colors to defaults",
          desc: "Restores the default colors, branch colors included.",
          action: () => {
            t.colors = structuredClone(DEFAULT_COLORS);
            void this.saveAndUpdate();
          }
        }
      ]
    };
    return page;
  }
  /** Importing themes from the clipboard or a file, and exporting all of them. */
  themeTransfer() {
    const themes = this.plugin.settings.themes;
    return {
      type: "group",
      heading: "Import and export",
      items: [
        { name: "Import from the clipboard", desc: "Themes copied as JSON from another vault, or shared with you.", action: () => void this.importFromClipboard() },
        { name: "Import from a file", desc: "A JSON file of themes saved from another vault, or shared with you.", action: () => this.importFromFile() },
        { name: "Export to the clipboard", desc: "All your themes as JSON.", disabled: () => !themes.length, action: () => void this.copyThemes(themes) },
        { name: "Export as a file in the vault", desc: "All your themes as a JSON file at the root of the vault.", disabled: () => !themes.length, action: () => void this.saveThemes(themes, "Mind map themes") }
      ]
    };
  }
  async copyThemes(themes) {
    try {
      await navigator.clipboard.writeText(themesToJson(themes));
    } catch {
      return void new import_obsidian4.Notice("Can't write to the clipboard.");
    }
    new import_obsidian4.Notice(`${themes.length} ${themes.length === 1 ? "theme" : "themes"} copied to the clipboard.`);
  }
  /** Saves the themes as a JSON file at the root of the vault, numbered when the name is taken. */
  async saveThemes(themes, name) {
    const vault = this.app.vault;
    const base = name.replace(/[\\/:*?"<>|#^[\]]/g, "-").trim() || "Mind map themes";
    let path = (0, import_obsidian4.normalizePath)(`${base}.json`);
    for (let i = 2; vault.getAbstractFileByPath(path); i++) path = (0, import_obsidian4.normalizePath)(`${base} ${i}.json`);
    try {
      await vault.create(path, themesToJson(themes));
    } catch {
      return void new import_obsidian4.Notice(`Can't save ${path}.`);
    }
    new import_obsidian4.Notice(`Saved to ${path}.`);
  }
  importThemes(text) {
    const found = parseThemes(text);
    if (!found) return void new import_obsidian4.Notice("No themes to import.");
    this.addThemes(found);
    new import_obsidian4.Notice(found.length === 1 ? `Theme ${found[0].name} imported.` : `${found.length} themes imported.`);
  }
  async importFromClipboard() {
    let text = "";
    try {
      text = await navigator.clipboard.readText();
    } catch {
      return void new import_obsidian4.Notice("Can't read the clipboard.");
    }
    this.importThemes(text);
  }
  importFromFile() {
    const input = createEl("input", { attr: { type: "file", accept: ".json,application/json" } });
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      if (file) void file.text().then((text) => this.importThemes(text));
    });
    input.click();
  }
  /** Branch colors that main topics take in turn: line and border, then main topic background. */
  branchList(colors) {
    const branches = colors.branches;
    return {
      type: "list",
      heading: "Branches",
      items: branches.map((b, i) => ({
        name: `Branch ${i + 1}`,
        desc: i === 0 ? "Main topics take these in turn. Line and border, then main topic background." : void 0,
        render: (s) => {
          const picker = (label, get, set) => s.addColorPicker((p) => {
            p.setValue(get()).onChange(async (v) => {
              set(v);
              await this.plugin.saveSettings();
            });
            s.controlEl.lastElementChild?.setAttr("aria-label", label);
          });
          picker("Line and border", () => b.stroke, (v) => b.stroke = v);
          picker("Background", () => b.fill, (v) => b.fill = v);
        }
      })),
      onDelete: (i) => {
        if (branches.length <= 1) return void new import_obsidian4.Notice("At least one branch color is needed.");
        branches.splice(i, 1);
        void this.saveAndUpdate();
      },
      onReorder: (from, to) => {
        branches.splice(to, 0, ...branches.splice(from, 1));
        void this.saveAndUpdate();
      },
      addItem: {
        name: "Add branch color",
        action: () => {
          branches.push({ ...DEFAULT_COLORS.branches[branches.length % DEFAULT_COLORS.branches.length] });
          void this.saveAndUpdate();
        }
      }
    };
  }
  async saveAndUpdate() {
    await this.plugin.saveSettings();
    this.update();
  }
};

/* nosourcemap */