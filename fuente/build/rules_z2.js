/* ================= ✂️ Quitar el fondo de las imágenes de personajes y PNJ (automático) ================= */
function zBgLoad(src){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ko(new Error('No pude leer la imagen'));im.src=src})}
/* devuelve {u: imagen sin fondo, fr: parte que quedó} o null si no hay un fondo liso que sacar */
async function zBgCut(src,max,strict){let im;try{im=await zBgLoad(src)}catch(e){return null}
  const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;if(!iw||!ih)return null;const k=Math.min(1,(max||420)/Math.max(iw,ih));
  const W=Math.max(8,Math.round(iw*k)),H=Math.max(8,Math.round(ih*k)),N=W*H;const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0,W,H);let D;try{D=cx.getImageData(0,0,W,H)}catch(e){return null}const p=D.data;
  /* borde (2 pixeles de ancho) */
  const bord=[];for(let x=0;x<W;x++){bord.push(x,W+x,(H-1)*W+x,(H-2)*W+x)}for(let y=2;y<H-2;y++){bord.push(y*W,y*W+1,y*W+W-1,y*W+W-2)}
  let tr=0;bord.forEach(i=>{if(p[i*4+3]<40)tr++});if(tr/bord.length>.3)return null;/* ya viene sin fondo */
  /* colores que dominan el borde */
  const bins=new Map();bord.forEach(i=>{const o=i*4;const q=(p[o]>>4)<<8|(p[o+1]>>4)<<4|(p[o+2]>>4);let b=bins.get(q);if(!b){b=[0,0,0,0];bins.set(q,b)}b[0]++;b[1]+=p[o];b[2]+=p[o+1];b[3]+=p[o+2]});
  const top=[...bins.values()].sort((a,b)=>b[0]-a[0]);const pal=[];let cov=0;
  for(const b of top){if(pal.length>=4||cov/bord.length>.93)break;if(b[0]<bord.length*.04&&pal.length)break;pal.push([b[1]/b[0],b[2]/b[0],b[3]/b[0]]);cov+=b[0]}
  if(cov/bord.length<(strict?.7:.58))return null;
  const dist=o=>{let m=1e9;for(const c of pal){const dr=p[o]-c[0],dg=p[o+1]-c[1],db=p[o+2]-c[2];const d=dr*dr*.3+dg*dg*.59+db*db*.11;if(d<m)m=d}return Math.sqrt(m)};
  /* ruido del fondo → tolerancia */
  let s=0,n=0;bord.forEach(i=>{const d=dist(i*4);if(d<40){s+=d*d;n++}});const sd=n?Math.sqrt(s/n):10;const T=Math.max(16,Math.min(44,13+sd*2.4));
  const DS=new Float32Array(N);for(let i=0;i<N;i++)DS[i]=dist(i*4);
  const bg=new Uint8Array(N);const st=[];bord.forEach(i=>{if(!bg[i]&&DS[i]<T){bg[i]=1;st.push(i)}});
  while(st.length){const i=st.pop();const x=i%W,y=(i/W)|0;
    for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1]){if(j<0||bg[j])continue;const d=DS[j];
      if(d<T){bg[j]=1;st.push(j);continue}
      if(d<T*3.2){const a=i*4,b=j*4;const dd=Math.abs(p[a]-p[b])+Math.abs(p[a+1]-p[b+1])+Math.abs(p[a+2]-p[b+2]);if(dd<(d<T*1.5?14:8)){bg[j]=1;st.push(j)}}}}
  /* huecos cerrados del mismo color liso (entre el brazo y el cuerpo, etc.) */
  const seen=new Uint8Array(N);const hT=T*.55;
  for(let i0=0;i0<N;i0++){if(bg[i0]||seen[i0]||DS[i0]>=hT)continue;const comp=[i0];seen[i0]=1;let k2=0,sr=0,sg=0,sb=0,s2=0;
    while(k2<comp.length){const i=comp[k2++];const o=i*4;sr+=p[o];sg+=p[o+1];sb+=p[o+2];s2+=DS[i]*DS[i];const x=i%W,y=(i/W)|0;
      for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1]){if(j<0||seen[j]||bg[j]||DS[j]>=hT)continue;seen[j]=1;comp.push(j)}}
    if(comp.length>N*.0025&&Math.sqrt(s2/comp.length)<T*.35)comp.forEach(i=>{bg[i]=1})}
  /* motitas sueltas de figura: afuera */
  const lab=new Int32Array(N).fill(-1);let best=0;const sizes=[];
  for(let i0=0;i0<N;i0++){if(bg[i0]||lab[i0]>=0)continue;const id=sizes.length;const q=[i0];lab[i0]=id;let h=0;
    while(h<q.length){const i=q[h++];const x=i%W,y=(i/W)|0;for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1]){if(j<0||bg[j]||lab[j]>=0)continue;lab[j]=id;q.push(j)}}
    sizes.push(q.length);if(q.length>best)best=q.length}
  const minIsl=Math.max(12,best*.015);for(let i=0;i<N;i++)if(!bg[i]&&sizes[lab[i]]<minIsl)bg[i]=1;
  let fg=0;for(let i=0;i<N;i++)if(!bg[i])fg++;const fr=fg/N;if(fr<(strict?.07:.04)||fr>(strict?.86:.93))return null;
  /* borde suave y sin halo del color del fondo: 2 pixeles hacia adentro */
  const ring=new Uint8Array(N);const nb8=(i,x,y)=>[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1,x>0&&y>0?i-W-1:-1,x<W-1&&y>0?i-W+1:-1,x>0&&y<H-1?i+W-1:-1,x<W-1&&y<H-1?i+W+1:-1];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(bg[i])continue;for(const j of nb8(i,x,y))if(j>=0&&bg[j]){ring[i]=1;break}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(bg[i]||ring[i])continue;for(const j of nb8(i,x,y))if(j>=0&&ring[j]===1){ring[i]=2;break}}
  let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=i*4;if(bg[i]){p[o+3]=0;continue}
    if(ring[i]){const a=ring[i]===1?Math.max(0,Math.min(1,(DS[i]-T*.5)/(T*2))):Math.max(.55,Math.min(1,(DS[i]-T*.3)/(T*1.4)));
      if(a<.06){p[o+3]=0;continue}let c=pal[0],m=1e9;for(const cc of pal){const d=(p[o]-cc[0])**2+(p[o+1]-cc[1])**2+(p[o+2]-cc[2])**2;if(d<m){m=d;c=cc}}
      for(let t=0;t<3;t++)p[o+t]=Math.max(0,Math.min(255,c[t]+(p[o+t]-c[t])/a));p[o+3]=Math.round(Math.min(p[o+3],255*a))}
    if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;cx.putImageData(D,0,0);const pad=Math.round(Math.max(W,H)*.02);x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(W-1,x1+pad);y1=Math.min(H-1,y1+pad);
  const out=document.createElement('canvas');out.width=x1-x0+1;out.height=y1-y0+1;out.getContext('2d').drawImage(cv,x0,y0,out.width,out.height,0,0,out.width,out.height);
  let u='';try{u=out.toDataURL('image/webp',.9)}catch(e){}if(!/^data:image\/webp/.test(u))u=out.toDataURL('image/png');return{u,fr}}
