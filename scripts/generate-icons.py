# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
"""Generate every platform icon from the 3D KRB "letter sunrise" design.

Pipeline (run `npm run icons`):
  1. scripts/build-icon-svg.py   -> src/assets/svg/icon.svg (+ maskable, foreground)
  2. scripts/rasterize-icons.mjs -> build/master-*.png (1024px, Chromium)
  3. this script                 -> all sizes below (Pillow >= 10)

Outputs:
  Web/PWA : src/assets/icons/favicon-16/32/48.png, icon-192/512.png,
            icon-maskable-192/512.png, apple-touch-icon.png (180)
  Windows : build/icon.ico (16-256), build/icon.png (512)
  macOS   : build/icon.icns
  Linux   : build/icons/<N>x<N>.png (16..512)
  Android : mipmap-*/ic_launcher.png, ic_launcher_round.png,
            ic_launcher_foreground.png + mipmap-anydpi-v26 adaptive XML
  iOS     : build/ios/AppIcon-1024.png (opaque, for the Xcode/Capacitor asset catalog)
"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / "build"
WEB = ROOT / "src" / "assets" / "icons"
RES = ROOT / "platforms" / "android" / "app" / "src" / "main" / "res"
BG = (243, 245, 249, 255)  # tile background, also Android adaptive background


def master(name: str) -> Image.Image:
    return Image.open(BUILD / f"master-{name}.png").convert("RGBA")


def sized(img: Image.Image, px: int) -> Image.Image:
    return img.resize((px, px), Image.LANCZOS)


def tight(img: Image.Image) -> Image.Image:
    """Crop the transparent margin (keeping a little shadow) for tiny favicons."""
    box = img.getbbox()
    pad = 8
    cx, cy = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2
    half = min(max(box[2] - box[0], box[3] - box[1]) / 2 + pad, 512)
    cx, cy = min(max(cx, half), 1024 - half), min(max(cy, half), 1024 - half)
    return img.crop((round(cx - half), round(cy - half), round(cx + half), round(cy + half)))


def round_mask(img: Image.Image) -> Image.Image:
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).ellipse([0, 0, img.width - 1, img.height - 1], fill=255)
    out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


def main() -> None:
    icon, mask, fg = master("icon"), master("maskable"), master("foreground")
    small = tight(icon)
    WEB.mkdir(parents=True, exist_ok=True)
    for px in (16, 32, 48):
        sized(small, px).save(WEB / f"favicon-{px}.png")
    for px in (192, 512):
        sized(icon, px).save(WEB / f"icon-{px}.png")
        sized(mask, px).save(WEB / f"icon-maskable-{px}.png")
    sized(mask, 180).convert("RGB").save(WEB / "apple-touch-icon.png")

    sized(icon, 512).save(BUILD / "icon.png")
    sized(small, 256).save(BUILD / "icon.ico", sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    sized(icon, 1024).save(BUILD / "icon.icns")
    linux = BUILD / "icons"
    linux.mkdir(exist_ok=True)
    for px in (16, 32, 48, 64, 128, 256, 512):
        sized(icon, px).save(linux / f"{px}x{px}.png")
    ios = BUILD / "ios"
    ios.mkdir(exist_ok=True)
    sized(mask, 1024).convert("RGB").save(ios / "AppIcon-1024.png")

    densities = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
    for name, px in densities.items():
        folder = RES / f"mipmap-{name}"
        folder.mkdir(parents=True, exist_ok=True)
        sized(mask, px).save(folder / "ic_launcher.png")
        round_mask(sized(mask, px)).save(folder / "ic_launcher_round.png")
        sized(fg, px * 108 // 48).save(folder / "ic_launcher_foreground.png")
    anydpi = RES / "mipmap-anydpi-v26"
    anydpi.mkdir(parents=True, exist_ok=True)
    xml = (
        '<?xml version="1.0" encoding="utf-8"?>\n'
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
        '    <background android:drawable="@color/ic_launcher_background"/>\n'
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
        '</adaptive-icon>\n'
    )
    (anydpi / "ic_launcher.xml").write_text(xml, encoding="utf-8")
    (anydpi / "ic_launcher_round.xml").write_text(xml, encoding="utf-8")
    print("Wrote web, Windows, macOS, Linux, Android and iOS icons.")


if __name__ == "__main__":
    main()
