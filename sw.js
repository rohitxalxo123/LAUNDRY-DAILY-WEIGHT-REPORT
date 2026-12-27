const CACHE='laundry-report-v1';
const FILES=['./','index.html','parser.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(
  k.filter(n=>n.startsWith('laundry-report-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// network first, so updates show; cache is used when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})))});
