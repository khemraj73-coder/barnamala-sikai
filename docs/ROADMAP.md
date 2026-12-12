# Roadmap

| Phase | Scope | Status |
|---|---|---|
| 1 | Foundation | Complete |
| 2 | Alphabet, flash cards and optional speech | Implemented; content review pending |
| 3 | Numbers, words, quiz and memory game | Implemented; content review pending |
| 4 | Tracing and character-based word construction | Implemented; content review pending |
| 5 | Nepali typing practice | Implemented: MPP/LTK base + Shift layers, digits, physical input and four progressive lessons; independent typist review pending |
| 6 | Local progress, parent gate, settings and accessibility | Implemented |
| 7 | Printable worksheets | Implemented; reviewed-content gated |
| 8 | PWA, offline cache and Pages workflow | App shell and artifact build pass; deployment blocked until Pages is enabled |
| 9 | Privacy, network, content and licence hardening | Automated checks and Chromium smoke tests implemented; manual audits pending |
| 10 | Community and v1.0 preparation | Contribution and release documentation prepared; approval pending |

## Release gates
- A native Nepali speaker must review all learning entries for spelling, order, age appropriateness and regional variants.
- Never mark an item verified until a named human reviewer has actually reviewed it.
- Noto Sans Devanagari 2.007 OFL font is bundled locally with provenance; verify glyph shaping on target devices.
- Independently review the MPP/LTK mapping and test keyboard behavior on physical devices.
- Test install, offline use, updates, keyboard, touch, screen reader and printing in real browsers.
- Enable GitHub Pages with GitHub Actions and verify the published URL.
- Complete human accessibility, child-safety, privacy, legal and licence review.
- Maintainer approval is required before v1.0.

A working interface is not the same as a verified educational release.
