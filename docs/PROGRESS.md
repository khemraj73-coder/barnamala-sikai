# Project progress

## Implementation status — 2026-12-12
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional device-native Nepali speech.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words.
- [~] Phase 5 — MPP/LTK Romanized QWERTY base and Shift layers, Devanagari digits, punctuation, on-screen keyboard, physical-key input, backspace and clear are implemented and unit-tested. Traditional layout, phonetic transliteration, structured lessons and independent typist review remain open.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified content.
- [~] Phase 8 — PWA manifest, locally bundled Noto Sans Devanagari 2.007, icon, same-origin offline cache and privacy page are in the Pages artifact. Deployment remains blocked until Pages is enabled in repository settings.
- [~] Phase 9 — unit/content/licence/security checks and Chromium Playwright smoke tests have passed in prior CI. Latest keyboard mapping changes are awaiting CI; real-device iOS/Android, screen-reader, print and manual audits remain incomplete.
- [x] Phase 10 — contribution paths, review guidance, release checklist and Pages setup documentation.

## Verified implementation
- MPP/LTK Romanized keyboard mappings are transcribed from the published Keyman 1.0.0 source and LTK chart. Base and Shift layers include digits, letters, punctuation and modifier symbols. Physical key-code normalization and both layers have dedicated unit tests.
- Noto Sans Devanagari variable font v2.007 is bundled from Google Fonts with its SIL OFL 1.1 licence and local/offline loading.
- Starter word categories and English glosses were corrected; Nepali number names and English glosses were added. All 49 letters, 10 digits and 30 words remain verified=false and reviewer=null.
- Chromium Playwright CI previously verified homepage, language/theme controls, local font response, Romanized conversion, hidden unreviewed content, navigation, no third-party browser requests and privacy page.
- Human review requests are tracked in GitHub issues #1 (Nepali content and keyboard) and #2 (Pages enablement).

## Remaining release blockers
- [ ] Native Nepali speaker reviews all 49 letter entries, 10 digits and 30 words, including teaching order, spellings, meanings, categories, glosses and child suitability.
- [ ] Native Nepali typist independently checks every Romanized mapping against the upstream chart/source.
- [ ] Enable GitHub Pages with GitHub Actions as source, rerun deployment and verify the published HTTPS URL. Previous deploy returned HTTP 404 because Pages was disabled.
- [ ] Real-device iOS Safari, Android Chrome, Firefox, screen-reader, print, offline install/update and accessibility checks.
- [ ] Human child-safety, privacy, legal/licence and name/trademark review.

## Safety and truthfulness
No seed item was promoted by automation. No runtime dependency, analytics, tracking, account, ad, external image or remote font was introduced. Noto Sans Devanagari is local under OFL 1.1. Playwright is CI-only. Optional speech uses the browser/device speech engine; its privacy behavior depends on the device. Progress and nickname remain in browser-local storage.

The application, local font and two-layer keyboard implementation are in place. Human content/typist review, Pages activation and manual device audits remain release gates. This is not yet a verified teaching resource or v1.0 release.
