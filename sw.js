const CACHE='secours-v1',F=['secours.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{
  if(r.ok&&F.some(f=>e.request.url.endsWith('/'+f))){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k));}
  return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
