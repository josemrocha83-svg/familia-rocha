const V="fr-v3",A=["./","index.html","manifest.json","icon192.png","icon.png","config.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>Promise.allSettled(A.map(u=>c.add(u)))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!="GET")return;
 if(!(u.origin==location.origin||u.hostname=="www.gstatic.com"&&u.pathname.includes("firebasejs")||u.hostname=="fonts.gstatic.com"||u.hostname=="fonts.googleapis.com"))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r)))});
