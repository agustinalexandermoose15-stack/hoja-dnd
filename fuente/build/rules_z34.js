/* ================= 📚 Biblioteca de imágenes del master (parte 2) =================
   Cada imagen subida queda en la biblioteca de la sala (mapalib/<id>: nombre, categoría y miniatura) y se puede
   poner en cualquier mapa sin volver a subirla. La imagen grande sigue en mapaimg/<id>. Solo el master la usa. */
const ZLIB={L:null,cats:null,cat:'*',q:'',loading:null,edit:'',upCat:null};
const ZLIB_DEF=['Interiores','Muebles','Puertas y trampas','Naturaleza','Objetos'];
const zLibCats=()=>Array.isArray(ZLIB.cats)?ZLIB.cats:ZLIB_DEF.slice();
const zLibCl=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,40);

/* miniatura chiquita para la grilla (no hace falta bajar la imagen grande para ver la biblioteca) */
function zLibThumb(u){return new Promise(ok0=>{if(!u)return ok0('');let done=0;const ok=v=>{if(!done){done=1;ok0(v)}};setTimeout(()=>ok(''),8000);const im=new Image();im.onload=()=>{try{const k=Math.min(1,160/Math.max(im.naturalWidth||1,im.naturalHeight||1));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  let t='';try{t=c.toDataURL('image/webp',.72)}catch(e){}if(!/^data:image\/webp/.test(t))t=c.toDataURL('image/png');if(t.length>60000)t=c.toDataURL('image/jpeg',.6);ok(t)}catch(e){ok('')}};im.onerror=()=>ok('');im.src=u})}

async function zLibLoad(force){if(!MESA.db)return[];if(ZLIB.L&&!force)return ZLIB.L;if(ZLIB.loading)return ZLIB.loading;
  ZLIB.loading=(async()=>{try{const s=await MESA.db.collection(zImgP('mapalib')).get();const L=[];let cats=null;
      (s.docs||[]).forEach(d=>{const v=d.data()||{};if(d.id==='_cats'){if(Array.isArray(v.list))cats=v.list.map(zLibCl).filter(Boolean);return}if(d.id[0]==='_'||!v.iid)return;L.push(v)});
      L.sort((a,b)=>(+b.at||0)-(+a.at||0));ZLIB.L=L;if(cats)ZLIB.cats=cats;return L}catch(e){console.warn('biblioteca',e);ZLIB.L=ZLIB.L||[];return ZLIB.L}finally{ZLIB.loading=null}})();
  return ZLIB.loading}
async function zLibPut(e){if(!MESA.db||!e||!e.iid)return false;const o={iid:e.iid,n:zLibCl(e.n)||'imagen',cat:zLibCl(e.cat),a:+e.a||1,iw:+e.iw||0,ih:+e.ih||0,at:+e.at||Date.now(),by:e.by||MESA.uid||'',th:e.th||''};
  try{await MESA.db.doc(zImgP('mapalib/'+e.iid)).set(o);if(ZLIB.L){const i=ZLIB.L.findIndex(x=>x.iid===o.iid);if(i>=0)ZLIB.L[i]=o;else ZLIB.L.unshift(o)}return true}catch(x){toast('📚 No se pudo guardar en la biblioteca');return false}}
async function zLibSaveCats(list){ZLIB.cats=[...new Set(list.map(zLibCl).filter(Boolean))].slice(0,40);if(!MESA.db)return;try{await MESA.db.doc(zImgP('mapalib/_cats')).set({list:ZLIB.cats,at:Date.now()})}catch(e){toast('📚 No se pudieron guardar las categorías')}}

/* al subir una imagen (desde la barra, arrastrándola o desde la biblioteca) queda en la biblioteca */
{const _f=zImgFile;zImgFile=async function(f){const r=await _f.apply(this,arguments);if(!r)return r;
  try{const u=await zImgData(r.iid);const th=await zLibThumb(u);const cat=ZLIB.upCat!=null?ZLIB.upCat:'';await zLibPut({iid:r.iid,n:r.n||'imagen',cat,a:r.a,at:Date.now(),th});r.cat=cat}catch(e){}return r}}

