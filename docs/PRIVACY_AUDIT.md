# Privacy and security audit

## Design guarantees
- No accounts, authentication, cloud profiles, analytics, ads, tracking or chat.
- Learning data is read from same-origin static JSON files.
- Nickname and progress are stored under the app's local storage namespace.
- The delete-all-data control clears only keys owned by this app.
- Service worker caches only same-origin app assets.
- No third-party scripts, fonts, images, APIs or speech services are used.
- Device-native speech is used only when a Nepali voice is already installed.

## Automated checks
Run npm run check. The security source scan flags external URLs, dynamic code execution and direct browser storage access outside the storage abstraction.

## Manual audit still required
Use browser developer tools to inspect all network requests during install, learning, printing and offline use. Confirm no data leaves the device. Review service-worker cache contents and local storage deletion on real devices. This source-level audit is not a formal penetration test or legal assessment.