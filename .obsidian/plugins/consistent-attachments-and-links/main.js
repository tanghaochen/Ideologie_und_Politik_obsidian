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
  default: () => ConsistentAttachmentsAndLinksPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian14 = require("obsidian");

// src/broken-links.ts
var import_obsidian2 = require("obsidian");

// src/link-text.ts
var WIKI_LINK = /^(!?)\[\[([\s\S]*?)(?:(\\?\|)([\s\S]*))?\]\]$/;
var MARKDOWN_LINK = /^(!?)\[([\s\S]*)\]\(\s*(?:<([^<>\n]*)>|(\S*?))(\s+(?:"[^"]*"|'[^']*'|\([^()]*\)))?\s*\)$/;
function parseLinkText(original) {
  const wiki = WIKI_LINK.exec(original);
  if (wiki) {
    const { path: path2, subpath: subpath2 } = splitSubpath(wiki[2] ?? "");
    return {
      isAngled: false,
      isEmbed: wiki[1] === "!",
      isWiki: true,
      path: path2.trim(),
      separator: wiki[3] ?? "|",
      subpath: subpath2,
      text: wiki[4] ?? null,
      title: ""
    };
  }
  const markdown = MARKDOWN_LINK.exec(original);
  if (!markdown) {
    return null;
  }
  const { path, subpath } = splitSubpath(markdown[3] ?? markdown[4] ?? "");
  return {
    isAngled: markdown[3] !== void 0,
    isEmbed: markdown[1] === "!",
    isWiki: false,
    path: decodePath(path),
    separator: "|",
    subpath,
    text: markdown[2] ?? "",
    title: markdown[5] ?? ""
  };
}
function formatLinkText(link) {
  const prefix = link.isEmbed ? "!" : "";
  if (link.isWiki) {
    return `${prefix}[[${link.path}${link.subpath}${link.text === null ? "" : `${link.separator}${link.text}`}]]`;
  }
  const path = link.isAngled ? link.path.replaceAll("#", "%23") : encodePath(link.path).replaceAll("#", "%23");
  const target = link.isAngled ? `<${path}${link.subpath}>` : `${path}${link.subpath}`;
  return `${prefix}[${link.text ?? ""}](${target}${link.title})`;
}
function toMarkdownLink(link, path, displayText) {
  const raw = link.text ?? (link.isEmbed && !/\.md$/i.test(path) ? "" : displayText);
  return formatLinkText({
    ...link,
    isWiki: false,
    path,
    // A space or a `)` would end the link.
    subpath: encodePath(link.subpath),
    text: raw.replace(/\\?[[\]]/g, (match) => match.startsWith("\\") ? match : `\\${match}`)
  });
}
function toWikilink(link, path, name, isInTable2) {
  const text = (link.text ?? "").replace(/\\([!-/:-@[-`{-~])/g, "$1");
  const subpath = decodePath(link.subpath);
  if (link.title !== "" || /[[\]|\n]/.test(text) || /[[\]|#^]/.test(path) || /[[\]|\n]/.test(subpath)) {
    return null;
  }
  const isTextNeeded = link.isEmbed ? text !== "" : text !== name || subpath !== "";
  return formatLinkText({ ...link, isWiki: true, path, separator: isInTable2 ? "\\|" : "|", subpath, text: isTextNeeded ? text : null });
}
function decodePath(path) {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}
function encodePath(path) {
  return path.replace(/[\u0000-\u0020%()<>\\]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`);
}
function splitSubpath(target) {
  const index = target.indexOf("#");
  return index === -1 ? { path: target, subpath: "" } : { path: target.slice(0, index), subpath: target.slice(index) };
}

// src/paths.ts
function basename(path) {
  return path.slice(path.lastIndexOf("/") + 1);
}
function dirname(path) {
  const index = path.lastIndexOf("/");
  return index === -1 ? "" : path.slice(0, index);
}
function splitExtension(name, compoundExtensions = []) {
  const lower = name.toLowerCase();
  const compound = compoundExtensions.find((extension) => extension && lower.endsWith(extension.toLowerCase()));
  const index = compound ? name.length - compound.length : name.lastIndexOf(".");
  return index <= 0 ? { extension: "", stem: name } : { extension: name.slice(index), stem: name.slice(0, index) };
}
function isInFolder(path, folder) {
  return folder === "" || path.startsWith(`${folder}/`);
}
function join(...parts) {
  const result = [];
  for (const segment of parts.join("/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment !== "..") {
      result.push(segment);
    } else if (result.pop() === void 0) {
      return null;
    }
  }
  return result.join("/");
}
function relativePath(fromFolder, toPath) {
  const from = fromFolder === "" ? [] : fromFolder.split("/");
  const to = toPath.split("/");
  let common = 0;
  while (common < from.length && common < to.length - 1 && from[common] === to[common]) {
    common++;
  }
  return [...from.slice(common).map(() => ".."), ...to.slice(common)].join("/");
}
var PathMatcher = class {
  tests;
  constructor(entries) {
    this.tests = entries.map((entry) => entry.trim()).filter(Boolean).map(createTest);
  }
  get isEmpty() {
    return this.tests.length === 0;
  }
  matches(path) {
    return this.tests.some((test) => test(path));
  }
};
function getPathListError(entries) {
  for (const entry of entries) {
    try {
      createTest(entry.trim());
    } catch {
      return `Invalid regular expression: ${entry}`;
    }
  }
  return null;
}
function createTest(entry) {
  const regExpMatch = /^\/(.+)\/([imsu]*)$/s.exec(entry);
  if (regExpMatch) {
    const regExp = new RegExp(regExpMatch[1] ?? "", regExpMatch[2]);
    return (path) => regExp.test(path);
  }
  const isFolderOnly = entry.endsWith("/");
  const plain = entry.replace(/^\/+|\/+$/g, "").normalize("NFC");
  if (/[*?]/.test(plain)) {
    const source = plain.split(/(\*\*\/?|\*|\?)/).map((part) => {
      switch (part) {
        case "*":
          return "[^/]*";
        case "**":
          return ".*";
        case "**/":
          return "(?:.*/)?";
        case "?":
          return "[^/]";
        default:
          return part.replace(/[.+^${}()|[\]\\]/g, String.raw`\$&`);
      }
    }).join("");
    const prefix = plain.includes("/") ? "" : "(?:.*/)?";
    const regExp = new RegExp(`^${prefix}${source}${isFolderOnly ? "/" : "(?:/|$)"}`, "i");
    return (path) => regExp.test(path);
  }
  const lower = plain.toLowerCase();
  return (path) => lower === "" || path.toLowerCase() === lower || path.toLowerCase().startsWith(`${lower}/`);
}

// src/links.ts
var CACHE_RETRY_COUNT = 50;
var CACHE_RETRY_DELAY = 100;
function getRefs(cache) {
  if (!cache) {
    return [];
  }
  const inText = [
    ...(cache.links ?? []).map((link) => ({ isEmbed: false, link })),
    ...(cache.embeds ?? []).map((link) => ({ isEmbed: true, link }))
  ].map(({ isEmbed, link }) => ({
    displayText: link.displayText ?? "",
    isEmbed,
    key: null,
    line: link.position.start.line + 1,
    link: link.link,
    original: link.original,
    range: { end: link.position.end.offset, start: link.position.start.offset }
  })).sort((a, b) => (a.range?.start ?? 0) - (b.range?.start ?? 0));
  const inProperties = (cache.frontmatterLinks ?? []).map((link) => ({
    displayText: link.displayText ?? "",
    isEmbed: false,
    key: link.key,
    line: 0,
    link: link.link,
    original: link.original,
    range: null
  }));
  return [...inText, ...inProperties];
}
var linkNames = /* @__PURE__ */ new WeakMap();
function getLinkName(path) {
  return basename(path).normalize("NFC").toLowerCase().replace(/\.md$/, "");
}
function getLinkNames(cache) {
  if (!cache) {
    return /* @__PURE__ */ new Set();
  }
  let names = linkNames.get(cache);
  if (!names) {
    names = new Set(getRefs(cache).map((ref) => getLinkName(parseLinkText(ref.original)?.path ?? ref.link)));
    linkNames.set(cache, names);
  }
  return names;
}
function resolveRef(app, ref, sourcePath) {
  const parsed = parseLinkText(ref.original);
  const path = parsed ? parsed.path : ref.link.replace(/#.*$/s, "");
  return path === "" ? null : resolvePath(app, path, sourcePath, parsed?.isWiki ?? true);
}
function resolvePath(app, path, sourcePath, isWiki) {
  const found = app.metadataCache.getFirstLinkpathDest(path, sourcePath);
  const exact = isWiki ? null : getExactTarget(app, path, sourcePath);
  if (!exact || !found || exact === found) {
    return exact ?? found;
  }
  const isFromRoot = !/^\.\.?\//.test(path) && app.vault.getConfig("newLinkFormat") !== "relative" && isAt(found, join(path));
  return isFromRoot ? found : exact;
}
function isAt(file, path) {
  return path !== null && (file.path === path || file.path === `${path}.md`);
}
function isExactPath(app, path, sourcePath, target) {
  return getExactTarget(app, path, sourcePath) === target || isAt(target, join(path));
}
function getExactTarget(app, path, sourcePath) {
  const fullPath = path.startsWith("/") ? join(path) : join(dirname(sourcePath), path);
  if (fullPath === null || fullPath === "") {
    return null;
  }
  return app.vault.getFileByPath(fullPath) ?? app.vault.getFileByPath(`${fullPath}.md`);
}
function getPathStyle(app, link, sourcePath, target) {
  if (link.path.startsWith("/")) {
    return "root";
  }
  const isRelative = getExactTarget(app, link.path, sourcePath) === target;
  if (isRelative) {
    const isDeliberate = !link.isWiki || /^\.\.?\//.test(link.path) || app.vault.getConfig("newLinkFormat") === "relative";
    return isDeliberate ? "relative" : "obsidian";
  }
  return link.path === target.path || `${link.path}.md` === target.path ? "absolute" : "obsidian";
}
function getLinkPath(app, params) {
  const path = getStyledPath(app, params);
  if (!path.includes("#")) {
    return path;
  }
  const segments = path.slice(path.lastIndexOf("#") + 1).split("/").slice(1);
  for (let index = segments.length - 1; index >= 0; index--) {
    const shortPath = segments.slice(index).join("/");
    if (app.metadataCache.getFirstLinkpathDest(shortPath, params.sourcePath) === params.target) {
      return shortPath;
    }
  }
  return path;
}
function getStyledPath(app, params) {
  const { isWiki, sourcePath, style, target } = params;
  const targetPath = isWiki && target.extension === "md" ? target.path.replace(/\.md$/i, "") : target.path;
  switch (style) {
    case "absolute":
      return targetPath;
    case "relative":
      return relativePath(dirname(sourcePath), targetPath);
    case "root":
      return `/${targetPath}`;
    default: {
      const format = app.vault.getConfig("newLinkFormat");
      if (format === "relative") {
        return relativePath(dirname(sourcePath), targetPath);
      }
      return format === "absolute" ? targetPath : app.metadataCache.fileToLinktext(target, sourcePath, isWiki);
    }
  }
}
async function editRefs(app, note, convert) {
  for (let attempt = 0; attempt < CACHE_RETRY_COUNT; attempt++) {
    if (app.vault.getFileByPath(note.path) !== note) {
      return 0;
    }
    const content = await app.vault.read(note);
    const cache = app.metadataCache.getFileCache(note);
    const refs = getRefs(cache);
    if (!cache || !isCurrent(content, cache, refs)) {
      await sleep(CACHE_RETRY_DELAY);
      continue;
    }
    const changes = refs.map((ref, index) => ({ newText: convert(ref, index, refs, content), ref })).filter((change) => change.newText !== null && change.newText !== change.ref.original);
    if (changes.length === 0) {
      return 0;
    }
    const newContent = applyChanges(content, cache.frontmatterPosition?.end.offset ?? 0, changes);
    let isWritten = false;
    await app.vault.process(note, (current) => {
      isWritten = current === content;
      return isWritten ? newContent : current;
    });
    if (isWritten) {
      return changes.length;
    }
  }
  console.warn(`Consistent Attachments and Links: the links of ${note.path} were not updated, because Obsidian has not indexed the note.`);
  return 0;
}
function isInTable(app, ref, note, content) {
  const { end, start } = ref.range ?? { end: 0, start: 0 };
  const lineEnd = content.indexOf("\n", end);
  const rest = content.slice(content.lastIndexOf("\n", start - 1) + 1, start) + content.slice(end, lineEnd === -1 ? content.length : lineEnd);
  return rest.replace(/!?\[\[[^\]\n]*\]\]/g, "").includes("|") || (app.metadataCache.getFileCache(note)?.sections?.some(({ position, type }) => type === "table" && position.start.offset <= start && start < position.end.offset) ?? false);
}
function applyChanges(content, frontmatterEnd, changes) {
  const inText = changes.flatMap(({ newText, ref: { original, range } }) => range ? [{ ...range, newText, original }] : []);
  const result = applyTextChanges(content, 0, inText);
  return replaceInFrontmatter(result.slice(0, frontmatterEnd), changes.filter(({ ref }) => !ref.range)) + result.slice(frontmatterEnd);
}
function applyTextChanges(text, offset, changes) {
  const sorted = [...changes].sort((a, b) => a.start - b.start || b.end - a.end);
  let result = "";
  let position = 0;
  let index = 0;
  while (index < sorted.length) {
    const change = sorted[index];
    if (!change) {
      break;
    }
    const inner = [];
    for (index++; (sorted[index]?.start ?? Infinity) < change.end; index++) {
      const other = sorted[index];
      const start = (other?.start ?? 0) - change.start;
      if (other && change.newText.startsWith(other.original, start)) {
        inner.push(other);
      }
    }
    result += text.slice(position, change.start - offset) + applyTextChanges(change.newText, change.start, inner);
    position = change.end - offset;
  }
  return result + text.slice(position);
}
function replaceInFrontmatter(frontmatter, changes) {
  if (changes.length === 0) {
    return frontmatter;
  }
  const replacements = /* @__PURE__ */ new Map();
  for (const { newText, ref: { original } } of changes) {
    const inSingleQuotes = (text) => `'${text.replaceAll("'", "''")}'`;
    replacements.set(JSON.stringify(original), JSON.stringify(newText)).set(inSingleQuotes(original), inSingleQuotes(newText)).set(original, newText);
  }
  const keys = [...replacements.keys()].sort((a, b) => b.length - a.length).map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`));
  return frontmatter.replace(new RegExp(keys.join("|"), "g"), (match, offset) => {
    const newText = replacements.get(match) ?? match;
    const before = frontmatter.slice(frontmatter.lastIndexOf("\n", offset) + 1, offset);
    return !/^["']/.test(match) && /["']/.test(before) && /["']/.test(newText) ? match : newText;
  });
}
function sleep(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}
function isCurrent(content, cache, refs) {
  return refs.every((ref) => !ref.range || content.slice(ref.range.start, ref.range.end) === ref.original) && (cache.sections?.at(-1)?.position.end.offset ?? 0) <= content.length;
}
function isSameLink(link, { name, target }) {
  const names = [name, getLinkName(target.path)];
  return names.includes(getLinkName(link.path)) || names.includes(getLinkName(decodePath(link.path + link.subpath)));
}
var LinkSnapshot = class _LinkSnapshot {
  app;
  fragileNotes = /* @__PURE__ */ new Map();
  notes = /* @__PURE__ */ new Map();
  constructor(app) {
    this.app = app;
  }
  /** Covers the links to the given files and the links inside them. */
  static async create(app, files, options = {}) {
    const { earlier = [], fragileNotes = /* @__PURE__ */ new Map(), isThorough = false, newPaths = [] } = options;
    const isEveryLinkFragile = newPaths.some((path) => path.includes("%"));
    const result = new _LinkSnapshot(app);
    const paths = new Set([...files].map((file) => file.path));
    const names = new Set([...paths].map(getLinkName));
    const describe = (source) => {
      const cache = app.metadataCache.getFileCache(source);
      const isMoving = paths.has(source.path);
      const targets = Object.keys(app.metadataCache.resolvedLinks[source.path] ?? {});
      const isNamed = () => [...getLinkNames(cache)].some((name) => names.has(name));
      if (!isThorough && !isMoving && !targets.some((target) => paths.has(target)) && !isNamed()) {
        return null;
      }
      const refs = getRefs(cache);
      const targetFiles = refs.map((ref) => resolveRef(app, ref, source.path));
      const isFragile = isEveryLinkFragile || targetFiles.some((target) => target?.path.includes("%")) || refs.some((ref, index) => isInside(refs[index + 1], ref));
      const expected = refs.map((ref, index) => {
        const link = parseLinkText(ref.original);
        const target = targetFiles[index];
        const isCovered = earlier.some(({ notes }) => {
          const known = notes.get(source);
          const wanted = known?.length === refs.length ? known[index] : null;
          return wanted && wanted.target !== target;
        });
        if (!link || !target || isCovered || !isMoving && !isFragile && !paths.has(target.path)) {
          return null;
        }
        const style = getPathStyle(app, link, source.path, target);
        const isExact = style === "relative" && link.path === getLinkPath(app, { isWiki: link.isWiki, sourcePath: source.path, style, target });
        return { hadPercent: target.path.includes("%"), isExact, name: getLinkName(link.path), style, subpath: link.subpath, target };
      });
      return { expected, isFragile, isIndexed: cache !== null, refs };
    };
    const unsure = [];
    for (const source of app.vault.getMarkdownFiles()) {
      const note = describe(source);
      if (note) {
        result.notes.set(source, note.expected);
        if (!note.isIndexed || note.isFragile && !fragileNotes.has(source)) {
          unsure.push(source);
        }
      }
    }
    const deadline = Date.now() + CACHE_RETRY_COUNT * CACHE_RETRY_DELAY;
    for (const source of unsure) {
      for (; ; ) {
        const content = await app.vault.read(source);
        const note = describe(source);
        if (note?.isIndexed && note.refs.every(({ original, range }) => !range || content.slice(range.start, range.end) === original)) {
          const { expected, isFragile, refs } = note;
          result.notes.set(source, expected);
          if (isFragile && !fragileNotes.has(source)) {
            const fragileNote = { content, expected, isEveryLinkFragile, refs };
            fragileNotes.set(source, fragileNote);
            result.fragileNotes.set(source, fragileNote);
          }
          break;
        }
        if (Date.now() > deadline) {
          break;
        }
        await sleep(CACHE_RETRY_DELAY);
      }
    }
    return result;
  }
  async repair(renamed) {
    for (const [source, note] of this.fragileNotes) {
      await this.repairFragile(source, note, renamed);
    }
    for (const [source, expected] of this.notes) {
      await editRefs(this.app, source, (ref, index, refs) => {
        const wanted = expected[index];
        return wanted && refs.length === expected.length ? this.getNewText(source, ref, wanted, renamed) : null;
      });
    }
  }
  getNewText(source, ref, wanted, renamed) {
    const link = parseLinkText(ref.original);
    if (!link || !wanted.target.parent || !isSameLink(link, wanted)) {
      return null;
    }
    const text = renamed?.target === wanted.target && link.text === renamed.oldName ? renamed.target.basename : link.text;
    const isValid = wanted.style === "relative" || wanted.style === "root" ? getExactTarget(this.app, link.path, source.path) === wanted.target : resolvePath(this.app, link.path, source.path, link.isWiki) === wanted.target;
    const { subpath } = wanted;
    const isKept = isValid && (!wanted.isExact || link.path.includes("#"));
    const path = isKept ? link.path : getLinkPath(this.app, { isWiki: link.isWiki, sourcePath: source.path, style: wanted.style, target: wanted.target });
    return path === link.path && subpath === link.subpath && text === link.text ? null : formatLinkText({ ...link, path, subpath, text });
  }
  /**
   * Obsidian replaces a link and the one inside it by their old positions, which mixes them up. And `%%`, which comes from
   * `50% off.png`, starts a comment. So the lines with such links are written again from the text that the note had before.
   */
  async repairFragile(source, { content, expected, isEveryLinkFragile, refs }, renamed) {
    if (this.app.vault.getFileByPath(source.path) !== source || expected.some((wanted) => wanted && !wanted.target.parent)) {
      return;
    }
    const oldLines = content.split("\n");
    const fragileLines = /* @__PURE__ */ new Map();
    let start = 0;
    for (const [index, line] of oldLines.entries()) {
      const end = start + line.length;
      const inLine = refs.flatMap((ref, refIndex) => ref.range && ref.range.start >= start && ref.range.end <= end ? [{ ref, wanted: expected[refIndex] }] : []);
      if (inLine.some(({ ref, wanted }, position) => wanted && (isEveryLinkFragile || wanted.target.path.includes("%") || wanted.hadPercent) || isInside(inLine[position + 1]?.ref, ref))) {
        const changes = inLine.flatMap(({ ref, wanted }) => {
          const newText = wanted ? this.getNewText(source, ref, wanted, renamed) : null;
          return newText !== null && ref.range ? [{ ...ref.range, newText, original: ref.original }] : [];
        });
        const newLine = applyTextChanges(line, start, changes);
        const paths = inLine.flatMap(({ wanted }) => wanted ? [wanted.target.path, encodePath(wanted.target.path)] : []);
        fragileLines.set(index, { isSame: (current2) => hasOnlyKnownWords(current2, [line, newLine, ...paths]), newLine });
      }
      start = end + 1;
    }
    const lineNumbers = new Set(refs.map((ref) => ref.line - 1));
    const update = (current2) => {
      const lines = current2.split("\n");
      const isEdited = lines.length !== oldLines.length || oldLines.some((line, index) => !lineNumbers.has(index) && !isFrontmatterLine(index) && line !== lines[index]);
      return isEdited ? current2 : lines.map((line, index) => {
        const fragileLine = fragileLines.get(index);
        return fragileLine?.isSame(line) ? fragileLine.newLine : line;
      }).join("\n");
    };
    const frontmatterEnd = oldLines[0]?.trimEnd() === "---" ? oldLines.findIndex((line, index) => index > 0 && line.trimEnd() === "---") : -1;
    const isFrontmatterLine = (index) => index <= frontmatterEnd;
    const current = await this.app.vault.read(source);
    if (update(current) !== current) {
      await this.app.vault.process(source, update);
    }
    for (let attempt = 0; attempt < CACHE_RETRY_COUNT; attempt++) {
      const known = getRefs(this.app.metadataCache.getFileCache(source));
      const written = await this.app.vault.read(source);
      if (known.length === refs.length && known.every(({ original, range }) => !range || written.slice(range.start, range.end) === original)) {
        return;
      }
      await sleep(CACHE_RETRY_DELAY);
    }
  }
};
function hasOnlyKnownWords(line, knownTexts) {
  const known = knownTexts.join("\n");
  return (line.match(/[\p{L}\p{N}]+/gu) ?? []).every((word) => known.includes(word));
}
function isInside(inner, outer) {
  return Boolean(inner?.range && outer.range && inner.range.start >= outer.range.start && inner.range.end <= outer.range.end);
}

// src/plain-paths.ts
var FRONTMATTER = /^---[ \t]*\r?\n([\s\S]*?\r?\n)---[ \t]*(?:\r?\n|$)/;
var PROPERTY_VALUE = /^([ \t]*(?:-[ \t]+)*(?:[^\s:"'#[\]{}-][^:\n"']*:[ \t]+)?)(?:"([^"\\\n]+)"|'([^'\n]+)'|([^\s"'#&*!|>%@`[\]{}][^\n]*?))[ \t]*\r?$/gm;
var TAG = /<[a-z][a-z\d]*\s(?:"[^"]*"|'[^']*'|[^"'<>])*>/gi;
var PATH_ATTRIBUTE = /(\s(?:data|href|poster|src)\s*=\s*)(?:"([^"\n]+)"|'([^'\n]+)')/gi;
var BASE_PATH = /(\b(?:hasLink|inFolder|link)\(\s*|\bfile\.(?:folder|path)\s*[!=]=\s*)(?:"([^"\\\n]+)"|'([^'\\\n]+)')/g;
var CODE_BLOCK = /^[ \t>]*(?:(?:[-*+]|\d+[.)])[ \t]+)*(`{3,}(?!.*`)|~{3,})([^\n]*)[\s\S]*?(?:^[ \t>]*\1[`~]*[ \t\r]*$|$(?![\s\S]))/gm;
var URL_START = /^(?:[a-z][a-z\d+.-]*:|#|\/\/)/i;
function findPlainPaths(content, isBase) {
  if (isBase) {
    return findBasePaths(content, 0);
  }
  const result = [];
  const frontmatter = FRONTMATTER.exec(content);
  const bodyStart = frontmatter?.[0].length ?? 0;
  if (frontmatter?.[1] !== void 0) {
    const start = frontmatter[0].indexOf("\n") + 1;
    for (const match of frontmatter[1].matchAll(PROPERTY_VALUE)) {
      add(result, "property", start + match.index, match);
    }
  }
  let position = bodyStart;
  const body = content.slice(bodyStart);
  for (const block of body.matchAll(CODE_BLOCK)) {
    const start = bodyStart + block.index;
    result.push(...findHtmlPaths(content.slice(position, start), position));
    if (/^\s*base\b/.test(block[2] ?? "")) {
      result.push(...findBasePaths(block[0], start));
    }
    position = start + block[0].length;
  }
  result.push(...findHtmlPaths(content.slice(position), position));
  return result;
}
function replacePlainPaths(content, paths, newTexts) {
  let result = "";
  let position = 0;
  for (const [index, { end, start }] of paths.entries()) {
    const newText = newTexts[index];
    if (newText !== null && newText !== void 0) {
      result += content.slice(position, start) + newText;
      position = end;
    }
  }
  return result + content.slice(position);
}
function decodePlainPath({ kind, text }) {
  if (kind !== "html") {
    return text;
  }
  const plain = text.replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
  try {
    return decodeURIComponent(plain);
  } catch {
    return plain;
  }
}
function encodePlainPath(path, { kind, text }) {
  if (kind === "html") {
    const isEncoded = /%[\da-f]{2}/i.test(text);
    return path.replace(isEncoded ? /[%"'<>#?& ]/g : /[%"'<>#?&]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`);
  }
  return /["'\\\n]|: | #|^[-?:,[\]{}#&*!|>%@`\s]/.test(path) ? null : path;
}
function add(result, kind, offset, match) {
  const text = match[2] ?? match[3] ?? match[4] ?? "";
  if (URL_START.test(text) || text.includes("[[")) {
    return;
  }
  const start = offset + (match[1]?.length ?? 0) + (match[4] === void 0 ? 1 : 0);
  result.push({ end: start + text.length, kind, start, text });
}
function findBasePaths(content, offset) {
  const result = [];
  for (const match of content.matchAll(BASE_PATH)) {
    add(result, /inFolder|folder/.test(match[1] ?? "") ? "base-folder" : "base-file", offset + match.index, match);
  }
  return result;
}
function findHtmlPaths(content, offset) {
  const result = [];
  for (const tag of content.matchAll(TAG)) {
    const before = content.slice(content.lastIndexOf("\n", tag.index) + 1, tag.index);
    if ((before.match(/`/g)?.length ?? 0) % 2 === 1) {
      continue;
    }
    for (const match of tag[0].matchAll(PATH_ATTRIBUTE)) {
      add(result, "html", offset + tag.index + match.index, match);
    }
  }
  return result;
}

// src/text-mentions.ts
var ATTRIBUTES = /\b(?:background|data|href|poster|src|srcset|style)\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+)/gi;
var CODE_BLOCKS = /^[ \t>]*(?:(?:[-*+]|\d+[.)])[ \t]+)*(`{3,}(?!.*`)|~{3,})[\s\S]*?(?:^[ \t>]*\1[`~]*[ \t\r]*$|$(?![\s\S]))/gm;
var DATA_URIS = /\bdata:[\w+.\-/]*[;,][^\s"')>]*/gi;
var FRONTMATTER2 = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
var PROPERTY_LINKS = /"\[\[[^\]\n"]*\]\]"|'\[\[[^\]\n']*\]\]'/g;
var REFERENCES = /^[ \t>]*\[(?!\^)[^\]\n]+\]:[ \t]*(<[^>\n]*>|\S+)/gm;
var HTML_COMMENTS = /<!--[\s\S]*?(?:-->|$(?![\s\S]))/g;
var PROPERTY_KEYS = /^[ \t]*(?:-[ \t]+)*(?:[^:\n"']+:[ \t]+)?/gm;
var NAMED_ENTITIES = { amp: "&", apos: "'", gt: ">", lt: "<", nbsp: "\xA0", quot: '"' };
var PATH_DELIMITERS = /["'`=([|\n<>{}:]/;
function getMentionText(content, isBase, indexedLinks) {
  const parts = isBase ? [content] : [
    (FRONTMATTER2.exec(content)?.[1] ?? "").replace(PROPERTY_LINKS, (link) => !indexedLinks || indexedLinks.has(link.slice(1, -1)) ? "" : link).replace(PROPERTY_KEYS, ""),
    ...[HTML_COMMENTS, REFERENCES].flatMap((expression) => [...content.matchAll(expression)].map((match) => match[1] ?? match[0])),
    ...[...content.matchAll(ATTRIBUTES)].map((match) => match[1] ?? ""),
    ...[...content.matchAll(CODE_BLOCKS)].map((match) => match[0])
  ];
  const text = parts.map((part) => part.replace(DATA_URIS, "")).filter((part) => !/^["'\s]*$/.test(part)).join("\n").normalize("NFC");
  const decoded = decode(text);
  return decoded === text ? text : `${text}
${decoded}`;
}
function getSearchText(text) {
  return `${text.normalize("NFC")}
${decode(text)}`.toLowerCase();
}
function findMentionedPaths(text, fileName) {
  const result = /* @__PURE__ */ new Set();
  const name = fileName.toLowerCase();
  const lower = text.toLowerCase();
  const source = lower.length === text.length ? text : lower;
  for (let index = lower.indexOf(name); index !== -1; index = lower.indexOf(name, index + 1)) {
    let start = index;
    while (start > 0 && !PATH_DELIMITERS.test(source.charAt(start - 1))) {
      start--;
    }
    const folder = source.slice(start, index);
    if (folder === "" || /[/\\,\s]$/.test(folder)) {
      result.add(source.slice(start, index + name.length).trimStart());
    }
  }
  return [...result];
}
function decode(text) {
  return text.replace(/&(?:#(\d{1,7})|#x([\da-f]{1,6})|([a-z]+));/gi, (entity, decimal, hex, name) => {
    if (name !== void 0) {
      return NAMED_ENTITIES[name.toLowerCase()] ?? entity;
    }
    const code = decimal === void 0 ? parseInt(hex ?? "", 16) : parseInt(decimal, 10);
    return code <= 1114111 ? String.fromCodePoint(code) : entity;
  }).replace(/(?:%[\da-f]{2})+/gi, (encoded) => {
    try {
      return decodeURIComponent(encoded);
    } catch {
      return encoded;
    }
  }).normalize("NFC");
}

// src/attachments.ts
var READ_BATCH_SIZE = 50;
var REPORT_START = "Bad links";
var CUSTOM_LOCATION_PLUGIN_ID = "obsidian-custom-attachment-location";
async function getAttachmentFolder(context, notePath, attachmentName) {
  const { app } = context;
  if (app.plugins.enabledPlugins.has(CUSTOM_LOCATION_PLUGIN_ID)) {
    return await getCustomAttachmentFolder(context, notePath, attachmentName);
  }
  const configured = app.vault.getConfig("attachmentFolderPath");
  const location = typeof configured === "string" ? configured : "/";
  const isRelative = location === "." || location.startsWith("./");
  return getRealFolderPath(context, (isRelative ? join(dirname(notePath), location) : join(location)) ?? "");
}
function getRealFolderPath(context, path) {
  const { vault } = context.app;
  if (path === "" || vault.getFolderByPath(path)) {
    return path;
  }
  const found = vault.getAbstractFileByPathInsensitive?.(path);
  if (found && vault.getFolderByPath(found.path)) {
    return found.path;
  }
  const parent = getRealFolderPath(context, dirname(path));
  return `${parent === "" ? "" : `${parent}/`}${basename(path)}`;
}
async function getLinkedAttachments(context, note) {
  const { app, settings } = context;
  const targets = note.extension === "canvas" ? await getCanvasTargets(context, note) : getRefs(app.metadataCache.getFileCache(note)).map((ref) => resolveRef(app, ref, note.path));
  return [...new Set(targets)].filter((file) => file !== null && !settings.isNote(file.path) && file.extension !== "base");
}
async function getSourcePaths(context, target) {
  const { metadataCache: { resolvedLinks }, vault } = context.app;
  const result = new Set(Object.keys(resolvedLinks).filter((sourcePath) => resolvedLinks[sourcePath]?.[target.path]));
  for (const { note, ref } of getRefsByName(context, target)) {
    if (!result.has(note.path) && (resolveRef(context.app, ref, note.path) === target || isExactPath(context.app, parseLinkText(ref.original)?.path ?? ref.link, note.path, target))) {
      result.add(note.path);
    }
  }
  const searchedName = getWrittenNames(target)[0].normalize("NFC").toLowerCase();
  for (const canvas of vault.getFiles().filter((file) => file.extension === "canvas" && !result.has(file.path))) {
    const { files, text } = await readCanvas(context, canvas);
    if (files.has(target.path) || text.includes(searchedName)) {
      result.add(canvas.path);
    }
  }
  for (const path of await getMentioningPaths(context, target)) {
    result.add(path);
  }
  return [...result].filter((path) => !isReport(context, path));
}
async function getMentioningPaths(context, target) {
  const { vault } = context.app;
  const mentions = await readMentions(context);
  const names = getWrittenNames(target).map((name) => name.normalize("NFC"));
  return [...mentions].filter(([file, { text }]) => isMentioned(vault, names, target, file.path, text)).map(([file]) => file.path);
}
async function hasFixedMention(context, note, target) {
  const { vault } = context.app;
  if (note.extension !== "md") {
    return false;
  }
  const content = await vault.cachedRead(note);
  const paths = findPlainPaths(content, false);
  const rest = getMentionText(replacePlainPaths(content, paths, paths.map(() => "")), false);
  return getWrittenNames(target).flatMap((name) => findMentionedPaths(rest, name.normalize("NFC"))).some((path) => path.includes("/") && join(path) === target.path && join(dirname(note.path), path) !== target.path);
}
function isMentioned(vault, names, target, sourcePath, text) {
  return text !== "" && names.flatMap((name) => findMentionedPaths(text, name)).some((path) => {
    const exact = [join(dirname(sourcePath), path), join(path)].map((candidate) => vault.getFileByPath(candidate ?? "") ?? vault.getFileByPath(`${candidate ?? ""}.md`)).filter((found) => found !== null);
    return exact.length === 0 || exact.includes(target);
  });
}
async function readMentions(context) {
  const { metadataCache, vault } = context.app;
  const files = vault.getFiles().filter((file) => (file.extension === "md" || file.extension === "base") && !isReport(context, file.path));
  const changed = files.filter((file) => {
    const known = context.mentions.get(file);
    return known?.mtime !== file.stat.mtime || known.size !== file.stat.size || known.cache !== metadataCache.getFileCache(file);
  });
  for (let index = 0; index < changed.length; index += READ_BATCH_SIZE) {
    await Promise.all(changed.slice(index, index + READ_BATCH_SIZE).map(async (file) => {
      const { mtime, size } = file.stat;
      const isBase = file.extension === "base";
      const content = await vault.cachedRead(file);
      const cache = metadataCache.getFileCache(file);
      context.mentions.set(file, {
        cache,
        mtime,
        plainNames: new Set(findPlainPaths(content, isBase).map((path) => basename(decodePlainPath(path)).toLowerCase())),
        size,
        text: getMentionText(content, isBase, new Set((cache?.frontmatterLinks ?? []).map(({ original }) => original)))
      });
    }));
  }
  return new Map(files.flatMap((file) => {
    const known = context.mentions.get(file);
    return known ? [[file, known]] : [];
  }));
}
function getRefsByName(context, target) {
  const { metadataCache, vault } = context.app;
  const name = getLinkName(target.name);
  return vault.getMarkdownFiles().filter((note) => !isReport(context, note.path)).flatMap((note) => {
    const cache = metadataCache.getFileCache(note);
    return getLinkNames(cache).has(name) ? getRefs(cache).filter((ref) => getLinkName(parseLinkText(ref.original)?.path ?? ref.link) === name).map((ref) => ({ note, ref })) : [];
  });
}
function getWrittenNames(file) {
  return file.extension === "md" ? [file.basename, file.name] : [file.name];
}
async function isUnused(context, attachment, deletedPath) {
  const { app, settings } = context;
  const isMentionedInBrokenLinks = () => Object.values(app.metadataCache.unresolvedLinks).some((links) => Object.keys(links).some((link) => getLinkName(link.replace(/#.*$/s, "")) === getLinkName(attachment.name))) || getRefsByName(context, attachment).some(({ note, ref }) => resolveRef(app, ref, note.path) === null);
  return app.vault.getFileByPath(attachment.path) === attachment && getUnitFolderPath(context, attachment.path) === null && !settings.isIgnored(attachment.path) && !settings.isShared(attachment.path) && !isMentionedInBrokenLinks() && (await getSourcePaths(context, attachment)).every((source) => source === deletedPath);
}
function getUnitFolderPath(context, attachmentPath) {
  const segments = dirname(attachmentPath).split("/");
  for (let length = 1; length <= segments.length; length++) {
    const path = segments.slice(0, length).join("/");
    if (path !== "" && basename(path) !== "" && context.settings.isAttachmentUnitFolder(path)) {
      return path;
    }
  }
  return null;
}
function getItem(context, attachment) {
  const { vault } = context.app;
  const unitPath = getUnitFolderPath(context, attachment.path);
  const folder = unitPath === null ? null : vault.getFolderByPath(unitPath);
  return folder ? { files: vault.getFiles().filter((file) => isInFolder(file.path, folder.path)), item: folder } : { files: [attachment], item: attachment };
}
async function getItemSourcePaths(context, { files }) {
  const result = /* @__PURE__ */ new Set();
  for (const file of files) {
    for (const path of await getSourcePaths(context, file)) {
      result.add(path);
    }
  }
  return [...result];
}
function isReport(context, path) {
  const { metadataCache, vault } = context.app;
  const file = path === getReportPath(context.settings.data.consistencyReportFile) ? vault.getFileByPath(path) : null;
  return file !== null && (metadataCache.getFileCache(file)?.headings?.[0]?.heading.startsWith(REPORT_START) ?? false);
}
function getReportPath(setting) {
  const path = join(setting.trim()) ?? "";
  if (path === "") {
    return "consistency-report.md";
  }
  return path.toLowerCase().endsWith(".md") ? path : `${path}.md`;
}
function getFreePath(context, path) {
  const { extension, stem } = splitExtension(basename(path), context.settings.data.treatAsAttachmentExtensions);
  const folder = dirname(path);
  let candidate = path;
  for (let index = 1; context.app.vault.getAbstractFileByPathInsensitive?.(candidate) ?? context.app.vault.getAbstractFileByPath(candidate); index++) {
    candidate = `${folder === "" ? "" : `${folder}/`}${stem} ${String(index)}${extension}`;
  }
  return candidate;
}
async function ensureFolder(context, path) {
  if (path !== "" && !context.app.vault.getFolderByPath(path)) {
    await context.app.vault.createFolder(path);
  }
}
async function hasSameContent(context, a, b) {
  if (a.stat.size !== b.stat.size) {
    return false;
  }
  const [left, right] = await Promise.all([context.app.vault.readBinary(a), context.app.vault.readBinary(b)]);
  const leftBytes = new Uint8Array(left);
  const rightBytes = new Uint8Array(right);
  return leftBytes.length === rightBytes.length && leftBytes.every((byte, index) => byte === rightBytes[index]);
}
async function moveAll(context, moves) {
  if (moves.length === 0) {
    return;
  }
  const { vault } = context.app;
  const files = vault.getFiles().filter((file) => moves.some((move) => file === move.file || isInFolder(file.path, move.file.path)));
  const snapshot = await LinkSnapshot.create(context.app, files, { newPaths: moves.map(({ newPath }) => newPath) });
  const oldPaths = new Map(files.map((file) => [file, file.path]));
  const errors = [];
  for (const { file, newPath } of moves) {
    try {
      const folder = getRealFolderPath(context, dirname(newPath));
      const freePath = getFreePath(context, `${folder === "" ? "" : `${folder}/`}${basename(newPath)}`);
      await ensureFolder(context, folder);
      await context.move(file, freePath);
    } catch (error) {
      errors.push(error);
    }
  }
  await snapshot.repair();
  await updateCanvases(context, oldPaths);
  if (errors.length > 0) {
    throw errors[0];
  }
}
async function updateCanvases(context, oldPaths) {
  const { app } = context;
  if (app.internalPlugins?.getEnabledPluginById("canvas")) {
    return;
  }
  for (const canvas of app.vault.getFiles().filter((file) => file.extension === "canvas")) {
    const { files } = await readCanvas(context, canvas);
    const moved = [...oldPaths].filter(([file, oldPath]) => file.path !== oldPath && files.has(oldPath));
    if (moved.length > 0) {
      await app.vault.process(canvas, (content) => replaceInCanvas(content, new Map(moved.map(([file, oldPath]) => [oldPath, file.path]))));
    }
  }
}
function replaceInCanvas(content, newPaths) {
  const texts = new Map([...newPaths].map(([from, to]) => [JSON.stringify(from), JSON.stringify(to)]));
  return content.replace(/"(?:[^"\\]|\\.)*"/g, (text) => texts.get(text) ?? text);
}
async function canRetarget(context, note, from) {
  return note.extension === "canvas" ? (await readCanvas(context, note)).files.has(from.path) : note.extension === "md";
}
async function retarget(context, note, from, to) {
  const { app } = context;
  if (note.extension === "canvas") {
    await app.vault.process(note, (content) => replaceInCanvas(content, /* @__PURE__ */ new Map([[from.path, to.path]])));
    return;
  }
  await editRefs(app, note, (ref) => {
    const link = parseLinkText(ref.original);
    if (!link || resolveRef(app, ref, note.path) !== from) {
      return null;
    }
    const style = getPathStyle(app, link, note.path, from);
    const path = getLinkPath(app, { isWiki: link.isWiki, sourcePath: note.path, style, target: to });
    return formatLinkText({ ...link, path });
  });
}
async function readCanvas(context, canvas) {
  const { mtime, size } = canvas.stat;
  const known = context.canvases.get(canvas);
  if (known?.mtime === mtime && known.size === size) {
    return known.content;
  }
  const text = await context.app.vault.cachedRead(canvas);
  let content;
  try {
    const nodes = text.trim() === "" ? [] : JSON.parse(text).nodes ?? [];
    const isText = (value) => typeof value === "string";
    content = {
      files: new Set(nodes.flatMap((node) => [node.file, node.background]).filter(isText)),
      text: getSearchText(nodes.map((node) => node.text).filter(isText).join("\n"))
    };
  } catch {
    console.warn(`Consistent Attachments and Links: ${canvas.path} is damaged.`);
    content = { files: /* @__PURE__ */ new Set(), text: getSearchText(text) };
  }
  context.canvases.set(canvas, { content, mtime, size });
  return content;
}
async function getCanvasTargets(context, canvas) {
  return [...(await readCanvas(context, canvas)).files].map((path) => context.app.vault.getFileByPath(path));
}
async function getCustomAttachmentFolder(context, notePath, attachmentName) {
  const { app } = context;
  const before = new Set(app.vault.getAllFolders().map((folder2) => folder2.path));
  const folder = dirname(await app.fileManager.getAvailablePathForAttachment(attachmentName, notePath));
  for (let current = folder; current !== "" && !before.has(current); current = dirname(current)) {
    const created = app.vault.getFolderByPath(current);
    if (!created || created.children.length > 0) {
      break;
    }
    await app.vault.adapter.rmdir(current, true);
  }
  return folder;
}

// src/modals.ts
var import_obsidian = require("obsidian");
var MAX_ROWS = 300;
var ACTION_NAMES = { Cancel: "Cancel", Copy: "Copy", CopyAll: "Copy for each note", Move: "Move", Skip: "Skip" };
function ask(app, fallback, build) {
  return new Promise((resolve) => {
    const modal = new import_obsidian.Modal(app);
    build(modal, (value) => {
      resolve(value);
      modal.close();
    });
    modal.onClose = () => {
      resolve(fallback);
    };
    modal.open();
  });
}
function askConfirmation(app, params) {
  return ask(app, false, (modal, answer) => {
    modal.setTitle(params.title);
    modal.contentEl.createEl("p", { text: params.message });
    new import_obsidian.Setting(modal.contentEl).addButton((button) => button.setButtonText(params.button).setCta().onClick(() => {
      answer(true);
    })).addButton((button) => button.setButtonText("Cancel").onClick(() => {
      answer(false);
    }));
  });
}
function askSharedAttachment(app, params) {
  return ask(app, { action: "Cancel", isForAll: false }, (modal, answer) => {
    let isForAll = false;
    modal.setTitle("Attachment used by several notes");
    modal.contentEl.createEl("p", { text: params.attachmentPath });
    const list = modal.contentEl.createEl("ul");
    for (const path of params.notePaths) {
      list.createEl("li", { text: path });
    }
    new import_obsidian.Setting(modal.contentEl).setName("Do the same for the other shared attachments").addToggle((toggle) => toggle.onChange((value) => {
      isForAll = value;
    }));
    const buttons = new import_obsidian.Setting(modal.contentEl);
    for (const action of params.actions) {
      buttons.addButton((button) => button.setButtonText(ACTION_NAMES[action]).onClick(() => {
        answer({ action, isForAll });
      }));
    }
  });
}
function chooseItems(app, options) {
  return ask(app, [], (modal, answer) => {
    const isSelected = options.isEmptyAtFirst !== true;
    const chosen = new Set(isSelected ? options.items : []);
    modal.setTitle(options.title);
    modal.contentEl.createEl("p", { text: options.description });
    for (const item of options.items.slice(0, MAX_ROWS)) {
      new import_obsidian.Setting(modal.contentEl).setName(item.title).setDesc(item.detail).addToggle((toggle) => toggle.setValue(isSelected).onChange((value) => {
        if (value) {
          chosen.add(item);
        } else {
          chosen.delete(item);
        }
      }));
    }
    if (options.items.length > MAX_ROWS) {
      modal.contentEl.createEl("p", { text: isSelected ? `\u2026and ${String(options.items.length - MAX_ROWS)} more, which are included too.` : `Showing the first ${String(MAX_ROWS)} of ${String(options.items.length)}. Run the command again for the rest.` });
    }
    addAnswerButtons(modal, options.button, () => {
      answer(options.items.filter((item) => chosen.has(item)).map((item) => item.value));
    });
  });
}
function chooseTargets(app, links) {
  return ask(app, /* @__PURE__ */ new Map(), (modal, answer) => {
    const targets = /* @__PURE__ */ new Map();
    const fixable = links.filter((link) => link.candidates.length > 0);
    modal.setTitle("Fix broken links");
    modal.contentEl.createEl("p", {
      text: `Broken links: ${String(links.length)}. For ${String(fixable.length)} of them the vault has a file with a similar name, alias or title. Nothing changes until you press the button below.`
    });
    for (const link of [...fixable, ...links.filter((other) => other.candidates.length === 0)].slice(0, MAX_ROWS)) {
      const [onlyCandidate] = link.candidates;
      if (link.candidates.length === 1 && onlyCandidate && onlyCandidate.match !== "title") {
        targets.set(link, onlyCandidate.file);
      }
      const setting = new import_obsidian.Setting(modal.contentEl).setName(link.ref.original).setDesc(`${link.note.path}${link.ref.key === null ? `, line ${String(link.ref.line)}` : `, property ${link.ref.key}`}`);
      if (link.candidates.length === 0) {
        setting.controlEl.setText("No similar file");
        continue;
      }
      setting.addDropdown((dropdown) => {
        dropdown.addOption("", "Do not change");
        for (const { file, match } of link.candidates) {
          dropdown.addOption(file.path, match === "name" ? file.path : `${file.path} (by ${match})`);
        }
        dropdown.setValue(targets.get(link)?.path ?? "").onChange((path) => {
          const target = link.candidates.find((candidate) => candidate.file.path === path)?.file;
          if (target) {
            targets.set(link, target);
          } else {
            targets.delete(link);
          }
        });
      });
    }
    if (links.length > MAX_ROWS) {
      modal.contentEl.createEl("p", { text: `Showing the first ${String(MAX_ROWS)}. Run the command again for the rest.` });
    }
    addAnswerButtons(modal, "Fix the chosen links", () => {
      answer(targets);
    });
  });
}
async function showWarning(app, params) {
  await ask(app, null, (modal, answer) => {
    modal.setTitle(params.title);
    for (const text of params.paragraphs) {
      modal.contentEl.createEl("p", { text });
    }
    modal.contentEl.createEl("p").createEl("a", { href: "https://github.com/dy-sh/obsidian-consistent-attachments-and-links", text: "How to use the plugin" });
    new import_obsidian.Setting(modal.contentEl).addButton((button) => button.setButtonText("OK").setCta().onClick(() => {
      answer(null);
    }));
  });
}
function addAnswerButtons(modal, text, confirm) {
  new import_obsidian.Setting(modal.contentEl).addButton((button) => button.setButtonText(text).setCta().onClick(confirm)).addButton((button) => button.setButtonText("Cancel").onClick(() => {
    modal.close();
  }));
}

// src/broken-links.ts
var MAX_CANDIDATES = 20;
async function findBrokenLinks(context) {
  const { app, settings } = context;
  const files = groupByName(app);
  const result = [];
  await context.forEach("Looking for broken links:", app.vault.getMarkdownFiles(), (note) => {
    if (!settings.isIgnored(note.path) && settings.isNote(note.path) && !isReport(context, note.path)) {
      const refs = getRefs(app.metadataCache.getFileCache(note));
      for (const [index, ref] of refs.entries()) {
        const link = parseLinkText(ref.original);
        const occurrence = getOccurrence(refs, index);
        if (link && (ref.key === null || occurrence === 0) && link.path !== "" && !resolveRef(app, ref, note.path)) {
          result.push({ candidates: getCandidates(files, link.path), note, occurrence, ref });
        }
      }
    }
    return Promise.resolve();
  });
  return result;
}
async function fixBrokenLinks(context) {
  const { app } = context;
  const broken = await findBrokenLinks(context);
  if (broken.length === 0) {
    new import_obsidian2.Notice("No broken links found.");
    return;
  }
  const answers = await chooseTargets(app, broken);
  let count = 0;
  for (const note of new Set([...answers.keys()].map((link) => link.note))) {
    count += await editRefs(app, note, (ref, index, refs, content) => {
      const answer = [...answers].find(([link]) => link.note === note && link.ref.original === ref.original && (ref.key === null ? link.ref.key === null && link.occurrence === getOccurrence(refs, index) : link.ref.key !== null));
      return answer ? getFixedLink(app, ref, note, answer[1], isInTable(app, ref, note, content)) : null;
    });
  }
  if (answers.size > 0) {
    new import_obsidian2.Notice(`Links fixed: ${String(count)}`);
  }
}
function getNameKey(path) {
  const name = basename(path).toLowerCase();
  const extension = /\.(?!md$)[a-z0-9]{1,8}$/.exec(name)?.[0] ?? "";
  const stem = name.slice(0, name.length - extension.length).replace(/\.md$/, "");
  const key = stem.normalize("NFKD").replace(/\p{M}/gu, "").replace(/[\s_\-.,()]+/g, " ").trim();
  return `${key === "" ? stem : key}${extension}`;
}
function getCandidates(files, path) {
  const folders = new Set(dirname(path).toLowerCase().split("/"));
  const matchScores = { alias: 200, name: 300, title: 100 };
  const score = ({ file, match }) => matchScores[match] + dirname(file.path).toLowerCase().split("/").filter((folder) => folders.has(folder)).length + (basename(path).toLowerCase() === file.name.toLowerCase() ? 1 : 0);
  const sorted = [...files.get(getNameKey(path)) ?? []].sort((x, y) => score(y) - score(x) || x.file.path.localeCompare(y.file.path));
  return sorted.filter((candidate, index) => sorted.findIndex((other) => other.file === candidate.file) === index).slice(0, MAX_CANDIDATES);
}
function getOccurrence(refs, index) {
  const ref = refs[index];
  return refs.slice(0, index).filter((other) => other.original === ref?.original && other.key === null === (ref.key === null)).length;
}
function getFixedLink(app, ref, note, target, isTable) {
  const link = parseLinkText(ref.original);
  if (!link) {
    return null;
  }
  const style = link.isWiki ? "obsidian" : "relative";
  const isRenamed = link.isWiki && !link.isEmbed && link.text === null && link.subpath === "" && ref.key === null && !isTable && getNameKey(link.path) !== getNameKey(target.path);
  return formatLinkText({ ...link, text: isRenamed ? basename(link.path) : link.text, path: getLinkPath(app, { isWiki: link.isWiki, sourcePath: note.path, style, target }) });
}
function groupByName(app) {
  const result = /* @__PURE__ */ new Map();
  const add2 = (name, candidate) => {
    const key = getNameKey(name);
    const group = result.get(key);
    if (group) {
      group.push(candidate);
    } else {
      result.set(key, [candidate]);
    }
  };
  for (const file of app.vault.getFiles()) {
    add2(file.path, { file, match: "name" });
  }
  for (const file of app.vault.getMarkdownFiles()) {
    const cache = app.metadataCache.getFileCache(file);
    for (const alias of (0, import_obsidian2.parseFrontMatterAliases)(cache?.frontmatter ?? null) ?? []) {
      add2(alias.replaceAll("/", " "), { file, match: "alias" });
    }
    const property = cache?.frontmatter?.["title"];
    const heading = cache?.headings?.find(({ level }) => level === 1)?.heading;
    for (const title of [property, heading]) {
      if (typeof title === "string" && title.trim() !== "") {
        add2(title.replaceAll("/", " "), { file, match: "title" });
      }
    }
  }
  return result;
}

// src/collect.ts
var import_obsidian4 = require("obsidian");

// src/folders.ts
var import_obsidian3 = require("obsidian");
async function deleteEmptyFolders(context) {
  return await deleteEmptyIn(context, context.app.vault.getRoot());
}
async function cleanUpFolders(context, paths) {
  const behavior = context.settings.data.emptyFolderBehavior;
  if (behavior === "Keep") {
    return;
  }
  for (const path of new Set(paths)) {
    let current = path;
    while (current !== "") {
      const folder = context.app.vault.getFolderByPath(current);
      if (folder && (context.settings.isIgnored(current) || !await deleteIfEmpty(context, folder))) {
        break;
      }
      if (behavior === "Delete") {
        break;
      }
      current = dirname(current);
    }
  }
}
async function deleteEmptyIn(context, folder) {
  let count = 0;
  for (const child of [...folder.children]) {
    if (child instanceof import_obsidian3.TFolder && !child.name.startsWith(".")) {
      count += await deleteEmptyIn(context, child);
      if (!context.settings.isIgnored(child.path) && await deleteIfEmpty(context, child)) {
        count++;
      }
    }
  }
  return count;
}
async function deleteIfEmpty(context, folder) {
  if (folder.isRoot() || folder.children.length > 0) {
    return false;
  }
  const { files, folders } = await context.app.vault.adapter.list(folder.path);
  if (files.length > 0 || folders.length > 0) {
    return false;
  }
  await context.trash(folder);
  return true;
}

// src/collect.ts
async function collectWithReview(context, notes) {
  const { app, settings } = context;
  const mode = settings.data.collectAttachmentUsedByMultipleNotesMode;
  const sharedNotes = { Cancel: "collecting would stop here", Copy: "this note gets a copy", Move: "the links in all of them are updated", Prompt: "you will be asked what to do", Skip: "" };
  const items = [];
  await context.forEach("Looking for attachments to collect:", notes, async (note) => {
    const seen = /* @__PURE__ */ new Set();
    for (const attachment of await getCollectable(context, note)) {
      const placement = await getPlacement(context, note, attachment);
      if (!placement || placement.isMentioned || seen.has(placement.item) || placement.otherSources.length > 0 && mode === "Skip") {
        continue;
      }
      const { folder, item, otherSources } = placement;
      seen.add(item);
      items.push({
        detail: `\u2192 ${folder === "" ? "/" : folder}, for ${note.path}${otherSources.length === 0 ? "" : ` (used by several notes: ${sharedNotes[mode]})`}`,
        title: item.path,
        value: { item, note }
      });
    }
  });
  if (items.length === 0) {
    await collectAttachments(context, notes, { plan: /* @__PURE__ */ new Map() });
    return;
  }
  const chosen = await chooseItems(app, {
    button: "Collect",
    description: "These attachments will be moved to the folders where they belong, and the links to them updated. This cannot be undone, so back up your vault first.",
    items,
    title: "Collect attachments"
  });
  if (chosen.length === 0) {
    return;
  }
  const plan = /* @__PURE__ */ new Map();
  for (const { item, note } of chosen) {
    plan.set(note, (plan.get(note) ?? /* @__PURE__ */ new Set()).add(item));
  }
  await context.waitForIndex();
  await collectAttachments(context, [...plan.keys()], { plan });
}
async function collectAttachments(context, notes, options = {}) {
  const { app, settings } = context;
  const { isAutomatic = false, plan } = options;
  let mode = settings.data.collectAttachmentUsedByMultipleNotesMode;
  if (isAutomatic && mode === "Prompt") {
    mode = "Skip";
  }
  let isCancelled = false;
  let movedCount = 0;
  const kept = /* @__PURE__ */ new Set();
  await context.forEach("Collecting attachments:", notes, async (note) => {
    if (isCancelled) {
      return;
    }
    const moves = /* @__PURE__ */ new Map();
    const leftFolders = [];
    for (const attachment of await getCollectable(context, note)) {
      const placement = await getPlacement(context, note, attachment);
      if (!placement) {
        continue;
      }
      const { folder, item, otherSources: sources } = placement;
      if (placement.isMentioned) {
        kept.add(attachment.path);
        continue;
      }
      if (plan && plan.get(note)?.has(item) !== true) {
        continue;
      }
      if (isAutomatic && context.collectedAutomatically.get(attachment) === note) {
        continue;
      }
      if (sources.length > 0) {
        let action = mode;
        if (action === "Prompt") {
          const answer = await askSharedAttachment(app, { actions: ["Skip", "Move", "Copy", "Cancel"], attachmentPath: attachment.path, notePaths: [note.path, ...sources] });
          action = answer.action;
          if (answer.isForAll) {
            mode = action;
          }
        }
        if (action === "Cancel") {
          isCancelled = true;
          new import_obsidian4.Notice(`Collecting attachments was cancelled: ${attachment.path} is used by several notes.`);
          return;
        }
        if (action === "Skip" || action === "Copy" && item !== attachment) {
          continue;
        }
        if (action === "Copy") {
          await copyFor(context, attachment, note, folder);
          await context.waitForIndex();
          movedCount++;
          continue;
        }
      }
      if (isAutomatic) {
        context.collectedAutomatically.set(attachment, note);
      }
      moves.set(item.path, { file: item, newPath: `${folder === "" ? "" : `${folder}/`}${item.name}` });
      leftFolders.push(dirname(item.path));
    }
    movedCount += moves.size;
    await moveAll(context, [...moves.values()]);
    await cleanUpFolders(context, leftFolders);
  });
  if (!isAutomatic) {
    const result = movedCount === 0 ? "No attachments had to be moved." : `Attachments collected: ${String(movedCount)}`;
    new import_obsidian4.Notice(kept.size === 0 ? result : `${result}
Left in place, because HTML, a base, a code block or the text of a property names them: ${String(kept.size)}`);
  }
}
async function moveToProperFolder(context, attachments) {
  const { app, settings } = context;
  let mode = settings.data.moveAttachmentToProperFolderUsedByMultipleNotesMode;
  let isCancelled = false;
  await context.forEach("Moving attachments:", attachments, async (attachment) => {
    if (isCancelled || settings.isIgnored(attachment.path)) {
      return;
    }
    if (settings.isShared(attachment.path)) {
      new import_obsidian4.Notice(`${attachment.path} is in a shared attachment folder, so it stays where it is.`);
      return;
    }
    const unit = getItem(context, attachment);
    const { files, item } = unit;
    let mentioningPath;
    for (const file of files) {
      mentioningPath ??= (await getMentioningPaths(context, file))[0];
    }
    if (mentioningPath !== void 0) {
      new import_obsidian4.Notice(`${attachment.path} is named in HTML, a base, a code block or the text of a property in ${mentioningPath}, so it stays where it is.`);
      return;
    }
    const notes = (await getItemSourcePaths(context, unit)).map((path) => app.vault.getFileByPath(path)).filter((note) => note !== null);
    const [firstNote] = notes;
    if (!firstNote) {
      new import_obsidian4.Notice(`${attachment.path} is not used by any note, so it stays where it is.`);
      return;
    }
    const oldFolder = dirname(item.path);
    const folders = /* @__PURE__ */ new Map();
    for (const note of notes) {
      const folder = await getAttachmentFolder(context, note.path, attachment.name);
      folders.set(folder, [...folders.get(folder) ?? [], note]);
    }
    const [onlyFolder] = folders.keys();
    if (folders.size === 1 && onlyFolder !== void 0) {
      if (onlyFolder !== oldFolder && !isInFolder(onlyFolder, item.path)) {
        await moveAll(context, [{ file: item, newPath: `${onlyFolder === "" ? "" : `${onlyFolder}/`}${item.name}` }]);
        await cleanUpFolders(context, [oldFolder]);
      }
      return;
    }
    if (item !== attachment) {
      new import_obsidian4.Notice(`${attachment.path} is in a folder that counts as one attachment and that several notes use, so it stays where it is.`);
      return;
    }
    let action = mode;
    if (action === "Prompt") {
      const answer = await askSharedAttachment(app, { actions: ["Skip", "CopyAll", "Cancel"], attachmentPath: attachment.path, notePaths: notes.map((note) => note.path) });
      action = answer.action;
      if (answer.isForAll) {
        mode = action;
      }
    }
    if (action === "Cancel") {
      isCancelled = true;
      return;
    }
    if (action !== "CopyAll") {
      return;
    }
    for (const [folder, folderNotes] of folders) {
      if (folder === oldFolder) {
        continue;
      }
      const ready = [];
      for (const note of folderNotes) {
        if (await canRetarget(context, note, attachment)) {
          ready.push(note);
        }
      }
      if (ready.length === 0) {
        continue;
      }
      const copy = await copyFile(context, attachment, folder);
      for (const note of ready) {
        await retarget(context, note, attachment, copy);
      }
    }
    if (!folders.has(oldFolder) && await waitUntilUnused(context, attachment)) {
      await context.trash(attachment);
      await cleanUpFolders(context, [oldFolder]);
    }
  });
}
async function waitUntilUnused(context, file) {
  for (let attempt = 0; attempt < 30; attempt++) {
    if ((await getSourcePaths(context, file)).length === 0) {
      return true;
    }
    await new Promise((resolve) => {
      window.setTimeout(resolve, 100);
    });
  }
  return false;
}
async function getCollectable(context, note) {
  const { settings } = context;
  const isExcluded = settings.isIgnored(note.path) || !settings.isNote(note.path) || isReport(context, note.path);
  return isExcluded ? [] : await getLinkedAttachments(context, note);
}
async function getDestination(context, note, attachment) {
  const { settings } = context;
  const folder = await getAttachmentFolder(context, note.path, attachment.name);
  const { files, item } = getItem(context, attachment);
  if (settings.isExcludedFromCollecting(attachment.path) || settings.isShared(attachment.path) || dirname(item.path) === folder || isInFolder(folder, item.path) || isInFolder(note.path, item.path)) {
    return null;
  }
  return { folder, isMentioned: await isAnyMentioned(context, files), item };
}
async function getPlacement(context, note, attachment) {
  const destination = await getDestination(context, note, attachment);
  if (!destination) {
    return null;
  }
  const sources = destination.isMentioned ? [] : await getItemSourcePaths(context, getItem(context, attachment));
  return { ...destination, otherSources: sources.filter((path) => path !== note.path) };
}
async function isAnyMentioned(context, files) {
  for (const file of files) {
    if ((await getMentioningPaths(context, file)).length > 0) {
      return true;
    }
  }
  return false;
}
async function copyFile(context, attachment, folder) {
  await ensureFolder(context, folder);
  const { vault } = context.app;
  return await vault.createBinary(getFreePath(context, `${folder === "" ? "" : `${folder}/`}${attachment.name}`), await vault.readBinary(attachment));
}
async function copyFor(context, attachment, note, folder) {
  await retarget(context, note, attachment, await copyFile(context, attachment, folder));
}

// src/context.ts
var import_obsidian5 = require("obsidian");
var BUSY_RETRY_COUNT = 15;
var BUSY_RETRY_DELAY = 200;
var PROGRESS_DELAY = 500;
var YIELD_INTERVAL = 50;
async function retryWhileBusy(action) {
  for (let attempt = 1; ; attempt++) {
    try {
      await action();
      return;
    } catch (error) {
      const code = error instanceof Error && "code" in error ? error.code : null;
      if (attempt >= BUSY_RETRY_COUNT || code !== "EBUSY" && code !== "EPERM" && code !== "EACCES") {
        throw error;
      }
      await sleep(BUSY_RETRY_DELAY);
    }
  }
}
var Context = class {
  app;
  /** Attachments that automatic collecting has put in place, with the note they were collected for. */
  collectedAutomatically = /* @__PURE__ */ new WeakMap();
  /** The names of files that were deleted since the start. A link to one of them may now lead to a namesake. */
  deletedNames = /* @__PURE__ */ new Set();
  /** The parts of notes that may name files without links. */
  mentions = /* @__PURE__ */ new WeakMap();
  /** Canvases that were read, by the time and size of the file. */
  canvases = /* @__PURE__ */ new WeakMap();
  isAskingAboutDeletions = false;
  isUnloaded = false;
  /** Attachments of deleted notes that the user has not been asked about yet. */
  undecidedAttachments = /* @__PURE__ */ new Set();
  settings;
  /** Above zero while files are moved for the user, when Obsidian must update links without asking. */
  silentUpdateCount = 0;
  lastTask = Promise.resolve();
  rename;
  runAsyncLinkUpdate;
  constructor(app, settings) {
    this.app = app;
    this.settings = settings;
    this.rename = app.vault.rename.bind(app.vault);
    this.runAsyncLinkUpdate = app.fileManager.runAsyncLinkUpdate.bind(app.fileManager);
  }
  /**
   * Runs tasks one after another, each on an index that is up to date.
   * Every rename goes through here too. Obsidian updates links by their remembered positions without looking at the text,
   * so an edit of the same note in the middle of its work would garble the note.
   */
  enqueue(task) {
    const result = this.lastTask.then(() => this.waitForIndex()).then(task);
    this.lastTask = result.catch((error) => {
      console.error("Consistent Attachments and Links:", error);
    });
    return result;
  }
  /** Runs a command: reports an error to the user instead of failing silently. */
  runCommand(task) {
    this.enqueue(task).catch((error) => {
      new import_obsidian5.Notice(`Consistent Attachments and Links: the command failed. ${error instanceof Error ? error.message : String(error)}`);
    });
  }
  /** Moves a file the way Obsidian does, links included, without asking about them. */
  async move(file, newPath) {
    await this.withSilentUpdate(() => this.runAsyncLinkUpdate(() => retryWhileBusy(() => this.rename(file, newPath))));
  }
  /** Deletes a file or a folder the way the user has set in Obsidian. */
  async trash(file) {
    await retryWhileBusy(() => this.app.fileManager.trashFile(file));
  }
  async withSilentUpdate(action) {
    this.silentUpdateCount++;
    try {
      await action();
    } finally {
      this.silentUpdateCount--;
    }
  }
  /** Handles items one by one with a progress notice. One failing item does not stop the others. */
  async forEach(title, items, handle) {
    const start = Date.now();
    let notice = null;
    let failedCount = 0;
    for (const [index, item] of items.entries()) {
      if (this.isUnloaded) {
        break;
      }
      if (Date.now() - start > PROGRESS_DELAY) {
        const message = `${title} ${String(index + 1)} / ${String(items.length)}`;
        notice ??= new import_obsidian5.Notice(message, 0);
        notice.setMessage(message);
      }
      if (index % YIELD_INTERVAL === YIELD_INTERVAL - 1) {
        await sleep(0);
      }
      try {
        await handle(item);
      } catch (error) {
        failedCount++;
        console.error("Consistent Attachments and Links:", item, error);
      }
    }
    notice?.hide();
    if (failedCount > 0) {
      new import_obsidian5.Notice(`${title} ${String(failedCount)} failed. See the developer console for details.`);
    }
  }
  /** Waits until Obsidian has indexed every changed note. */
  async waitForIndex() {
    const { metadataCache } = this.app;
    await new Promise((resolve) => {
      if (metadataCache.onCleanCache) {
        metadataCache.onCleanCache(resolve);
      } else {
        resolve();
      }
    });
  }
};

// src/convert.ts
var import_obsidian6 = require("obsidian");
var TITLES = {
  "to-markdown": "Replacing wikilinks:",
  "to-relative": "Converting paths:",
  "to-wiki": "Replacing Markdown links:"
};
async function convertLinks(context, notes, conversion) {
  const { app, settings } = context;
  let linkCount = 0;
  let noteCount = 0;
  await context.forEach(TITLES[conversion.kind], notes, async (note) => {
    if (note.extension !== "md" || settings.isIgnored(note.path) || !settings.isNote(note.path)) {
      return;
    }
    const count = await editRefs(app, note, (ref, _index, _refs, content) => {
      const link = parseLinkText(ref.original);
      if (!link || ref.key !== null || ref.isEmbed !== conversion.isEmbed) {
        return null;
      }
      if (conversion.kind === "to-wiki") {
        return link.isWiki ? null : getWikilink(context, note, ref, link, content);
      }
      if (conversion.kind === "to-markdown") {
        if (!link.isWiki) {
          return null;
        }
        if (link.path === "") {
          return toMarkdownLink(link, "", ref.displayText);
        }
        const target2 = resolveRef(app, ref, note.path);
        return target2 && toMarkdownLink(link, getLinkPath(app, { isWiki: false, sourcePath: note.path, style: "obsidian", target: target2 }), target2.basename);
      }
      const target = resolveRef(app, ref, note.path);
      return target && formatLinkText({ ...link, path: getLinkPath(app, { isWiki: link.isWiki, sourcePath: note.path, style: "relative", target }) });
    });
    if (count > 0) {
      linkCount += count;
      noteCount++;
    }
  });
  const what = conversion.isEmbed ? "embeds" : "links";
  new import_obsidian6.Notice(linkCount === 0 ? `No ${what} had to be changed.` : `Changed ${what}: ${String(linkCount)} in ${String(noteCount)} notes.`);
}
function getWikilink(context, note, ref, link, content) {
  const { app } = context;
  if (link.path === "") {
    return link.subpath === "" ? null : toWikilink(link, "", "", isInTable(app, ref, note, content));
  }
  const target = resolveRef(app, ref, note.path);
  if (!target) {
    return null;
  }
  const path = getLinkPath(app, { isWiki: true, sourcePath: note.path, style: "obsidian", target });
  return app.metadataCache.getFirstLinkpathDest(path, note.path) === target ? toWikilink(link, path, path, isInTable(app, ref, note, content)) : null;
}

// src/file-events.ts
var import_obsidian8 = require("obsidian");

// src/plain-path-snapshot.ts
var import_obsidian7 = require("obsidian");
var PlainPathSnapshot = class _PlainPathSnapshot {
  app;
  sources = /* @__PURE__ */ new Map();
  constructor(app) {
    this.app = app;
  }
  /**
   * Covers the paths to the given files and folders, and the paths inside the given files.
   * @param earlier - The snapshots taken before other files of the same move. They take care of the paths that they cover.
   */
  static async create(context, moving, earlier = []) {
    const { app } = context;
    const result = new _PlainPathSnapshot(app);
    const folders = moving.filter((file) => file instanceof import_obsidian7.TFolder);
    const items = /* @__PURE__ */ new Set([...moving, ...app.vault.getAllLoadedFiles().filter((file) => folders.some((folder) => isInFolder(file.path, folder.path)))]);
    const names = new Set([...items].flatMap((item) => [item.name.toLowerCase(), item.name.toLowerCase().replace(/\.md$/, "")]));
    for (const [source, { plainNames }] of await readMentions(context)) {
      if (plainNames.size === 0 || !items.has(source) && ![...plainNames].some((name) => names.has(name))) {
        continue;
      }
      const paths = findPlainPaths(await app.vault.cachedRead(source), source.extension === "base");
      const expected = paths.map((path, index) => {
        if (earlier.some(({ sources }) => sources.get(source)?.[index]?.text === path.text)) {
          return null;
        }
        const found = resolvePlainPath(app, path, source.path);
        return found && (items.has(found.target) || items.has(source) && found.style === "relative") ? { ...found, text: path.text } : null;
      });
      if (expected.some((path) => path !== null)) {
        result.sources.set(source, expected);
      }
    }
    return result;
  }
  async repair() {
    for (const [source, expected] of this.sources) {
      if (this.app.vault.getFileByPath(source.path) !== source) {
        continue;
      }
      const update = (content2) => {
        const paths = findPlainPaths(content2, source.extension === "base");
        if (paths.length !== expected.length) {
          return content2;
        }
        return replacePlainPaths(content2, paths, paths.map((path, index) => {
          const wanted = expected[index];
          return wanted?.text === path.text ? this.getNewText(source, path, wanted) : null;
        }));
      };
      const content = await this.app.vault.read(source);
      if (update(content) !== content) {
        await this.app.vault.process(source, update);
      }
    }
  }
  getNewText(source, path, { style, target }) {
    const current = resolvePlainPath(this.app, path, source.path);
    if (!target.parent || current?.target === target && (current.style === style || current.style === "relative")) {
      return null;
    }
    const relative = relativePath(dirname(source.path), target.path);
    const isShort = path.kind === "base-file" && !/\.md$/i.test(path.text);
    const absolute = isShort ? target.path.replace(/\.md$/i, "") : target.path;
    const newPath = { absolute: `${path.text.startsWith("/") ? "/" : ""}${absolute}`, name: target.name, relative: path.text.startsWith("./") ? `./${relative}` : relative }[style];
    const newText = encodePlainPath(newPath, path);
    const isRight = newText !== null && resolvePlainPath(this.app, { ...path, text: newText }, source.path)?.target === target;
    return isRight ? newText : encodePlainPath(target.path, path);
  }
};
function resolvePlainPath(app, path, sourcePath) {
  const text = decodePlainPath(path);
  const fullPath = join(text) ?? "";
  if (path.kind === "base-file" || path.kind === "base-folder") {
    const target = path.kind === "base-folder" ? app.vault.getFolderByPath(fullPath) : app.vault.getFileByPath(fullPath) ?? app.vault.getFileByPath(`${fullPath}.md`);
    return target && fullPath !== "" ? { style: "absolute", target } : null;
  }
  const absolute = app.vault.getFileByPath(fullPath);
  const isExplicit = /^\.\.?\//.test(text);
  if (absolute && !isExplicit) {
    return { style: "absolute", target: absolute };
  }
  const relative = app.vault.getFileByPath(join(dirname(sourcePath), text) ?? "");
  if (relative) {
    return { style: "relative", target: relative };
  }
  const found = isExplicit ? null : app.metadataCache.getFirstLinkpathDest(text, sourcePath);
  return found?.name.toLowerCase() === basename(text).toLowerCase() ? { style: text.includes("/") ? "absolute" : "name", target: found } : null;
}

// src/file-events.ts
var RENAME_HANDLER_PLUGIN_ID = "advanced-rename-and-delete-handler";
var DELETION_CHECK_DELAY = 1500;
var DELETION_ASK_DELAY = 500;
function isHandledElsewhere(context) {
  return context.app.plugins.enabledPlugins.has(RENAME_HANDLER_PLUGIN_ID);
}
function watchRenames(context) {
  const { fileManager, vault } = context.app;
  const originalGetConfig = vault.getConfig;
  const originalRename = vault.rename;
  const originalRunAsyncLinkUpdate = fileManager.runAsyncLinkUpdate;
  let isActive = true;
  let session = null;
  const isJoining = () => session !== null && Boolean(fileManager.inProgressUpdates);
  const runAsyncLinkUpdate = async function runAndMoveAttachments(callback) {
    const run = () => originalRunAsyncLinkUpdate.call(fileManager, callback);
    if (!isActive || isJoining()) {
      await run();
      return;
    }
    await context.enqueue(async () => {
      if (isHandledElsewhere(context)) {
        await run();
        return;
      }
      const current = new RenameSession(context);
      session = current;
      try {
        await run();
      } finally {
        session = null;
        current.allowQuestions();
      }
      await current.finish();
    });
  };
  const rename = async function renameWithAttachments(file, newPath) {
    const run = () => originalRename.call(vault, file, newPath);
    if (session && isJoining()) {
      await session.rename(file, newPath, run);
    } else if (!isActive || isHandledElsewhere(context) || context.settings.isIgnored(file.path)) {
      await run();
    } else if (context.settings.data.shouldUpdateLinks) {
      await runAsyncLinkUpdate(() => rename.call(vault, file, newPath));
    } else {
      await context.enqueue(async () => {
        const current = new RenameSession(context);
        await current.rename(file, newPath, run);
        await current.finish();
      });
    }
  };
  const getConfig = function getConfigWithSilentUpdate(key) {
    return key === "alwaysUpdateLinks" && isActive && context.silentUpdateCount > 0 ? true : originalGetConfig.call(vault, key);
  };
  fileManager.runAsyncLinkUpdate = runAsyncLinkUpdate;
  vault.getConfig = getConfig;
  vault.rename = rename;
  return () => {
    isActive = false;
    if (fileManager.runAsyncLinkUpdate === runAsyncLinkUpdate) {
      fileManager.runAsyncLinkUpdate = originalRunAsyncLinkUpdate;
    }
    if (vault.getConfig === getConfig) {
      vault.getConfig = originalGetConfig;
    }
    if (vault.rename === rename) {
      vault.rename = originalRename;
    }
  };
}
async function handleDeletion(context, note, cache) {
  const { app, settings } = context;
  const { path } = note;
  if (isHandledElsewhere(context) || settings.isIgnored(path) || !settings.isNote(path)) {
    return;
  }
  const linked = /* @__PURE__ */ new Map();
  if (settings.data.shouldDeleteAttachmentsWithNote) {
    for (const ref of getRefs(cache)) {
      const file = resolveRef(app, ref, path);
      if (file && !settings.isNote(file.path) && file.extension !== "base") {
        const known = linked.get(file);
        const linkPath = parseLinkText(ref.original)?.path ?? ref.link;
        const isFromNote = getExactTarget(app, linkPath, path) === file;
        linked.set(file, { isFromNote: isFromNote || known?.isFromNote === true, isFromRoot: known?.isFromRoot === true || isExactPath(app, linkPath, path, file) });
      }
    }
  }
  await sleep(DELETION_CHECK_DELAY);
  const undecided = await context.enqueue(async () => {
    if (await app.vault.adapter.exists(path)) {
      return [];
    }
    await cleanUpFolders(context, [dirname(path)]);
    const attachments = [];
    for (const [file, { isFromNote, isFromRoot }] of linked) {
      if (isFromNote || !context.deletedNames.has(file.name.toLowerCase()) && (isFromRoot || await isInPlace(context, path, file))) {
        attachments.push(file);
      }
    }
    if (!settings.data.shouldAskBeforeDeletingAttachments) {
      await deleteUnused(context, attachments, path);
      return [];
    }
    const result = [];
    for (const attachment of attachments) {
      if (await isUnused(context, attachment, path)) {
        result.push(attachment);
      }
    }
    return result;
  });
  if (undecided.length > 0) {
    await askAboutDeletions(context, undecided);
  }
}
async function isInPlace(context, notePath, file) {
  const folders = [dirname(notePath), await getAttachmentFolder(context, notePath, file.name)];
  return folders.some((folder) => folder === "" ? dirname(file.path) === "" : isInFolder(file.path, folder));
}
async function askAboutDeletions(context, attachments) {
  const { app, undecidedAttachments } = context;
  for (const attachment of attachments) {
    undecidedAttachments.add(attachment);
  }
  if (context.isAskingAboutDeletions) {
    return;
  }
  context.isAskingAboutDeletions = true;
  try {
    while (undecidedAttachments.size > 0) {
      await sleep(DELETION_ASK_DELAY);
      if (context.isUnloaded) {
        return;
      }
      const files = [...undecidedAttachments].filter((file) => app.vault.getFileByPath(file.path) === file);
      undecidedAttachments.clear();
      if (files.length === 0) {
        continue;
      }
      const chosen = await chooseItems(app, {
        button: "Delete",
        description: "Nothing uses these attachments since their notes were deleted. Turn off those that you want to keep.",
        items: files.map((file) => ({ detail: "", title: file.path, value: file })),
        title: "Delete the attachments too?"
      });
      await context.enqueue(() => deleteUnused(context, chosen));
    }
  } finally {
    context.isAskingAboutDeletions = false;
  }
}
async function deleteUnused(context, attachments, deletedPath) {
  const folders = [];
  for (const attachment of attachments) {
    if (await isUnused(context, attachment, deletedPath)) {
      folders.push(dirname(attachment.path));
      await context.trash(attachment);
    }
  }
  await cleanUpFolders(context, folders);
}
var RenameSession = class {
  context;
  isClosed = false;
  isSilent = false;
  fragileNotes = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Set();
  renames = [];
  constructor(context) {
    this.context = context;
  }
  /** Lets Obsidian ask about links again. */
  allowQuestions() {
    this.isClosed = true;
    if (this.isSilent) {
      this.isSilent = false;
      this.context.silentUpdateCount--;
    }
  }
  async finish() {
    await Promise.allSettled(this.pending);
    const { shouldChangeNoteBacklinksDisplayText } = this.context.settings.data;
    for (const { file, isNote, oldName, snapshot } of this.renames) {
      const isRenamed = isNote && file instanceof import_obsidian8.TFile && file.basename !== oldName;
      await this.attempt(async () => {
        await snapshot?.repair(isRenamed && shouldChangeNoteBacklinksDisplayText ? { oldName, target: file } : void 0);
      });
    }
    for (const { attachments, attachmentSnapshot, file, oldFolder } of this.renames) {
      await this.attempt(async () => {
        try {
          await cleanUpFolders(this.context, await moveOwnAttachments(this.context, file, oldFolder, attachments));
        } finally {
          await attachmentSnapshot?.repair();
        }
      });
    }
    for (const { plainPaths } of this.renames) {
      await this.attempt(() => plainPaths.repair());
    }
  }
  async rename(file, newPath, run) {
    const task = this.renameNow(file, newPath, run);
    this.pending.add(task);
    await task;
  }
  /** A failure with one note must not leave the others half done. */
  async attempt(action) {
    try {
      await action();
    } catch (error) {
      console.error("Consistent Attachments and Links:", error);
      new import_obsidian8.Notice(`Consistent Attachments and Links: a move was not completed. ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  async renameNow(file, newPath, run) {
    const { app, settings } = this.context;
    const oldPath = file.path;
    if (settings.isIgnored(oldPath)) {
      await run();
      return;
    }
    const { shouldMoveAttachmentsWithNote, shouldUpdateLinks } = settings.data;
    const isNote = file instanceof import_obsidian8.TFile && settings.isNote(oldPath);
    const files = file instanceof import_obsidian8.TFile ? [file] : app.vault.getFiles().filter((other) => isInFolder(other.path, oldPath));
    const attachments = isNote && shouldMoveAttachmentsWithNote ? await getOwnAttachments(this.context, file) : [];
    const { fragileNotes } = this;
    const earlier = this.renames.flatMap(({ attachmentSnapshot, snapshot: snapshot2 }) => [attachmentSnapshot, snapshot2]).filter((known) => known !== null);
    const ownFiles = attachments.flatMap((attachment) => attachment.files);
    const snapshot = shouldUpdateLinks ? await LinkSnapshot.create(app, files, { earlier, fragileNotes, newPaths: [newPath] }) : null;
    const rename = {
      attachments,
      // The links to the attachments must stay right even when the user does not want other links updated.
      attachmentSnapshot: attachments.length > 0 ? await LinkSnapshot.create(app, ownFiles, { earlier, fragileNotes, newPaths: [newPath] }) : null,
      file,
      isNote,
      oldFolder: dirname(oldPath),
      oldName: file instanceof import_obsidian8.TFile ? file.basename : "",
      plainPaths: await PlainPathSnapshot.create(this.context, shouldUpdateLinks ? [file, ...ownFiles] : ownFiles, this.renames.map(({ plainPaths }) => plainPaths)),
      snapshot
    };
    if (shouldUpdateLinks && !this.isSilent && !this.isClosed) {
      this.isSilent = true;
      this.context.silentUpdateCount++;
    }
    await run();
    this.renames.push(rename);
  }
};
async function getOwnAttachments(context, note) {
  const { settings } = context;
  const noteFolder = dirname(note.path);
  const result = [];
  const seen = /* @__PURE__ */ new Set();
  for (const attachment of await getLinkedAttachments(context, note)) {
    const unit = getItem(context, attachment);
    const { files, item: file } = unit;
    if (seen.has(file)) {
      continue;
    }
    seen.add(file);
    if (settings.isIgnored(file.path) || settings.isShared(file.path) || isInFolder(note.path, file.path) || (await getItemSourcePaths(context, unit)).some((source) => source !== note.path) || await hasFixedMention(context, note, attachment)) {
      continue;
    }
    const attachmentFolder = await getAttachmentFolder(context, note.path, attachment.name);
    if (attachmentFolder !== "" && isInFolder(file.path, attachmentFolder)) {
      result.push({ file, files, oldPath: file.path, relativePath: file.path.slice(attachmentFolder.length + 1), root: "attachments" });
    } else if (noteFolder === "" ? dirname(file.path) === "" : isInFolder(file.path, noteFolder)) {
      result.push({ file, files, oldPath: file.path, relativePath: noteFolder === "" ? file.path : file.path.slice(noteFolder.length + 1), root: "note" });
    }
  }
  return result;
}
async function moveOwnAttachments(context, note, oldNoteFolder, attachments) {
  const { app, settings } = context;
  const noteFolder = dirname(note.path);
  const leftFolders = [];
  const moves = [];
  for (const { file, oldPath, relativePath: relativePath2, root } of attachments) {
    if (file.path !== oldPath || !app.vault.getAbstractFileByPath(oldPath) || !(note instanceof import_obsidian8.TFile) || root === "note" && noteFolder === oldNoteFolder) {
      continue;
    }
    const newRoot = root === "note" ? noteFolder : await getAttachmentFolder(context, note.path, file.name);
    const newPath = newRoot === "" ? relativePath2 : `${newRoot}/${relativePath2}`;
    if (newPath === oldPath) {
      continue;
    }
    leftFolders.push(dirname(oldPath));
    const existing = app.vault.getFileByPath(newPath);
    if (existing && file instanceof import_obsidian8.TFile && settings.data.shouldDeleteExistingFilesWhenMovingNote && await hasSameContent(context, file, existing)) {
      await retarget(context, note, file, existing);
      if (await waitUntilUnused(context, file)) {
        await context.trash(file);
      }
      continue;
    }
    moves.push({ file, newPath });
  }
  await moveAll(context, moves);
  return leftFolders;
}

// src/names.ts
var import_obsidian9 = require("obsidian");

// src/name-rules.ts
var MAX_NAME_BYTES = 255;
var MAX_EXTENSION_BYTES = 50;
var RESERVED_NAME = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
var FORBIDDEN_CHARACTERS = /[\u0000-\u001F<>:"/\\|?*]+/g;
var LINK_CHARACTERS = /[#^[\]]+/g;
function findNameProblems(items, compoundExtensions = []) {
  const folders = /* @__PURE__ */ new Map();
  for (const item of items) {
    const folder = dirname(item.path);
    const siblings = folders.get(folder);
    if (siblings) {
      siblings.push(item);
    } else {
      folders.set(folder, [item]);
    }
  }
  const result = [];
  for (const siblings of folders.values()) {
    const owners = /* @__PURE__ */ new Map();
    const candidates = [];
    const isGood = (item) => item.isFixed === true || getPortableName(basename(item.path), item.isFile, compoundExtensions) === basename(item.path);
    const sorted = [...siblings].sort((a, b) => Number(b.isFixed ?? false) - Number(a.isFixed ?? false) || Number(isGood(b)) - Number(isGood(a)) || (a.path < b.path ? -1 : 1));
    for (const item of sorted) {
      const key = getComparableName(basename(item.path));
      const owner = owners.get(key);
      if (!isGood(item)) {
        candidates.push({ conflictsWith: null, item });
      } else if (!owner) {
        owners.set(key, item);
      } else if (!item.isFixed) {
        candidates.push({ conflictsWith: owner, item });
      }
    }
    const taken = new Set(siblings.map((item) => getComparableName(basename(item.path))));
    for (const { conflictsWith, item } of candidates) {
      const name = getPortableName(basename(item.path), item.isFile, compoundExtensions);
      const { extension, stem } = splitName(name, item.isFile, compoundExtensions);
      let newName = name;
      for (let index = 1; taken.has(getComparableName(newName)); index++) {
        newName = fitName(stem, ` ${String(index)}${extension}`);
      }
      taken.add(getComparableName(newName));
      result.push({ conflictsWith, item, newName });
    }
  }
  return result;
}
function findUnicodeTwins(names) {
  const groups = /* @__PURE__ */ new Map();
  for (const name of names) {
    const key = name.normalize("NFC");
    groups.set(key, [...groups.get(key) ?? [], name]);
  }
  return [...groups.values()].filter((group) => group.length > 1);
}
function getPortableName(name, isFile, compoundExtensions = []) {
  const { extension, stem } = splitName(name, isFile, compoundExtensions);
  const clean = (text) => text.normalize("NFC").replace(FORBIDDEN_CHARACTERS, "-").replace(LINK_CHARACTERS, "-");
  let result = clean(stem).replace(/^ +/, "");
  const end = clean(extension).replace(/[. ]+$/, "");
  if (end === "") {
    result = result.replace(/[. ]+$/, "");
  }
  if (result === "") {
    result = "Untitled";
  }
  if (RESERVED_NAME.test(result.split(".")[0]?.trimEnd() ?? "")) {
    result = `_${result}`;
  }
  return fitName(result, end);
}
function splitName(name, isFile, compoundExtensions) {
  const parts = isFile ? splitExtension(name, compoundExtensions) : { extension: "", stem: name };
  return getByteLength(parts.extension) > MAX_EXTENSION_BYTES ? { extension: "", stem: name } : parts;
}
function fitName(stem, end) {
  if (getByteLength(stem + end) <= MAX_NAME_BYTES) {
    return stem + end;
  }
  const maxLength = MAX_NAME_BYTES - getByteLength(end);
  let result = "";
  let length = 0;
  for (const character of stem) {
    length += getByteLength(character);
    if (length > maxLength) {
      break;
    }
    result += character;
  }
  return result.replace(/[. ]+$/, "") + end;
}
function getByteLength(text) {
  return new TextEncoder().encode(text).length;
}
function getComparableName(name) {
  return name.normalize("NFC").toLowerCase();
}

// src/names.ts
function findIncompatible(context) {
  const { app, settings } = context;
  const items = app.vault.getAllLoadedFiles().filter((file) => file.path !== "/").map((file) => ({ file, isFile: file instanceof import_obsidian9.TFile, isFixed: settings.isIgnored(file.path), path: file.path }));
  const getDepth = (path) => path.split("/").length;
  return findNameProblems(items, settings.data.treatAsAttachmentExtensions).sort((a, b) => getDepth(b.item.path) - getDepth(a.item.path) || a.item.path.localeCompare(b.item.path));
}
async function findHiddenTwins(context) {
  const { app, settings } = context;
  const result = [];
  const folders = app.vault.getAllLoadedFiles().filter((file) => file instanceof import_obsidian9.TFolder && !settings.isIgnored(file.path));
  await context.forEach("Checking names:", folders, async ({ path }) => {
    const { files, folders: subfolders } = await app.vault.adapter.list(path);
    for (const names of findUnicodeTwins([...files, ...subfolders].map(basename))) {
      result.push({ folder: path, names });
    }
  });
  return result;
}
async function fixIncompatibleNames(context) {
  const { app } = context;
  const problems = findIncompatible(context);
  if (problems.length === 0) {
    new import_obsidian9.Notice("Every file and folder name works on all systems.");
    return;
  }
  const chosen = await chooseItems(app, {
    button: "Rename",
    description: "These names do not work on every system or in every link, or differ from another name only in letter case. The files will be renamed, and the links to them updated.",
    items: problems.map((problem) => ({
      detail: `\u2192 ${problem.newName}${problem.conflictsWith ? ` (conflicts with ${problem.conflictsWith.file.name})` : ""}`,
      title: problem.item.path,
      value: problem
    })),
    title: "Fix incompatible names"
  });
  let count = 0;
  const files = app.vault.getFiles().filter((other) => chosen.some(({ item }) => other === item.file || isInFolder(other.path, item.path)));
  const snapshot = await LinkSnapshot.create(app, files, { isThorough: true, newPaths: chosen.map(({ newName }) => newName) });
  const plainPaths = await PlainPathSnapshot.create(context, chosen.map(({ item }) => item.file));
  await context.forEach("Renaming:", chosen, async ({ item: { file }, newName }) => {
    const folder = dirname(file.path);
    await context.move(file, getFreePath(context, `${folder === "" ? "" : `${folder}/`}${newName}`));
    count++;
  });
  await snapshot.repair();
  await plainPaths.repair();
  if (chosen.length > 0) {
    new import_obsidian9.Notice(`Renamed: ${String(count)}`);
  }
}

// src/report.ts
var import_obsidian10 = require("obsidian");
var MAX_ENTRIES = 1e3;
var ReportSection = class {
  entries = /* @__PURE__ */ new Map();
  title;
  constructor(title) {
    this.title = title;
  }
  add(path, entry) {
    const entries = this.entries.get(path);
    if (entries) {
      entries.push(entry);
    } else {
      this.entries.set(path, [entry]);
    }
  }
  toMarkdown(reportPath) {
    if (this.entries.size === 0) {
      return `# ${this.title}

No problems found

`;
    }
    const lines = [`# ${this.title} (${String(this.entries.size)} ${this.entries.size === 1 ? "file" : "files"})`, ""];
    let count = 0;
    let omittedCount = 0;
    for (const [path, entries] of this.entries) {
      const shown = entries.slice(0, Math.max(0, MAX_ENTRIES - count));
      count += shown.length;
      omittedCount += entries.length - shown.length;
      if (shown.length > 0) {
        lines.push(`${getReportLink(path, reportPath)}:`, "", ...shown.map((entry) => `- ${entry}`), "");
      }
    }
    if (omittedCount > 0) {
      lines.push(`\u2026and ${String(omittedCount)} more, not listed to keep this report small enough to open.`, "");
    }
    return `${lines.join("\n")}
`;
  }
};
async function checkConsistency(context) {
  const { app, settings } = context;
  for (const leaf of app.workspace.getLeavesOfType("markdown")) {
    if (leaf.view instanceof import_obsidian10.MarkdownView) {
      await leaf.view.save();
    }
  }
  const reportPath = getReportPath(settings.data.consistencyReportFile);
  const oldReport = app.vault.getFileByPath(reportPath);
  const oldText = oldReport ? await app.vault.read(oldReport) : "";
  if (oldText.trim() !== "" && !oldText.trimStart().startsWith(`# ${REPORT_START}`)) {
    new import_obsidian10.Notice(`${reportPath} is not a consistency report, so it was not replaced. Choose another path for the report in the settings.`);
    return;
  }
  const badLinks = new ReportSection("Bad links");
  const badEmbeds = new ReportSection("Bad embeds");
  const wikiLinks = new ReportSection("Wiki links");
  const wikiEmbeds = new ReportSection("Wiki embeds");
  const badProperties = new ReportSection("Bad frontmatter links");
  const misplaced = new ReportSection("Misplaced attachments");
  const names = new ReportSection("Incompatible names");
  await context.forEach("Checking notes:", app.vault.getMarkdownFiles(), async (note) => {
    if (note.path === reportPath || settings.isIgnored(note.path) || !settings.isNote(note.path)) {
      return;
    }
    for (const ref of getRefs(app.metadataCache.getFileCache(note))) {
      const link = parseLinkText(ref.original);
      if (!link) {
        continue;
      }
      const entry = `${ref.key === null ? `line ${String(ref.line)}` : `property ${ref.key}`}: ${toCode(ref.original)}`;
      const problem = await getProblem(context, note, ref, link);
      if (problem !== null) {
        const section = ref.key === null ? ref.isEmbed ? badEmbeds : badLinks : badProperties;
        section.add(note.path, `${entry} (${problem})`);
      }
      if (link.isWiki && ref.key === null) {
        (ref.isEmbed ? wikiEmbeds : wikiLinks).add(note.path, entry);
      }
    }
    for (const attachment of await getLinkedAttachments(context, note)) {
      const destination = await getDestination(context, note, attachment);
      if (destination && !destination.isMentioned) {
        misplaced.add(note.path, `${toCode(destination.item.path)} belongs in ${toCode(destination.folder === "" ? "/" : destination.folder)}`);
      }
    }
  });
  for (const { conflictsWith, item, newName } of findIncompatible(context)) {
    const reason = conflictsWith ? `differs from ${toCode(conflictsWith.file.name)} only in letter case` : `would become ${toCode(newName)}`;
    names.add(item.path, `${toCode(item.file.name)} (${reason})`);
  }
  for (const { folder, names: twins } of await findHiddenTwins(context)) {
    const path = twins[0] ? `${folder === "/" ? "" : `${folder}/`}${twins[0].normalize("NFC")}` : folder;
    names.add(path, `${String(twins.length)} files on disk have this name in different forms of Unicode, and Obsidian shows only one. Rename the others outside Obsidian`);
  }
  const text = [badLinks, badEmbeds, wikiLinks, wikiEmbeds, badProperties, misplaced, names].map((section) => section.toMarkdown(reportPath)).join("");
  const existing = app.vault.getFileByPath(reportPath);
  await ensureFolder(context, dirname(reportPath));
  const report = existing ?? await app.vault.create(reportPath, "");
  await app.vault.process(report, () => text);
  const isOpen = app.workspace.getLeavesOfType("markdown").some((leaf) => leaf.view instanceof import_obsidian10.MarkdownView && leaf.view.file === report);
  if (!isOpen) {
    await app.workspace.getLeaf(false).openFile(report);
  }
  new import_obsidian10.Notice("The consistency report is ready.");
}
async function getProblem(context, note, ref, link) {
  const { app } = context;
  const target = link.path === "" ? note : getExactTarget(app, link.path, note.path);
  if (!target) {
    const found = resolveRef(app, ref, note.path);
    return found ? `the path does not lead to ${found.path.replaceAll("`", "")}` : "file not found";
  }
  if (link.subpath === "") {
    return null;
  }
  const isFound = await hasSubpath(context, target, safeDecode(link.subpath));
  return isFound ? null : "no such heading, block or view";
}
async function hasSubpath(context, file, subpath) {
  const { app } = context;
  switch (file.extension.toLowerCase()) {
    case "base":
      return hasView(await app.vault.cachedRead(file), subpath.slice(1));
    case "md": {
      const cache = app.metadataCache.getFileCache(file);
      return cache !== null && (0, import_obsidian10.resolveSubpath)(cache, subpath) !== null;
    }
    default:
      return subpath.includes("=");
  }
}
function hasView(content, name) {
  try {
    const base = (0, import_obsidian10.parseYaml)(content);
    return base?.views?.some((view) => view.name === name) ?? false;
  } catch {
    return false;
  }
}
function getReportLink(path, reportPath) {
  return formatLinkText({
    isAngled: false,
    isEmbed: false,
    isWiki: false,
    path: relativePath(dirname(reportPath), path),
    separator: "|",
    subpath: "",
    text: path.replace(/[[\]\\]/g, String.raw`\$&`),
    title: ""
  });
}
function safeDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}
function toCode(text) {
  const longest = Math.max(0, ...[...text.matchAll(/`+/g)].map((match) => match[0].length));
  const fence = "`".repeat(longest + 1);
  const padding = longest > 0 ? " " : "";
  return `${fence}${padding}${text.replaceAll("\n", " ")}${padding}${fence}`;
}

// src/return-notice.ts
var import_obsidian11 = require("obsidian");

// src/settings.ts
var DEFAULT_SETTINGS = {
  attachmentUnitFolderPaths: [],
  collectAttachmentUsedByMultipleNotesMode: "Skip",
  consistencyReportFile: "consistency-report.md",
  emptyFolderBehavior: "DeleteWithEmptyParents",
  excludePaths: [],
  excludePathsFromAttachmentCollecting: [],
  includePaths: [],
  moveAttachmentToProperFolderUsedByMultipleNotesMode: "CopyAll",
  sharedAttachmentPaths: [],
  shouldAddCommandsToFileMenu: true,
  shouldAskBeforeDeletingAttachments: false,
  shouldChangeNoteBacklinksDisplayText: true,
  shouldCollectAttachmentsAutomatically: false,
  shouldDeleteAttachmentsWithNote: false,
  shouldDeleteExistingFilesWhenMovingNote: false,
  shouldMoveAttachmentsWithNote: false,
  shouldShowBackupWarning: true,
  shouldUpdateLinks: true,
  treatAsAttachmentExtensions: [".excalidraw.md"]
};
var CHOICES = {
  collectAttachmentUsedByMultipleNotesMode: ["Cancel", "Copy", "Move", "Prompt", "Skip"],
  emptyFolderBehavior: ["Delete", "DeleteWithEmptyParents", "Keep"],
  moveAttachmentToProperFolderUsedByMultipleNotesMode: ["Cancel", "CopyAll", "Prompt", "Skip"]
};
var RENAMED_KEYS = {
  autoCollectAttachments: "shouldCollectAttachmentsAutomatically",
  changeNoteBacklinksAlt: "shouldChangeNoteBacklinksDisplayText",
  deleteAttachmentsWithNote: "shouldDeleteAttachmentsWithNote",
  deleteExistFilesWhenMoveNote: "shouldDeleteExistingFilesWhenMovingNote",
  emptyAttachmentFolderBehavior: "emptyFolderBehavior",
  moveAttachmentsWithNote: "shouldMoveAttachmentsWithNote",
  showBackupWarning: "shouldShowBackupWarning",
  updateLinks: "shouldUpdateLinks"
};
var SET_ASIDE_KEYS = {
  emptyFolderBehavior: "emptyFolderBehavior",
  shouldDeleteConflictingAttachments: "shouldDeleteExistingFilesWhenMovingNote",
  shouldHandleDeletions: "shouldDeleteAttachmentsWithNote",
  shouldHandleRenames: "shouldUpdateLinks",
  shouldRenameAttachmentFolder: "shouldMoveAttachmentsWithNote",
  shouldUpdateFileNameAliases: "shouldChangeNoteBacklinksDisplayText"
};
var KEYS_OF_VERSIONS_4_TO_6 = [
  "isAdvancedRenameAndDeleteHandlerSuggestionDeclined",
  "isCustomAttachmentLocationSuggestionDeclined",
  "isVaultCaretakerSuggestionDeclined",
  "maxVaultRootPathLength",
  "proposedCollectSettings",
  "proposedRenameDeleteSettings",
  "shouldCreateNoteToPreserveOriginalName",
  "sidecarNoteNamePattern"
];
var RETURN_NOTICE_KEY = "wasReturnNoticeShown";
var Settings = class {
  data;
  attachmentUnitFolders;
  excluded;
  excludedFromCollecting;
  included;
  shared;
  constructor(saved = {}) {
    this.data = parseSettings(saved);
    this.refresh();
  }
  /** Call after `data` was edited. */
  refresh() {
    this.attachmentUnitFolders = createMatcher(this.data.attachmentUnitFolderPaths);
    this.excluded = createMatcher(this.data.excludePaths);
    this.excludedFromCollecting = createMatcher(this.data.excludePathsFromAttachmentCollecting);
    this.included = createMatcher(this.data.includePaths);
    this.shared = createMatcher(this.data.sharedAttachmentPaths);
  }
  isAttachmentUnitFolder(path) {
    return this.attachmentUnitFolders.matches(path) || this.attachmentUnitFolders.matches(`${path}/`);
  }
  isExcludedFromCollecting(path) {
    return this.excluded.matches(path) || this.excludedFromCollecting.matches(path);
  }
  isIgnored(path) {
    return this.excluded.matches(path) || !this.included.isEmpty && !this.included.matches(path);
  }
  /** Whether the attachment is in a folder for all notes, where it stays whatever happens to the notes that use it. */
  isShared(path) {
    return this.shared.matches(path);
  }
  /** A canvas or Markdown file, unless its extension is listed as an attachment one, as Excalidraw drawings are. */
  isNote(path) {
    const lower = path.toLowerCase();
    return /\.(?:canvas|md)$/.test(lower) && !this.data.treatAsAttachmentExtensions.some((extension) => extension && lower.endsWith(extension.toLowerCase()));
  }
};
function isFromVersions4To6(saved) {
  return isRecord(saved) && saved[RETURN_NOTICE_KEY] !== true && KEYS_OF_VERSIONS_4_TO_6.some((key) => key in saved);
}
function parseSettings(saved) {
  const source = isRecord(saved) ? saved : {};
  const candidates = {};
  const setAside = source["proposedRenameDeleteSettings"];
  if (isRecord(setAside)) {
    for (const [oldKey, key] of Object.entries(SET_ASIDE_KEYS)) {
      candidates[key] = setAside[oldKey];
    }
  }
  if (isRecord(source["proposedCollectSettings"])) {
    Object.assign(candidates, source["proposedCollectSettings"]);
  }
  if (typeof source["deleteEmptyFolders"] === "boolean") {
    candidates["emptyFolderBehavior"] = source["deleteEmptyFolders"] ? "DeleteWithEmptyParents" : "Keep";
  }
  for (const [oldKey, key] of Object.entries(RENAMED_KEYS)) {
    if (source[oldKey] !== void 0) {
      candidates[key] = source[oldKey];
    }
  }
  Object.assign(candidates, source);
  const result = {};
  for (const [key, defaultValue] of Object.entries(DEFAULT_SETTINGS)) {
    result[key] = getValid(key, candidates[key], defaultValue);
  }
  const data = result;
  data.excludePaths.push(
    ...getStrings(source["ignoreFiles"]).map((regExp) => `/${regExp}$/`),
    ...getStrings(source["ignoreFolders"])
  );
  return data;
}
function createMatcher(entries) {
  return new PathMatcher(entries.filter((entry) => {
    try {
      return new PathMatcher([entry]);
    } catch {
      console.error(`Consistent Attachments and Links: ignoring the invalid path entry ${entry}`);
      return false;
    }
  }));
}
function getStrings(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function getValid(key, value, defaultValue) {
  if (Array.isArray(defaultValue)) {
    return Array.isArray(value) ? getStrings(value) : [...getStrings(defaultValue)];
  }
  if (typeof value !== typeof defaultValue) {
    return defaultValue;
  }
  const choices = CHOICES[key];
  return choices && !choices.includes(value) ? defaultValue : value;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// src/return-notice.ts
async function showReturnNotice(plugin, context, saved) {
  if (!isFromVersions4To6(saved)) {
    return;
  }
  const current = await plugin.loadData();
  await plugin.saveData({ ...isRecord(current) ? current : {}, [RETURN_NOTICE_KEY]: true });
  const paragraphs = [
    "The main features removed in versions 4 to 6 are back. This plugin no longer needs Advanced Rename and Delete Handler, Custom Attachment Location, Better Markdown Links or Vault Caretaker.",
    ...isHandledElsewhere(context) ? ["Advanced Rename and Delete Handler is enabled, so this plugin leaves moves and deletions to it. Check that they are turned on there, or disable it if no other plugin needs it."] : [],
    "Please check the settings before you move or delete notes."
  ];
  const content = createFragment((fragment) => {
    const box = fragment.createDiv({ cls: "consistent-attachments-notice" });
    box.createEl("strong", { text: "Consistent Attachments and Links works on its own again" });
    for (const text of paragraphs) {
      box.createEl("p", { text });
    }
    box.createEl("button", { text: "Open settings" }).addEventListener("click", () => {
      openSettings(context.app, plugin.manifest.id);
    });
  });
  new import_obsidian11.Notice(content, 0);
}
function openSettings(app, tabId) {
  app.setting.open();
  app.setting.openTabById(tabId);
}

// src/settings-tab.ts
var import_obsidian12 = require("obsidian");
var HANDLED_ELSEWHERE = {
  desc: "Advanced Rename and Delete Handler is enabled, so this plugin does not act when a note is moved, renamed or deleted. Check that the other plugin is set up to handle that, or disable that plugin to let this one do it.",
  name: "Another plugin handles moves and deletions"
};
var PATHS_HELP = "One entry per line: a path from the vault root, a glob such as *.pdf, or a /regular expression/.";
var SettingsTab = class extends import_obsidian12.PluginSettingTab {
  context;
  save;
  constructor(app, plugin, context, save) {
    super(app, plugin);
    this.context = context;
    this.save = save;
  }
  /** Obsidian 1.13 and later draws the tab from this, and finds the settings in its search. */
  getSettingDefinitions() {
    return [
      { ...HANDLED_ELSEWHERE, visible: () => isHandledElsewhere(this.context) },
      ...this.getGroups().map((group) => ({ ...group, type: "group" }))
    ];
  }
  /** Draws the same settings in earlier versions, which do not know `getSettingDefinitions`. */
  display() {
    this.containerEl.empty();
    if (isHandledElsewhere(this.context)) {
      new import_obsidian12.Setting(this.containerEl).setName(HANDLED_ELSEWHERE.name).setDesc(HANDLED_ELSEWHERE.desc);
    }
    for (const { heading, items } of this.getGroups()) {
      new import_obsidian12.Setting(this.containerEl).setName(heading).setHeading();
      for (const { desc, name, render } of items) {
        render(new import_obsidian12.Setting(this.containerEl).setName(name).setDesc(desc));
      }
    }
  }
  getGroups() {
    return [
      {
        heading: "Moving and renaming",
        items: [
          this.getToggle("shouldMoveAttachmentsWithNote", "Move attachments with note", "When a note is moved, move the attachments that only this note uses and that are in its folder or in its attachment folder.", true),
          this.getToggle("shouldUpdateLinks", "Update links", "Update links without asking when notes or attachments are moved or renamed, and keep relative paths exact."),
          this.getToggle("shouldChangeNoteBacklinksDisplayText", "Update link text on rename", "When a note is renamed, also change the text of links that repeat its old name."),
          this.getToggle("shouldDeleteExistingFilesWhenMovingNote", "Delete duplicate attachments on move", "When the destination already has an identical file with the same name, use that file and delete the duplicate. A file with other content is never replaced: the moved one gets a new name.", true)
        ]
      },
      {
        heading: "Deleting",
        items: [
          this.getToggle("shouldDeleteAttachmentsWithNote", "Delete unused attachments with note", "When a note is deleted, delete its attachments that nothing else links to.", true),
          this.getToggle("shouldAskBeforeDeletingAttachments", "Ask before deleting attachments", "Show the list of the unused attachments first. Several notes deleted at once make one list."),
          this.getDropdown("emptyFolderBehavior", "Empty folder behavior", "What to do with a folder that becomes empty when attachments leave it or a note in it is deleted.", {
            Delete: "Delete",
            DeleteWithEmptyParents: "Delete with empty parents",
            Keep: "Keep"
          })
        ]
      },
      {
        heading: "Collecting attachments",
        items: [
          this.getToggle("shouldCollectAttachmentsAutomatically", "Collect attachments automatically", "Move the attachments of a note to their folder each time the note is edited.", true),
          this.getDropdown("collectAttachmentUsedByMultipleNotesMode", "Attachment used by several notes: collecting", 'What the "Collect attachments" commands do with it.', {
            Cancel: "Stop collecting",
            Copy: "Copy",
            Move: "Move",
            Prompt: "Ask",
            Skip: "Skip"
          }),
          this.getDropdown("moveAttachmentToProperFolderUsedByMultipleNotesMode", "Attachment used by several notes: moving", 'What "Move attachment to proper folder" does when the notes have different attachment folders.', {
            Cancel: "Stop",
            CopyAll: "Copy for each note",
            Prompt: "Ask",
            Skip: "Skip"
          }),
          this.getList("excludePathsFromAttachmentCollecting", "Attachments that are never collected", PATHS_HELP),
          this.getList("sharedAttachmentPaths", "Shared attachment folders", `Attachments here belong to all notes, such as logos and templates. They are never collected, moved or deleted with a note, and the report does not call them misplaced. ${PATHS_HELP}`),
          this.getList("attachmentUnitFolderPaths", "Folders that count as one attachment", `When an attachment inside such a folder is collected, the whole folder moves. Useful for a saved web page with its files. ${PATHS_HELP}`),
          this.getToggle("shouldAddCommandsToFileMenu", "Add commands to file menu", "Show the commands for attachments in the context menu of files and folders.")
        ]
      },
      {
        heading: "Scope",
        items: [
          this.getList("includePaths", "Include paths", `Work only with these files. Empty means the whole vault. ${PATHS_HELP}`),
          this.getList("excludePaths", "Exclude paths", `Never touch these files. ${PATHS_HELP}`),
          this.getList("treatAsAttachmentExtensions", "Notes that are attachments", "Files with these extensions move like attachments, and their links are not converted. One extension per line, for example .excalidraw.md.", false),
          {
            desc: 'The note that "Check vault consistency" writes.',
            name: "Consistency report",
            render: (setting) => {
              setting.addText((text) => text.setValue(this.context.settings.data.consistencyReportFile).onChange((value) => {
                this.change("consistencyReportFile", value);
              }));
            }
          }
        ]
      }
    ];
  }
  getDropdown(key, name, desc, options) {
    const render = (setting) => {
      setting.addDropdown((dropdown) => dropdown.addOptions(options).setValue(this.context.settings.data[key]).onChange((value) => {
        this.change(key, value);
      }));
    };
    return { desc, name, render };
  }
  getList(key, name, desc, isPathList = true) {
    const render = (setting) => {
      setting.addTextArea((area) => {
        area.setValue(this.context.settings.data[key].join("\n"));
        area.inputEl.rows = 4;
        area.inputEl.addEventListener("change", () => {
          const entries = area.getValue().split("\n").map((entry) => entry.trim()).filter(Boolean);
          const error = isPathList ? getPathListError(entries) : null;
          area.inputEl.toggleClass("consistent-attachments-invalid", error !== null);
          if (error === null) {
            this.change(key, entries);
          } else {
            new import_obsidian12.Notice(error);
          }
        });
      });
    };
    return { desc, name, render };
  }
  getToggle(key, name, desc, isDangerous = false) {
    const render = (setting) => {
      setting.addToggle((toggle) => toggle.setValue(this.context.settings.data[key]).onChange((value) => {
        this.change(key, value);
        if (value && isDangerous) {
          void showWarning(this.app, {
            paragraphs: [`"${name}" changes files in your vault by itself.`, "Back up your vault first, and try the setting on a few notes."],
            title: "Back up your vault"
          });
        }
      }));
    };
    return { desc, name, render };
  }
  change(key, value) {
    this.context.settings.data[key] = value;
    this.context.settings.refresh();
    void this.save();
  }
};

// src/unused.ts
var import_obsidian13 = require("obsidian");
var DOCUMENT_EXTENSIONS = /* @__PURE__ */ new Set(["base", "canvas", "md"]);
async function deleteUnusedAttachments(context) {
  const { app } = context;
  const unused = await findUnusedAttachments(context);
  if (unused.length === 0) {
    new import_obsidian13.Notice("No unused attachments found.");
    return;
  }
  const chosen = await chooseItems(app, {
    button: "Delete selected",
    description: "No note, canvas or base uses these files. Some may still be of use to you, such as documents that you only keep in the vault, so select what to delete. Deleted files go where Obsidian is set to put them.",
    isEmptyAtFirst: true,
    items: unused.map((file) => ({ detail: formatSize(file.stat.size), title: file.path, value: file })),
    title: "Delete unused attachments"
  });
  if (chosen.length === 0) {
    return;
  }
  const leftFolders = [];
  await context.waitForIndex();
  await context.forEach("Deleting:", chosen, async (file) => {
    if (await isUnused(context, file)) {
      const folder = dirname(file.path);
      await context.trash(file);
      leftFolders.push(folder);
    }
  });
  await cleanUpFolders(context, leftFolders);
  new import_obsidian13.Notice(`Deleted: ${String(leftFolders.length)}`);
}
async function findUnusedAttachments(context) {
  const { app, settings } = context;
  const linkedPaths = new Set(Object.entries(app.metadataCache.resolvedLinks).filter(([source]) => !isReport(context, source)).flatMap(([, targets]) => Object.keys(targets)));
  const files = app.vault.getFiles().filter(({ extension, path }) => !DOCUMENT_EXTENSIONS.has(extension.toLowerCase()) && !linkedPaths.has(path) && !settings.isExcludedFromCollecting(path) && getUnitFolderPath(context, path) === null);
  const result = [];
  await context.forEach("Looking for unused attachments:", files, async (file) => {
    if (await isUnused(context, file)) {
      result.push(file);
    }
  });
  return result.sort((a, b) => a.path.localeCompare(b.path));
}
function formatSize(bytes) {
  return bytes < 1024 * 1024 ? `${String(Math.ceil(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

// src/main.ts
var AUTOMATIC_COLLECT_DELAY = 1e3;
var CONVERSIONS = [
  { conversion: { isEmbed: false, kind: "to-markdown" }, id: "replace-all-wikilinks-with-markdown-links", name: "Replace all wikilinks with Markdown links" },
  { conversion: { isEmbed: true, kind: "to-markdown" }, id: "replace-all-wiki-embeds-with-markdown-embeds", name: "Replace all wiki embeds with Markdown embeds" },
  { conversion: { isEmbed: true, kind: "to-relative" }, id: "convert-all-embed-paths-to-relative", name: "Convert all embed paths to relative" },
  { conversion: { isEmbed: false, kind: "to-relative" }, id: "convert-all-link-paths-to-relative", name: "Convert all link paths to relative" }
];
var WIKI_CONVERSIONS = [
  { conversion: { isEmbed: false, kind: "to-wiki" }, id: "replace-all-markdown-links-with-wikilinks", name: "Replace all Markdown links with wikilinks" },
  { conversion: { isEmbed: true, kind: "to-wiki" }, id: "replace-all-markdown-embeds-with-wiki-embeds", name: "Replace all Markdown embeds with wiki embeds" }
];
var ConsistentAttachmentsAndLinksPlugin = class extends import_obsidian14.Plugin {
  collectTimers = /* @__PURE__ */ new Map();
  context;
  async onload() {
    const saved = await this.loadData();
    this.context = new Context(this.app, new Settings(saved));
    this.addSettingTab(new SettingsTab(this.app, this, this.context, () => this.saveSettings()));
    this.addCommands();
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      this.addMenuItems(menu, [file]);
    }));
    this.registerEvent(this.app.workspace.on("files-menu", (menu, files) => {
      this.addMenuItems(menu, files);
    }));
    this.register(watchRenames(this.context));
    this.register(() => {
      this.context.isUnloaded = true;
      for (const timer of this.collectTimers.values()) {
        window.clearTimeout(timer);
      }
    });
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(this.app.metadataCache.on("deleted", (file, cache) => {
        handleDeletion(this.context, file, cache).catch((error) => {
          console.error("Consistent Attachments and Links:", error);
        });
      }));
      this.registerEvent(this.app.vault.on("delete", (file) => {
        this.context.deletedNames.add(file.name.toLowerCase());
      }));
      this.registerEvent(this.app.metadataCache.on("changed", (file) => {
        this.collectLater(file);
      }));
      void this.showBackupWarning().then(() => showReturnNotice(this, this.context, saved));
    });
  }
  async onExternalSettingsChange() {
    this.context.settings = new Settings(await this.loadData());
  }
  addCommands() {
    const { context } = this;
    this.addVaultCommand("check-consistency", "Check vault consistency", () => checkConsistency(context));
    this.addVaultCommand("fix-broken-links", "Fix broken links", () => fixBrokenLinks(context));
    this.addVaultCommand("fix-incompatible-paths", "Fix incompatible names", () => fixIncompatibleNames(context));
    this.addVaultCommand("delete-empty-folders", "Delete empty folders", async () => {
      await deleteEmptyFolders(context);
    });
    this.addVaultCommand("delete-unused-attachments", "Delete unused attachments", () => deleteUnusedAttachments(context));
    this.addVaultCommand("reorganize-vault", "Reorganize vault", () => this.reorganizeVault());
    this.addVaultCommand("collect-attachments-entire-vault", "Collect attachments in entire vault", () => collectWithReview(context, this.getNotes("")));
    this.addNoteCommand("collect-attachments-in-file", "Collect attachments in current note", (note) => collectAttachments(context, [note]));
    this.addNoteCommand("collect-attachments-in-current-folder", "Collect attachments in current folder", (note) => collectWithReview(context, this.getNotes(note.parent?.isRoot() === false ? note.parent.path : "")));
    this.addCommand({
      checkCallback: (isChecking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file || context.settings.isNote(file.path)) {
          return false;
        }
        if (!isChecking) {
          context.runCommand(() => moveToProperFolder(context, [file]));
        }
        return true;
      },
      id: "move-attachment-to-proper-folder",
      name: "Move attachment to proper folder"
    });
    for (const { conversion, id, name } of [...CONVERSIONS, ...WIKI_CONVERSIONS]) {
      this.addVaultCommand(id, name, async () => {
        const isConfirmed = await askConfirmation(this.app, {
          button: "Convert",
          message: `${name}: this changes every note in the vault and cannot be undone, so back up your vault first. To try it on one note, use the command for the current note.`,
          title: "Convert links"
        });
        if (isConfirmed) {
          await convertLinks(context, this.app.vault.getMarkdownFiles(), conversion);
        }
      });
      this.addNoteCommand(`${id}-current-note`, `${name} in current note`, (note) => convertLinks(context, [note], conversion));
    }
  }
  addMenuItems(menu, selected) {
    const { context } = this;
    if (!context.settings.data.shouldAddCommandsToFileMenu) {
      return;
    }
    const files = this.app.vault.getFiles().filter((file) => selected.some((item) => item === file || item instanceof import_obsidian14.TFolder && (item.isRoot() || isInFolder(file.path, item.path))));
    const notes = files.filter((file) => context.settings.isNote(file.path));
    const hasFolder = selected.some((item) => item instanceof import_obsidian14.TFolder);
    if (notes.length > 0) {
      menu.addItem((item) => item.setTitle("Collect attachments").setIcon("download").onClick(() => {
        context.runCommand(() => hasFolder ? collectWithReview(context, notes) : collectAttachments(context, notes));
      }));
    }
    const attachments = selected.filter((item) => item instanceof import_obsidian14.TFile && !context.settings.isNote(item.path));
    if (attachments.length > 0) {
      menu.addItem((item) => item.setTitle("Move attachment to proper folder").setIcon("folder-input").onClick(() => {
        context.runCommand(() => moveToProperFolder(context, attachments));
      }));
    }
  }
  addNoteCommand(id, name, run) {
    this.addCommand({
      checkCallback: (isChecking) => {
        const note = this.app.workspace.getActiveFile();
        if (!note || !this.context.settings.isNote(note.path)) {
          return false;
        }
        if (!isChecking) {
          this.context.runCommand(() => run(note));
        }
        return true;
      },
      id,
      name
    });
  }
  addVaultCommand(id, name, run) {
    this.addCommand({
      callback: () => {
        this.context.runCommand(run);
      },
      id,
      name
    });
  }
  collectLater(note) {
    const { context } = this;
    if (!context.settings.data.shouldCollectAttachmentsAutomatically || context.settings.isIgnored(note.path) || !context.settings.isNote(note.path)) {
      return;
    }
    window.clearTimeout(this.collectTimers.get(note.path));
    this.collectTimers.set(note.path, window.setTimeout(() => {
      this.collectTimers.delete(note.path);
      if (activeDocument.querySelector(".suggestion-container")) {
        this.collectLater(note);
        return;
      }
      context.enqueue(async () => {
        if (this.app.vault.getFileByPath(note.path) === note) {
          await collectAttachments(context, [note], { isAutomatic: true });
        }
      }).catch(() => {
      });
    }, AUTOMATIC_COLLECT_DELAY));
  }
  getNotes(folder) {
    return this.app.vault.getFiles().filter((file) => isInFolder(file.path, folder) && this.context.settings.isNote(file.path));
  }
  async reorganizeVault() {
    const isConfirmed = await askConfirmation(this.app, {
      button: "Reorganize",
      message: "Wikilinks will become Markdown links, paths will become relative, attachments will be moved to their folders, and empty folders will be deleted. This cannot be undone, so back up your vault first.",
      title: "Reorganize vault"
    });
    if (!isConfirmed) {
      return;
    }
    for (const { conversion } of CONVERSIONS) {
      await convertLinks(this.context, this.app.vault.getMarkdownFiles(), conversion);
    }
    await collectAttachments(this.context, this.getNotes(""));
    await deleteEmptyFolders(this.context);
  }
  async saveSettings() {
    await this.saveData(this.context.settings.data);
  }
  /** On the first start, settings that move or delete files by themselves are off until the user turns them on. */
  async showBackupWarning() {
    const { settings } = this.context;
    if (!settings.data.shouldShowBackupWarning) {
      return;
    }
    Object.assign(settings.data, {
      shouldCollectAttachmentsAutomatically: false,
      shouldDeleteAttachmentsWithNote: false,
      shouldDeleteExistingFilesWhenMovingNote: false,
      shouldMoveAttachmentsWithNote: false,
      shouldShowBackupWarning: false
    });
    await this.saveSettings();
    await showWarning(this.app, {
      paragraphs: [
        "Consistent Attachments and Links can move, rename and delete files in your vault.",
        "Back up your vault before you use it. The settings that change files by themselves are off until you turn them on."
      ],
      title: "Back up your vault"
    });
  }
};

/* nosourcemap */