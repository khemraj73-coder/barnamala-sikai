# Project progress

## Platform status — updated 2027-01-01 (v0.6.0)
| Platform | Status | How |
|---|---|---|
| Web | पूर्ण / Full | GitHub Pages PWA, offline cache (live link; no zip) |
| Windows | पूर्ण / Full | Electron NSIS x64 installer (unsigned) |
| macOS | पूर्ण / Full (new, needs real-device check) | Electron DMG x64 + arm64 (unsigned) |
| Linux | पूर्ण / Full (new, needs real-device check) | Electron AppImage + .deb x64 |
| Android | पूर्ण / Full | self-contained offline WebView APK |
| iOS | पूर्ण (unsigned) / Full, needs real-device check | WKWebView shell bundling the offline PWA; unsigned IPA built on macos-latest (sideload only; no paid signing) |

## Next step (अर्को कदम)
0. (v0.6.0 done: About, update popup, proprietary licence, fit/offline tests, no zips.) Still open: electron-updater latest*.yml auto-install, SHA-256 verify in popup, 3D tracing screen, Android edge-to-edge real-device check, README screenshots.
1. Verify the first iOS IPA from Release apps (app launches, audio, localStorage persists); fix anything found. Check macOS DMG and Linux AppImage on real devices.
2. UI: carry the 3D style into the tracing screen; 3D keys on the typing keyboard.
3. Feature ideas: letter-of-the-day streak sticker, stroke-order hints in tracing, parent report of weak letters (local only).

## 2026-12-29 second run (v0.5.0)
- [x] iOS native shell + unsigned IPA job in Release apps.
- [x] Quiz/memory celebration and wrong-answer feedback (reduced-motion safe).

## 2026-12-29 daily run
- [x] Unique 3D KRB "letter sunrise" icon generated from code for all platforms (favicon, PWA + maskable, apple-touch, ICO, ICNS, Linux PNGs, Android adaptive/round, iOS 1024).
- [x] 3D tilt/hover/press design layer with reduced-motion and touch fallbacks; 3D module icon tiles.
- [x] Letter of the day card (local date, reviewed letters only) with listen and practise.
- [x] KRB branding in header, hero, footer, desktop metadata.
- [x] macOS + Linux Electron targets and the Release apps workflow (Windows/macOS/Linux/Android/web ZIP → GitHub Release).
- [x] Merged the one-pass progress summary from PR #5 with its tests; PRs #3, #4 and #5 superseded.