/* se puede apagar desde la ventana de la imagen */
function zBgOn(){try{return localStorage.getItem('zBgOff')!=='1'}catch(e){return true}}
async function zBgAuto(u,max){if(!zBgOn()||!u)return u;try{const r=await zBgCut(u,max||420);if(r&&r.u&&r.u.length<400000){zBgAuto.last=true;return r.u}}catch(e){}zBgAuto.last=false;return u}
/* retrato del personaje: se guarda el original para poder volver atrás */
try{const pf=$('portraitFile');if(pf)pf.onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f||VIEW)return;if(!/^image\//.test(f.type||'image/'))return toast('Elegí una imagen');
  try{const u0=await shrinkImg(f);let u=u0;if(zBgOn()){toast('✂️ Sacándole el fondo…');u=await zBgAuto(u0,420)}
    S.portrait=u;if(u!==u0){S.portraitBg=u0;S.bgDone=1}else{delete S.portraitBg;S.bgDone=1}recalc();save();try{renderMesa&&renderMesa()}catch(x){}
    toast(u!==u0?'✂️ Imagen guardada sin fondo (si no te gusta: tocá tu imagen → ↩️ Con fondo)':'🖼️ Imagen guardada')}catch(x){toast('No se pudo leer esa imagen')}}}catch(e){}
