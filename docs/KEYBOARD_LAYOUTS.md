# Keyboard layouts and typing practice

## Implemented: Nepali Unicode Romanized base and Shift layers
The app includes an offline on-screen keyboard and physical-key practice preview for the base and Shift layers shown in the Language Technology Kendra (LTK) Romanized keyboard chart.

- Reference chart: https://ltk.org.np/keyboard_layouts.php
- Direct chart image: https://ltk.org.np/css/images/Romanized.png
- LTK documents the Shift home-row examples A/S/D/F/G/H → आ/श/ध/ऊ/घ/अ.
- Unicode CLDR publishes an independent Nepali keyboard chart: https://www.unicode.org/cldr/charts/43/keyboards/layouts/ne.html

Both layers are implemented in src/typing/romanized.js. The app supports 34 QWERTY keys across the displayed rows, on-screen key entry, physical-key input, layer toggle, backspace and clear. Unit tests cover both mapping layers and browser tests cover the interaction. Unmapped punctuation passes through unchanged.

## Accuracy and scope
This is a reference-derived Romanized keyboard preview, not a claim that every OS variant, legacy Preeti layout or every Roman transliteration spelling is supported. It is not a phonetic word transliterator. Independent native Nepali typist review remains required.

## Not yet implemented
- Traditional Unicode layout.
- Word-level transliteration and ambiguity handling.
- Structured lessons, adaptive difficulty and learner assessment.
- Independent native-typist sign-off.

Review request: https://github.com/khemraj73-coder/barnamala-sikai/issues/1

No third-party keyboard image or executable is bundled. The app's mapping implementation is MIT-licensed.