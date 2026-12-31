const C='ufe-pages-2',A='ufe-assets-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['offline.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
// files in assets/ have a fingerprint in their name, so a saved copy is always the right one
if(u.pathname.includes('/assets/')){e.respondWith(caches.open(A).then(c=>c.match(r.url).then(m=>m||fetch(r).then(res=>{if(res.status===200)c.put(r.url,res.clone());return res}))));return}
e.respondWith(fetch(r).then(res=>{if(res.ok&&r.mode==='navigate'){const cp=res.clone();caches.open(C).then(c=>c.put(r.url.split('?')[0],cp))}return res}).catch(()=>caches.match(r.url.split('?')[0]).then(m=>m||(r.mode==='navigate'?caches.match('offline.html'):Response.error()))))});
