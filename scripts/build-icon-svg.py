# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Khemraj Bhattarai
"""Build the self-contained 3D app icon SVGs from the bundled Noto font.

Concept ("अक्षरको घाम" / letter sunrise): a soft white KRB-style tile, a raised
orange sun disc carrying a bold white अ, Himalayan peaks in front of the sun
and a small "KRB" mark. Glyphs are converted to paths so the SVG renders the
same everywhere without needing a font.

Writes:
  src/assets/svg/icon.svg           rounded tile (favicon, desktop, iOS source)
  src/assets/svg/icon-maskable.svg  full-bleed square, content inside the safe zone
  build/icon-foreground.svg         transparent foreground for Android adaptive icons

Requires fontTools (pip install fonttools).
"""
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "src" / "assets" / "fonts" / "NotoSansDevanagari[wdth,wght].ttf"


def glyph_path(font, text, x, baseline, size, anchor="middle", tracking=0.0):
    """Return (path_d, width) for text laid out from the font's advance widths."""
    cmap = font.getBestCmap()
    gs = font.getGlyphSet()
    upm = font["head"].unitsPerEm
    scale = size / upm
    names = [cmap[ord(ch)] for ch in text]
    advances = [gs[n].width * scale for n in names]
    total = sum(advances) + tracking * size * (len(names) - 1)
    cursor = x - total / 2 if anchor == "middle" else x
    pen = SVGPathPen(gs)
    for name, adv in zip(names, advances):
        tpen = TransformPen(pen, (scale, 0, 0, -scale, cursor, baseline))
        gs[name].draw(tpen)
        cursor += adv + tracking * size
    return pen.getCommands(), total


def letter_bounds(font, ch):
    from fontTools.pens.boundsPen import BoundsPen
    gs = font.getGlyphSet()
    bp = BoundsPen(gs)
    gs[font.getBestCmap()[ord(ch)]].draw(bp)
    return bp.bounds, font["head"].unitsPerEm


DEFS = """<defs>
  <linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".62" stop-color="#f3f5f9"/><stop offset="1" stop-color="#dfe4ec"/></linearGradient>
  <radialGradient id="tileGlow" cx=".32" cy=".18" r=".9"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".55" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
  <radialGradient id="sun" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ffb37a"/><stop offset=".45" stop-color="#ff7a45"/><stop offset="1" stop-color="#e5481f"/></radialGradient>
  <radialGradient id="sunShine" cx=".34" cy=".22" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="peak" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a414d"/><stop offset="1" stop-color="#1d2128"/></linearGradient>
  <linearGradient id="letter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffe9dc"/></linearGradient>
  <filter id="lift" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="#7a2a10" flood-opacity=".35"/></filter>
  <filter id="tileShadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="26" stdDeviation="26" flood-color="#2a3140" flood-opacity=".28"/></filter>
  <filter id="emboss" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#8c2a0b" flood-opacity=".45"/></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#10141a" flood-opacity=".35"/></filter>
</defs>"""


def scene(font, cx, cy, r, krb=True):
    """Sun disc, letter, mountains and KRB mark around centre (cx, cy)."""
    (xmin, ymin, xmax, ymax), upm = letter_bounds(font, "अ")
    size = r * 1.42
    s = size / upm
    gx = cx - ((xmin + xmax) / 2) * s
    base = cy - r * 0.06 + ((ymin + ymax) / 2) * s
    pen = SVGPathPen(font.getGlyphSet())
    font.getGlyphSet()[font.getBestCmap()[ord("अ")]].draw(TransformPen(pen, (s, 0, 0, -s, gx, base)))
    letter = pen.getCommands()
    # Mountains sit in front of the lower part of the sun.
    m_base = cy + r * 0.98
    left = f"M{cx-r*1.12:.1f} {m_base:.1f} L{cx-r*0.52:.1f} {cy+r*0.42:.1f} L{cx-r*0.22:.1f} {cy+r*0.68:.1f} L{cx+r*0.28:.1f} {cy+r*0.30:.1f} L{cx+r*1.12:.1f} {m_base:.1f} Z"
    snow1 = f"M{cx-r*0.52:.1f} {cy+r*0.42:.1f} L{cx-r*0.66:.1f} {cy+r*0.56:.1f} L{cx-r*0.52:.1f} {cy+r*0.52:.1f} L{cx-r*0.42:.1f} {cy+r*0.58:.1f} Z"
    snow2 = f"M{cx+r*0.28:.1f} {cy+r*0.30:.1f} L{cx+r*0.10:.1f} {cy+r*0.46:.1f} L{cx+r*0.24:.1f} {cy+r*0.42:.1f} L{cx+r*0.34:.1f} {cy+r*0.50:.1f} L{cx+r*0.44:.1f} {cy+r*0.43:.1f} Z"
    out = [
        f'<g filter="url(#lift)"><circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#sun)"/></g>',
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#sunShine)"/>',
        f'<circle cx="{cx}" cy="{cy}" r="{r-3}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6"/>',
        f'<path d="{letter}" fill="url(#letter)" filter="url(#emboss)"/>',
        f'<g filter="url(#soft)"><path d="{left}" fill="url(#peak)" stroke="#1d2128" stroke-width="10" stroke-linejoin="round"/></g>',
        f'<path d="{snow1}" fill="#fff"/><path d="{snow2}" fill="#fff"/>',
    ]
    if krb:
        d, _ = glyph_path(font, "KRB", cx, m_base + r * 0.36, r * 0.27, tracking=0.06)
        out.append(f'<path d="{d}" fill="#262b33"/>')
    return "\n".join(out)


def main() -> None:
    vf = TTFont(str(FONT))
    font = instantiateVariableFont(vf, {"wght": 800, "wdth": 100})
    svg_dir = ROOT / "src" / "assets" / "svg"
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="वर्णमाला सिकाइ · KRB">'
    tile = (
        f'{head}\n{DEFS}\n'
        '<g filter="url(#tileShadow)"><rect x="72" y="60" width="880" height="880" rx="220" fill="url(#tile)"/></g>\n'
        '<rect x="72" y="60" width="880" height="880" rx="220" fill="url(#tileGlow)"/>\n'
        '<rect x="76" y="64" width="872" height="872" rx="216" fill="none" stroke="#fff" stroke-width="6"/>\n'
        f'{scene(font, 512, 446, 250)}\n</svg>\n'
    )
    (svg_dir / "icon.svg").write_text(tile, encoding="utf-8")
    mask = (
        f'{head}\n{DEFS}\n<rect width="1024" height="1024" fill="url(#tile)"/>\n'
        '<rect width="1024" height="1024" fill="url(#tileGlow)"/>\n'
        f'{scene(font, 512, 470, 215)}\n</svg>\n'
    )
    (svg_dir / "icon-maskable.svg").write_text(mask, encoding="utf-8")
    fg = (
        f'{head}\n{DEFS}\n{scene(font, 512, 480, 170)}\n</svg>\n'
    )
    (ROOT / "build").mkdir(exist_ok=True)
    (ROOT / "build" / "icon-foreground.svg").write_text(fg, encoding="utf-8")
    print("Wrote icon.svg, icon-maskable.svg and build/icon-foreground.svg")


if __name__ == "__main__":
    main()
