"use strict";

/*
 * 德语概览 · 语音时间戳（本地小插件）
 *
 * 唯一职责：在德语概览笔记里，把普通链接 [[sXX-mYY.mp3#t=…]]
 * 变成“本轮上方原生音频播放器”的定位并播放按钮。
 * - 不打开标签页，不换页面，不替换播放器，不改笔记内容，不注册快捷键。
 * - 不在此范围内的笔记/链接完全不拦截，交给 Obsidian 原样处理。
 */

const { Plugin, Notice, MarkdownView } = require("obsidian");
const fs = require("fs");
const os = require("os");
const nodePath = require("path");
const DEBUG = true;
const DEBUG_FILE = nodePath.join(os.tmpdir(), "verb-audio-timestamps-debug.log");
function debug(msg) {
  if (!DEBUG) return;
  try { fs.appendFileSync(DEBUG_FILE, `${new Date().toISOString()} ${msg}\n`, "utf8"); } catch (_) {}
}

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

function audioFileName(audio) {
  const direct = [audio.currentSrc, audio.getAttribute("src"), audio.src];
  for (const source of direct) {
    const name = fileNameFromUrl(source);
    if (name) return name;
  }
  // 个别渲染方式把原始路径放在 embed 容器上，作为兜底。
  const embed = audio.closest ? audio.closest(".internal-embed, .media-embed, .audio-embed") : null;
  if (embed) {
    const attrs = ["src", "data-src", "data-href"];
    for (const attr of attrs) {
      const name = fileNameFromUrl(embed.getAttribute(attr));
      if (name) return name;
    }
  }
  return "";
}

/** a 是否位于 b 之前（同一文档顺序）。 */
function isBefore(a, b) {
  return Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
}

const HEADING_SELECTOR = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  ".el-h1", ".el-h2", ".el-h3", ".el-h4", ".el-h5", ".el-h6",
  ".HyperMD-header",
].join(",");

function isRoundHeading(element) {
  const text = (element.textContent || "").replace(/\s+/g, " ").trim();
  return /^第\s*[0-9一二三四五六七八九十百零〇两]+\s*轮/.test(text);
}