/* las imágenes que ya estaban en algún mapa y todavía no figuran en la biblioteca */
async function zLibAdopt(){const have=new Set((ZLIB.L||[]).map(x=>x.iid));const seen=new Map();
  Object.entries(MAP.metas||{}).forEach(([k,m])=>{if(k[0]==='_'||!m||!Array.isArray(m.imgs))return;m.imgs.forEach(p=>{if(p&&p.im&&!have.has(p.im)&&!seen.has(p.im))seen.set(p.im,p)})});
  let n=0;for(const [iid,p] of seen){if(n>=30)break;const u=await zImgData(iid);if(!u)continue;const th=await zLibThumb(u);if(await zLibPut({iid,n:p.n||'imagen',cat:'',a:+p.a||1,at:Date.now(),th}))n++}return n}

/* en qué mapas se usa cada imagen */
function zLibUses(iid){const out=[];Object.entries(MAP.metas||{}).forEach(([k,m])=>{if(k[0]==='_'||!m)return;const L=ZIM.ed&&ZIM.view===k&&ZIM.L?ZIM.L:(Array.isArray(m.imgs)?m.imgs:[]);if(L.some(p=>p&&p.im===iid))out.push(k)});return out}

/* ---------- la ventana ---------- */
async function zLibOpen(){if(!mapBoss())return;if(!MESA.db)return toast('Entrá a la mesa para usar la biblioteca');if(!ZIM.ed)zImgEdit(true);if(!ZIM.ed)return;
  ZLIB.q='';ZLIB.edit='';document.body.classList.add('zLibOn');
  const b=xModal('📚 Biblioteca de imágenes','<div id="zLib"><p class="zlbMsg">Cargando…</p></div>',{wide:true,onClose:()=>{document.body.classList.remove('zLibOn');ZLIB.upCat=null;const mm=$('xModal');if(mm)mm.classList.remove('zLibM')}});
  const m=$('xModal');if(m)m.classList.add('zLibM');
  b.addEventListener('click',zLibClick);b.addEventListener('input',ev=>{if(ev.target.id==='zlbQ'){ZLIB.q=ev.target.value;zLibGrid()}});
  await zLibLoad(true);if(!$('zLib'))return;zLibRender();
  zLibAdopt().then(n=>{if(n&&$('zLib'))zLibRender()}).catch(()=>{})}
function zLibCount(c){return(ZLIB.L||[]).filter(x=>c==='*'||(c===''?!x.cat||!zLibCats().includes(x.cat):x.cat===c)).length}
function zLibRender(){const box=$('zLib');if(!box)return;const cats=zLibCats();if(ZLIB.cat!=='*'&&ZLIB.cat!==''&&!cats.includes(ZLIB.cat))ZLIB.cat='*';
  const chip=(c,t)=>`<button type="button" class="zlbC${ZLIB.cat===c?' on':''}" data-zl="cat" data-c="${esc(c)}">${t} <small>${zLibCount(c)}</small></button>`;
  const where=ZLIB.cat==='*'?'':ZLIB.cat===''?' en Sin categoría':' en '+esc(ZLIB.cat);
  box.innerHTML=`<div class="zlbTop"><button type="button" class="go" data-zl="up">➕ Subir${where}</button><input id="zlbQ" type="search" placeholder="🔍 Buscar por nombre" value="${esc(ZLIB.q)}"><button type="button" data-zl="cats" title="Crear, renombrar o borrar categorías">🏷️ Categorías</button></div>
    <div class="zlbCats">${chip('*','Todas')}${cats.map(c=>chip(c,esc(c))).join('')}${chip('','Sin categoría')}</div>
    <div id="zlbCatEd"></div><div id="zlbG" class="zlbG"></div>
    <p class="zlbMsg"><small>Tocá una imagen para ponerla en este mapa. Con ✏️ le cambiás el nombre o la categoría.</small></p>`;
  zLibGrid()}
