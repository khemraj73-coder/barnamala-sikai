# Decisions

## 2026-12-12 — Vanilla JS, no build
Static ES modules meet requirements and reduce supply-chain risk.

## 2026-12-12 — MIT code, CC BY 4.0 content
MIT supports code reuse. CC BY 4.0 preserves creator attribution and provenance. Contributors must own or have permission to submit assets.

## 2026-12-12 — Verified content gate
Seed items remain false/null and child-visible filtering requires verified=true plus a named reviewer. Automation must never approve learning content.

## 2026-12-12 — Optional native speech only
Use the browser's installed Nepali speech voice if one exists. Never imply bundled recordings or send text to a remote speech service.

## 2026-12-12 — Character-based typing practice
Typing uses visible characters from reviewed target words. No physical keyboard layout or transliteration is asserted without a reviewed layout specification.

## 2026-12-12 — Same-origin offline cache
The service worker caches only app-owned same-origin files and never proxies, tracks or caches third-party content.

## 2026-12-12 — Font deferred
Noto Sans Devanagari OFL must come from an authoritative upstream distribution with exact version and licence. No remote font is loaded. Missing bundled font remains a release blocker.

## 2026-12-12 — Implementation complete, release pending
All ten software phase scopes have implementation and documentation. Human review and deployment/browser validation remain release blockers; no false v1.0 claim is made.