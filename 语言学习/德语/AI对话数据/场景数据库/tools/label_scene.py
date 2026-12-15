# -*- coding: utf-8 -*-
"""Overlay German labels with leader lines on a scene image.

Fixed production flow (only entry point for scene training images):
    python label_scene.py --key <KEY> [--spec <_work/KEY_blocks.json>]
Reads  底图/<KEY>.png + _work/<KEY>_blocks.json (default spec path),
writes 成品/<KEY>_annotated.png atomically, then deletes that KEY's spec JSON
and recognition grid from _work/.  On failure the temp files stay for repair.

Legacy manual form (kept only for backwards compatibility):
    python label_scene.py --label <image.png> --spec <labels.json> [--out <out.png>]

Spec (anchors are pixel coordinates on the image):
{
  "blocks": [
    {"title": "der Tresen", "pos": "noun", "genus": "m",
     "lines": ["Der Tresen, an dem man bezahlt, besteht aus massivem Holz."],
     "anchor": [1012, 697]}
  ]
}

COLOUR RULE (hard-coded, no options)
------------------------------------
The word entry (title) is drawn in ONE colour according to its category; the
example sentences underneath never change colour (near-white).

Nouns are coloured by grammatical gender (Genus):
    die / feminin       green    #58D678
    der / maskulin      blue     #4D9BFF
    das / neutrum       brown    #B8703A
Every other part of speech keeps its own colour; none of them reuses a
gender colour (in particular the verb is NO LONGER green, the numeral is no
longer ochre and the article is no longer grey-blue):
    verb   Verb                red       #FF5252
    adj    Adjektiv            yellow    #FFD13B
    adv    Adverb              violet    #BA8CFF
    prep   Präposition         orange    #FF8C2D
    pron   Pronomen            cyan      #5EE0E6
    conj   Konjunktion         pink      #FF7EB6
    num    Numerale            light steel grey  #C8D0DA
    art    Artikel (alone)     slate grey-blue   #9AA3B2
    intj   Interjektion        near-white
    other  phrase / unknown    near-white

A noun block declares "genus": "m" | "n" | "f"; for a plural entry use the
gender of the singular lemma ("das Brötchen" -> "n", even though the label may
be "die Brötchen").  Without "genus" the leading article decides (der/die/das);
if neither works the renderer warns, so the block can be fixed.

FONT RULE (hard-coded): 10 px <= size <= 16 px on the original canvas
(title 16 px bold, examples 14 px regular).

Labels are placed next to their anchor with collision avoidance; each gets a
thin white leader line and a small dot so it is clear what it points at.
"""
from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

# ------------------------------------------------------------ fixed layout
# 场景图片/
#   底图/<KEY>.png                 干净的底图（gen_scene 产出，长期保留）
#   成品/<KEY>_annotated.png       唯一对外发布的成品（只读沿用）
#   _work/<KEY>_grid.png           识别网格（临时）
#   _work/<KEY>_blocks.json        标注清单（临时）
# 正式流程统一用 `label_scene.py --key <KEY>`：渲染成功后原子发布到成品，
# 随即清除该 KEY 的 blocks JSON 与识别网格；中途失败则保留临时文件便于修。
SCENE_IMAGE_ROOT = Path(__file__).resolve().parent.parent / "场景图片"
BASE_DIR = SCENE_IMAGE_ROOT / "底图"
FINAL_DIR = SCENE_IMAGE_ROOT / "成品"
WORK_DIR = SCENE_IMAGE_ROOT / "_work"
KEY_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_-]*$")

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\arial.ttf",
]
FONT_REGULAR = r"C:\Windows\Fonts\arial.ttf"

# --------------------------------------------------------------- typography
FONT_MIN_PX = 10
FONT_MAX_PX = 16
FONT_TITLE_PX = 16
FONT_LINE_PX = 14

STROKE_TITLE = 2
STROKE_LINE = 1
PAD = 12
RADII = (46, 72, 98, 132, 172, 220, 280)
GRID_COLS = 12
GRID_ROWS = 8

