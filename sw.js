// 저장해 둔 화면을 먼저 열고, 인터넷이 되면 새 버전을 받아 둡니다.
const C='hunhwa-app-1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hunhwa-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r,{ignoreSearch:r.mode==='navigate'});const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
