# -*- coding: utf-8 -*-
"""Fast local media host for inline chat audio.

Serves files under the German training workspace so the chat player does not
have to wait for the host's authenticated `workspace-read` round trip before it
can start playing.

    GET /media?path=<absolute or workspace-relative path>

Only files inside WS_ROOT are served. Range requests are honoured so seeking
works. All responses carry permissive CORS headers.
"""
from __future__ import annotations

import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs

ROOT = Path(__file__).resolve().parent            # 训练记录/语音
WS_ROOT = ROOT.parent.parent.resolve()            # AI对话数据
PORT = 8794
CHUNK = 256 * 1024

MIME = {
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".m4a": "audio/mp4",
    ".ogg": "audio/ogg",
    ".oga": "audio/ogg",
    ".opus": "audio/opus",
    ".flac": "audio/flac",
    ".aac": "audio/aac",
}


class Handler(BaseHTTPRequestHandler):
    server_version = "DeMedia/1.0"

    def log_message(self, fmt, *args):
        pass

    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET,HEAD,OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Range,Content-Type")
        self.send_header("Access-Control-Expose-Headers", "Content-Length,Content-Range,Accept-Ranges")

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_HEAD(self):
        self.do_GET(head_only=True)

    def do_GET(self, head_only: bool = False):
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        if u.path != "/media":
            self.send_response(404)
            self._cors()
            self.end_headers()
            return
        raw = (q.get("path") or "").strip()
        if raw == "":
            self.send_response(400)
            self._cors()
            self.end_headers()
            return
        try:
            p = Path(raw)
            if not p.is_absolute():
                p = WS_ROOT / p
            p = p.resolve()
            if p != WS_ROOT and WS_ROOT not in p.parents:
                raise PermissionError("outside workspace")
            if not p.is_file():
                raise FileNotFoundError(str(p))
        except Exception:
            self.send_response(404)
            self._cors()
            self.end_headers()
            return

        size = p.stat().st_size
        ctype = MIME.get(p.suffix.lower(), "application/octet-stream")
        start, end = 0, size - 1
        rng = self.headers.get("Range") or ""
        m = re.match(r"bytes=(\d*)-(\d*)", rng)
        status = 200
        if m and (m.group(1) or m.group(2)):
            if m.group(1):
                start = int(m.group(1))
            if m.group(2):
                end = min(int(m.group(2)), size - 1)
            if start > end or start >= size:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                self._cors()
                self.end_headers()
                return
            status = 206

        length = end - start + 1
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(length))
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Cache-Control", "public, max-age=600")
        self._cors()
        self.end_headers()
        if head_only:
            return
        try:
            with p.open("rb") as fh:
                fh.seek(start)
                remaining = length
                while remaining > 0:
                    chunk = fh.read(min(CHUNK, remaining))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    remaining -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass


def main():
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    server.daemon_threads = True
    server.serve_forever()


if __name__ == "__main__":
    main()
