# Native-speaker content review queue

**Release gate: all learning entries remain unverified and hidden from child-facing views.** No human native-speaker review has been completed.

## Maintainer authorization — 2026-12-13
The project owner authorized proceeding with the content-review workflow. This authorization is recorded as maintainer approval to continue development only; it is **not** a linguistic review and does not approve individual learning entries. All 49 letters, 10 digits and 30 words remain `verified=false` with `reviewer=null` until a real Nepali-language reviewer checks the exact entries and completes the declaration in `docs/CONTENT_REVIEW_FORM.md`.

## Machine-assisted cleanup completed (2026-12-12)
- Corrected obvious category mismatches across the 30 starter words and added simple English glosses.
- Added Nepali number names and English glosses for all 10 digits.
- Confirmed all 49 letter entries, 10 digits and 30 words remain verified=false and reviewer=null.
- Added review metadata to the seed pack; this is not human approval.

## Human review still required
- [ ] Confirm vowel inventory and teaching order.
- [ ] Confirm consonant inventory and teaching order, including conjuncts क्ष, त्र and ज्ञ.
- [ ] Confirm digit glyphs, number names and counting sequence.
- [ ] Review all 30 starter word spellings, meanings, categories and child suitability.
- [ ] Confirm regional variants, register and orthographic choices.
- [ ] Confirm audio placeholder wording and future pronunciations.
- [ ] Add the actual reviewer's name/date only after the exact content has been reviewed.

Item-by-item reviewer worksheet: docs/CONTENT_REVIEW_FORM.md

Review request: https://github.com/khemraj73-coder/barnamala-sikai/issues/1

Machine-readable seed: content/ne/starter.json. Do not set verified=true or invent a reviewer name. Maintainer approval to implement is not a substitute for linguistic review by a real person.