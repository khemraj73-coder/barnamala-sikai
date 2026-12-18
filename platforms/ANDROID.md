# Android application

Barnamala Sikai ships on Android as a self-contained WebView app: the entire
PWA is packaged inside the APK and served from a local HTTPS origin, so the
app works with no network at all after installation.

## How it works

- `platforms/android/app/build.gradle` copies `index.html`, `privacy.html`,
  `manifest.webmanifest`, `service-worker.js`, `src/**` and `content/**` from
  the repository root into `src/main/assets` before every build. The generated
  offline audio (`src/assets/audio/`, produced by `scripts/generate-audio.py`)
  is included automatically.
- `MainActivity` serves those assets for `https://appassets.androidplatform.net`
  through `shouldInterceptRequest`. That origin is a real secure context, so
  ES modules, `fetch()`, `localStorage`, the Web App manifest and the service
  worker behave exactly as they do on the hosted site.
- Every request to any other host or scheme is refused with 403 inside the
  WebView, and off-site `https` links open in the system browser instead of the
  child-facing window. Cleartext (`http`) traffic is blocked by both the
  network security setting and the request filter.
- The version name and version code are read from the repository `package.json`,
  so the APK can never drift from the PWA or the Windows installer.

## Building locally

Requirements: JDK 17, Android SDK 35, Gradle 8.9 (or use the committed
Gradle wrapper: `./gradlew assembleDebug` from `platforms/android`), and
Python 3.11 with `piper-tts==1.3.0` plus `espeak-ng` if you want the bundled
audio clips:

    python scripts/generate-audio.py
    cd platforms/android && ./gradlew assembleDebug

Outputs land in `app/build/outputs/apk/`.

## Release signing

The release build signs itself when these environment variables point at a
keystore; otherwise it produces `app-release-unsigned.apk`:

| Variable | Meaning |
| --- | --- |
| `ANDROID_KEYSTORE_FILE` | Path to the `.keystore` / `.jks` file |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | Key alias |
| `ANDROID_KEY_PASSWORD` | Key password |

The CI workflow stores the keystore as the base64 repository secret
`ANDROID_KEYSTORE_B64` together with the three password secrets. No key or
password is stored in this repository. To create a first keystore:

    keytool -genkeypair -v -keystore barnamala-release.keystore \
        -alias barnamala -keyalg RSA -keysize 2048 -validity 10000

Then base64-encode it for the secret:

    base64 -w0 barnamala-release.keystore

## GitHub Actions

Workflow: `.github/workflows/android-apk.yml`.

1. Generates the 89 verified offline Nepali audio clips with Piper (Chitwan
   Nepali voice, CC0).
2. Builds `assembleDebug` and `assembleRelease` with Gradle 8.9 / AGP 8.7.3 /
   JDK 17.
3. Verifies the debug APK really contains the offline package: `index.html`,
   the app module, the reviewed content pack and all 89 audio clips referenced
   by the manifest.
4. Uploads `barnamala-sikai-android-debug-apk` and
   `barnamala-sikai-android-release-apk` (signed when secrets exist).

Release signing, Play Console upload and Play Store data-safety review remain
gated on protected signing credentials and manual QA; the workflow is written
so a missing keystore degrades to an unsigned release build instead of a
failed run.

## Security and privacy posture

- `android:allowBackup="false"` — no cloud backup of child progress.
- `android:usesCleartextTraffic="false"` — no unencrypted traffic.
- JavaScript and DOM storage are enabled because the learning app requires
  them; file and content access are disabled.
- The renderer is restart-safe: if the WebView renderer process dies, the
  activity rebuilds itself instead of showing a blank window.
- The APK requests only `INTERNET` (needed by the WebView renderer); the
  request filter guarantees nothing is actually sent.
