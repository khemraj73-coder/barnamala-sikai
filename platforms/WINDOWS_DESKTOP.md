# Windows desktop application

Barnamala Sikai has a real Windows desktop packaging target, separate from the
Edge shortcut/PWA installer.

## Installer

GitHub Actions builds a 64-bit NSIS setup executable named:

`Barnamala-Sikai-Setup-<version>-x64.exe` (for example `Barnamala-Sikai-Setup-0.3.0-x64.exe`)

The workflow is **Actions → Windows Desktop Installer → Run workflow**. Download
the `Barnamala-Sikai-Windows-Installer` artifact from a successful run and open
the EXE.

The installer supports a guided install directory, per-user installation,
Desktop and Start Menu shortcuts (labelled वर्णमाला सिकाइ), and an uninstall
entry in Windows Apps. It does not require Microsoft Edge or a browser
installation. The setup carries the project icon on the installer, the
installed executable and the app window.

Build locally with `npm install && npm run desktop:dist`; the packaging
configuration lives in `electron-builder.yml`.

## Offline behavior

The HTML, CSS, JavaScript, reviewed starter content, the bundled Noto Sans
Devanagari font and all 89 generated Nepali audio clips are packaged inside
the application. The Electron main process serves these files from the
installed application over a loopback-only local HTTP server bound to a free
`127.0.0.1` port, so a port conflict or a second launch can never block
startup: a second launch simply focuses the open window (single-instance
lock). The app does not need the public website or any network connection to
load its bundled learning content. External web links are opened in the system
browser.

## Security and data

- The renderer runs with Node integration disabled, context isolation and
  sandbox enabled, and web security enabled.
- The local server binds only to `127.0.0.1`, accepts only requests addressed
  to its own host and port, resolves paths strictly inside the application
  folder, and answers GET/HEAD only.
- Every response carries a Content-Security-Policy that allows only same-origin
  resources, plus `X-Content-Type-Options: nosniff`, `Referrer-Policy:
  no-referrer` and a `Permissions-Policy` that disables camera, microphone,
  geolocation and display capture. `index.html` and `privacy.html` carry the
  same CSP as a meta tag, so the hosted PWA is protected too.
- External navigation is blocked inside the app window.
- The app stores learning progress in local browser storage on that Windows
  device only.

## Requirements and limitations

- Windows 10/11, 64-bit.
- The setup executable is currently an unsigned development release. Windows
  SmartScreen may show an unknown-publisher warning. Do not bypass warnings
  unless the EXE was downloaded from this project's official GitHub Actions
  artifact/release.
- No code-signing certificate is embedded. A signed public release requires a
  purchased/managed Windows code-signing certificate and protected CI secrets.
- Build output is a GitHub Actions artifact retained for 30 days. It is not
  yet a Microsoft Store package.
