# v1.0 release checklist

## Content and teaching quality
- [ ] Native Nepali speaker confirms alphabet inventory and teaching order.
- [ ] Native Nepali speaker reviews every number, word, English gloss, category and age suitability.
- [ ] Confirm regional variants and orthographic choices; record actual reviewer name and date.
- [ ] Verify every audio/visual asset and its source/licence.
- [ ] Keep uncertain entries hidden; never auto-approve content.

## Keyboard and typography
- [x] Implement MPP/LTK Romanized QWERTY base and Shift layers, digits, punctuation and physical-key normalization from the published Keyman source; unit tests included.
- [ ] Native Nepali typist independently verifies every mapping and physical keyboard behavior.
- [ ] Test bundled Noto Sans Devanagari 2.007 shaping, conjuncts and fallback behavior on supported browsers.
- [ ] Traditional Unicode layout and phonetic transliteration are explicitly out of v1.0 scope unless separately specified and reviewed.

## Product and accessibility
- [x] Confirm Chromium Playwright CI suite passes (CI run #315, 2026-12-18).
- [ ] Test current iOS Safari, Android Chrome, Firefox and desktop Chromium.
- [ ] Test portrait/landscape, small screens, touch, mouse and keyboard.
- [ ] Test VoiceOver and TalkBack, focus order, contrast and reduced motion.
- [ ] Test worksheet print output and page breaks.

## Privacy, security and legal
- [ ] Confirm no third-party requests in browser network panel.
- [ ] Confirm no analytics, tracking, ads, accounts or remote data collection.
- [ ] Verify delete-all-data removes app-prefixed local storage.
- [ ] Review child safety, privacy notice, content licences and third-party notices.
- [ ] Complete human legal and name/trademark review.

## Deployment
- [x] Enable GitHub Pages with GitHub Actions as source.
- [x] Confirm Pages deployment and repository base path (Pages run #111, 2026-12-18; site returns HTTP 200 at /barnamala-sikai/).
- [ ] Test first install, offline reload, update and cache recovery over HTTPS.
- [ ] Verify manifest metadata and install experience.
- [ ] Maintainer signs off and tags v1.0 only after every required gate is complete.

## Platform packaging
- [x] Windows x64 NSIS installer builds in CI with the project icon, bundled offline audio and hardened desktop main process.
- [x] Android debug and release APKs build in CI with the complete offline PWA payload verified (app shell, reviewed content, 89 audio clips).
- [x] Release signing path exists for Android via protected CI secrets; unsigned fallback works without them.
- [ ] Install the Windows EXE and the Android APK on physical target devices; verify first launch, offline use, rotation, back navigation and accessibility.
- [ ] Configure Android release-signing secrets, complete Play Console data-safety review and publish.
- [ ] Obtain a Windows code-signing certificate so SmartScreen does not warn on the installer.
- [ ] Human child-safety, privacy and legal review of both native shells (WebView/Electron settings are documented in platforms/).