/* identidades propias (🎭) */
try{if(typeof kpSmall==='function'){const _ks=kpSmall;kpSmall=async function(f){const u=await _ks.apply(this,arguments);return zBgAuto(u,300)}}}catch(e){}
/* fichas y monstruos del mapa */
try{const tf=$('tokFile');if(tf){const _tf=tf.onchange;tf.onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f||!MESA.db||!zBgOn())return _tf.call(tf,e);
  e.target.value='';const forId=TOKIMG_FOR;TOKIMG_FOR=null;let u;try{u=await imgData(f,320,'image/webp',.88);u=await zBgAuto(u,256)}catch(er){return toast('No se pudo leer esa imagen')}
  if(forId){try{await setMonImg(forId,u);if(zBgAuto.last)toast('✂️ Le saqué el fondo a la imagen')}catch(er){toast('No se pudo cambiar la imagen')}return}
  try{const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();
    const x=MAP.bg&&st.width?Math.min(.95,Math.max(.05,((sr.left+sr.width/2)-st.left)/st.width)):.5,y=MAP.bg&&st.height?Math.min(.95,Math.max(.05,((sr.top+sr.height/2)-st.top)/st.height)):.5;
    const name=String(f.name||'Ficha').replace(/\.[a-z0-9]+$/i,'').slice(0,40);setFicha(id,{img:u,name,x,y,s:0.08,m:MAP.view||'main',at:Date.now()});MAP.sel={t:'f',id};renderTokens();
    toast('👹 Ficha agregada'+(zBgAuto.last?' (sin fondo)':'')+': arrastrala y cambiale el tamaño')}catch(er){toast('No se pudo agregar la ficha')}}}}catch(e){}
/* en la ventana de la imagen (🎭): sacar o volver a poner el fondo, y apagar lo automático */
{const _kd=kpDlg;kpDlg=async function(){const r=await _kd.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const kb=b&&b.querySelector('.kgB');if(!kb||VIEW||kb.querySelector('[data-zbg]'))return r;
  const add=(t,f)=>{const x=document.createElement('button');x.type='button';x.className='ghost';x.dataset.zbg=1;x.textContent=t;x.onclick=f;kb.appendChild(x)};
  if(S.portraitBg)add('↩️ Con fondo',()=>{S.portrait=S.portraitBg;delete S.portraitBg;S.bgDone=1;recalc();save();try{renderMesa&&renderMesa()}catch(e){}xClose();toast('↩️ Volvió la imagen con su fondo')});
  else if(okImg(S.portrait))add('✂️ Sacar el fondo',async()=>{toast('✂️ Probando…');const r2=await zBgCut(S.portrait,420,false);if(!r2)return toast('No encontré un fondo liso para sacar en esta imagen');
    S.portraitBg=S.portrait;S.portrait=r2.u;S.bgDone=1;recalc();save();try{renderMesa&&renderMesa()}catch(e){}xClose();toast('✂️ Listo: sin fondo')});
  const lb=document.createElement('label');lb.className='muted';lb.style.cssText='display:flex;gap:6px;align-items:center;font-size:.85em;width:100%;margin-top:4px';lb.innerHTML=`<input type="checkbox" ${zBgOn()?'checked':''}> Sacar el fondo solo al subir imágenes`;
  lb.querySelector('input').onchange=ev=>{try{localStorage.setItem('zBgOff',ev.target.checked?'0':'1')}catch(e){}toast(ev.target.checked?'✂️ Se va a sacar el fondo al subir':'Las imágenes se suben tal cual')};kb.appendChild(lb)}catch(e){}return r}}
