const V='mis-0af32a481e',F=["./","at-home.html","games.html","icon.svg","index.html","site.css","site.js","station-1.html","station-2.html","station-3.html","station-4.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mis-')&&n!=='mis-fonts'&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
 e.respondWith(caches.match(r,{ignoreSearch:own}).then(m=>m||fetch(r).then(x=>{if(font&&(x.ok||x.type==='opaque')){const c=x.clone();e.waitUntil(caches.open('mis-fonts').then(k=>k.put(r,c)))}return x})))});
