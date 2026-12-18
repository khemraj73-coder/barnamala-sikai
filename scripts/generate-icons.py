# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
"""Rasterize src/assets/svg/icon.svg into the PNG/ICO launcher icons.

The vector icon is the single source of truth for the app mark; this script
reproduces its shapes (rounded square, disc, ruled lines, Devanagari letter)
with Pillow so Windows, Android and PWA builds share one design.

Usage (Pillow >= 10 required):
    python3 scripts/generate-icons.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "src" / "assets" / "fonts" / "NotoSansDevanagari[wdth,wght].ttf"
OUT_BUILD = ROOT / "build"
OUT_MIPMAP = ROOT / "platforms" / "android" / "app" / "src" / "main" / "res"

# Geometry from src/assets/svg/icon.svg (512x512 viewBox).
SIZE = 512
RADIUS = 112
DISC = (256, 256, 184)
BARS = [(140, 172, 232, 30), (140, 241, 232, 30), (140, 310, 232, 30)]
BAR_RADIUS = 8
LETTER = "अ"
LETTER_SIZE = 250
BG = (255, 240, 201, 255)   # #fff0c9
DISC_COLOR = (105, 84, 200, 255)  # #6954c8
BAR_COLOR = (169, 156, 224, 255)  # #a99ce0
INK = (255, 255, 255, 255)

SS = 4  # supersampling factor for antialiasing


def load_font(size: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(FONT), size)
    try:
        # Noto Sans Devanagari axes are [Weight, Width]: bold (700) at normal width.
        font.set_variation_by_axes([700, 100])
    except (OSError, ValueError):
        pass
    return font


def render(size: int = SIZE) -> Image.Image:
    s = size * SS
    scale = s / SIZE
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    draw.rounded_rectangle(
        [0, 0, s - 1, s - 1], radius=int(RADIUS * scale), fill=BG
    )
    cx, cy, r = DISC
    draw.ellipse(
        [
            (cx - r) * scale,
            (cy - r) * scale,
            (cx + r) * scale,
            (cy + r) * scale,
        ],
        fill=DISC_COLOR,
    )
    for x, y, w, h in BARS:
        draw.rounded_rectangle(
            [x * scale, y * scale, (x + w) * scale, (y + h) * scale],
            radius=int(BAR_RADIUS * scale),
            fill=BAR_COLOR,
        )
    # Center the letter's ink on the disc so it stays legible at any size.
    layer = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    ImageDraw.Draw(layer).text(
        (cx * scale, cy * scale),
        LETTER,
        font=load_font(int(LETTER_SIZE * scale)),
        fill=INK,
        anchor="ms",
    )
    ink = layer.getbbox()
    layer = layer.crop(ink)
    img.alpha_composite(
        layer,
        (
            int(cx * scale - layer.width / 2),
            int(cy * scale - layer.height / 2),
        ),
    )
    return img.resize((size, size), Image.LANCZOS)


def main() -> None:
    OUT_BUILD.mkdir(parents=True, exist_ok=True)
    icon = render()
    icon.save(OUT_BUILD / "icon.png")
    pwa_icons = ROOT / "src" / "assets" / "icons"
    pwa_icons.mkdir(parents=True, exist_ok=True)
    render(512).save(pwa_icons / "icon-512.png")
    render(192).save(pwa_icons / "icon-192.png")
    icon.save(
        OUT_BUILD / "icon.ico",
        sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
    )
    densities = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    for folder, px in densities.items():
        target = OUT_MIPMAP / folder
        target.mkdir(parents=True, exist_ok=True)
        render(px).save(target / "ic_launcher.png")
    print("Wrote build/icon.png, build/icon.ico, PWA icons and Android mipmap launcher icons.")


if __name__ == "__main__":
    main()
