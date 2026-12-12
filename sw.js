/* Mesa 5e: abre al instante con lo guardado en el equipo y busca la versión nueva por detrás (avisa cuando la hay). */
const C='hoja-ba790eed';
const CORE=['./','./host.min.js?v=ba790eed','./login.html'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hoja-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
/* lo que casi nunca cambia (o cambia de nombre con cada versión): primero lo guardado */
const STATIC=/\.(min\.js|wasm|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|glb)$|\/libs\/|objmag\.json$/;
/* lo que tiene que estar siempre al día (actualizaciones del programa de Windows, etc.) */
const LIVE=/version\.json$|\/descargas\//;
async function net(r,ms){const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),ms);try{return await fetch(r,{signal:ctl.signal,cache:'no-cache'})}finally{clearTimeout(t)}}
function tag(res){return res?(res.headers.get('etag')||'')+'|'+(res.headers.get('last-modified')||'')+'|'+(res.headers.get('content-length')||''):''}
async function avisar(){const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{c.postMessage({mesa5e:'nueva'})}catch(e){}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(FONTS.test(r.url)){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
  if(u.origin!==location.origin||LIVE.test(u.pathname))return;
  const nav=r.mode==='navigate';const key=nav?new Request(u.origin+u.pathname):r;
  /* la página: se muestra la guardada al instante y se baja la nueva por detrás */
  if(nav&&/\/$|index\.html$/.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(C);const old=(await c.match(key))||(await c.match('./'));
      const upd=net(r,20000).then(async res=>{if(res&&res.ok){const was=old?tag(old):'';await c.put(key,res.clone());if(old&&was!==tag(res))avisar()}return res}).catch(()=>null);
      if(old){e.waitUntil(upd);return old}const res=await upd;if(res)return res;return(await c.match('./'))||Response.error()})());return}
  if(STATIC.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(C);const m=await c.match(r);if(m)return m;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res})());return}
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const res=await net(r,nav?6000:15000);if(res.ok)c.put(key,res.clone());return res}
    catch(err){const m=(await c.match(key,{ignoreSearch:nav}))||(nav?await c.match('./'):null);if(m)return m;throw err}})())});
