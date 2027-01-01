# Barnamala Sikai / वर्णमाला सिकाइ

Created and maintained by **Khemraj Bhattarai** — Khemraj73@gmail.com.

A joyful, Nepali-first and privacy-focused learning PWA for children. It is built with vanilla JavaScript and static files, with no runtime dependencies or build step.

## Current status

The child learning experience now includes alphabet, number and word cards; tracing; Nepali typing; speech playback (89 bundled offline Nepali audio clips, with system speech as fallback); four progressive quiz levels; local game scores, streaks and stars; and a caregiver dashboard with a daily goal, seven-day report, topic totals and print support. Four new matra, word-building and sentence lesson outlines are kept out of the child-facing app until human review. Manual device audits and platform-store release checks remain open tasks.

## Installable apps

Every GitHub Release (from v0.4.0) carries ready-to-install files built by the **Release apps** workflow — download them from the [Releases page](https://github.com/khemraj73-coder/barnamala-sikai/releases):

| Platform | File | Status |
|---|---|---|
| Web (any browser) | https://khemraj73-coder.github.io/barnamala-sikai/ · `*-web.zip` | Full, installable PWA, offline after first visit |
| Windows 10/11 | `Barnamala-Sikai-Setup-*-x64.exe` | Full (unsigned: SmartScreen may warn) |
| macOS 11+ (Intel & Apple silicon) | `*-mac-x64.dmg`, `*-mac-arm64.dmg` | Full app, unsigned: right-click → Open the first time |
| Linux | `*-linux-x86_64.AppImage`, `*-linux-amd64.deb` | Full |
| Android 7.0+ | `*-android.apk` | Full, offline from first launch |
| iOS / iPadOS | Add to Home Screen from Safari (PWA) | Partial — native unsigned IPA is the next step |

Details for individual packages:

- **Windows 10/11 (full):** Electron/NSIS installer built by the Windows Desktop Installer workflow — app plus Chromium runtime, custom icon, single-instance loopback server, no Edge required. See [platforms/WINDOWS_DESKTOP.md](platforms/WINDOWS_DESKTOP.md).
- **Windows 10/11 (light):** PowerShell shortcuts that open the hosted PWA in Edge app mode — [platforms/windows](platforms/windows).
- **Android 7.0+:** self-contained APK that bundles the entire PWA (including all offline audio) and serves it from a local HTTPS origin with all other network requests refused — fully offline from first launch. See [platforms/ANDROID.md](platforms/ANDROID.md).

The APK and the EXE read their version from `package.json`; the web app shows the same version from `src/meta.js`.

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

Application code: KRB source-available proprietary licence (Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.; versions 0.5.0 and earlier stay under MIT). Original educational content and original assets: CC BY 4.0. Third-party assets require provenance and compatible licensing; see THIRD_PARTY_NOTICES.md and docs/LEGAL_AND_COMPLIANCE.md.

## Contributing

See CONTRIBUTING.md, docs/CONTENT_REVIEW.md, the item-by-item docs/CONTENT_REVIEW_FORM.md and the issue templates. Never mark newly added content verified unless a named human reviewer has actually reviewed it. To publish, follow docs/PAGES_SETUP.md and enable GitHub Pages with GitHub Actions in repository settings.
## Parent progress reports and learning levels

Progress is stored only on the device. The parent area (protected by a simple adult check) shows practice totals, activity by topic, a seven-day chart, a configurable daily goal and a printable report. Quiz levels unlock progressively as correct answers are earned. The deployed PWA includes 89 pre-generated Nepali audio clips and caches them for offline playback after the service worker finishes installing. The voice is synthetic (Piper Chitwan), not a human recording; pronunciation should still be checked on the target device. System speech synthesis is used only as a fallback. The Windows desktop installer and the Android APK both generate and package the same 89 clips at build time.

## Windows desktop installer

The standalone Windows x64 Electron/NSIS installer (with the project icon) is built by the **Windows Desktop Installer** GitHub Actions workflow. Run it from the Actions tab and download the `Barnamala-Sikai-Windows-Installer` artifact from a successful run. The setup includes the app and its Chromium runtime; it does not require Edge. See [Windows desktop installation notes](platforms/WINDOWS_DESKTOP.md). The current setup is unsigned and may show a Windows SmartScreen unknown-publisher warning.


## Khemraj Bhattarai · KRB — Developer • Builder • Innovator
AI-powered software builder passionate about creating innovative applications, smart solutions, and open-source projects.
🚀 Dream • Code • Build • Share. · Turning Ideas into Digital Reality.
Khemraj73@gmail.com · GitHub @Khemraj73-coder

## Downloads and updates
Each [Release](https://github.com/khemraj73-coder/barnamala-sikai/releases/latest) carries direct installers (Windows .exe, macOS .dmg, Linux .AppImage/.deb, Android .apk, unsigned iOS .ipa) and `SHA256SUMS.txt`. Web: https://khemraj73-coder.github.io/barnamala-sikai/ . The app can optionally check the public Releases API for a newer version (no account, no personal data; silent when offline) and shows an update popup with "Update now", "Later" and "Skip this version".
