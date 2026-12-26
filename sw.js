const C='sharbl-v17',A=['./','index.html','manifest.json','icon-192-v5.png','icon-512-v5.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
self.onfetch=e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
if(/\.(png|json)$/.test(new URL(e.request.url).pathname)){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request)));return}
e.respondWith(fetch(e.request).then(r=>{let c=r.clone();caches.open(C).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))};
