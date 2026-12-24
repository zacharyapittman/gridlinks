// Keep this file unchanged between releases: updates are installed only from the in-app button.
const C='gridlinks',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('links-')).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).searchParams.has('fresh'))return;
e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
