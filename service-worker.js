// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
const CACHE="barnamala-sikai-v26";
const CORE=["./","./index.html","./privacy.html","./manifest.webmanifest","./src/main.js","./src/typing/romanized.js","./src/typing/lessons.js","./src/meta.js","./src/core/content.js","./src/core/storage.js","./src/core/progress.js","./src/i18n/index.js","./src/i18n/locales/ne.js","./src/i18n/locales/en.js","./src/ui/theme.js","./src/ui/tilt.js","./src/core/daily.js","./src/core/update.js","./src/ui/updater.js","./src/ui/about.js","./src/ui/styles.css","./content/ne/starter.json","./src/assets/svg/icon.svg","./src/assets/icons/icon-192.png","./src/assets/icons/icon-512.png","./src/assets/icons/icon-maskable-192.png","./src/assets/icons/icon-maskable-512.png","./src/assets/icons/favicon-32.png","./src/assets/icons/apple-touch-icon.png","./src/assets/fonts/NotoSansDevanagari[wdth,wght].ttf"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(CORE.map(async path=>{
  const request=new Request(path,{cache:"reload"});
  const response=await fetch(request);
  if(!response.ok)throw new Error("Precache failed: "+path);
  await cache.put(path,response);
 }));
 try{
  const manifestResponse=await fetch("./src/assets/audio/manifest.json",{cache:"reload"});
  if(manifestResponse.ok){
   await cache.put("./src/assets/audio/manifest.json",manifestResponse.clone());
   const manifest=await manifestResponse.json();
   await Promise.all(Object.values(manifest.files||{}).map(async path=>{
    const response=await fetch(path);
    if(response.ok)await cache.put(path,response);
   }));
  }
 }catch(error){console.warn("Bundled audio precache skipped:",error);}
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy));}return response;}).catch(()=>req.mode==="navigate"?caches.match("./index.html"):Response.error())));});