# Keyboard layouts and typing practice

## Implemented: MPP / LTK Nepali Unicode Romanized QWERTY

The practice interface supports the published Romanized QWERTY base layer and Shift layer, Devanagari digits, main punctuation keys, physical-key input, on-screen keyboard, Shift toggle, backspace, clear and four progressive lessons (home, top, bottom and number rows). Lesson unlocks and completion are stored locally.

### Authoritative references
- Language Technology Kendra (LTK) overview and chart: https://ltk.org.np/keyboard_layouts.php
- LTK Romanized chart image: https://ltk.org.np/css/images/Romanized.png
- MPP / LTK Keyman keyboard, version 1.0.0: https://keyman.com/en/keyboards/nepali_mpp_romanized
- Exact upstream Keyman source mapping: https://github.com/keymanapp/keyboards/blob/master/release/n/nepali_mpp_romanized/source/nepali_mpp_romanized.kmn
- Upstream keyboard licence: MIT, as stated by the Keyman keyboard project.

The Keyman source explicitly defines base and shifted key output, including A/S/D/F/G/H home-row pairs, 0–9 Devanagari digits, vowel signs, conjunct-support symbols and punctuation. The application reimplements the mapping; it does not bundle Keyman code or binaries. Attribution is recorded here because the mapping follows the MPP/LTK layout.

## Scope and limitations
- This is a fixed-key Romanized layout, not a phonetic whole-word transliterator. It maps individual physical keys; it does not infer words from arbitrary Roman spelling.
- Browser key events are mapped using physical key codes where available. The operating system's active keyboard layout may affect physical key interpretation; use a US-QWERTY physical keyboard for the chart's intended key positions.
- The on-screen keyboard exposes both layers and remains usable without a physical keyboard.
- Traditional Unicode, legacy Preeti, OS-specific input-method installation and adaptive difficulty are not implemented.
- Independent native Nepali typist review is still required before this feature is described as fully validated for teaching.

## Review status
The implementation is reference-derived and automatically tested. It is not certified by an independent native Nepali typist. A review request is tracked in GitHub issue #1.

No third-party keyboard executable or image is bundled. The application code remains MIT-licensed; upstream attribution and MIT provenance are recorded above.