function zLibGrid(){const g=$('zlbG');if(!g)return;const cats=zLibCats();const q=ZLIB.q.trim().toLowerCase();const here=new Set((ZIM.L||[]).map(p=>p.im));
  const L=(ZLIB.L||[]).filter(x=>(ZLIB.cat==='*'||(ZLIB.cat===''?!x.cat||!cats.includes(x.cat):x.cat===ZLIB.cat))&&(!q||String(x.n||'').toLowerCase().includes(q)||String(x.cat||'').toLowerCase().includes(q)));
  if(!L.length){g.innerHTML=`<p class="zlbMsg">${(ZLIB.L||[]).length?(q?'No hay imágenes con ese nombre.':'No hay imágenes en esta categoría todavía. Tocá ➕ Subir para agregar.'):'La biblioteca está vacía. Tocá ➕ Subir: cada imagen que subas queda guardada acá para usarla en cualquier mapa.'}</p>`;return}
  g.innerHTML=L.map(x=>{const ed=ZLIB.edit===x.iid;const inCat=x.cat&&cats.includes(x.cat)?x.cat:'';
    return`<div class="zlbI${ed?' ed':''}" data-iid="${esc(x.iid)}"><button type="button" class="zlbPut" data-zl="put" title="Poner en este mapa">${x.th?`<img alt="" src="${esc(x.th)}">`:'<span>🖼️</span>'}${here.has(x.iid)?'<i title="Ya está en este mapa">✓</i>':''}</button>
      <div class="zlbN"><span>${esc(x.n||'imagen')}</span><button type="button" data-zl="ed" title="Nombre y categoría">✏️</button></div>
      ${ed?`<div class="zlbE"><input data-zf="n" value="${esc(x.n||'')}" maxlength="40" placeholder="Nombre"><select data-zf="cat"><option value="">Sin categoría</option>${cats.map(c=>`<option value="${esc(c)}"${c===inCat?' selected':''}>${esc(c)}</option>`).join('')}</select>
        <div class="zlbEb"><button type="button" class="go" data-zl="sv">Guardar</button><button type="button" data-zl="del" title="Sacarla de la biblioteca">🗑️</button></div></div>`:''}</div>`}).join('')}
function zLibCatEd(){const e=$('zlbCatEd');if(!e)return;if(e.innerHTML){e.innerHTML='';return}const cats=zLibCats();
  e.innerHTML=`<div class="zlbCE">${cats.map((c,i)=>`<div class="zlbCR"><input data-ci="${i}" value="${esc(c)}" maxlength="40"><button type="button" data-zl="cdel" data-ci="${i}" title="Borrar la categoría (las imágenes pasan a Sin categoría)">🗑️</button></div>`).join('')}
    <div class="zlbCR"><input id="zlbNewC" maxlength="40" placeholder="Nueva categoría, p. ej. Mazmorras"><button type="button" class="go" data-zl="cadd">➕</button></div>
    <div class="zlbCR"><button type="button" class="go" data-zl="csv">Guardar categorías</button></div></div>`}