INK = (18, 18, 18)
LINE_COLOR = (255, 255, 255, 235)
TEXT_COLOR = (243, 243, 243)  # example sentences

# --------------------------------------------- colour table (fixed, no options)
POS_COLORS = {
    # --- Nomen: eine Farbe je Genus (Genuskennfarben)
    "noun_m": (77, 155, 255),   # maskulin  (der)  blau     #4D9BFF
    "noun_n": (184, 112, 58),   # neutrum   (das)  braun    #B8703A
    "noun_f": (88, 214, 120),   # feminin   (die)  grün     #58D678
    "noun": (214, 218, 224),    # Genus unbekannt -> Warnung, neutrales Hellgrau
    # --- übrige Wortarten: eigene Farben, keine Kollision mit blau/grün/braun
    "verb": (255, 82, 82),      # Verb             rot      #FF5252 (vorher grün)
    "adj": (255, 209, 59),      # Adjektiv         gelb     #FFD13B
    "adv": (186, 140, 255),     # Adverb           violett  #BA8CFF
    "prep": (255, 140, 45),     # Präposition      orange   #FF8C2D
    "pron": (94, 224, 230),     # Pronomen         türkis   #5EE0E6
    "conj": (255, 126, 182),    # Konjunktion      pink     #FF7EB6
    "num": (200, 208, 218),     # Numerale         stahlgrau #C8D0DA (vorher ocker)
    "art": (154, 163, 178),     # Artikel allein   schiefergrau #9AA3B2 (vorher graublau)
    "intj": (236, 236, 236),    # Interjektion     weiß
    "other": (246, 246, 246),   # Phrase / unbekannt
}

POS_ALIASES = {
    "n": "noun", "nn": "noun", "noun": "noun", "nomen": "noun", "subst": "noun",
    "substantiv": "noun", "namenwort": "noun", "sachwort": "noun",
    "noun_m": "noun_m", "noun_n": "noun_n", "noun_f": "noun_f",
    "v": "verb", "vb": "verb", "verb": "verb", "tunwort": "verb", "tätigkeitswort": "verb",
    "adj": "adj", "adjektiv": "adj", "wiewort": "adj", "eigenschaftswort": "adj",
    "art": "art", "artikel": "art", "begleiter": "art",
    "pron": "pron", "pronomen": "pron", "fürwort": "pron", "fuerwort": "pron",
    "adv": "adv", "adverb": "adv", "umstandswort": "adv",
    "prep": "prep", "präposition": "prep", "praeposition": "prep",
    "verhältniswort": "prep", "verhaeltniswort": "prep",
    "konj": "conj", "conj": "conj", "konjunktion": "conj", "bindewort": "conj",
    "num": "num", "numerale": "num", "zahlwort": "num",
    "intj": "intj", "interjektion": "intj", "ausrufewort": "intj",
    "other": "other", "phrase": "other", "x": "other", "": "other",
}

GENUS_KEYS = {"m": "noun_m", "n": "noun_n", "f": "noun_f"}
GENUS_ALIASES = {
    "m": "m", "mask": "m", "maskulin": "m", "männlich": "m", "maennlich": "m",
    "der": "m", "1": "m",
    "n": "n", "neutrum": "n", "neutral": "n", "sächlich": "n", "saechlich": "n",
    "das": "n", "2": "n",
    "f": "f", "fem": "f", "feminin": "f", "weiblich": "f", "die": "f", "3": "f",
}
# leading article -> Genus; ambiguous forms (ein/kein/mein...) stay unknown
GENUS_BY_ARTICLE = {
    "der": "m", "den": "m", "dem": "m", "des": "m",
    "einen": "m", "einem": "m", "eines": "m",
    "keinen": "m", "keinem": "m", "keines": "m",
    "meinen": "m", "meinem": "m", "meines": "m",
    "deinen": "m", "deinem": "m", "deines": "m",
    "seinen": "m", "seinem": "m", "seines": "m",
    "ihren": "m", "ihrem": "m", "ihres": "m",
    "unseren": "m", "unserem": "m", "unseres": "m",
    "euren": "m", "eurem": "m", "eures": "m",
    "die": "f", "eine": "f", "einer": "f",
    "keine": "f", "keiner": "f",
    "meine": "f", "meiner": "f", "deine": "f", "deiner": "f",
    "seine": "f", "seiner": "f", "ihre": "f", "ihrer": "f",
    "unsere": "f", "unserer": "f", "eure": "f", "eurer": "f",
    "das": "n",
}

