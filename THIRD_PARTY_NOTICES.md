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
- Local implementation and tests are maintained separately under this repository's licence (MIT up to v0.5.0, KRB proprietary source-available from v0.6.0).

## Piper Chitwan Nepali speech clips (PWA build output)
- Voice: `ne_NP-chitwan-medium` from the Piper voice collection.
- Language: Nepali (`ne_NP`); one speaker; 22,050 Hz output.
- Model source: https://huggingface.co/rhasspy/piper-voices/tree/main/ne/ne_NP/chitwan/medium
- Voice dataset: https://github.com/OHF-Voice/voice-datasets — CC0, as documented in the voice model card.
- Voice licence status: CC0 is listed for `ne_NP-chitwan-medium` in Piper's commercial-use voice table. Verify the upstream model card when refreshing the model.
- Build process: `scripts/generate-audio.py` downloads the ONNX model and config, then generates one WAV clip for each verified starter item. The generated clips and `manifest.json` are deployment artifacts, not committed binary files.
- Piper TTS (`piper-tts==1.3.0`) is installed only in the GitHub Pages build job; the deployed app contains WAV clips, not the Piper runtime or ONNX model.
- The service worker precaches the manifest and all generated clips so they remain available offline after installation.

No third-party runtime JavaScript packages or illustrations are bundled. Playwright is installed only in CI for browser smoke testing and is not part of the deployed application.
