# Changelog

## 0.6.0 — 2027-01-01
- Licence: KRB source-available proprietary (Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.) from this version; 0.5.0 and earlier stay MIT.
- New premium About dialog: animated version, developer branding, features, licence, repo, email.
- Optional update check (GitHub Releases API): popup with "Update now", "Later", "Skip this version"; 8s timeout, never blocks start-up, silent offline, quiet retry with backoff, re-check when back online.
- Picks the direct installer for the platform (.exe / .dmg / .AppImage / .apk / .ipa), never a zip.
- PWA: "new version ready — Reload" toast instead of surprise reload mid-lesson.
- Online/offline toast ("No internet — it will happen automatically when connected").
- Dynamic fit: dvh + safe-area insets, edge-to-edge on phones, lighter effects on small screens, no horizontal overflow.
- 3D pressable keys on the typing keyboard.
- Release no longer uploads zip files (mac zip, web zip removed); web is the GitHub Pages link.
- Tests: update logic unit tests; Playwright overflow checks at 360/412/768/1366, offline reload, About and update popup.

## 0.5.0 — 2026-12-29
- New iOS app: a native WKWebView shell (`platforms/ios`) bundles the whole offline PWA and serves it from a private `krbapp://` scheme, refusing every other request. The Release apps workflow builds an unsigned `.ipa` on macOS (no paid Apple account; sideload with a tool you trust) and attaches it to the release. / नयाँ iOS एप (unsigned IPA)।
- Celebration in the quiz: the right answer lifts with a green glow and a small star burst, a wrong tap shakes and shows the right answer; matched memory cards glow and burst too. Everything stays still with `prefers-reduced-motion`.
- Release flow: iOS job added to Release apps; `scripts/build-ios.sh` builds locally on a Mac.

