# Native-speaker content review queue

**Release gate: all learning entries remain unverified and hidden from child-facing views.** No human native-speaker review has been completed.

## Machine-assisted cleanup completed (2026-12-12)
- Corrected the obvious category mismatches across the 30 starter words (family, home, nature, food, animals, sky, school, body and play).
- Added simple English glosses for parent/teacher review.
- Confirmed all 49 letter entries, 10 Devanagari digit glyphs and 30 words remain verified=false and reviewer=null.
- Added explicit review metadata in the seed pack; this is not a human approval.

## Human review still required
- [ ] Confirm vowel inventory and teaching order, including whether the chosen teaching sequence suits Nepali primary education.
- [ ] Confirm consonant inventory and teaching order, including conjuncts क्ष, त्र and ज्ञ.
- [ ] Confirm digit glyphs, number names and counting sequence.
- [ ] Review all 30 starter word spellings, meanings, categories and child suitability.
- [ ] Confirm regional variants, register and orthographic choices.
- [ ] Confirm audio placeholder wording and future pronunciations.
- [ ] Add the real reviewer's name, date and notes only after they have reviewed the exact content.

Machine-readable seed: content/ne/starter.json. Do not set verified=true or invent a reviewer name. The maintainer's approval to implement the project is not a substitute for a native speaker's linguistic review.