async function zLibClick(ev){const x=ev.target.closest('[data-zl]');if(!x)return;const a=x.dataset.zl;const card=x.closest('[data-iid]');const it=card&&(ZLIB.L||[]).find(q=>q.iid===card.dataset.iid);
  if(a==='cat'){ZLIB.cat=x.dataset.c;ZLIB.edit='';return zLibRender()}
  if(a==='up'){ZLIB.upCat=ZLIB.cat==='*'?'':ZLIB.cat;const inp=document.createElement('input');inp.type='file';inp.accept='image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp';inp.multiple=true;
    inp.onchange=async()=>{const fs=[...(inp.files||[])].slice(0,12);let n=0;for(const f of fs){toast('📚 Subiendo '+(f.name||'imagen')+'…');if(await zImgFile(f))n++;if($('zLib'))zLibGrid()}if(n)toast(n===1?'📚 Guardada en la biblioteca: tocala para ponerla en el mapa':'📚 '+n+' imágenes guardadas en la biblioteca');if($('zLib'))zLibRender()};inp.click();return}
  if(a==='cats')return zLibCatEd();
  if(a==='cadd'){const i=$('zlbNewC');const v=zLibCl(i&&i.value);if(!v)return;if(zLibCats().includes(v))return toast('Esa categoría ya existe');await zLibSaveCats([...zLibCats(),v]);ZLIB.cat=v;toast('🏷️ Categoría '+v+' creada');return zLibRender()}
  if(a==='cdel'){const old=zLibCats()[+x.dataset.ci];if(!old)return;const n=(ZLIB.L||[]).filter(q=>q.cat===old).length;if(!confirm('¿Borrar la categoría «'+old+'»?'+(n?' Sus '+n+' imágenes pasan a Sin categoría (no se borran).':'')))return;
    await zLibSaveCats(zLibCats().filter(c=>c!==old));for(const q of (ZLIB.L||[]).filter(q=>q.cat===old))await zLibPut(Object.assign({},q,{cat:''}));return zLibRender()}
  if(a==='csv'){const cats=zLibCats();const ren=[];const nx=cats.map((c,i)=>{const inp=document.querySelector('#zlbCatEd [data-ci="'+i+'"]');const v=zLibCl(inp&&inp.value)||c;if(v!==c)ren.push([c,v]);return v});
    await zLibSaveCats(nx);for(const [o,v] of ren)for(const q of (ZLIB.L||[]).filter(q=>q.cat===o))await zLibPut(Object.assign({},q,{cat:v}));if(ZLIB.cat!=='*'&&ZLIB.cat!==''){const r=ren.find(p=>p[0]===ZLIB.cat);if(r)ZLIB.cat=r[1]}toast('🏷️ Categorías guardadas');return zLibRender()}
  if(!it)return;
  if(a==='put'){if(!ZIM.ed){zImgEdit(true);if(!ZIM.ed)return}zImgPlace({iid:it.iid,a:+it.a||1,n:it.n||''});xClose();toast('🖼️ '+(it.n||'Imagen')+' en el mapa: arrastrala para acomodarla');return}
  if(a==='ed'){ZLIB.edit=ZLIB.edit===it.iid?'':it.iid;return zLibGrid()}
  if(a==='sv'){const n=card.querySelector('[data-zf="n"]'),c=card.querySelector('[data-zf="cat"]');ZLIB.edit='';await zLibPut(Object.assign({},it,{n:zLibCl(n&&n.value)||it.n,cat:c?c.value:it.cat}));return zLibRender()}
  if(a==='del'){const u=zLibUses(it.iid);const msg=u.length?'«'+(it.n||'imagen')+'» se usa en '+(u.length===1?'un mapa':u.length+' mapas')+'. Sale de la biblioteca pero sigue en esos mapas. ¿Seguro?':'¿Borrar «'+(it.n||'imagen')+'» de la biblioteca? No está en ningún mapa, así que se borra del todo.';
    if(!confirm(msg))return;try{await MESA.db.doc(zImgP('mapalib/'+it.iid)).delete();if(!u.length){try{await MESA.db.doc(zImgP('mapaimg/'+it.iid)).delete()}catch(e){}ZIM.cache.delete(it.iid)}}catch(e){return toast('📚 No se pudo borrar')}
    ZLIB.L=(ZLIB.L||[]).filter(q=>q.iid!==it.iid);ZLIB.edit='';return zLibRender()}}

