# v1.0 release checklist

## Content and teaching quality
- [ ] Native Nepali speaker confirms alphabet inventory and teaching order.
- [ ] Native Nepali speaker reviews every number, word, English gloss, category and age suitability.
- [ ] Confirm regional variants and orthographic choices; record actual reviewer name and date.
- [ ] Verify every audio/visual asset and its source/licence.
- [ ] Keep uncertain entries hidden; never auto-approve content.

## Keyboard and typography
- [ ] Native Nepali typist checks every Romanized base-layer mapping against the LTK source.
- [ ] Decide and implement shift layer and Traditional Unicode layout only from reviewed authoritative sources.
- [ ] Test bundled Noto Sans Devanagari 2.007 shaping, conjuncts and fallback behavior on supported browsers.

## Product and accessibility
- [ ] Confirm Chromium Playwright CI suite passes.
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
- [ ] Enable GitHub Pages with GitHub Actions as source.
- [ ] Confirm Pages deployment and repository base path.
- [ ] Test first install, offline reload, update and cache recovery over HTTPS.
- [ ] Verify manifest metadata and install experience.
- [ ] Maintainer signs off and tags v1.0 only after every required gate is complete.