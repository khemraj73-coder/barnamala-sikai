# Keyboard layouts and typing practice

## Implemented: MPP / LTK Nepali Unicode Romanized QWERTY

The practice interface supports the published Romanized QWERTY base and Shift layers, Devanagari digits, main punctuation, physical-key entry, on-screen keyboard, Shift toggle, backspace and clear. Four local lessons progress from home row to top row, bottom row and number row. Lesson unlocks and completion stay on the device. Mapping data is kept in `src/typing/romanized.js`; tests cover key rows, home-row examples, shifted consonants/vowel signs, digits, physical key-code normalization and lesson progression.

### Authoritative references
- Language Technology Kendra (LTK) overview and chart: https://ltk.org.np/keyboard_layouts.php
- LTK Romanized chart image: https://ltk.org.np/css/images/Romanized.png
- MPP / LTK Keyman keyboard, version 1.0.0: https://keyman.com/en/keyboards/nepali_mpp_romanized
- Exact upstream Keyman source mapping: https://github.com/keymanapp/keyboards/blob/master/release/n/nepali_mpp_romanized/source/nepali_mpp_romanized.kmn
- Upstream keyboard licence: MIT, in the Keyman source repository.

The Keyman source explicitly defines base and shifted key output, including the A/S/D/F/G/H home-row pairs, 0–9 Devanagari digits, vowel signs, conjunct-support symbols and punctuation. The application reimplements the mapping; it does not bundle Keyman code or binaries. Attribution is recorded here because the mapping follows the MPP/LTK layout.

## Scope and limitations
- This is a fixed-key Romanized layout, not a phonetic whole-word transliterator. For example, it maps individual keys; it does not infer words from arbitrary Roman spelling.
- Browser key events are mapped using physical key codes where available. The operating system's active keyboard layout may affect physical key interpretation; use a US-QWERTY physical keyboard for the chart's intended key positions.
- The on-screen keyboard exposes both layers and remains usable without a physical keyboard.
- The Keyman source defines a few extended symbol outputs; only the mappings represented in the local tables are included. Review the complete upstream source before claiming full Keyman parity.
- Traditional Unicode, legacy Preeti, OS-specific input-method installation, phonetic transliteration and adaptive difficulty are not implemented.
- Independent native Nepali typist review is still required before this feature is described as fully validated for teaching.

## Review status
The implementation is reference-derived and automatically tested. It is not certified by an independent native Nepali typist. A review request is tracked in GitHub issue #1.

No third-party keyboard executable or image is bundled. The application code remains MIT-licensed; upstream attribution and MIT provenance are recorded above.