/* ---------- botones: 📚 en la barra de imágenes y en ✨ Más del mapa ---------- */
{const _b=zImgBar;zImgBar=function(){const r=_b.apply(this,arguments);try{const b=$('zImgBar');const row=b&&b.querySelector('.zibR');if(row&&!row.querySelector('[data-zlib]')){const x=document.createElement('button');x.type='button';x.dataset.zlib='1';x.textContent='📚 Biblioteca';x.title='Imágenes que ya subiste, por categoría';x.onclick=e=>{e.stopPropagation();zLibOpen()};const up=row.querySelector('[data-zi="up"]');if(up)up.after(x);else row.appendChild(x)}}catch(e){}return r}}
{const _xm=xMenu;xMenu=function(){_xm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m||m.querySelector('[data-xm="zlib"]')||!mapBoss()||!MAP.open)return;
  const b=document.createElement('button');b.type='button';b.dataset.xm='zlib';b.innerHTML='<span>📚</span><b>Biblioteca de imágenes</b><small>Las imágenes que ya subiste, ordenadas por categoría, para ponerlas en cualquier mapa</small>';
  b.onclick=e=>{e.stopPropagation();xClose();setTimeout(zLibOpen,80)};const pr=m.querySelector('[data-xm="zimg"]');if(pr)pr.after(b);else m.appendChild(b)}catch(e){}}}
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}
try{GD_N.unshift(['📚','Biblioteca de imágenes del master','Cada imagen que el master sube queda en la biblioteca de la sala. En ✨ → 📚 Biblioteca de imágenes (o 📚 en la barra de imágenes) se ven todas con su miniatura, por categoría (Interiores, Muebles, Puertas y trampas, Naturaleza, Objetos o las que crees), con buscador. Tocar una la pone en el mapa abierto sin subirla de nuevo. Con ✏️ se le cambia el nombre o la categoría; 🏷️ Categorías crea, renombra o borra categorías.'])}catch(e){}

{const st=document.createElement('style');st.textContent=`
body.zLibOn #zImgBar{display:none}
#xModal.zLibM .xm{max-width:760px}
#zLib .zlbTop{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px}
#zLib .zlbTop input{flex:1 1 160px;min-height:36px;min-width:0}
#zLib .zlbTop button{min-height:36px;padding:5px 10px;border-radius:10px}
#zLib .zlbCats{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
#zLib .zlbC{padding:4px 10px;border-radius:999px;min-height:32px}
#zLib .zlbC.on{outline:2px solid #5cc8ff;background:color-mix(in srgb,#5cc8ff 22%,transparent)}
#zLib .zlbC small{opacity:.7}
#zLib .zlbG{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
#zLib .zlbI{display:flex;flex-direction:column;gap:3px;min-width:0}
#zLib .zlbI.ed{grid-column:span 2}
#zLib .zlbPut{position:relative;aspect-ratio:1/1;width:100%;padding:4px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:repeating-conic-gradient(rgba(255,255,255,.07) 0 25%,transparent 0 50%) 0 0/16px 16px;overflow:hidden}
#zLib .zlbPut img{max-width:100%;max-height:100%;object-fit:contain;pointer-events:none}
#zLib .zlbPut span{font-size:2em}
#zLib .zlbPut i{position:absolute;top:4px;right:4px;font-style:normal;background:#2fa86a;color:#fff;border-radius:999px;padding:0 6px;font-size:.8em}
#zLib .zlbN{display:flex;align-items:center;gap:3px;font-size:.85em;min-width:0}
#zLib .zlbN span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#zLib .zlbN button{padding:2px 6px;min-height:28px}
#zLib .zlbE{display:flex;flex-direction:column;gap:4px}
#zLib .zlbE input,#zLib .zlbE select{min-height:32px;width:100%;box-sizing:border-box}
#zLib .zlbEb{display:flex;gap:4px}#zLib .zlbEb .go{flex:1}
#zLib .zlbCE{display:flex;flex-direction:column;gap:5px;margin-bottom:8px;padding:8px;border:1px solid var(--line,#444);border-radius:10px}
#zLib .zlbCR{display:flex;gap:5px}#zLib .zlbCR input{flex:1;min-height:32px;min-width:0}
#zLib .zlbMsg{opacity:.85;margin:6px 0}
`;document.head.appendChild(st)}
