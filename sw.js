const C='ufe-12150910';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['offline.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok&&r.mode==='navigate'){const cp=res.clone();caches.open(C).then(c=>c.put(r.url.split('?')[0],cp))}return res}).catch(()=>caches.match(r.url.split('?')[0]).then(m=>m||(r.mode==='navigate'?caches.match('offline.html'):Response.error()))))});
