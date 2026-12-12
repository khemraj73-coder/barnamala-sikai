# Keyboard layouts and typing practice

## Implemented: Nepali Unicode Romanized base-layer preview
The app now includes an offline on-screen keyboard and a physical-key practice preview for the base layer shown in the Language Technology Kendra (LTK) Romanized keyboard chart.

- Reference chart: https://ltk.org.np/keyboard_layouts.php
- Direct reference image: https://ltk.org.np/css/images/Romanized.png
- LTK explains that Romanized input maps Nepali characters to English keys and documents the example home-row mappings A/S/D/F/G/H → आ/श/ध/ऊ/घ/अ.
- Unicode keyboard charts are also published by the Unicode CLDR project: https://www.unicode.org/cldr/charts/43/keyboards/layouts/ne.html

The implementation records the base-layer key map in src/typing/romanized.js. It supports the published QWERTY rows in the chart, on-screen key entry, physical keyboard input, backspace and clear. Unmapped punctuation passes through unchanged.

## Accuracy and scope
This is a reference-derived base-layer preview, not a claim that all shift layers, operating-system variants, legacy Preeti layouts, or every Roman transliteration spelling are supported. No phonetic word guesser is included. The mapping remains subject to independent native Nepali typist review; do not use it to claim full typing-course completion.

## Not yet implemented
- Shift-layer and alternate keyboard variants.
- Traditional Unicode layout.
- Word-level transliteration and ambiguity handling.
- Structured lessons, adaptive difficulty and learner assessment.
- Independent native-typist sign-off for every mapping.

## Source and attribution
The LTK keyboard chart is used as a factual mapping reference; no third-party image or executable is bundled. The app's own mapping implementation is MIT-licensed. Check the linked source before changing any mapping.
