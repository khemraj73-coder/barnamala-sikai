# Project progress

- [x] Step 0 — project docs, prompts, policies, metadata, package scaffolding and CI files created. Noto Sans Devanagari OFL font remains a documented blocker because its authoritative upstream asset/version was not bundled.
- [x] Phase 1 — responsive shell, theme engine, ne/en UI, content schema/validator, local storage abstraction, seed packs, Node tests and CI configuration authored. Remote test execution remains required.
- [ ] Phase 2 Alphabet
- [ ] Phase 3 Numbers, words and games
- [ ] Phase 4 Tracing and word construction
- [ ] Phase 5 Nepali typing
- [ ] Phase 6 Progress, parent gate and accessibility
- [ ] Phase 7 Worksheets
- [ ] Phase 8 PWA/offline and Pages
- [ ] Phase 9 Hardening
- [ ] Phase 10 Community and v1.0

## Dated log — 2026-12-12
Done: confirmed public repository exists and was empty; created app shell and core foundation. Seed pack: 49 letter entries, 10 digits and 30 words; every item verified:false/reviewer:null. Added Node tests and CI definitions. GitHub Actions CI run #19 completed successfully: Node tests, content validation and dependency/licence check all passed. Browser smoke test remains manual and was not run. Content verification NOT DONE; all items remain hidden and are listed in CONTENT_REVIEW.md. Noto Sans Devanagari OFL font not bundled; release blocker. Next: run CI, perform native-speaker review and resolve font provenance, then begin Phase 2 only after Phase 1 validation passes. Open questions: native-speaker reviewer; approve CC BY 4.0; name/trademark clearance; authoritative Noto font version/source.
