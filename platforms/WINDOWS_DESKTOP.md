# Windows desktop application

Barnamala Sikai now has a real Windows desktop packaging target, separate from the Edge shortcut/PWA installer.

## Installer

GitHub Actions builds a 64-bit NSIS setup executable named:

`Barnamala-Sikai-Setup-0.2.4-x64.exe`

The workflow is **Actions → Windows Desktop Installer → Run workflow**. Download the `Barnamala-Sikai-Windows-Installer` artifact from a successful run and open the EXE.

The installer supports a guided install directory, per-user installation, Desktop and Start Menu shortcuts, and an uninstall entry in Windows Apps. It does not require Microsoft Edge or a browser installation.

## Offline behavior

The HTML, CSS, JavaScript, reviewed starter content, and fonts are bundled inside the application. The Electron main process serves these files from the installed application over a loopback-only local HTTP server. The app does not need the public website or network to load its bundled learning content. External web links are opened in the system browser.

## Security and data

The renderer has Node integration disabled, context isolation and sandbox enabled, and web security enabled. The local server binds only to 127.0.0.1 and accepts only requests addressed to its expected host. External navigation is blocked inside the app window. The app stores learning progress in local browser storage on that Windows device.

## Requirements and limitations

- Windows 10/11, 64-bit.
- The setup executable is currently an unsigned development release. Windows SmartScreen may show an unknown-publisher warning. Do not bypass warnings unless the EXE was downloaded from this project's official GitHub Actions artifact/release.
- No code-signing certificate is embedded. A signed public release requires a purchased/managed Windows code-signing certificate and protected CI secrets.
- Build output is a GitHub Actions artifact retained for 30 days. It is not yet a Microsoft Store package.
