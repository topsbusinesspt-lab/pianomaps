// Pianomaps service worker: makes the site installable and always loads the newest version of the site files.
const V="pianomaps-v3";
const SHELL=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// own files: always ask the network for the newest copy (skips the browser cache), keep a copy for offline use.
// Maps, Supabase, photos and music are never touched here.
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:"no-store"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r.url,cp))}return res})
    .catch(()=>caches.match(r.url).then(m=>m||caches.match("index.html"))));
});