ARTICLE_TOKENS = {
    "der", "die", "das", "den", "dem", "des",
    "ein", "eine", "einen", "einem", "einer", "eines",
    "kein", "keine", "keinen", "keinem", "keiner", "keines",
    "mein", "meine", "meinen", "meinem", "meiner", "meines",
    "dein", "deine", "deinen", "deinem", "deiner", "deines",
    "sein", "seine", "seinen", "seinem", "seiner", "seines",
    "ihr", "ihre", "ihren", "ihrem", "ihrer", "ihres",
    "unser", "unsere", "unseren", "unserem", "unserer", "unseres",
    "euer", "eure", "euren", "eurem", "eurer", "eures",
}


def clamp_font(size: int) -> int:
    return max(FONT_MIN_PX, min(FONT_MAX_PX, int(size)))


def load_font(size: int, bold: bool = True):
    paths = FONT_CANDIDATES if bold else [FONT_REGULAR] + FONT_CANDIDATES
    for path in paths:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def declared_genus(item: dict, title: str) -> str | None:
    """Genus of a noun block: explicit "genus" first, then the leading article."""
    raw = str(item.get("genus") or item.get("geschlecht") or "").strip().lower()
    if raw:
        g = GENUS_ALIASES.get(raw)
        if g:
            return g
    words = str(title).split()
    for w in words:
        tok = w.strip("„“\"'()[]{}.,;:!?…").lower()
        if not tok:
            continue
        if tok in GENUS_BY_ARTICLE:
            return GENUS_BY_ARTICLE[tok]
        if tok in ARTICLE_TOKENS:      # ein / kein / mein ... -> ambiguous
            return None
        break
    return None


def declared_pos(item: dict) -> str:
    """One entry -> one colour key. `pos` wins; nouns resolve to their Genus."""
    title = str(item.get("title") or "")
    raw = str(item.get("pos") or "").strip().lower()
    if raw:
        key = POS_ALIASES.get(raw, "other")
        if key == "noun":
            return GENUS_KEYS.get(declared_genus(item, title), "noun")
        return key
    words = title.split()
    if not words:
        return "other"
    core = [w for w in words if w.strip("„“\"'()[]{}.,;:!?…").lower() not in ARTICLE_TOKENS]
    head = core[0] if core else words[0]
    if head[:1].isupper():
        return GENUS_KEYS.get(declared_genus(item, title), "noun")
    return "other"


def title_runs(title: str, key: str) -> list[tuple[str, str]]:
    """The whole entry is drawn in one colour: the entry's part of speech."""
    return [(key, str(title))]


def draw_title(d: ImageDraw.ImageDraw, xy: tuple[int, int], text: str,
               font, fallback: str, stroke: int = STROKE_TITLE) -> None:
    """Draw the word entry in the colour of its part of speech; sentences stay white."""
    x, y = xy
    for key, chunk in title_runs(text, fallback):
        d.text((x, y), chunk, font=font, fill=POS_COLORS.get(key, POS_COLORS["other"]),
               stroke_width=stroke, stroke_fill=INK)
        x += d.textlength(chunk, font=font)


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
    fs = clamp_font(max(18, int(h * 0.023)))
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
        d.text((x, y), "· " + text, font=font, fill=(255, 255, 255),
               stroke_width=2, stroke_fill=(0, 0, 0))
    return len(phrases)


