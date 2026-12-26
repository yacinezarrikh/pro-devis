/* PRO DEVIS service worker — the app shell works with no network.
   Cross-origin calls (Gemini, Supabase) are never cached or intercepted. */
const VERSION='prodevis-v36';
const SHELL=['./','./index.html','./app.css?v=36','./app.js?v=36','./vendor.js?v=36','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',ev=>{
  ev.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',ev=>{
  ev.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',ev=>{
  const req=ev.request;
  if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin) return;
  if(url.pathname.indexOf('/rest/')>=0) return;
  const isDoc=req.mode==='navigate'||req.destination==='document';
  if(isDoc){
    ev.respondWith((async()=>{
      try{
        const r=await fetch(req);
        const c=await caches.open(VERSION); c.put('./index.html',r.clone());
        return r;
      }catch(e){
        const c=await caches.open(VERSION);
        return (await c.match('./index.html'))||new Response('Hors ligne',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
      }
    })());
    return;
  }
  ev.respondWith((async()=>{
    const c=await caches.open(VERSION);
    const hit=await c.match(req);   /* exact URL: a bumped ?v= must not be served from the previous cache */
    if(hit) return hit;
    try{ const r=await fetch(req); if(r&&r.ok) c.put(req,r.clone()); return r; }
    catch(e){ return new Response('',{status:503}); }
  })());
});
