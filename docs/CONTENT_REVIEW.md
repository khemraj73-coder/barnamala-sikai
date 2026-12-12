# Nepali content review record

## Status — completed as reported by project owner

The project owner confirmed that linguistic review of the exact starter pack has been completed and requested that **Khemraj Bhattarai** be recorded as reviewer.

- Reviewer recorded: Khemraj Bhattarai
- Review date recorded: 2026-12-13
- Scope: 49 letters, 10 Devanagari digits and 30 starter words
- Data status: all 89 entries have `verified=true` and `reviewer="Khemraj Bhattarai"`.
- Review basis: project-owner confirmation. The repository records the owner's attestation and does not independently certify reviewer credentials.

## Review scope

The review covers the content fields in `content/ne/starter.json`: glyphs and entries, letter types, digit names and English glosses, word spellings, meanings, categories, and child-learning suitability.

The review worksheet is available at [CONTENT_REVIEW_FORM.md](./CONTENT_REVIEW_FORM.md).

## Validation

- `npm run validate:content` verifies pack structure, completed review metadata and consistent reviewer attribution for every entry.
- `npm test` checks that all 89 reviewed entries pass the child-visible content filter.
- The browser smoke test checks that the alphabet activity renders the approved entries.

## Remaining independent review

The Romanized keyboard layout and physical-key behavior still require a separate Nepali typist review. This is distinct from the learning-content review recorded above.

Review request: https://github.com/khemraj73-coder/barnamala-sikai/issues/1


## New reading pack — awaiting review

A separate draft pack was added at `content/ne/reading-drafts.json` with five short stories and five original rhymes. Every item is explicitly marked `verified: false` with no reviewer. It is not loaded by the child-facing app. Before integration, a human Nepali-language reviewer should check spelling, grammar, age suitability, comprehension questions and rhythm/read-aloud flow, then record review details. Drafts must not be counted as approved content.