def _text_size(d, text, font, stroke=0):
    b = d.textbbox((0, 0), text, font=font, stroke_width=stroke)
    return b[2] - b[0], b[3] - b[1]


def render_blocks(im, blocks):
    """One info card per object: coloured German word + B1+ example sentences."""
    if not blocks:
        return 0
    w, h = im.size
    base = im.convert("RGBA")
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    meas = ImageDraw.Draw(layer)

    title_fs = clamp_font(FONT_TITLE_PX)
    line_fs = clamp_font(FONT_LINE_PX)
    title_font = load_font(title_fs, bold=True)
    line_font = load_font(line_fs, bold=False)
    pad = 8
    gap = 3
    line_h = line_fs + gap

    cards = []
    for item in blocks:
        lines = item.get("lines", [])[:2]
        tw, th = _text_size(meas, item["title"], title_font, stroke=STROKE_TITLE)
        widths = [tw] + [_text_size(meas, s, line_font)[0] for s in lines]
        bw = max(widths) + pad * 2
        bh = pad * 2 + th + len(lines) * line_h
        cards.append({"item": item, "w": int(bw), "h": int(bh), "lines": lines,
                      "th": int(th), "key": declared_pos(item)})

    # small luminance map: white text needs a darker spot underneath
    lum = im.convert("L").resize((max(1, w // 8), max(1, h // 8)), Image.BILINEAR)
    lw, lh = lum.size
    lpx = lum.load()

    def brightness(box) -> float:
        x, y, bw, bh = box
        x0, y0 = max(0, int(x / 8)), max(0, int(y / 8))
        x1 = min(lw, max(x0 + 1, int((x + bw) / 8)))
        y1 = min(lh, max(y0 + 1, int((y + bh) / 8)))
        total = n = 0
        for yy in range(y0, y1):
            for xx in range(x0, x1):
                total += lpx[xx, yy]
                n += 1
        return total / n if n else 128.0

    placed = []
    margin = 8
    for card in sorted(cards, key=lambda c: c["item"]["anchor"][1]):
        ax, ay = card["item"]["anchor"]
        bw, bh = card["w"], card["h"]
        chosen = None
        cands: list[tuple[tuple[int, int, int, int], int]] = []
        for r in (26, 52, 86, 128):
            spots = ((ax + r, ay - bh / 2), (ax - r - bw, ay - bh / 2),
                     (ax - bw / 2, ay - r - bh), (ax - bw / 2, ay + r),
                     (ax + r * 0.7, ay - r * 0.7 - bh / 2),
                     (ax + r * 0.7, ay + r * 0.7),
                     (ax - r * 0.7 - bw, ay - r * 0.7 - bh / 2),
                     (ax - r * 0.7 - bw, ay + r * 0.7))
            for cx, cy in spots:
                x, y = int(cx), int(cy)
                if x < margin or y < margin or x + bw > w - margin or y + bh > h - margin:
                    continue
                box = (x, y, bw, bh)
                if any(_overlaps(box, p) for p in placed):
                    continue
                cands.append((box, r))
        if cands:
            # darkest spot near the anchor: white text must stay readable
            chosen = min(cands, key=lambda c: (brightness(c[0]) + 0.15 * c[1], c[1]))[0]
        else:
            for r in (26, 52, 86, 128, 178, 240, 320, 420):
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
            step = 30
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
        draw_title(d, (x + pad, y + pad), card["item"]["title"], title_font,
                   card["key"], STROKE_TITLE)
        ty = y + pad + card["th"] + gap
        for s in card["lines"]:
            d.text((x + pad, ty), s, font=line_font, fill=TEXT_COLOR,
                   stroke_width=STROKE_LINE, stroke_fill=INK)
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
        d.line([(sx, sy), (ax, ay)], fill=LINE_COLOR, width=1)
        rr = 4
        d.ellipse([ax - rr, ay - rr, ax + rr, ay + rr], fill=(255, 255, 255, 255),
                  outline=(0, 0, 0, 255), width=1)

    im.paste(Image.alpha_composite(base, layer).convert("RGB"), (0, 0))
    missing = [c["item"]["title"] for c in cards if c["key"] == "noun"]
    if missing:
        print("WARN kein Genus erkannt (der/die/das oder \"genus\" ergänzen): "
              + ", ".join(missing))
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

    font_size = clamp_font(FONT_TITLE_PX)
    font = load_font(font_size, bold=True)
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
        bbox = d.textbbox((0, 0), text, font=font, stroke_width=STROKE_TITLE)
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
            box = (min(max(ax + 40, 4), w - tw - 4),
                   min(max(ay - th / 2, 4), max(4, max_bottom - th)),
                   int(tw), int(th))

        placed.append(box)
        x, y, bw, bh = box
        draw_title(d, (x, y - bbox[1]), text, font, declared_pos(item), STROKE_TITLE)

        start = _closest_edge_point(box, (ax, ay))
        d.line([start, (ax, ay)], fill=LINE_COLOR, width=1)
        r = 4
        d.ellipse([ax - r, ay - r, ax + r, ay + r], fill=(255, 255, 255),
                  outline=(18, 18, 18), width=1)

    phrase_count = render_phrases(im, spec.get("phrases", []))

    target = out_path or image_path
    im.save(target, "PNG")
    return {"labels": len(labels), "phrases": phrase_count, "width": w, "height": h,
            "path": target}


def publish(key: str, spec_path: str | None = None) -> dict:
    """正式流程：底图 + _work 清单 → 成品，成功后自动清除本次临时文件。"""
    if not KEY_RE.match(key or ""):
        raise ValueError(f"非法 KEY: {key!r}")
    raw = BASE_DIR / f"{key}.png"
    if not raw.exists():
        raise FileNotFoundError(f"底图不存在: {raw}")
    spec = Path(spec_path) if spec_path else WORK_DIR / f"{key}_blocks.json"
    if not spec.exists():
        raise FileNotFoundError(f"标注清单不存在: {spec}")
    FINAL_DIR.mkdir(parents=True, exist_ok=True)
    WORK_DIR.mkdir(parents=True, exist_ok=True)
    tmp = WORK_DIR / f"{key}.{os.getpid()}.rendering.png"
    final = FINAL_DIR / f"{key}_annotated.png"
    try:
        info = render(str(raw), str(spec), str(tmp))
        if not tmp.exists():
            raise RuntimeError("渲染没有产出图片")
        os.replace(tmp, final)
    finally:
        if tmp.exists():
            try:
                tmp.unlink()
            except OSError:
                pass
    cleaned: list[str] = []
    for leftover in (spec, WORK_DIR / f"{key}_grid.png", WORK_DIR / f"{key}_raw.png"):
        if leftover.exists():
            leftover.unlink()
            cleaned.append(leftover.name)
    try:
        WORK_DIR.rmdir()  # 只在目录已空时消失；别的 KEY 的工作文件不受影响
    except OSError:
        pass
    info.update({"path": str(final), "final": str(final), "raw": str(raw), "cleaned": cleaned})
    return info


def main() -> int:
    args = sys.argv[1:]
    if args and args[0] == "--grid-out" and len(args) >= 3:
        print(make_grid(args[1], args[2]))
        return 0
    if args and args[0] == "--key":
        if len(args) < 2:
            print("usage: label_scene.py --key <KEY> [--spec <_work/KEY_blocks.json>]")
            return 2
        key = args[1]
        spec_arg = None
        i = 2
        while i < len(args):
            if args[i] == "--spec" and i + 1 < len(args):
                spec_arg = args[i + 1]
                i += 2
            else:
                i += 1
        try:
            print(publish(key, spec_arg))
            return 0
        except Exception as exc:
            print(f"ERROR: {exc}", file=sys.stderr)
            return 1
    if not args or args[0] != "--label":
        print("usage: label_scene.py --key <KEY> [--spec <_work/KEY_blocks.json>]")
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
