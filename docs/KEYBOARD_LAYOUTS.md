# Keyboard layouts and typing practice

## Implemented: Nepali Unicode Romanized base-layer preview
The app includes an offline on-screen keyboard and physical-key practice preview for the base layer shown in the Language Technology Kendra (LTK) Romanized keyboard chart.

- Reference chart: https://ltk.org.np/keyboard_layouts.php
- Direct chart image: https://ltk.org.np/css/images/Romanized.png
- LTK documents the home-row examples A/S/D/F/G/H → आ/श/ध/ऊ/घ/अ.
- Unicode CLDR publishes an independent Nepali keyboard chart: https://www.unicode.org/cldr/charts/43/keyboards/layouts/ne.html

The base-layer map is implemented in src/typing/romanized.js. It supports the published QWERTY rows shown in the chart, on-screen key entry, physical-key input, backspace and clear. Unmapped punctuation passes through unchanged. Unit tests and Chromium browser tests cover the mapping and interaction.

## Accuracy and scope
This is a reference-derived base-layer preview, not a claim that shift layers, operating-system variants, legacy Preeti layouts or every Roman transliteration spelling are supported. It is not a full phonetic word transliterator. Independent native Nepali typist review remains required.

## Not yet implemented
- Shift-layer and alternate keyboard variants.
- Traditional Unicode layout.
- Word-level transliteration and ambiguity handling.
- Structured lessons, adaptive difficulty and learner assessment.
- Independent native-typist sign-off.

Review request: https://github.com/khemraj73-coder/barnamala-sikai/issues/1

No third-party keyboard image or executable is bundled. The app's mapping implementation is MIT-licensed.