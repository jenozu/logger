const CACHE='worklog-t00-03-v7';const FILES=['./','./index.html','./style.css','./app.js','./model.js','./db.js','./manifest.webmanifest','./icon.svg','./assets/marindustrial-logo.png','./fonts/archivo-latin-wdth-normal.woff2','./fonts/archivo-latin-ext-wdth-normal.woff2'];
// cache:'reload' bypasses the HTTP cache so an update never precaches a stale file. Only shell caches are touched; IndexedDB is not.
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('worklog-t00-03-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(hit=>hit||fetch(e.request)));});
