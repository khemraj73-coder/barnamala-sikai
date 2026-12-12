# Project progress

## Implementation status — 2026-12-12
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional device-native Nepali speech.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words.
- [x] Phase 5 — on-screen Nepali character typing practice. No unverified physical keyboard mapping or transliteration is claimed.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified learning entries.
- [x] Phase 8 — same-origin service-worker cache, manifest and GitHub Pages workflow.
- [x] Phase 9 — static privacy/security source scan and release audit checklist.
- [x] Phase 10 — community contribution paths, content review guidance and v1.0 release checklist.

## Release blockers (not waived)
- [ ] Native-speaker review: every seed item remains verified=false and reviewer=null. Child activities correctly hide all seed content until approval.
- [ ] Noto Sans Devanagari OFL font: authoritative binary, exact version and licence provenance not bundled; system fallback is used.
- [ ] Browser smoke test: real browser console, keyboard, screen reader, touch, print and responsive checks not run.
- [ ] Offline install/update: service-worker implementation requires real HTTPS testing.
- [ ] GitHub Pages: deployment workflow must finish successfully and its URL must be confirmed.
- [ ] Human accessibility, child-safety, privacy, legal/licence and name/trademark review.
- [ ] Confirm Pages environment and repository default branch configuration.

## Safety and truthfulness
No seed item was promoted by automation. No third-party runtime dependency, analytics, tracking, account, ad, remote font, external image, or audio file was introduced. Speech is optional and uses an installed Nepali device voice only when available. Progress and nickname remain in browser-local storage.

All ten phase implementations have been authored, but the project is not approved as a verified teaching resource or v1.0 release until the blockers above are resolved.