# Desktop and Android installation

## Windows 10/11

The PowerShell installer creates Start Menu and Desktop shortcuts that launch the hosted PWA in Microsoft Edge app mode. It does not install a separate browser engine or bundle Edge. For the browser-managed PWA installation, open the site in Edge and choose **Settings and more → Apps → Install this site as an app**.

1. Download this repository or the Windows installer script.
2. Open PowerShell in the extracted folder.
3. Run: `powershell -ExecutionPolicy Bypass -File .\platforms\windows\Install-BarnamalaSikai.ps1`
4. Open the shortcut once while online. The service worker then caches the app shell and learning pack for offline use.
5. To create shortcuts for every Windows account, run PowerShell as Administrator and add `-AllUsers` to the PowerShell script.\n6. To remove the shortcuts later, run `Uninstall-BarnamalaSikai.bat`. This does not erase browser data or offline cache.

## Android

The Android Studio project is a small, restricted WebView wrapper around the official HTTPS PWA. It allows JavaScript and local browser storage required by the learning app, blocks cleartext traffic and local file access, and sends off-site links to the external browser. The PWA service worker provides offline caching after the first successful online load.

A GitHub Actions workflow builds a **debug APK** on pushes that touch `platforms/android/**`, and uploads it as the `barnamala-sikai-android-debug-apk` workflow artifact. Debug APKs are for testing, not Play Store distribution. A production release requires a protected signing key, release signing configuration, privacy/data-safety review, device testing and Play Console preparation. No signing key is stored in this repository.

## Important limitations

These are first installable packaging foundations, not a claim that Windows or Android has passed real-device QA. The Windows script depends on Microsoft Edge being installed. The Android wrapper needs an initial network connection to load the PWA; previously cached resources may then work offline. Validate offline behavior on actual target devices before public release.
