const CACHE='lernplan-flat-v1';
const ASSETS=['./lernplan.html','./lernplan-manifest.json','./lern-icon-180.png','./lern-icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS).catch(()=>{})));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{
    const c=resp.clone();caches.open(CACHE).then(cc=>cc.put(e.request,c)).catch(()=>{});return resp;
  }).catch(()=>caches.match('./lernplan.html'))));
});
