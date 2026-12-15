"use strict";

/*
 * 德语概览 · 语音时间戳（本地小插件）
 *
 * 唯一职责：在德语概览笔记里，把普通链接 [[sXX-mYY.mp3#t=…]]
 * 变成“本轮上方音频播放器”的定位并播放按钮。
 * - 不打开标签页，不换页面，不替换播放器，不改笔记内容，不注册快捷键。
 * - 不在此范围内的笔记/链接完全不拦截，交给 Obsidian 原样处理。
 * - 支持阅读视图的 <a class="internal-link"> 与实时预览（Live Preview）里
 *   Obsidian 渲染的 .cm-hmd-internal-link > .cm-underline（无 href 属性）。
 */

const { Plugin, Notice, MarkdownView } = require("obsidian");

const OVERVIEW_DIR = "语言学习/德语/AI对话数据/对话概览/";

function decodeSafely(value) {
  try {
    return decodeURIComponent(value);
  } catch (_) {
    return value;
  }
}

/** 解析 #t= 的时间：秒、MM:SS(.ss)、HH:MM:SS(.ss)，允许小数逗号。 */
function parseMediaTime(raw) {
  const text = String(raw || "").trim().replace(",", ".");
  if (/^\d+(\.\d+)?$/.test(text)) return Number(text);
  const parts = text.split(":");
  if (parts.length < 2 || parts.length > 3) return NaN;
  let total = 0;
  for (const part of parts) {
    if (!/^\d+(\.\d+)?$/.test(part)) return NaN;
    total = total * 60 + Number(part);
  }
  return total;
}

/** 仅识别以 .mp3#t=… 结尾的本地音频链接。 */
function parseTimestampHref(href) {
  if (typeof href !== "string") return null;
  const decoded = decodeSafely(href);
  const hashIndex = decoded.indexOf("#t=");
  if (hashIndex <= 0) return null;
  const filePart = decoded.slice(0, hashIndex).replace(/\\/g, "/");
  if (!/\.mp3$/i.test(filePart)) return null;
  const timePart = decoded.slice(hashIndex + 3).split("&")[0];
  const seconds = parseMediaTime(timePart);
  if (!Number.isFinite(seconds) || seconds < 0) return null;
  return {
    fileName: filePart.slice(filePart.lastIndexOf("/") + 1),
    seconds,
  };
}

function fileNameFromUrl(source) {
  if (!source) return "";
  let clean = decodeSafely(String(source));
  clean = clean.split("#")[0].split("?")[0].replace(/\\/g, "/");
  const name = clean.slice(clean.lastIndexOf("/") + 1);
  return /\.mp3$/i.test(name) ? name : "";
}

/** 音频文件名：优先播放器自身的 src，取不到再看宿主容器上的原始路径。 */
function audioFileName(audio, host) {
  const direct = [audio.currentSrc, audio.getAttribute("src"), audio.src];
  for (const source of direct) {
    const name = fileNameFromUrl(source);
    if (name) return name;
  }
  const candidates = [];
  if (host && host.getAttribute) candidates.push(host);
  const embed = audio.closest ? audio.closest(".internal-embed, .media-embed, .audio-embed") : null;
  if (embed) candidates.push(embed);
  if (host && host.closest) {
    const owner = host.closest(".internal-embed, .media-embed, .audio-embed, .mx-audio-view");
    if (owner) candidates.push(owner);
  }
  for (const node of candidates) {
    for (const attr of ["src", "data-src", "data-href"]) {
      const name = fileNameFromUrl(node.getAttribute(attr));
      if (name) return name;
    }
  }
  return "";
}

/** a 是否位于 b 之前（同一文档顺序）。 */
function isBefore(a, b) {
  return Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
}

function normalizeText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

const HEADING_SELECTOR = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  ".el-h1", ".el-h2", ".el-h3", ".el-h4", ".el-h5", ".el-h6",
  ".HyperMD-header",
].join(",");

function isRoundHeading(element) {
  return /^第\s*[0-9一二三四五六七八九十百零〇两]+\s*轮/.test(normalizeText(element.textContent));
}

