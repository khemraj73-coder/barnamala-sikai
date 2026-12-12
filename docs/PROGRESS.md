# Project progress

## Implementation status — 2026-12-12
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional device-native Nepali speech.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words.
- [~] Phase 5 — source-attributed LTK Romanized base and Shift layers, physical key conversion and on-screen keyboard implemented; Traditional layout, word-level transliteration, lessons and native typist sign-off remain open.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified content.
- [~] Phase 8 — PWA manifest, locally bundled Noto font, icon, same-origin offline cache and privacy page are in the Pages artifact. Deployment remains blocked until Pages is enabled.
- [~] Phase 9 — unit/content/licence/security checks and Chromium Playwright smoke tests passed in CI; real-device iOS/Android, screen-reader, print and manual audits remain incomplete.
- [x] Phase 10 — contribution paths, review guidance, release checklist and Pages setup documentation.

## Verified automation
- GitHub Actions CI run #96 passed on the implementation before the latest keyboard Shift-layer UI refinement: npm run check, JavaScript syntax check and Chromium Playwright smoke tests.
- The browser suite verified homepage rendering, language/theme controls, local font HTTP 200, Romanized conversion, safe hiding of unreviewed content, module navigation, no third-party browser requests and the privacy page.
- Noto Sans Devanagari 2.007 is bundled from Google Fonts with its SIL OFL 1.1 licence and local/offline loading.
- Starter word categories were corrected; English glosses and Nepali number names were added. All 49 letters, 10 digits and 30 words remain verified=false and reviewer=null.
- Human review requests are tracked in GitHub issues #1 (Nepali content and keyboard) and #2 (Pages enablement).

## Remaining release blockers
- [ ] Native-speaker review of 49 letters, 10 digits and 30 words; verify teaching order, spellings, glosses and child suitability.
- [ ] Native Nepali typist review of every Romanized key mapping; Traditional layout remains out of scope until sourced and reviewed.
- [ ] Enable GitHub Pages with GitHub Actions as source, rerun deployment and verify the published HTTPS URL. The latest deploy failed with HTTP 404 because Pages is disabled.
- [ ] Real-device iOS Safari, Android Chrome, Firefox, screen-reader, print, offline install/update and accessibility checks.
- [ ] Human child-safety, privacy, legal/licence and name/trademark review.

## Safety and truthfulness
No seed item was promoted by automation. No runtime dependency, analytics, tracking, account, ad, external image or remote font was introduced. The Noto font is local under OFL 1.1. Playwright is CI-only. Optional speech uses the browser/device speech engine; its privacy behavior depends on the device. Progress and nickname remain in browser-local storage.

The core app, bundled font, keyboard preview and CI smoke tests are implemented. Content approval, Traditional layout, manual device audits and Pages activation remain release gates. This is not yet a verified teaching resource or v1.0 release.