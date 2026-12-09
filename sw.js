self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open('lpl').then(k=>k.put(r,c)).catch(()=>{});return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
