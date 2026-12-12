# Third-party notices

## Noto Sans Devanagari
- Font: Noto Sans Devanagari variable font, version 2.007.
- Source: Google Fonts, `ofl/notosansdevanagari`.
- Licence: SIL Open Font License 1.1; complete licence is bundled at `src/assets/fonts/OFL.txt`.
- The font is served locally and precached by the service worker. No remote font request is made.

## MPP / LTK Nepali Unicode Romanized keyboard mapping
- Upstream keyboard: Nepali MPP Romanized, version 1.0.0.
- Authors: Language Technology Kendra / Madan Puraskar Pustakalaya.
- Source: https://github.com/keymanapp/keyboards/tree/master/release/n/nepali_mpp_romanized
- Source mapping file: `source/nepali_mpp_romanized.kmn`.
- Upstream licence: MIT, as stated by the Keyman keyboard project.
- The application reimplements the published key-to-character mapping; it does not bundle upstream executable or keyboard source files.
- Local implementation and tests are maintained separately under this repository's MIT licence.

No other third-party runtime packages, illustrations, or audio recordings are bundled. Playwright is installed only in CI for browser smoke testing and is not part of the deployed application.
