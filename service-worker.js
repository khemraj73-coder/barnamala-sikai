// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
// Placeholder only; safe same-origin offline caching is Phase 8.
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));