/* los personajes que ya tenían una imagen con fondo liso: una sola vez, se lo saca (y guarda el original) */
async function zBgMigrate(){if(VIEW||!zBgOn()||!DB||!Array.isArray(DB.chars)||zBgMigrate.busy)return;const c=DB.chars.find(c=>c&&!c.bgDone&&okImg(c.portrait)&&!/^data:image\/(webp|png)/.test(c.portrait));
  if(!c){const d=DB.chars.find(c=>c&&!c.bgDone&&okImg(c.portrait));if(d){d.bgDone=1;if(S&&S.id===d.id)save();else xSave()}return}zBgMigrate.busy=true;
  try{const r=await zBgCut(c.portrait,420,true);c.bgDone=1;if(r&&r.u){c.portraitBg=c.portrait;c.portrait=r.u;if(S&&S.id===c.id){recalc()}}if(S&&S.id===c.id)save();else xSave();try{renderTokens()}catch(e){}}catch(e){c.bgDone=1}zBgMigrate.busy=false}
setTimeout(()=>{try{zBgMigrate()}catch(e){}},5000);setInterval(()=>{try{zBgMigrate()}catch(e){}},9000);
/* en 3D: si la figura recortada existe, se usa esa (no la carta con marco) */
{const _tt=z3TokTex;z3TokTex=function(t){try{if(t&&t.t==='c'&&t.c&&t.c.fig&&t.c.figM==='cut'&&typeof kfgOn==='function'&&kfgOn(t.c)&&!/^data:image\/(webp|png)/.test(t.c.portrait||'')){const c2=Object.assign({},t.c,{portrait:t.c.fig});return _tt.call(this,Object.assign({},t,{c:c2}))}}catch(e){}return _tt.apply(this,arguments)}}
GD_N.unshift(['✂️','Imágenes sin fondo','Cuando subís la imagen de tu personaje, de una identidad (🎭), de un PNJ o de un monstruo, si tiene un fondo liso (blanco, gris o de un color) se lo saco solo y queda el muñeco recortado, también en 3D. Si no te gusta: tocá tu imagen → ↩️ Con fondo. Ahí mismo podés apagarlo o sacarle el fondo a una imagen vieja con ✂️ Sacar el fondo.']);
/* 💚 si el personaje tiene vida, no puede seguir figurando muerto, estable o caído por 0 PG */
function zHpSweep(){if(!MESA.db||!MAP)return;let E=[];try{E=mapChars()}catch(e){return}const boss=mapBoss();
  E.forEach(e=>{if(!e||!e.char||!(e.mine||boss))return;const c=e.char;if(!(+c.hpCur>0))return;const tk='c:'+e.key+':'+c.id;const p=cmbP(tk);if(!p)return;
    const dead=xHas(p,'muerto')||xHas(p,'estable');const ko=p.dsv&&xHas(p,'inconsciente');if(!dead&&!ko&&!p.dsv)return;
    let cn=xCnSet(p.cn,'muerto',null);cn=xCnSet(cn,'estable',null);if(p.dsv||ko||xHas(p,'muerto'))cn=xCnSet(cn,'inconsciente',null);cmbPatch(tk,{dsv:null,cn})})}
