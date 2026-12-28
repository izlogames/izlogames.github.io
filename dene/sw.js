/* internetsiz açılış: kayıtlı sürüm hemen gelir, yenisi arkada iner, sonraki açılışta görünür */
const AD='kostebek-012dd9c7f6',D=['./','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>Promise.all(D.map(u=>fetch(u+'?v=012dd9c7f6',{cache:'reload'}).then(r=>{if(!r.ok)throw Error(u);return c.put(u,r)})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('kostebek-')&&k!==AD).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const a=r.mode==='navigate'?'./':r;e.respondWith(caches.open(AD).then(c=>c.match(a,{ignoreSearch:true}).then(v=>v||fetch(r))))});