## 0.4.0 — 2026-12-29
- New unique 3D app icon ("letter sunrise"): a bold white अ on a raised sunrise disc in front of Himalayan peaks with a small KRB mark, built from code (`scripts/build-icon-svg.py`) and generated for every platform — favicon, PWA 192/512 + maskable, Apple touch icon, Windows ICO, macOS ICNS, Linux PNG set, Android adaptive/round launcher icons and an iOS 1024 px master.
- New 3D design layer: cards and buttons tilt gently toward the pointer with a soft light glare, lift on hover and press down on tap; module icons are now 3D clay tiles. Touch devices and `prefers-reduced-motion` get a calm, flat version.
- New "Letter of the day" (आजको अक्षर) card on the home screen with listen and practise buttons; the pick depends only on the local date and uses reviewed letters only.
- KRB branding: KRB logo in the header and hero, "KRB · Khemraj Bhattarai" credit and contact in the footer and desktop packages.
- Desktop apps for macOS (Intel + Apple silicon DMG/ZIP, unsigned) and Linux (AppImage + .deb) added next to Windows; a new **Release apps** workflow builds Windows, macOS, Linux, Android and a web ZIP and attaches them to each GitHub Release.
- Faster progress summary: learning sessions are aggregated in one pass (from PR #5), with new tests.

## 0.3.0 — 2026-12-20
- Made the Android APK fully self-contained: the whole PWA (HTML, service worker, JavaScript, reviewed content, bundled font and all 89 generated Nepali audio clips) is packaged inside the APK and served from a local HTTPS origin, with every other network request refused — offline from the first launch.
- Added Android release signing driven by CI secrets, R8/minified release builds, version sync from `package.json`, a cream launch theme, launcher icons and a renderer-crash recovery path.
- Added Gradle wrapper files and APK content verification (offline shell + 89 audio clips) to the Android GitHub Actions workflow, which now uploads debug and release artifacts.
- Hardened the Windows desktop app: single-instance lock, OS-assigned loopback port, strict path resolution, Content-Security-Policy and permissions headers on every response, and the project icon on installer, executable and window.
- Consolidated the Electron packaging configuration into `electron-builder.yml` as the single source of truth.
- Added a Content-Security-Policy meta tag to `index.html` and `privacy.html` so the hosted PWA runs with the same same-origin-only policy.
- Redesigned the app icon for legibility (bold Devanagari letter over ruled lines) and generated the full icon set: SVG source, PNG/ICO for Windows, PNG icons for the PWA manifest and five Android densities.
- Added `scripts/generate-icons.py` and the `npm run icons` script to regenerate every icon from the SVG source.
- Recorded completed owner-reported linguistic review for all 89 Nepali starter entries; reviewer metadata set to Khemraj Bhattarai.
- Recorded project-owner authorization to continue the Nepali content-review workflow; further content stays in draft until human review.
- Added a committed `package-lock.json` so `npm ci` installs the pinned development toolchain reproducibly.
- Synced `CITATION.cff` to 0.3.0 and refreshed the roadmap, feature inventory, test plan, Pages setup, privacy audit and progress docs to match the deployed app.

## 0.2.10 — 2026-12-12
- Packaged the generated offline Nepali audio into the Windows desktop installer workflow.
- Served bundled WAV audio with the correct MIME type and kept the generated audio manifest compatible with the security scan.

## 0.2.9 — 2026-12-12
- Added a reproducible offline Nepali audio pipeline (Piper Chitwan voice, CC0) generating 89 clips during Pages and installer builds.
- Preferred bundled audio for pronunciation with device speech synthesis as fallback; precached clips for offline playback.

## 0.2.8 — 2026-12-12
- Added a deterministic app-readiness signal for browser smoke tests and waited for app readiness throughout the suite.

## 0.2.7 — 2026-12-12
- Improved iOS speech voice fallback and status messaging; refreshed the offline cache.

## 0.2.6 — 2026-12-12
- Enforced owner-only review policy for all child-facing Nepali content with tests.
- Made pronunciation audible with the device default voice when no Nepali voice is installed.

## 0.2.5 — 2026-12-12
- Added local learning-session history, weekly totals, topic totals and streaks.
- Added the caregiver dashboard with daily goal, seven-day chart, module totals and print-friendly report.
- Added four progressive quiz levels, local game statistics and the Continue-resume flow.
- Drafted four new matra, word-building and sentence lesson outlines, excluded from child-facing content until human review.

## 0.2.4 — 2026-12-12
- Added the standalone Windows x64 Electron/NSIS desktop installer with licence-audited build tooling.
- Added the Android WebView shell and the Windows Edge-shortcut installer with CI validation.
- Added live search and category filters to the alphabet, number and word lists.
- Added five draft Nepali stories and five rhymes, kept unverified and out of the child-facing app.
- Recorded the owner-reported content review for the 89-item starter pack.

## 0.2.3 — 2026-12-12
- Added four progressive MPP/LTK typing lessons: home, top, bottom and number rows.
- Added local lesson unlock/completion tracking and browser coverage for lesson progression.
- Expanded the offline app shell to precache the lesson module.


## 0.2.2 — 2026-12-12
- Completed the MPP/LTK Romanized QWERTY base and Shift mapping, number row, punctuation and modifier symbols.
- Added physical key-code normalization, Shift-aware typing input and visible two-layer key legends.
- Expanded unit coverage for key mappings, digits, punctuation and physical key codes.
- Recorded the upstream Keyman MPP/LTK source and MIT attribution.


## 0.2.1 — 2026-12-12
- Bundled Noto Sans Devanagari variable font v2.007 and SIL OFL 1.1 licence.
- Added source-attributed Romanized QWERTY base and Shift keyboard layers with on-screen keys, physical key input, clear and backspace.
- Corrected 30 starter word categories and added English glosses and 10 Nepali number names while retaining the human-review gate.
- Added Romanized keyboard unit tests and Chromium Playwright smoke tests to CI.
- Added a standalone privacy page and included it in the Pages artifact and offline cache.
- Updated offline cache and review/release documentation.

## 0.2.0 — 2026-12-12
- Added alphabet, number and word learning views with flash-card interaction.
- Added optional device-native Nepali speech, quiz and memory matching game.
- Added touch/pointer tracing and on-screen character word-building practice.
- Added local progress, parent arithmetic gate, nickname and scoped data deletion.
- Added printable worksheets that include only verified content.
- Added responsive UI, accessibility basics and same-origin offline caching.
- Added automated security source scan and expanded release documentation.
- Seed content remains hidden until approved by a named human reviewer.

## 0.1.0 — Foundation
- Initial app shell, theme and language controls, storage, content schema, seed packs, tests and CI.