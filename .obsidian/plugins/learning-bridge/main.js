"use strict";
const { Plugin, Component, MarkdownRenderer } = require("obsidian");
const http = require("node:http");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const VERSION = "0.2.0";
const API_VERSION = 1;
const MAX_PATH = 1024;
const IMAGE_TYPES = new Map([[".png", "image/png"], [".jpg", "image/jpeg"], [".jpeg", "image/jpeg"], [".gif", "image/gif"], [".webp", "image/webp"]]);

class LearningBridge extends Plugin {
  async onload() {
    const saved = (await this.loadData()) || {};
    this.port = Number.isInteger(saved.port) && saved.port >= 1024 && saved.port <= 65535 ? saved.port : 0;
    this.token = typeof saved.token === "string" && saved.token.length >= 32 ? saved.token : crypto.randomBytes(32).toString("hex");
    const base = this.app.vault.adapter.getBasePath?.();
    this.basePath = base ? fs.realpathSync(base) : "";
    this.vaultId = this.basePath ? crypto.createHash("sha256").update(this.basePath).digest("hex").slice(0, 16) : "unavailable";
    this.server = http.createServer((request, response) => this.handle(request, response).catch(() => this.reply(response, 500, { error: "internal_error" })));
    await new Promise((resolve, reject) => { this.server.once("error", reject); this.server.listen(this.port, "127.0.0.1", resolve); });
    this.port = this.server.address().port;
    this.runtimeFile = path.join(this.basePath, this.app.vault.configDir, "plugins", "learning-bridge", ".runtime.json");
    fs.writeFileSync(this.runtimeFile, JSON.stringify({ port: this.port, token: this.token, pid: process.pid, apiVersion: API_VERSION }), { mode: 0o600 });
    this.register(() => { this.server?.close(); try { fs.rmSync(this.runtimeFile, { force: true }); } catch { /* best effort */ } });
  }

  reply(response, status, payload) {
    const body = JSON.stringify(payload);
    response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Content-Length": Buffer.byteLength(body) });
    response.end(body);
  }

  async handle(request, response) {
    const address = request.socket.address();
    if (!address || address.address !== "127.0.0.1" || request.headers.origin || request.headers.host !== `127.0.0.1:${this.port}` || request.method !== "GET") return this.reply(response, 403, { error: "forbidden" });
    const supplied = Buffer.from(String(request.headers.authorization || "").replace(/^Bearer /, ""));
    const expected = Buffer.from(this.token);
    if (supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected)) return this.reply(response, 401, { error: "unauthorized" });
    const url = new URL(request.url, `http://127.0.0.1:${this.port}`);
    if (url.pathname === "/v1/status") return this.reply(response, 200, { apiVersion: API_VERSION, pluginVersion: VERSION, vaultId: this.vaultId, vaultName: this.app.vault.getName(), capabilities: ["status", "list", "render"], readOnly: true });
    if (url.pathname === "/v1/notes") return this.reply(response, 200, { vaultId: this.vaultId, notes: this.app.vault.getMarkdownFiles().map((file) => ({ path: file.path, title: file.basename, mtime: file.stat.mtime, size: file.stat.size })).sort((a, b) => a.path.localeCompare(b.path)) });
    if (url.pathname === "/v1/render") return this.render(url.searchParams.get("path") || "", response, url.searchParams.get('block'));
    return this.reply(response, 404, { error: "not_found" });
  }

  async render(notePath, response, block) {
    if (!notePath || notePath.length > MAX_PATH || notePath.includes("\0") || notePath.includes("\\") || notePath.startsWith("/") || notePath.split("/").includes("..")) return this.reply(response, 400, { error: "invalid_note_path" });
    const file = this.app.vault.getAbstractFileByPath(notePath);
    if (!file || file.extension !== "md") return this.reply(response, 404, { error: "note_not_found" });
    let markdown = await this.app.vault.cachedRead(file);
    if (block != null) {
      if (!/^[a-zA-Z0-9-]{1,1024}$/.test(block)) return this.reply(response, 400, { error: 'invalid_block_id' });
      const cache = this.app.metadataCache.getFileCache(file);
      const position = cache?.blocks?.[block]?.position;
      const start = position?.start?.offset;
      const end = position?.end?.offset;
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start >= end || end > markdown.length)
        return this.reply(response, 422, { error: 'block_not_found' });
      // Only render the indexed block, never the surrounding document or its assets.
      const fragment = markdown.slice(start, end);
      const marker = `^${block}`;
      markdown = fragment.trimEnd().endsWith(marker) ? fragment.trimEnd().slice(0, -marker.length).trimEnd() : fragment;
    }
    const component = new Component();
    component.load();
    const host = document.createElement("div");
    try {
      await MarkdownRenderer.render(this.app, markdown, host, file.path, component);
      for (const anchor of host.querySelectorAll("a.internal-link")) {
        const target = anchor.getAttribute("data-href") || anchor.getAttribute("href") || "";
        anchor.removeAttribute("href");
        anchor.setAttribute("data-obsidian-link", target.slice(0, MAX_PATH));
      }
      const assets = [];
      for (const embed of host.querySelectorAll(".internal-embed.image-embed[src], .internal-embed.media-embed[src]")) {
        const relative = embed.getAttribute("src") || "";
        const extension = path.extname(relative).toLowerCase();
        const mime = IMAGE_TYPES.get(extension);
        const image = embed.querySelector("img");
        if (!mime || !image || !relative || relative.includes("\0") || relative.includes("\\") || path.isAbsolute(relative) || relative.split("/").includes("..")) continue;
        const absolute = path.resolve(this.basePath, relative);
        const inside = path.relative(this.basePath, absolute);
        if (!inside || inside.startsWith("..") || path.isAbsolute(inside)) continue;
        try {
          const stat = fs.statSync(absolute);
          if (!stat.isFile() || stat.size > 5 * 1024 * 1024) continue;
          const id = `asset-${assets.length}`;
          assets.push({ id, mime, base64: fs.readFileSync(absolute).toString("base64") });
          image.setAttribute("src", id);
        } catch { /* omit unavailable or oversized asset */ }
      }
      for (const image of host.querySelectorAll("img")) {
        const src = image.getAttribute("src") || "";
        if (!/^asset-\d+$/.test(src)) image.remove();
      }
      return this.reply(response, 200, { vaultId: this.vaultId, pluginVersion: VERSION, path: file.path, title: file.basename, mtime: file.stat.mtime, block, html: host.innerHTML, assets, limits: { noteChars: markdown.length, htmlChars: host.innerHTML.length } });
    } finally {
      component.unload();
      host.replaceChildren();
    }
  }
}

module.exports = LearningBridge;
module.exports.default = LearningBridge;
