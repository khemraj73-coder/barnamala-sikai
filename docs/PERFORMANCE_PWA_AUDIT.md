# Barnamala Sikai — PWA Performance & Memory Plan

**Status:** Static source audit completed; profiling and implementation pending.  
**Branch:** `perf/pwa-rendering-memory-audit`  
**Architecture:** Vanilla JavaScript ES modules, static PWA assets, service worker and local browser storage.

## 1. Preserve the lightweight architecture

Keep the dependency-free, offline-first PWA. Do not introduce React, a large component framework, remote fonts, analytics or runtime API calls just to improve appearance. The existing locally bundled Noto Sans Devanagari font and static module structure are appropriate for a child-focused learning app.

## 2. Source-audit findings

- The app is built from vanilla ES modules and has no runtime framework dependency or build step.
- A locally bundled variable Noto Sans Devanagari font is used with `font-display: swap`; preserve offline availability and test layout shift while the font loads.
- Progress is stored locally through a small prefixed localStorage wrapper; storage failures are caught. Preserve graceful fallback behavior.
- The main HTML already uses semantic landmarks, a skip link, labelled language/theme controls and a live activity region.
- The interface has multiple learning modules, parent reporting, typing and tracing; avoid eagerly creating every module's full content if profiling shows large DOM or startup cost.
- The service worker and offline assets are core product behavior. Any cache changes must preserve reliable offline startup and version updates.

## 3. Performance and memory rules

1. Keep the first screen small and usable before nonessential learning modules are opened.
2. Build large card collections only for the active module; release or reuse inactive module DOM where safe.
3. Avoid repeated full-list DOM creation on every progress update; update only the affected progress/status elements.
4. Lazy-load noncritical images/audio and keep assets local; use appropriately sized graphics and SVG/CSS for simple illustrations.
5. Keep audio playback single-instance and stop/release speech/audio resources when leaving a lesson.
6. Avoid continuous animation, large blur/shadow layers and expensive effects on low-end phones.
7. Respect reduced-motion, high-contrast and theme settings already offered.
8. Keep localStorage payloads bounded and versioned; handle quota and parse errors without losing the learning session.
9. Keep service-worker caches versioned, limited to required assets and safely cleaned up on activation.
10. Do not add background polling, telemetry, remote fonts or analytics.

## 4. Measurement plan

Test on a lower-end Android phone and a desktop browser using the same build:

- Cold first load and repeat load with the service worker installed.
- Offline launch after a fresh install and after an app update.
- Memory after opening alphabet, numbers, words, games, tracing, typing and parent dashboard in sequence.
- DOM node count and long tasks during module switching, quiz rounds and typing.
- Audio startup, repeated play/stop and speech synthesis cleanup.
- Layout shift during local Devanagari font load.
- localStorage read/write duration and behavior near storage quota.

Record device, browser, OS, viewport, cache state and test steps. Lighthouse scores alone do not replace real low-end device and offline testing.

## 5. Proposed acceptance gates

These are goals, not current measured results:

- No loss of offline startup or learning content after an update.
- No steadily growing DOM or memory after repeated module switching.
- No audio continuing unexpectedly after leaving a lesson.
- No visible layout break while the local font loads.
- Child-facing flows remain usable at 320px, 360px and 390px widths.
- Keyboard focus, contrast, reduced-motion and screen-reader labels remain intact.
- No new runtime network requests or third-party tracking.

## 6. Safe implementation sequence

1. Capture cold/warm load, low-end device memory and offline behavior baselines.
2. Profile startup module work, card DOM creation, typing and tracing.
3. Optimize only measured hot paths; preserve lesson ordering, scoring and local progress.
4. Verify service-worker update/cache behavior and offline audio/font assets.
5. Run `npm run check` and Playwright Chromium smoke tests; add regression coverage for any changed behavior.
6. Re-test on actual mobile devices before reporting a performance improvement.

## 7. Non-goals

- No framework migration or desktop wrapper rewrite.
- No removal of learning modules, audio, tracing, parent dashboard or offline support.
- No external analytics, cloud profiles or third-party runtime dependencies.
- No unsupported claim of improved speed or lower RAM without recorded measurements.
