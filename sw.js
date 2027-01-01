const C='bank-v2',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bank-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Responde con la copia guardada y la actualiza por detrás para la próxima vez
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(key,r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net));
});
