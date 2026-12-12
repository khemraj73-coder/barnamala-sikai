# Project progress

## Implementation status — 2026-12-12
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional device-native Nepali speech.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words.
- [~] Phase 5 — MPP/LTK Romanized QWERTY base and Shift layers, digits, punctuation, physical key-code input, on-screen keyboard, backspace, clear and four progressive local lessons are implemented and tested. Traditional layout, phonetic transliteration and independent typist sign-off remain open.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified content.
- [~] Phase 8 — PWA manifest, locally bundled Noto Sans Devanagari 2.007, icon, same-origin offline cache and privacy page are in the Pages artifact. Deployment remains blocked until Pages is enabled in repository settings.
- [~] Phase 9 — unit/content/licence/security checks and Chromium Playwright smoke tests have passed in GitHub Actions CI run #150. Latest lesson-level browser suite is awaiting CI; real-device and manual audits remain incomplete.
- [x] Phase 10 — contribution paths, review guidance, release checklist and Pages setup documentation.

## Verified implementation
- MPP/LTK Romanized keyboard mappings are transcribed from the published Keyman 1.0.0 source. Base and Shift layers include digits, letters, punctuation and modifier symbols.
- Physical key-code normalization and the mapping tables have unit tests. Four lessons unlock in order: home row, top row, bottom row and number row. Lesson completion is stored locally.
- Noto Sans Devanagari variable font v2.007 is bundled from Google Fonts with its SIL OFL 1.1 licence and local/offline loading.
- Starter word categories and English glosses were corrected; Nepali number names and English glosses were added. All 49 letters, 10 digits and 30 words remain verified=false and reviewer=null.
- Prior Chromium Playwright runs verified homepage rendering, language/theme controls, local font response, Romanized conversion, safe hiding of unreviewed content, navigation, no third-party browser requests and privacy page.
- Human review requests are tracked in GitHub issues #1 (Nepali content and keyboard) and #2 (Pages enablement).

## Remaining release blockers
- [ ] Native Nepali speaker reviews all 49 letter entries, 10 digits and 30 words, including teaching order, spellings, meanings, categories, glosses and child suitability.
- [ ] Native Nepali typist independently checks every Romanized mapping and the physical-key behavior.
- [ ] Enable GitHub Pages with GitHub Actions as source, rerun deployment and verify the published HTTPS URL. The artifact builds, but deployment returns HTTP 404 because Pages is disabled.
- [ ] Real-device iOS Safari, Android Chrome, Firefox, screen-reader, print, offline install/update and accessibility checks.
- [ ] Human child-safety, privacy, legal/licence and name/trademark review.

## Safety and truthfulness
No seed item was promoted by automation. No runtime dependency, analytics, tracking, account, ad, external image or remote font was introduced. Noto Sans Devanagari is local under OFL 1.1. Playwright is CI-only. Optional speech uses the browser/device speech engine; its privacy behavior depends on the device. Typing lesson completion and learner progress remain in browser-local storage.

The four requested technical workstreams are implemented as far as repository permissions and available human review allow. Native linguistic/typist sign-off, Pages activation and manual device audits remain release gates. This is not yet a verified teaching resource or v1.0 release.
