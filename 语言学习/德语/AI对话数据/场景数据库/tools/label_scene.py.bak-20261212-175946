# -*- coding: utf-8 -*-
"""Overlay German labels with leader lines on a scene image.

Usage:
    python label_scene.py --label <image.png> --spec <labels.json> [--out <out.png>]

Spec (anchors are pixel coordinates on the image):
{
  "labels": [
    {"text": "der Tresen", "anchor": [1012, 697]},
    {"text": "die Schl眉ssel", "anchor": [922, 337]}
  ]
}

Labels are placed next to their anchor with collision avoidance; each gets a
thin white leader line and a small dot so it is clear what it points at.
"""
from __future__ import annotations

import json
import sys

from PIL import Image, ImageDraw, ImageFont

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arial.ttf",
]

STROKE = 4
PAD = 12
RADII = (46, 72, 98, 132, 172, 220, 280)
GRID_COLS = 12
GRID_ROWS = 8


def cell_to_point(cell: str, w: int, h: int) -> tuple[int, int]:
    """F7 -> centre of that grid cell. Columns A-L, rows 1-8."""
    s = str(cell).strip().upper()
    if len(s) < 2 or not s[0].isalpha() or not s[1:].isdigit():
        raise ValueError(f"bad cell: {cell}")
    col = ord(s[0]) - ord("A")
    row = int(s[1:]) - 1
    if not (0 <= col < GRID_COLS and 0 <= row < GRID_ROWS):
        raise ValueError(f"cell out of range: {cell}")
    return (int((col + 0.5) * w / GRID_COLS), int((row + 0.5) * h / GRID_ROWS))


def make_grid(image_path: str, out_path: str) -> dict:
    """Copy the image with a light reference grid; lets a model pick cells."""
    im = Image.open(image_path).convert("RGB")
    w, h = im.size
    d = ImageDraw.Draw(im, "RGBA")
    font = load_font(max(16, int(h * 0.016)))
    for c in range(GRID_COLS + 1):
        x = int(c * w / GRID_COLS)
        d.line([(x, 0), (x, h)], fill=(255, 255, 255, 90), width=2)
    for r in range(GRID_ROWS + 1):
        y = int(r * h / GRID_ROWS)
        d.line([(0, y), (w, y)], fill=(255, 255, 255, 90), width=2)
    for c in range(GRID_COLS):
        for r in range(GRID_ROWS):
            label = f"{chr(ord('A') + c)}{r + 1}"
            x = int((c + 0.02) * w / GRID_COLS)
            y = int((r + 0.02) * h / GRID_ROWS)
            d.text((x, y), label, font=font, fill=(255, 255, 0, 220),
                   stroke_width=2, stroke_fill=(0, 0, 0, 220))
    im.save(out_path, "PNG")
    return {"grid": f"{GRID_COLS}x{GRID_ROWS}", "path": out_path}


def load_font(size: int):
    for path in FONT_CANDIDATES:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def _overlaps(a, b) -> bool:
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    return not (ax + aw + PAD <= bx or bx + bw + PAD <= ax or
                ay + ah + PAD <= by or by + bh + PAD <= ay)


def _fits(box, w, h) -> bool:
    x, y, bw, bh = box
    return x >= 4 and y >= 4 and x + bw <= w - 4 and y + bh <= h - 4


def _candidates(ax, ay, tw, th):
    for r in RADII:
        yield (ax + r, ay - th / 2)                  # right
        yield (ax - r - tw, ay - th / 2)             # left
        yield (ax - tw / 2, ay - r - th)             # above
        yield (ax - tw / 2, ay + r)                  # below


def _closest_edge_point(box, anchor):
    x, y, bw, bh = box
    ax, ay = anchor
    cx = min(max(ax, x), x + bw)
    cy = min(max(ay, y), y + bh)
    # push the connection point onto the box border
    if x <= cx <= x + bw and y <= cy <= y + bh:
        dl, dr, dt, db = cx - x, x + bw - cx, cy - y, y + bh - cy
        m = min(dl, dr, dt, db)
        if m == dl:
            cx = x
        elif m == dr:
            cx = x + bw
        elif m == dt:
            cy = y
        else:
            cy = y + bh
    return (cx, cy)


