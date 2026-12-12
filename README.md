# Barnamala Sikai / वर्णमाला सिकाइ

Created and maintained by **Khemraj Bhattarai** — Khemraj73@gmail.com.

A joyful, Nepali-first and privacy-focused learning PWA for children. It is built with vanilla JavaScript and static files, with no runtime dependencies or build step.

## Current status

The core experience across all ten phases is in place: alphabet and number cards, word activities, quiz and memory game, tracing, MPP/LTK Romanized keyboard base and Shift practice, four progressive typing lessons, local progress, parent area, printable worksheets, offline caching and community documentation. Traditional keyboard layout, expanded human-reviewed vocabulary, manual device audits and platform-store release checks remain open tasks.

**Content review:** the project owner confirmed that the 49 letters, 10 digits and 30 starter words were reviewed and authorized recording Khemraj Bhattarai as reviewer on 2026-12-13. This records the owner's attestation; it is not an independent linguistic certification. Additional content must remain in draft until a human reviewer checks it.

## Run locally

Use Python's static server from the repository root:

    python3 -m http.server 8000

Then open http://localhost:8000. A local HTTP server is required for module imports and service-worker testing.

## Checks

    npm run check

Local checks cover Node tests, content schema, dependency/licence policy and a static privacy/security scan. GitHub Actions also installs Playwright temporarily and runs Chromium smoke tests.

## Privacy and safety

No accounts, ads, analytics, tracking, chat, cloud profiles or third-party runtime requests. Progress, nickname and typing lesson completion are stored locally in the browser. A parent/teacher should supervise young children. Educational aid is provided as-is and does not replace a teacher.

## Typography and typing

Noto Sans Devanagari 2.007 is bundled locally under SIL OFL 1.1. The Nepali Romanized keyboard preview reimplements the MPP/LTK Keyman 1.0.0 base and Shift layers; four progressive practice lessons are included. See docs/KEYBOARD_LAYOUTS.md and THIRD_PARTY_NOTICES.md. Independent typist review remains required.

## Licensing

Application code: MIT. Original educational content and original assets: CC BY 4.0. Third-party assets require provenance and compatible licensing; see THIRD_PARTY_NOTICES.md and docs/LEGAL_AND_COMPLIANCE.md.

## Contributing

See CONTRIBUTING.md, docs/CONTENT_REVIEW.md, the item-by-item docs/CONTENT_REVIEW_FORM.md and the issue templates. Never mark newly added content verified unless a named human reviewer has actually reviewed it. To publish, follow docs/PAGES_SETUP.md and enable GitHub Pages with GitHub Actions in repository settings.