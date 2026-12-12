// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
const CACHE="barnamala-sikai-v4";
const CORE=["./","./index.html","./manifest.webmanifest","./src/main.js","./src/meta.js","./src/core/content.js","./src/core/storage.js","./src/i18n/index.js","./src/i18n/locales/ne.js","./src/i18n/locales/en.js","./src/ui/theme.js","./src/ui/styles.css","./content/ne/starter.json","./src/assets/svg/icon.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>req.mode==="navigate"?caches.match("./index.html"):Response.error())));});