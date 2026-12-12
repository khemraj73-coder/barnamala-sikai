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
- [~] Phase 8 — PWA manifest, locally bundled Noto Sans Devanagari 2.007, icon, same-origin offline cache and privacy page are in the Pages artifact. Deployment remains blocked until Pages is enabled.
- [~] Phase 9 — unit/content/licence/security checks and Chromium Playwright smoke tests passed in GitHub Actions CI run #174. Real-device and manual audits remain incomplete.
- [x] Phase 10 — contribution paths, review guidance, release checklist and Pages setup documentation.

## Content-review authorization — 2026-12-13
- [x] Project owner authorized continuing the review workflow.
- [ ] Native Nepali-language review is still pending; owner authorization is not a linguistic sign-off. All 49 letters, 10 digits and 30 words remain unverified and hidden from child-facing views.

## Verified implementation
- MPP/LTK Romanized keyboard mappings are transcribed from the published Keyman 1.0.0 source. Base and Shift layers include digits, letters, punctuation and modifier symbols.
- Physical key-code normalization, mapping tables and progressive lesson unlocks have unit tests. Four lessons unlock in order: home row, top row, bottom row and number row. Lesson completion is stored locally.
- Chromium browser tests cover base and Shift typing, lesson completion/unlock, local font loading, safe hiding of unreviewed content, module navigation, no third-party browser requests and the privacy page.
- Noto Sans Devanagari variable font v2.007 is bundled from Google Fonts with its SIL OFL 1.1 licence and local/offline loading.
- Starter word categories and English glosses were corrected; Nepali number names and English glosses were added. All 49 letters, 10 digits and 30 words remain verified=false and reviewer=null.
- The item-by-item native-speaker worksheet is docs/CONTENT_REVIEW_FORM.md. Human review requests are tracked in GitHub issues #1 (Nepali content and keyboard) and #2 (Pages enablement).

## Remaining release blockers
- [ ] Native Nepali speaker reviews all 49 letter entries, 10 digits and 30 words, including teaching order, spellings, meanings, categories, glosses and child suitability.
- [ ] Native Nepali typist independently checks every Romanized mapping and the physical-key behavior.
- [ ] Enable GitHub Pages with GitHub Actions as source, rerun deployment and verify the published HTTPS URL. The artifact builds, but deployment returns HTTP 404 because Pages is disabled.
- [ ] Real-device iOS Safari, Android Chrome, Firefox, screen-reader, print, offline install/update and accessibility checks.
- [ ] Human child-safety, privacy, legal/licence and name/trademark review.

## Safety and truthfulness
No seed item was promoted by automation. No runtime dependency, analytics, tracking, account, ad, external image or remote font was introduced. The Noto font is local under OFL 1.1. Playwright is CI-only. Optional speech uses the browser/device speech engine; its privacy behavior depends on the device. Progress, nickname and lesson completion remain in browser-local storage.

The core app, bundled font, MPP/LTK keyboard preview, progressive lessons and CI smoke tests are implemented. Human content/typist review, Traditional layout, manual device audits and Pages activation remain release gates. This is not yet a verified teaching resource or v1.0 release.