module.exports = class VerbAudioTimestampsPlugin extends Plugin {
  async onload() {
    this.onWindowClick = (evt) => this.handleClick(evt);
    // window 捕获阶段：早于 Obsidian / Media Extended 的普通链接跳转。
    window.addEventListener("click", this.onWindowClick, true);
    this.register(() => window.removeEventListener("click", this.onWindowClick, true));
    debug("plugin loaded");
  }

  handleClick(evt) {
    try {
      const t = evt && evt.target;
      const view0 = this.app && this.app.workspace && this.app.workspace.getActiveViewOfType(MarkdownView);
      const chain = [];
      let n = t;
      for (let i = 0; i < 10 && n && n.nodeType === 1; i++) {
        const at = ["data-href", "href", "src", "data-src", "data-type", "data-path"].map((k) => `${k}=${n.getAttribute && n.getAttribute(k)}`).join(",");
        chain.push(`${n.tagName}.${String(n.className || "").slice(0, 90)}[${at}]`);
        n = n.parentElement;
      }
      debug(`RAWCLICK type=${evt && evt.type} button=${evt && evt.button} target=${t && t.tagName}.${t && String(t.className || "").slice(0,160)} active=${view0 && view0.file && view0.file.path} html=${t && t.outerHTML ? String(t.outerHTML).slice(0,520) : String(t)} CHAIN=${chain.join(" << ")}`);
    } catch (err) { debug("rawclick log error " + err); }
    if (!evt || evt.button !== 0) return;
    // Ctrl/Cmd/Shift/Alt+点击保持 Obsidian 原有的新标签等行为。
    if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
    const target = evt.target;
    if (!target || typeof target.closest !== "function") return;
    const link = target.closest("a.internal-link, .internal-link");
    if (!link) return;

    const href = link.getAttribute("data-href") || link.getAttribute("href");
    const parsed = parseTimestampHref(href);
    if (!parsed) return;

    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view || !view.file) return;
    const filePath = view.file.path.replace(/\\/g, "/");
    if (!filePath.startsWith(OVERVIEW_DIR)) return;
    if (!view.containerEl.contains(link)) return;

    try {
      const all = Array.from(view.containerEl.querySelectorAll("audio"));
      const hs = Array.from(view.containerEl.querySelectorAll(HEADING_SELECTOR)).filter(isRoundHeading);
      debug(`MATCH href=${href} parsed=${JSON.stringify(parsed)} link=${link.outerHTML.slice(0,300)} audios=${all.length}:${all.map((a) => `${audioFileName(a)}|paused=${a.paused}|ct=${a.currentTime}|rs=${a.readyState}`).join(" ; ")} headings=${hs.length}:${hs.map((h)=>`${h.tagName}.${h.className}|${(h.textContent||"").trim().slice(0,20)}`).join(" ; ")}`);
    } catch (err) { debug("match log error " + err); }
    // 只有命中“德语概览 + mp3#t=时间”的普通点击才接管。
    evt.preventDefault();
    evt.stopImmediatePropagation();
    evt.stopPropagation();

    const audio = this.findRoundPlayer(view.containerEl, link, parsed.fileName);
    if (!audio) {
      debug("NOT FOUND player for " + parsed.fileName);
      new Notice("这一轮上方没有找到对应的播放器");
      return;
    }
    debug(`FOUND player src=${audio.getAttribute("src")} currentSrc=${audio.currentSrc} dur=${audio.duration}`);

    // 同一视图里若别的轮次还在响，先停掉，避免重叠。
    for (const other of view.containerEl.querySelectorAll("audio")) {
      if (other !== audio && !other.paused) {
        try { other.pause(); } catch (_) { /* 忽略单个播放器的异常 */ }
      }
    }

    const duration = Number(audio.duration);
    const position = Number.isFinite(duration) && duration > 0
      ? Math.min(parsed.seconds, duration)
      : parsed.seconds;

    try {
      audio.currentTime = position;
      debug(`SEEK to=${position} currentTime=${audio.currentTime}`);
    } catch (_) {
      // 元数据尚未就绪时设置 currentTime 可能抛错；仍尝试立即播放。
      debug(`SEEK THREW ${_}`);
    }

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.then(() => debug(`PLAYING currentTime=${audio.currentTime} paused=${audio.paused}`)).catch((err) => {
          debug(`PLAY REJECTED ${err && err.name}:${err && err.message}`);
          new Notice(`音频播放失败：${(err && err.message) || err}`);
        });
      } else { debug("PLAY returned " + playPromise); }
    } catch (err) {
      debug(`PLAY THREW ${err && err.message}`);
      new Notice(`音频播放失败：${(err && err.message) || err}`);
    }
  }

  /**
   * 找到本轮（最近的“第 N 轮”标题之后、点击位置之前）的原生 <audio>。
   * 必须同名 mp3；找不到返回 null，绝不改用上一轮的播放器或跳转。
   */
  findRoundPlayer(container, link, wantedFileName) {
    const audios = Array.from(container.querySelectorAll("audio")).filter((a) => isBefore(a, link));
    if (!audios.length) return null;

    const headings = Array.from(container.querySelectorAll(HEADING_SELECTOR)).filter(isRoundHeading);
    let boundary = null;
    for (const heading of headings) {
      if (isBefore(heading, link)) boundary = heading;
      else break;
    }

    const wanted = wantedFileName.toLowerCase();
    for (let i = audios.length - 1; i >= 0; i--) {
      const audio = audios[i];
      // 播放器必须在本轮标题之后；标题之前的属于上一轮。
      if (boundary && !isBefore(boundary, audio)) continue;
      if (audioFileName(audio).toLowerCase() === wanted) return audio;
    }
    return null;
  }
};