setInterval(()=>{try{zHpSweep()}catch(e){}},4000);
/* 🔑 programa de Windows: el ingreso con Google se hace en el navegador de la PC; si no vuelve solo, se pega el código */
window.__zDeskLogin=function(){const b=xModal('🔑 Entrar con Google',`<ol style="margin:0 0 8px 18px;padding:0;line-height:1.5"><li>Se abrió tu navegador (Chrome, Edge…). Entrá con tu cuenta de Google.</li><li>Tocá <b>💻 Abrir Mesa 5e</b> y aceptá el aviso “¿Abrir Mesa 5e?”.</li><li>Si el programa no vuelve solo: en esa página tocá <b>📋 Copiar código</b>, volvé acá y pegalo abajo.</li></ol>
  <textarea id="zDkT" rows="3" style="width:100%;box-sizing:border-box;font:12px monospace" placeholder="Pegá acá el código (Ctrl+V)"></textarea><div class="cab"><button type="button" class="go" id="zDkOk">🔑 Entrar con el código</button><button type="button" class="ghost" id="zDkAg">🌐 Abrir el navegador otra vez</button></div><small class="muted" id="zDkS"></small>`,{});
  const ta=b.querySelector('#zDkT'),st=b.querySelector('#zDkS');
  const go=async()=>{const t=String(ta.value||'').trim().replace(/^MESA5E:/,'').trim();if(t.length<200){st.textContent='Ese código está incompleto: copialo de nuevo desde la página del navegador.';return}st.textContent='⏳ Entrando…';
    if(typeof window.HOJA_TOKEN==='function'){const ok=await window.HOJA_TOKEN(t);if(ok===false)st.textContent='No se pudo: probá entrar de nuevo con Google.'}else st.textContent='Todavía está cargando, probá en unos segundos.'};
  b.querySelector('#zDkOk').onclick=go;ta.addEventListener('paste',()=>setTimeout(()=>{if(/^MESA5E:/.test(ta.value.trim()))go()},60));
  b.querySelector('#zDkAg').onclick=()=>{try{window.HojaDesk.openUrl(location.origin+location.pathname.replace(/[^/]*$/,'')+'login.html?app=1&s=mesa5e')}catch(e){}}};
/* programa de Windows: ver el registro de errores */
{const dp=document.querySelector('#drawer .dpanel');if(dp&&window.HojaDesk&&window.HojaDesk.openLog){const b=document.createElement('button');b.type='button';b.textContent='🧾 Registro de errores (para ayuda)';b.onclick=()=>{try{$('drawer').hidden=true}catch(e){}window.HojaDesk.openLog()};const l=dp.querySelector('.dlic');if(l)l.before(b);else dp.appendChild(b)}}
window.addEventListener('error',e=>{try{if(window.HojaDesk&&window.HojaDesk.log)window.HojaDesk.log('error: '+(e.message||'')+' '+(e.filename||'').split('/').pop()+':'+(e.lineno||''))}catch(x){}});
/* 🧊 cargador de figuras 3D más completo: Draco, KTX2/Basis, Meshopt, materiales viejos (especular-brillo) y texturas enormes en el celu */
function z3GlbJson(buf){try{const u8=buf instanceof Uint8Array?buf:new Uint8Array(buf);if(!(u8[0]===0x67&&u8[1]===0x6c&&u8[2]===0x54&&u8[3]===0x46)){if(typeof buf==='string')return JSON.parse(buf);return null}
  const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);const len=dv.getUint32(12,true);return JSON.parse(new TextDecoder().decode(u8.subarray(20,20+len)))}catch(e){return null}}
const Z3L={draco:null,ktx2:null,ktxR:null};
class Z3SpecGloss{constructor(p){this.parser=p;this.name='KHR_materials_pbrSpecularGlossiness'}
  extendMaterialParams(i,mp){const d=(this.parser.json.materials||[])[i];const e=d&&d.extensions&&d.extensions[this.name];if(!e)return Promise.resolve();const P=[];
    if(Array.isArray(e.diffuseFactor)){mp.color=new THREE.Color().setRGB(e.diffuseFactor[0],e.diffuseFactor[1],e.diffuseFactor[2]);mp.opacity=e.diffuseFactor[3]}
    if(e.diffuseTexture)P.push(this.parser.assignTexture(mp,'map',e.diffuseTexture,THREE.SRGBColorSpace));mp.metalness=0;mp.roughness=Math.max(.35,1-(e.glossinessFactor==null?.5:e.glossinessFactor));return Promise.all(P)}}
