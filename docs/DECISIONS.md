# Decisions

## 2026-12-12 — Vanilla JS, no build
Static ES modules meet requirements and reduce supply-chain risk.

## 2026-12-12 — MIT code, CC BY 4.0 content
MIT supports code reuse. CC BY 4.0 preserves creator attribution and provenance. Contributors must own or have permission to submit assets.

## 2026-12-12 — Verified content gate
Seed items remain false/null and child-visible filtering requires verified=true plus a named reviewer. Automation must never approve learning content.

## 2026-12-12 — Optional native speech only
Use the browser's installed Nepali speech voice if one exists. Never imply bundled recordings or send text to a remote speech service.

## 2026-12-12 — Source-attributed MPP/LTK Romanized keyboard
Reimplement the MPP/LTK Keyman 1.0.0 base and Shift mapping layers from its MIT-licensed source. Add four fixed practice levels (home, top, bottom and number rows) with local unlock progress. Keep Traditional layout and word transliteration out until their specifications and human typist review are available.

## 2026-12-12 — Same-origin offline cache
The service worker caches only app-owned same-origin files and never proxies, tracks or caches third-party content.

## 2026-12-12 — Bundle Noto Sans Devanagari 2.007
Bundle the Google Fonts variable TTF with the upstream SIL OFL 1.1 file. Load locally and precache offline; no remote font request.

## 2026-12-12 — Content cleanup is not linguistic approval
Correct obvious categories and add English glosses, but keep all seed entries unverified until a named human Nepali reviewer completes the checklist.

## 2026-12-12 — Browser smoke tests in CI
Use Playwright as a CI-only development tool. It is not a runtime dependency and is installed only in the workflow.

## 2026-12-12 — Implementation progress versus release readiness
Automated checks can confirm code behavior, not human language quality, accessibility conformance or Pages activation. Never claim v1.0 until release gates pass.