## Implementation status — updated 2026-12-20
- [x] Step 0 — project documentation, policies, metadata, package scaffolding and CI.
- [x] Phase 1 — responsive shell, themes, language controls, content schema, storage, seed packs and tests.
- [x] Phase 2 — alphabet browser, flash cards and optional speech. Owner-recorded content review is complete; independent review remains open.
- [x] Phase 3 — number/word browser, multiple-choice quiz and memory matching game. Owner-recorded content review is complete; independent review remains open.
- [x] Phase 4 — pointer/touch tracing canvas and character selection to construct target words. Owner-recorded content review is complete; independent review remains open.
- [~] Phase 5 — MPP/LTK Romanized QWERTY base and Shift layers, digits, punctuation, physical key-code input, on-screen keyboard, backspace, clear and four progressive local lessons are implemented and tested. Traditional layout, phonetic transliteration and independent typist sign-off remain open.
- [x] Phase 6 — local progress, arithmetic parent gate, nickname, scoped data deletion, theme/language controls and accessibility basics.
- [x] Phase 7 — print view containing only verified content.
- [x] Phase 8 — PWA manifest, locally bundled Noto Sans Devanagari 2.007, icon, same-origin offline cache and privacy page are deployed through GitHub Pages (latest deploy run #111, 2026-12-18). Real-device install/update checks remain open.
- [~] Phase 9 — unit/content/licence/security checks and Chromium Playwright smoke tests run in GitHub Actions. Real-device and manual audits remain incomplete.
- [x] Phase 10 — contribution paths, review guidance, release checklist and Pages setup documentation.

## Content-review authorization — 2026-12-13
- [x] Project owner authorized continuing the review workflow.
- [x] Project owner confirmed linguistic review completion; Khemraj Bhattarai recorded as reviewer on 2026-12-13. All 49 letters, 10 digits and 30 words are marked verified in the seed pack.

## Verified implementation
- MPP/LTK Romanized keyboard mappings are transcribed from the published Keyman 1.0.0 source. Base and Shift layers include digits, letters, punctuation and modifier symbols.
- Physical key-code normalization, mapping tables and progressive lesson unlocks have unit tests. Four lessons unlock in order: home row, top row, bottom row and number row. Lesson completion is stored locally.
- Chromium browser tests cover base and Shift typing, lesson completion/unlock, local font loading, display of reviewed content, module navigation, no third-party browser requests and the privacy page.
- Noto Sans Devanagari variable font v2.007 is bundled from Google Fonts with its SIL OFL 1.1 licence and local/offline loading.
- Starter word categories and English glosses were corrected; Nepali number names and English glosses were added. All 49 letters, 10 digits and 30 words are marked verified with reviewer Khemraj Bhattarai (2026-12-13).
- The content review record and worksheet are docs/CONTENT_REVIEW.md and docs/CONTENT_REVIEW_FORM.md. Keyboard typist review remains tracked in GitHub issue #1.

## Remaining release blockers
- [x] Content review recorded as completed by the project owner for all 49 letters, 10 digits and 30 words.
- [ ] Native Nepali typist independently checks every Romanized mapping and the physical-key behavior.
- [x] GitHub Pages deployment through GitHub Actions completed successfully (deployment run #71).
- [ ] Real-device iOS Safari, Android Chrome, Firefox, screen-reader, print, offline install/update and accessibility checks.
- [ ] Human child-safety, privacy, legal/licence and name/trademark review.

## Safety and truthfulness
No seed item was promoted by automation. No runtime dependency, analytics, tracking, account, ad, external image or remote font was introduced. The Noto font is local under OFL 1.1. Playwright is CI-only. Optional speech uses the browser/device speech engine; its privacy behavior depends on the device. Progress, nickname and lesson completion remain in browser-local storage.

The core app, bundled font, MPP/LTK keyboard preview, progressive lessons and reviewed starter content are implemented. Independent keyboard review, Traditional layout, manual device audits and child-safety/privacy/legal reviews remain release gates. This is not yet a v1.0 release.

## Native platform packaging — 2026-12-13
- [x] Windows 10/11 PowerShell installer creates Desktop and Start Menu shortcuts for Microsoft Edge app mode; supports per-user and administrator all-user shortcuts.
- [x] Android Studio WebView shell project added with HTTPS-only navigation policy, local storage, JavaScript required by the PWA, back navigation and retry screen.
- [x] Android debug APK GitHub Actions workflow added; release signing and Play Store publishing intentionally remain gated on protected signing credentials and QA.
- [x] Execute Android Gradle build and inspect the APK artifact in CI (completed in the 2026-12-18 production packaging run).
- [ ] Test Windows installer on Windows 10 and 11; validate offline PWA behavior after first online launch.
- [ ] Real-device Android install, offline, rotation, accessibility and security testing.

## Content expansion policy
The existing 89-item starter pack is recorded as owner-reviewed. New vocabulary, stories, rhymes, listening activities and worksheets must be added as drafts first and shown to children only after human language review. Do not inflate verified-content counts by automatically approving generated content.


## Learning experience expansion — 2026-12-13
- [x] Alphabet, number and word lists now support live search and type/category filtering on mobile and desktop.
- [x] Nepali and English labels are available for the search controls; result counts update as the learner types.
- [x] Five short original Nepali stories and five original rhymes have been drafted in `content/ne/reading-drafts.json`.
- [x] All ten new reading items are explicitly unverified and excluded from the child-facing app until human review is completed.
- [x] Unit tests verify draft reading content remains unverified; browser tests cover live search and all learning-module navigation.
- [ ] Human language review of the new stories and rhymes before child-facing release.


## Earlier validation results — 2026-12-13
- [x] GitHub Actions CI run #234 passed, including content/unit checks and Chromium browser smoke tests for module navigation, live search, typing and the Continue-resume behavior.
- [x] Windows installer validation run #8 passed on a Windows Server 2022 runner: PowerShell syntax, shortcut creation and shortcut removal were exercised using a placeholder Edge executable. This does not test launching the actual Edge browser or certify Windows 10/11 devices.
- [x] Android Gradle build run #2 succeeded and produced the `barnamala-sikai-android-debug-apk` artifact. The APK is a debug build; Android phone installation, offline behavior, accessibility and security still need device testing.
- [x] GitHub Pages deployment run #82 succeeded for the searchable learning-card UI and Continue-resume fix.

## Child learning experience — 2026-12-13
- [x] Added a local learning-session history with device-local dates, weekly totals, topic totals and current learning streak.
- [x] Parent dashboard now supports a configurable daily goal, seven-day activity bars, module totals and a print-friendly report.
- [x] Added four progressive quiz levels: letters, numbers, words and mixed challenge. Levels unlock after 0, 3, 6 and 10 correct answers respectively.
- [x] Added local game statistics: correct answers, mistakes, current streak, best streak and earned stars.
- [x] Added a listen control to quiz questions; flash cards already include a speak control. Playback uses the installed native Nepali speech voice when available.
- [x] Added four draft lesson outlines covering matras, syllable/word building and simple sentences. All are unverified and are deliberately excluded from child-facing content until human review.
- [x] Added unit tests for session history, weekly reporting, game levels, game statistics and the draft-content review gate.
- [x] Bumped the app version to 0.2.5 and updated the offline cache to v16, including the new progress module.
- [ ] Verify new parent dashboard and progressive game UI in Chromium CI.
- [ ] Test Nepali speech voice availability, playback and offline behavior on real iOS, Android and Windows devices.
- [ ] Human review of four new lesson outlines before child-facing release.
- [ ] Add age-specific lesson paths, picture/audio assets with cleared licences, and accessibility testing after content review.

## Production packaging — 2026-12-18
- [x] Android APK is fully self-contained: the whole PWA plus all 89 generated Nepali audio clips are bundled into APK assets and served from `https://appassets.androidplatform.net`; every other request is refused, so the app is offline from first launch and sends no data.
- [x] Android release: R8 minified build, version name/code synced from `package.json`, cream launch theme, launcher icons at five densities, renderer-crash recovery, and CI secrets-driven signing (`ANDROID_KEYSTORE_B64` + passwords) that degrades to an unsigned APK when absent.
- [x] Gradle wrapper files committed so Android Studio and local builds use Gradle 8.9.
- [x] Android Gradle build executed and validated in CI: debug and release APKs compile, and an automated step asserts the APK contains `index.html`, the app module, the reviewed content pack and all 89 audio clips referenced by the manifest; both APKs are uploaded as artifacts.
- [x] Windows desktop hardened: single-instance lock, OS-assigned loopback port (no port conflicts), strict path resolution, Content-Security-Policy/`nosniff`/`Referrer-Policy`/`Permissions-Policy` headers on every response, and the project icon on installer, executable and window.
- [x] Electron packaging configuration consolidated into `electron-builder.yml`; the Windows x64 NSIS installer builds in CI with the icon and generated offline audio and uploads the `Barnamala-Sikai-Windows-Installer` artifact.
- [x] `index.html` and `privacy.html` now carry a same-origin Content-Security-Policy meta tag; the Electron server sends the same policy as a header.
- [x] App icon redesigned for legibility and regenerated everywhere from `src/assets/svg/icon.svg` via `scripts/generate-icons.py` (Windows ICO/PNG, PWA manifest PNGs, Android mipmaps).
- [x] CI run on the packaging branch passed all Node checks and the full Chromium smoke suite, including new CSP assertions.
- [ ] Real-device Android install, offline, rotation, TalkBack and security testing.
- [ ] Physical Windows 10/11 install testing and SmartScreen behavior review (build validated on the windows-2022 runner).
- [ ] Configure Android release-signing repository secrets and complete Play Console data-safety review before store distribution.
- [ ] Obtain a Windows code-signing certificate for SmartScreen-free distribution.

## Release verification — 2026-12-20
- [x] `npm run check` passed: 26 Node tests, content validation (49 letters, 10 digits, 30 words; reviewer Khemraj Bhattarai), licence policy and security source scan.
- [x] Chromium Playwright smoke suite passed locally: 8 tests (`npm run test:browser`) covering navigation, language/theme controls, typing conversion and lessons, live search, Continue resume, progressive quiz levels, the parent weekly report, speech/audio fallback, bundled-audio preference, CSP on both pages and zero third-party requests.
- [x] GitHub Pages site confirmed live at https://khemraj73-coder.github.io/barnamala-sikai/ (HTTP 200); latest Pages run #111 deployed successfully on 2026-12-18.
- [x] `npm ci` completed successfully from the new committed `package-lock.json` (384 packages), so clean installs are reproducible.
- [x] `CITATION.cff` updated from 0.1.0 to 0.3.0.
- [ ] Native Windows installer and Android APK were not rebuilt locally in this pass; their latest CI builds remain the evidence.