class Z3SmallTex{constructor(p){this.parser=p;this.name='mesa5e_small'}
  afterRoot(res){const mob=/Android|iPhone|iPad/i.test(navigator.userAgent)||window.innerWidth<900;const MAXT=mob?2048:4096;const seen=new Set();
    res.scene.traverse(o=>{if(!o.isMesh)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(!m)return;['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap'].forEach(k=>{const t=m[k];if(!t||seen.has(t)||!t.image)return;seen.add(t);const im=t.image;const w=im.width||0,h=im.height||0;
      if(Math.max(w,h)<=MAXT||t.isCompressedTexture)return;try{const k2=MAXT/Math.max(w,h);const c=document.createElement('canvas');c.width=Math.round(w*k2);c.height=Math.round(h*k2);c.getContext('2d').drawImage(im,0,0,c.width,c.height);t.image=c;t.needsUpdate=true;try{if(im.close)im.close()}catch(e){}}catch(e){}})})});return Promise.resolve()}}
function z3NewLoader(mgr){const T=THREE;const L=new T.GLTFLoader(mgr);
  try{if(T.DRACOLoader){if(!Z3L.draco){Z3L.draco=new T.DRACOLoader();Z3L.draco.setDecoderPath('libs/draco/')}L.setDRACOLoader(Z3L.draco)}}catch(e){}
  try{if(T.MeshoptDecoder)L.setMeshoptDecoder(T.MeshoptDecoder)}catch(e){}
  const _p=L.parse.bind(L);L.parse=function(data,path,ok,ko){try{const j=z3GlbJson(data);if(j&&(j.extensionsUsed||[]).includes('KHR_texture_basisu')&&T.KTX2Loader){if(!Z3L.ktx2){Z3L.ktx2=new T.KTX2Loader();Z3L.ktx2.setTranscoderPath('libs/basis/');Z3L.ktxR=new T.WebGLRenderer({canvas:document.createElement('canvas'),antialias:false});Z3L.ktx2.detectSupport(Z3L.ktxR)}L.setKTX2Loader(Z3L.ktx2)}}catch(e){}return _p(data,path,ok,ko)};
  L.register(p=>new Z3SpecGloss(p));L.register(p=>new Z3SmallTex(p));return L}
/* datos técnicos del archivo (para saber por qué no se ve el color) */
{const _rd=z3Read3D;z3Read3D=async function(file){const r=await _rd.apply(this,arguments);try{let u8=new Uint8Array(await file.arrayBuffer());let j=null;if(u8[0]===0x50&&u8[1]===0x4b){const fs=fflate.unzipSync(u8);const k=Object.keys(fs).find(n=>/\.glb$/i.test(n))||Object.keys(fs).find(n=>/\.gltf$/i.test(n));if(k)j=/\.gltf$/i.test(k)?JSON.parse(new TextDecoder().decode(fs[k])):z3GlbJson(fs[k])}else j=z3GlbJson(u8);
  if(j&&r.dg){r.dg.ext=(j.extensionsUsed||[]).join(', ');r.dg.img=(j.images||[]).map(i=>i.mimeType||(i.uri?String(i.uri).split('.').pop():'?')).join(', ');r.dg.mat=(j.materials||[]).length;r.dg.btx=(j.materials||[]).filter(m=>m.pbrMetallicRoughness&&m.pbrMetallicRoughness.baseColorTexture||m.extensions&&m.extensions.KHR_materials_pbrSpecularGlossiness&&m.extensions.KHR_materials_pbrSpecularGlossiness.diffuseTexture).length}}catch(e){}return r}}
{const _pd3=z3PreviewDlg;z3PreviewDlg=async function(){const pr=await _pd3.apply(this,arguments);try{await new Promise(r=>setTimeout(r,150));const b=document.querySelector('#xModal .xmb');const g=S&&S.m3d&&S.m3d.dg;const d=b&&b.querySelector('.m3dg');if(d&&g&&(g.ext!=null||g.img!=null)&&!d.querySelector('.m3dx'))d.insertAdjacentHTML('beforeend',`<br><span class="m3dx">🔧 ${g.mat||0} materiales (${g.btx||0} con textura de color) · imágenes: ${esc(g.img||'ninguna')}${g.ext?' · extensiones: '+esc(g.ext):''}</span>`)}catch(e){}return pr}}
