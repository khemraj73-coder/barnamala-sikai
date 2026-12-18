# Audio assets

The deployed PWA and the native installers bundle 89 generated Nepali learning
clips (49 letters, 10 digits, 30 starter words). They are synthesised by
`scripts/generate-audio.py` with the Piper **Chitwan Nepali** voice
(`ne_NP-chitwan-medium`, CC0) during CI builds and are never hand-edited.

The voice is synthetic, not a human recording: pronunciation must still be
checked on the target device by a native speaker. System speech synthesis is
used only as a fallback when a bundled clip cannot play. Future human
recordings must be CC0 contributor recordings with consent and documented
provenance; never imply a human recording exists.
