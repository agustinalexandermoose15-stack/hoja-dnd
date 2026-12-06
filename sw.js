/* Hoja D&D: guarda la página para abrirla sin internet. Siempre intenta bajar la versión nueva primero. */
const C='hoja-7b90ea1f';
const CORE=['./','./host.min.js?v=7b90ea1f','./login.html'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hoja-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(FONTS.test(r.url)){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
  if(u.origin!==location.origin)return;
  const nav=r.mode==='navigate';const key=nav?new Request(u.origin+u.pathname):r;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),r.mode==='navigate'?6000:15000);
      const res=await fetch(r,{signal:ctl.signal,cache:'no-cache'});clearTimeout(t);if(res.ok)c.put(key,res.clone());return res}
    catch(err){const m=(await c.match(key,{ignoreSearch:nav}))||(nav&&/\/$|index\.html$/.test(u.pathname)?await c.match('./'):null);if(m)return m;throw err}})())});
