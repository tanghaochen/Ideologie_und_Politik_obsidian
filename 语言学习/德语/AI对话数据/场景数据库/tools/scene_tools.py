# -*- coding: utf-8 -*-
"""Scene image helpers: remove the 即梦 / AI生成 corner badges from generated PNGs.

Usage:
    python scene_tools.py --remove-watermark <image.png>
    python scene_tools.py --check <image.png>
"""
from __future__ import annotations

import sys

from PIL import Image, ImageDraw, ImageFilter

# Top-left "AI生成" pill: fixed position, measured on 1920x1080 output.
TL_BOX_1080 = (0, 0, 268, 126)

# Bottom-right "即梦AI" logo: position drifts between renders, so detect it.
BR_SCAN_1080 = (1480, 920, 1920, 1080)


def _scale(box, w, h):
    sx, sy = w / 1920.0, h / 1080.0
    return (int(box[0] * sx), int(box[1] * sy), int(box[2] * sx), int(box[3] * sy))


def _detect_br_box(im):
    """Find near-white, low-saturation pixels (the logo) in the bottom-right area."""
    w, h = im.size
    x0, y0, x1, y1 = _scale(BR_SCAN_1080, w, h)
    px = im.load()
    pts = []
    step = max(1, w // 960)
    for y in range(y0, y1, step):
        for x in range(x0, x1, step):
            r, g, b = px[x, y]
            if min(r, g, b) > 185 and (max(r, g, b) - min(r, g, b)) < 45:
                pts.append((x, y))
    if len(pts) < 40:
        return None
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    pad = max(16, w // 80)
    return (max(0, min(xs) - pad), max(0, min(ys) - pad),
            min(w, max(xs) + pad), min(h, max(ys) + pad))


def _patch_region(im, box, direction="above"):
    w, h = im.size
    x1, y1, x2, y2 = box
    bw, bh = x2 - x1, y2 - y1
    if bw < 8 or bh < 8:
        return False
    gap = max(10, bh // 6)
    if direction == "left":
        sx2 = max(bw, x1 - gap)
        sx1 = sx2 - bw
        patch = im.crop((sx1, y1, sx2, y1 + bh)).transpose(Image.FLIP_LEFT_RIGHT)
    elif y1 + bh / 2 < h / 2:
        sy1 = min(h - bh, y2 + gap)
        sy2 = sy1 + bh
        patch = im.crop((x1, sy1, x1 + bw, sy2)).transpose(Image.FLIP_TOP_BOTTOM)
    else:
        sy2 = max(bh, y1 - gap)
        sy1 = sy2 - bh
        patch = im.crop((x1, sy1, x1 + bw, sy2)).transpose(Image.FLIP_TOP_BOTTOM)
    patch = patch.filter(ImageFilter.GaussianBlur(2))
    mask = Image.new("L", (bw, bh), 0)
    d = ImageDraw.Draw(mask)
    pad = max(3, min(bw, bh) // 40)
    d.rectangle((pad, pad, bw - pad, bh - pad), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(pad))
    im.paste(patch, (x1, y1), mask)
    return True


def remove_watermark(path: str) -> dict:
    im = Image.open(path).convert("RGB")
    w, h = im.size
    tl = _scale(TL_BOX_1080, w, h)
    br = _detect_br_box(im) or _scale((1500, 930, 1920, 1080), w, h)
    patched = sum(1 for ok in (_patch_region(im, tl, "above"),
                               _patch_region(im, br, "left")) if ok)
    im.save(path, "PNG")
    return {"patched": patched, "width": w, "height": h, "br_detected": bool(br)}


def main() -> int:
    args = sys.argv[1:]
    if not args:
        print("usage: scene_tools.py --remove-watermark <png>")
        return 2
    if args[0] == "--remove-watermark" and len(args) == 2:
        print(remove_watermark(args[1]))
        return 0
    if args[0] == "--check" and len(args) == 2:
        im = Image.open(args[1])
        print({"size": im.size, "format": im.format})
        return 0
    print("unknown arguments")
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
