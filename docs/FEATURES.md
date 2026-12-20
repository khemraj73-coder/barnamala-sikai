# Feature inventory

Implemented in the current 0.x app:

- App shell: Nepali-first interface with Nepali/English switching, four themes (kids, calm, dark, contrast), local settings and an adult-gated parent area.
- Learning: alphabet (49 letters), numbers (10) and 30 starter words as flash cards; live search and category filters; tracing canvas and character-based word building.
- Speech and audio: bundled offline Nepali clips for every learning item (89 generated at build time), with device speech synthesis as fallback.
- Games: multiple-choice quiz with four progressive levels, memory matching, and locally stored scores, streaks and stars.
- Typing: MPP/LTK Romanized QWERTY base and Shift layers, digits, punctuation, physical-key input, on-screen keyboard and four progressive lessons.
- Progress: namespaced local storage, session history, weekly and topic totals, learning streak, daily goal, seven-day parent report, printable report and worksheets.
- Offline/PWA: same-origin service-worker cache, web manifest, privacy page and same-origin Content-Security-Policy.
- Platforms: Electron/NSIS Windows installer, Edge app-mode shortcuts and a self-contained offline Android APK.
- Verification: Node unit tests, content validation, licence policy, static security scan and Chromium Playwright smoke tests in CI.

Planned or gated:

- Traditional Unicode layout, phonetic/word transliteration and falling/timed game modes; community content packs.
- Independent Nepali typist review, real-device audits (iOS, Android, Windows, screen readers, print) and human child-safety, privacy and legal review before v1.0.
- Four draft matra, word-building and sentence lessons plus five stories and five rhymes stay out of the child-facing app until a human reviewer approves them.
