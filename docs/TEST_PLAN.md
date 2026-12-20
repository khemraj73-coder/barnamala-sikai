# Test plan

## Automated checks

Run `npm run check` (`npm test && npm run validate:content && npm run check:licenses && npm run check:security`):

- `npm test` — Node built-in test runner: content schema and review gate, i18n packs, namespaced local storage, progress/session history, game levels and statistics, draft reading and lesson gating, typing mappings and lesson progression.
- `npm run validate:content` — reviewed content pack structure, reviewer policy and item counts.
- `npm run check:licenses` — zero runtime dependencies; approved build tools and the bundled Noto Sans Devanagari OFL font.
- `npm run check:security` — static scan for external URLs, dynamic code execution and direct browser storage access outside the storage abstraction.
- CI also runs `node --check src/main.js`.

## Browser smoke tests

`npm run test:browser` (Playwright Chromium; CI installs Playwright and Chromium only for this job) covers app readiness, language/theme controls, typing conversion and lessons, module navigation, live search, Continue resume, progressive quiz levels, the parent weekly report, speech/audio fallback, bundled-audio preference, the CSP meta tags on both pages, and no third-party requests or page errors.

## Manual audits still required

Keyboard-only and screen-reader use, touch and portrait/landscape layouts, reduced motion, print output, offline install/update, real iOS/Android/Windows devices, low-end performance, and a browser network panel confirming zero external requests.