module.exports = class VerbAudioTimestampsPlugin extends Plugin {
  async onload() {
    this.onWindowClick = (evt) => this.handleClick(evt);
    // window 捕获阶段：早于 Obsidian / Media Extended 的普通链接跳转。
    window.addEventListener("click", this.onWindowClick, true);
    this.register(() => window.removeEventListener("click", this.onWindowClick, true));
  }

  /**
   * 把一次普通点击解析成“时间戳链接”。
   * 1) 阅读视图：<a class="internal-link" data-href="…">，直接读 href。
   * 2) Live Preview：Obsidian 把 [[…|别名]] 渲染为
   *    .cm-hmd-internal-link > span.cm-underline，没有 href。
   *    用 CodeMirror 的 posAtDOM 得到点击所在的源码行号，再从 metadataCache
   *    取该行真实链接（link 字段才是 sXX-mYY.mp3#t=…）。
   * 返回 { element: 用于比较文档顺序的节点, href } 或 null。
   */
  resolveTimestampClick(target, view) {
    // —— 阅读视图 / 已渲染的普通内部链接 ——
    const anchor = target.closest("a.internal-link, .internal-link");
    if (anchor) {
      if (anchor.closest(".cm-content") || !view.containerEl.contains(anchor)) return null;
      return {
        element: anchor,
        href: anchor.getAttribute("data-href") || anchor.getAttribute("href"),
      };
    }

    // —— Live Preview 实时预览里的未展开内部链接 ——
    const wrap = target.closest(".cm-hmd-internal-link");
    if (!wrap || !view.containerEl.contains(wrap) || !view.file) return null;

    const cm = view.editor && view.editor.cm;
    if (!cm || typeof cm.posAtDOM !== "function" || !cm.state || !cm.state.doc) return null;

    let pos;
    try {
      pos = cm.posAtDOM(target, 0);
    } catch (_) {
      return null;
    }
    const sourceLine = cm.state.doc.lineAt(pos);
    const zeroBasedLine = sourceLine.number - 1;

    const cache = this.app.metadataCache.getFileCache(view.file);
    const links = (cache && cache.links) || [];
    const onLine = links.filter((l) => (
      l && l.position && l.position.start && l.position.start.line === zeroBasedLine
    ));
    let candidates = onLine.filter((l) => parseTimestampHref(l.link));

    // 极少数情况同一源码行有多个时间戳链接：按可见别名文字匹配点击的那一个。
    if (candidates.length > 1) {
      const clickedText = normalizeText(target.textContent);
      const byText = candidates.filter((l) => normalizeText(l.displayText) === clickedText);
      if (byText.length === 1) candidates = byText;
    }
    if (candidates.length !== 1) return null;
    return { element: wrap, href: candidates[0].link };
  }

  handleClick(evt) {
    if (!evt || evt.button !== 0) return;
    // Ctrl/Cmd/Shift/Alt+点击保持 Obsidian 原有的新标签等行为。
    if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
    const target = evt.target;
    if (!target || typeof target.closest !== "function") return;

    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view || !view.file) return;
    const filePath = view.file.path.replace(/\\/g, "/");
    if (!filePath.startsWith(OVERVIEW_DIR)) return;

    const resolved = this.resolveTimestampClick(target, view);
    if (!resolved) return;
    const parsed = parseTimestampHref(resolved.href);
    if (!parsed) return;

    // 只有命中“德语概览 + mp3#t=时间”的普通点击才接管。
    evt.preventDefault();
    evt.stopImmediatePropagation();
    evt.stopPropagation();

    const records = this.collectPlayers(view.containerEl);
    const audio = this.findRoundPlayer(view.containerEl, resolved.element, parsed.fileName, records);
    if (!audio) {
      new Notice("这一轮上方没有找到对应的播放器");
      return;
    }

    // 同一视图里若别的轮次还在响，先停掉，避免重叠。
    for (const record of records) {
      if (record.audio !== audio && !record.audio.paused) {
        try { record.audio.pause(); } catch (_) { /* 忽略单个播放器的异常 */ }
      }
    }

    const duration = Number(audio.duration);
    const position = Number.isFinite(duration) && duration > 0
      ? Math.min(parsed.seconds, duration)
      : parsed.seconds;

    try {
      audio.currentTime = position;
    } catch (_) {
      // 元数据尚未就绪时设置 currentTime 可能抛错；仍尝试立即播放。
    }

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err) => {
          new Notice(`音频播放失败：${(err && err.message) || err}`);
        });
      }
    } catch (err) {
      new Notice(`音频播放失败：${(err && err.message) || err}`);
    }
  }

  /**
   * 收集视图里的全部 <audio>。默认主题的播放器在普通 DOM，
   * Media Extended 等播放器把 <audio> 放进 shadow root，这里一并展开。
   * host 是位于主文档里的节点，用来判断它属于哪一轮。
   */
  collectPlayers(container) {
    const found = [];
    const seen = new Set();
    const add = (audio, host) => {
      if (audio && !seen.has(audio)) {
        seen.add(audio);
        found.push({ audio, host: host || audio });
      }
    };
    for (const audio of container.querySelectorAll("audio")) add(audio, audio);
    const hosts = container.querySelectorAll(
      ".mx-player-shadow-root, .mx-audio-view, .internal-embed, .media-embed, .audio-embed, [class*='audio-view'], [class*='player-shadow']"
    );
    for (const host of hosts) {
      let root = null;
      try { root = host.shadowRoot || null; } catch (_) { root = null; }
      if (!root) continue;
      for (const audio of root.querySelectorAll("audio")) add(audio, host);
    }
    return found;
  }

  /**
   * 找到本轮（最近的“第 N 轮”标题之后、点击位置之前）的音频播放器。
   * 必须同名 mp3；找不到返回 null，绝不改用上一轮的播放器或跳转。
   */
  findRoundPlayer(container, anchor, wantedFileName, providedRecords) {
    const records = providedRecords || this.collectPlayers(container);
    const before = records.filter((r) => isBefore(r.host, anchor));
    if (!before.length) return null;

    const headings = Array.from(container.querySelectorAll(HEADING_SELECTOR)).filter(isRoundHeading);
    let boundary = null;
    for (const heading of headings) {
      if (isBefore(heading, anchor)) boundary = heading;
      else break;
    }

    const wanted = wantedFileName.toLowerCase();
    for (let i = before.length - 1; i >= 0; i--) {
      const record = before[i];
      // 播放器必须在本轮标题之后；标题之前的属于上一轮。
      if (boundary && !isBefore(boundary, record.host)) continue;
      if (audioFileName(record.audio, record.host).toLowerCase() === wanted) return record.audio;
    }
    return null;
  }
};
