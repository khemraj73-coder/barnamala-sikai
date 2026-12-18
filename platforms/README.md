# Desktop and Android installation

Barnamala Sikai ships as three installable forms of the same offline app:

| Target | Form | Built by |
| --- | --- | --- |
| Windows 10/11 (full) | Electron NSIS setup EXE with bundled Chromium | **Windows Desktop Installer** workflow |
| Windows 10/11 (light) | PowerShell shortcuts that open the hosted PWA in Edge app mode | manual script in this folder |
| Android 7.0+ | Self-contained APK with the whole PWA bundled inside | **Android APK** workflow |

## Windows 10/11 — full installer (recommended)

GitHub Actions builds a 64-bit NSIS setup executable named
`Barnamala-Sikai-Setup-<version>-x64.exe`. Run **Actions → Windows Desktop
Installer → Run workflow** and download the `Barnamala-Sikai-Windows-Installer`
artifact. The setup includes the app and its Chromium runtime; Microsoft Edge is
not required. See [WINDOWS_DESKTOP.md](WINDOWS_DESKTOP.md).

## Windows 10/11 — Edge shortcut installer (lightweight)

The PowerShell installer creates Start Menu and Desktop shortcuts that launch
the hosted PWA in Microsoft Edge app mode. It does not install a separate
browser engine or bundle Edge. For the browser-managed PWA installation, open
the site in Edge and choose **Settings and more → Apps → Install this site as an
app**.

1. Download this repository or the Windows installer script.
2. Open PowerShell in the extracted folder.
3. Run: `powershell -ExecutionPolicy Bypass -File .\platforms\windows\Install-BarnamalaSikai.ps1`
4. Open the shortcut once while online. The service worker then caches the app shell and learning pack for offline use.
5. To create shortcuts for every Windows account, run PowerShell as Administrator and add `-AllUsers` to the PowerShell script.
6. To remove the shortcuts later, run `Uninstall-BarnamalaSikai.bat`. This does not erase browser data or offline cache.

## Android — self-contained APK

The Android project is a small WebView shell that bundles the complete PWA
inside the APK: HTML, service worker, JavaScript, reviewed content, the Noto
Sans Devanagari font and all 89 generated Nepali audio clips. The app serves
them from a local HTTPS origin (`https://appassets.androidplatform.net`) and
refuses every other request, so it works fully offline from the first launch
and no data ever leaves the device. See [ANDROID.md](ANDROID.md) for build,
signing and release details.

The **Android APK** GitHub Actions workflow builds on pushes that touch
`platforms/android/**` (or `package.json`) and uploads:

- `barnamala-sikai-android-debug-apk` — debug APK for testing.
- `barnamala-sikai-android-release-apk` — release APK, signed when the
  `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and
  `ANDROID_KEY_PASSWORD` repository secrets are configured, otherwise unsigned.

## Important limitations

These are production packaging targets, not a claim that Windows or Android has
passed real-device QA. The Edge shortcut installer depends on Microsoft Edge
being installed. Validate offline behavior, accessibility and child-safety on
actual target devices before public release.
