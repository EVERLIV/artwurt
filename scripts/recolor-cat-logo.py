"""Recolor peach fur to verdigris. Keep original eyes/linework pixels intact."""

from __future__ import annotations

from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter

SRC = Path(r"F:\walls-yar\public\logo-cat-v3.png")
OUT = Path(r"F:\walls-yar\public\logo-cat-brand-v3.png")
OUT_ALT = Path(r"F:\walls-yar\public\logo-cat-brand.png")

# site text / primary family
INK = (34, 48, 54)
CREAM = (236, 244, 240)
LIGHT = (188, 214, 210)
MID = (78, 132, 136)
DARK = (48, 92, 96)


def flood_bg(im: Image.Image) -> set[tuple[int, int]]:
    w, h = im.size
    px = im.load()
    visited = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        q.append((x, 0))
        q.append((x, h - 1))
    for y in range(h):
        q.append((0, y))
        q.append((w - 1, y))
    bg: set[tuple[int, int]] = set()
    while q:
        x, y = q.popleft()
        if not (0 <= x < w and 0 <= y < h) or visited[y][x]:
            continue
        r, g, b, a = px[x, y]
        if a < 10 or r + g + b < 45:
            visited[y][x] = True
            bg.add((x, y))
            q.extend(((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)))
    return bg


def main() -> None:
    src = Image.open(SRC).convert("RGBA")
    w, h = src.size
    px = src.load()
    bg = flood_bg(src)

    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    op = out.load()

    for y in range(h):
        for x in range(w):
            if (x, y) in bg:
                continue
            r, g, b, a = px[x, y]
            s = r + g + b

            # keep original dark linework + black eyes exactly (map to text ink)
            if s < 100:
                op[x, y] = (*INK, 255)
                continue

            # keep bright eye glints / near-white highlights as light cream (not recolored warm)
            if min(r, g, b) > 210 and abs(r - g) < 40:
                op[x, y] = (*CREAM, 255)
                continue

            lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
            if lum >= 0.82:
                c = CREAM
            elif lum >= 0.66:
                t = (lum - 0.66) / 0.16
                c = tuple(int(MID[i] * (1 - t) + LIGHT[i] * t) for i in range(3))
            elif lum >= 0.48:
                c = MID
            elif lum >= 0.34:
                t = (lum - 0.34) / 0.14
                c = tuple(int(DARK[i] * (1 - t) + MID[i] * t) for i in range(3))
            else:
                c = DARK
            op[x, y] = (*c, 255)

    # soft smooth cutout only (no thick outline ring, no eye redraw)
    alpha = out.split()[-1]
    alpha = alpha.filter(ImageFilter.MaxFilter(3))
    alpha = alpha.filter(ImageFilter.MinFilter(3))
    soft = alpha.filter(ImageFilter.GaussianBlur(radius=1.2))
    out = Image.merge("RGBA", (*out.convert("RGB").split(), soft))
    p = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = p[x, y]
            if a < 26:
                p[x, y] = (0, 0, 0, 0)

    bbox = out.getbbox()
    assert bbox
    cropped = out.crop(bbox)
    pad = 40
    canvas = Image.new(
        "RGBA", (cropped.width + pad * 2, cropped.height + pad * 2), (0, 0, 0, 0)
    )
    canvas.paste(cropped, (pad, pad), cropped)
    side = max(canvas.size)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(canvas, ((side - canvas.width) // 2, (side - canvas.height) // 2), canvas)
    sq = sq.resize((512, 512), Image.Resampling.LANCZOS)

    sq.save(OUT, "PNG")
    sq.save(OUT_ALT, "PNG")
    # also v4 for cache bust
    v4 = Path(r"F:\walls-yar\public\logo-cat-brand-v4.png")
    sq.save(v4, "PNG")
    print("saved", OUT, "and", v4)


if __name__ == "__main__":
    main()
