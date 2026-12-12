# Maintainer guide

## Summary
Privacy-first Nepali learning and games PWA. Vanilla JavaScript ES modules, HTML, CSS, SVG/Canvas; no framework/build; zero runtime dependencies; GitHub Pages target.

## Session protocol
Before work: read docs/PROGRESS.md and the current phase prompt. After work: update PROGRESS.md, CHANGELOG.md, DECISIONS.md. If CLAUDE.md and docs/PROGRESS.md exist, do not redo Step 0; read both and the first unfinished phase prompt, complete that phase only, stop and report.

## Branding
Branding is defined in src/meta.js. Never change it without being asked.

## Commands
`npm test`; `npm run validate:content`; `npm run check:licenses`; `python3 -m http.server 8000`.

## Conventions
ES modules, semantic HTML, CSS variables, accessible controls, large touch targets, small conventional commits. Source headers: SPDX MIT and Copyright (c) 2026 Khemraj Bhattarai.

## Child safety
No accounts, login, ads, analytics, tracking, third-party scripts/fonts, chat or sharing. No external links in child view. Runtime requests only app-owned files. Store minimal nickname/avatar/progress locally; add delete-all-data control in Phase 6.

## Content accuracy
Every learning item and layout mapping has verified boolean and reviewer. Unverified content never appears in release child views. Never guess. Audio placeholders must not imply recordings; TTS only optional if a Nepali voice exists.

## Licensing
Code MIT; original content/assets CC BY 4.0; third-party only MIT/BSD/Apache-2.0/ISC/OFL/CC0. Record provenance.