def _band_metrics(h, n):
    fs = max(18, int(h * 0.023))
    rows = (n + 1) // 2
    line_h = int(fs * 1.65)
    band_h = int(rows * line_h + fs * 1.2)
    return fs, line_h, band_h


def render_phrases(im, phrases, font_size=None):
    """Draw a translucent phrase band along the bottom edge."""
    w, h = im.size
    if not phrases:
        return 0
    fs, line_h, band_h = _band_metrics(h, len(phrases))
    font = load_font(font_size or fs)
    band = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bd = ImageDraw.Draw(band)
    bd.rectangle((0, h - band_h, w, h), fill=(0, 0, 0, 135))
    im.paste(Image.alpha_composite(im.convert("RGBA"), band).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(im)
    half = (len(phrases) + 1) // 2
    col_w = w // 2
    for i, text in enumerate(phrases):
        col = 0 if i < half else 1
        row = i if col == 0 else i - half
        x = 44 + col * col_w
        y = h - band_h + int(fs * 0.7) + row * line_h
        d.text((x, y), "鈥?" + text, font=font, fill=(255, 255, 255),
               stroke_width=2, stroke_fill=(0, 0, 0))
    return len(phrases)


def _text_size(d, text, font, stroke=0):
    b = d.textbbox((0, 0), text, font=font, stroke_width=stroke)
    return b[2] - b[0], b[3] - b[1]


def render_blocks(im, blocks):
    """One info card per object: German word + short phrases, near its anchor."""
    if not blocks:
        return 0
    w, h = im.size
    base = im.convert("RGBA")
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    meas = ImageDraw.Draw(layer)

    title_fs = max(18, int(h * 0.026))
    line_fs = max(15, int(h * 0.021))
    title_font = load_font(title_fs)
    line_font = load_font(line_fs)
    pad = max(10, int(h * 0.012))
    gap = max(4, int(h * 0.006))
    line_h = line_fs + gap

    cards = []
    for item in blocks:
        lines = item.get("lines", [])[:3]
        tw, th = _text_size(meas, item["title"], title_font, stroke=2)
        widths = [tw] + [_text_size(meas, s, line_font)[0] for s in lines]
        bw = max(widths) + pad * 2
        bh = pad * 2 + th + len(lines) * line_h
        cards.append({"item": item, "w": int(bw), "h": int(bh), "lines": lines})

    placed = []
    margin = 8
    for card in sorted(cards, key=lambda c: c["item"]["anchor"][1]):
        ax, ay = card["item"]["anchor"]
        bw, bh = card["w"], card["h"]
        chosen = None
        for r in (34, 70, 120, 180, 250, 330, 430, 550):
            for cx, cy in ((ax + r, ay - bh / 2), (ax - r - bw, ay - bh / 2),
                           (ax - bw / 2, ay - r - bh), (ax - bw / 2, ay + r)):
                x, y = int(cx), int(cy)
                if x < margin or y < margin or x + bw > w - margin or y + bh > h - margin:
                    continue
                box = (x, y, bw, bh)
                if any(_overlaps(box, p) for p in placed):
                    continue
                chosen = box
                break
            if chosen:
                break
        if not chosen:
            best = None
            best_d = None
            step = 36
            for gy in range(margin, max(margin, h - bh - margin) + 1, step):
                for gx in range(margin, max(margin, w - bw - margin) + 1, step):
                    box = (gx, gy, bw, bh)
                    if any(_overlaps(box, p) for p in placed):
                        continue
                    dist = abs(gx + bw / 2 - ax) + abs(gy + bh / 2 - ay)
                    if best_d is None or dist < best_d:
                        best_d, best = dist, box
            if best is None:
                best = (margin, margin, bw, bh)
            chosen = best
        placed.append(chosen)

        x, y, bw, bh = chosen
        d.text((x + pad, y + pad), card["item"]["title"], font=title_font,
               fill=(255, 255, 255, 255), stroke_width=5, stroke_fill=(0, 0, 0, 255))
        ty = y + pad + th + gap
        for s in card["lines"]:
            d.text((x + pad, ty), s, font=line_font, fill=(245, 245, 245, 240), stroke_width=3, stroke_fill=(0, 0, 0, 255))
            ty += line_h

        sx = min(max(ax, x), x + bw)
        sy = min(max(ay, y), y + bh)
        dl, dr, dt, db = sx - x, x + bw - sx, sy - y, y + bh - sy
        m = min(dl, dr, dt, db)
        if m == dl:
            sx = x
        elif m == dr:
            sx = x + bw
        elif m == dt:
            sy = y
        else:
            sy = y + bh
        d.line([(sx, sy), (ax, ay)], fill=(255, 255, 255, 230), width=2)
        rr = 5
        d.ellipse([ax - rr, ay - rr, ax + rr, ay + rr], fill=(255, 255, 255, 255),
                  outline=(0, 0, 0, 255), width=2)

    im.paste(Image.alpha_composite(base, layer).convert("RGB"), (0, 0))
    return len(blocks)


def render(image_path: str, spec_path: str, out_path: str | None = None) -> dict:
    im = Image.open(image_path).convert("RGB")
    w, h = im.size
    d = ImageDraw.Draw(im)
    with open(spec_path, "r", encoding="utf-8-sig") as fh:
        spec = json.load(fh)

    if spec.get("blocks"):
        n = render_blocks(im, spec["blocks"])
        target = out_path or image_path
        im.save(target, "PNG")
        return {"blocks": n, "width": w, "height": h, "path": target}

    labels = [l for l in spec.get("labels", [])
              if l.get("text") and (l.get("anchor") or l.get("cell"))]
    if not labels:
        return {"labels": 0, "width": w, "height": h}

    font_size = max(20, int(h * 0.027))
    font = load_font(font_size)
    phrases = spec.get("phrases", [])
    reserve = (_band_metrics(h, len(phrases))[2] + 14) if phrases else 0
    max_bottom = h - reserve

    placed = []
    for item in sorted(labels, key=lambda l: l.get("anchor", [0, 0])[1] if l.get("anchor") else 0):
        if item.get("anchor"):
            ax, ay = int(item["anchor"][0]), int(item["anchor"][1])
        else:
            ax, ay = cell_to_point(item["cell"], w, h)
        text = item["text"]
        bbox = d.textbbox((0, 0), text, font=font, stroke_width=STROKE)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]

        box = None
        for cx, cy in _candidates(ax, ay, tw, th):
            cand = (int(cx), int(cy), int(tw), int(th))
            if not _fits(cand, w, h):
                continue
            if cand[1] + cand[3] > max_bottom:
                continue
            if any(_overlaps(cand, p) for p in placed):
                continue
            box = cand
            break
        if box is None:
            # fallback: right side, clamped
            box = (min(max(ax + 60, 4), w - tw - 4),
                   min(max(ay - th / 2, 4), max(4, max_bottom - th)),
                   int(tw), int(th))

        placed.append(box)
        x, y, bw, bh = box
        d.text((x, y - bbox[1]), text, font=font, fill=(255, 255, 255),
               stroke_width=STROKE, stroke_fill=(18, 18, 18))

        start = _closest_edge_point(box, (ax, ay))
        d.line([start, (ax, ay)], fill=(255, 255, 255), width=2)
        r = 5
        d.ellipse([ax - r, ay - r, ax + r, ay + r], fill=(255, 255, 255),
                  outline=(18, 18, 18), width=2)

    phrase_count = render_phrases(im, spec.get("phrases", []))

    target = out_path or image_path
    im.save(target, "PNG")
    return {"labels": len(labels), "phrases": phrase_count, "width": w, "height": h,
            "path": target}


def main() -> int:
    args = sys.argv[1:]
    if args and args[0] == "--grid-out" and len(args) >= 3:
        print(make_grid(args[1], args[2]))
        return 0
    if not args or args[0] != "--label":
        print("usage: label_scene.py --label <png> --spec <json> [--out <png>]")
        print("       label_scene.py --grid-out <in.png> <out.png>")
        return 2
    image = args[1]
    spec = None
    out = None
    i = 2
    while i < len(args):
        if args[i] == "--spec" and i + 1 < len(args):
            spec = args[i + 1]
            i += 2
        elif args[i] == "--out" and i + 1 < len(args):
            out = args[i + 1]
            i += 2
        else:
            i += 1
    if not spec:
        print("missing --spec")
        return 2
    print(render(image, spec, out))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
