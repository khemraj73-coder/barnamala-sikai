# Roadmap

| Phase | Scope | Status |
|---|---|---|
| 1 | Foundation | Complete |
| 2 | Alphabet, flash cards and optional speech | Implemented; owner-recorded content review complete, independent review pending |
| 3 | Numbers, words, quiz and memory game | Implemented; owner-recorded content review complete, independent review pending |
| 4 | Tracing and character-based word construction | Implemented; owner-recorded content review complete, independent review pending |
| 5 | Nepali typing practice | Partial: sourced MPP/LTK base and Shift layers, digits, punctuation, physical input and four progressive lessons implemented; Traditional layout and independent typist sign-off remain open |
| 6 | Local progress, parent gate, settings and accessibility | Implemented |
| 7 | Printable worksheets | Implemented; reviewed-content gated |
| 8 | PWA, offline cache and Pages workflow | Deployed via GitHub Actions; HTTPS site live (Pages run #111, 2026-12-18) |
| 9 | Privacy, network, content and licence hardening | Partial: automated source and browser checks pass; manual audits pending |
| 10 | Community and v1.0 preparation | Contribution and release documentation prepared; approval pending |

## Release gates
- A native Nepali speaker must review all learning entries for spelling, order, age appropriateness and regional variants.
- Never mark an item verified until a named human reviewer has actually reviewed it.
- Noto Sans Devanagari 2.007 OFL font is bundled locally with provenance; verify glyph shaping on target devices.
- Test install, offline use, updates, keyboard, touch, screen reader and printing on real devices.
- Confirm GitHub Pages deployment and the correct repository base path.
- Complete human accessibility, child-safety, privacy, legal and licence review.
- Maintainer approval is required before v1.0.

A working interface is not the same as a verified educational release.