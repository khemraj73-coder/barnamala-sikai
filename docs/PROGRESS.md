# Project progress

## Implementation status — 2026-12-12
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional device-native Nepali speech.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words.
- [~] Phase 5 — on-screen Nepali character practice is implemented; native physical keyboard layouts, transliteration rules and level progression require a reviewed specification and remain incomplete.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified learning entries.
- [x] Phase 8 — same-origin service-worker cache, manifest, SVG icon and Pages workflow. Artifact build passed; deployment is blocked until Pages is enabled in repository settings.
- [~] Phase 9 — automated source privacy/security checks are implemented and passing; manual network, accessibility, child-safety and legal audits remain incomplete.
- [x] Phase 10 — contribution paths, content review guidance, release checklist and Pages setup documentation.

## Verified automation
GitHub Actions CI run #55 passed: npm run check and node --check src/main.js. This includes Node tests, content schema validation, dependency/licence policy and the static privacy/security scan. The Pages workflow artifact build passed, but the deploy job failed with HTTP 404 because GitHub Pages is not enabled for this repository. See docs/PAGES_SETUP.md.

## Release blockers (not waived)
- [ ] Native-speaker review: every seed item remains verified=false and reviewer=null. Child activities correctly hide all seed content until approval.
- [ ] Noto Sans Devanagari OFL font: authoritative binary, exact version and licence provenance not bundled; system fallback is used.
- [ ] Native keyboard layout research/review and typing progression modes.
- [ ] Browser smoke test: real browser console, keyboard, screen reader, touch, print and responsive checks not run.
- [ ] Offline install/update: service-worker implementation requires real HTTPS testing.
- [ ] GitHub Pages: enable Pages with GitHub Actions as source, re-run deployment, then verify the published URL.
- [ ] Human accessibility, child-safety, privacy, legal/licence and name/trademark review.
- [ ] Confirm Pages environment and repository default branch configuration.

## Safety and truthfulness
No seed item was promoted by automation. No third-party runtime dependency, analytics, tracking, account, ad, remote font, external image, or audio file was introduced. Speech is optional and uses an installed Nepali device voice only when available. Progress and nickname remain in browser-local storage.

The core product experience is implemented, but phases 5 and 9 retain explicit research/manual work. The project is not approved as a verified teaching resource or v1.0 release until all blockers are resolved.