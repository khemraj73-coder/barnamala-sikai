# Project progress

## Implementation status — 2026-12-12
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional device-native Nepali speech.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words.
- [~] Phase 5 — source-attributed LTK Romanized base-layer keyboard preview, physical key conversion and on-screen keyboard implemented; shift layers, Traditional layout, transliteration and native typist sign-off remain open.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified content.
- [~] Phase 8 — PWA manifest, local Noto font, icon, same-origin offline cache and Pages artifact workflow. Deployment remains blocked until Pages is enabled.
- [~] Phase 9 — unit/content/licence/security checks plus Playwright browser smoke tests added to CI; latest browser run pending. Manual network, accessibility, child-safety and legal audits remain incomplete.
- [x] Phase 10 — contribution paths, content review guidance, release checklist and Pages setup documentation.

## Verified work in this update
- Noto Sans Devanagari variable font v2.007 is bundled from Google Fonts, with its SIL OFL 1.1 licence and provenance. It is loaded locally and precached by the service worker.
- Starter word categories were corrected and simple English glosses added.
- Romanized QWERTY base-layer mapping is sourced from the Language Technology Kendra published chart. Unit tests and a Chromium browser smoke suite were added.
- All seed entries remain verified=false and reviewer=null. No human approval has been fabricated.

## Release blockers (not waived)
- [ ] Native-speaker review of 49 letters, 10 digits and 30 words; verify teaching order, spellings, glosses and child suitability.
- [ ] Native Nepali typist review of the complete Romanized mapping; shift layer and Traditional layout are not yet included.
- [ ] Browser smoke suite must pass in GitHub Actions; then conduct real-device iOS Safari, Android Chrome, screen-reader, print and responsive checks.
- [ ] GitHub Pages must be enabled with GitHub Actions as source; previous deployment returned HTTP 404 because Pages was disabled.
- [ ] Offline install/update must be tested on deployed HTTPS site.
- [ ] Human accessibility, child-safety, privacy, legal/licence and name/trademark review.

## Safety and truthfulness
No seed item was promoted by automation. No runtime dependency, analytics, tracking, account, ad, external image, or remote font was introduced. The Noto font is locally bundled under OFL 1.1. Playwright is a CI-only dev tool. Speech is optional and uses an installed Nepali device voice only when available. Progress and nickname remain in browser-local storage.

The core product experience and initial keyboard preview are implemented, but content approval, full keyboard coverage, manual audits and Pages activation remain release gates. This is not yet a verified teaching resource or v1.0 release.