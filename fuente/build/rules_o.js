/* ===== Galería de formas: imágenes cargadas para cada personaje, se eligen con un toque ===== */
const KGAL={cat:null,p:null};
function kpCat(){if(KGAL.cat)return Promise.resolve(KGAL.cat);if(KGAL.p)return KGAL.p;
  KGAL.p=(typeof fetch!=='function'?Promise.resolve([]):fetch('figs/catalog.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).catch(()=>[])).then(j=>{KGAL.cat=Array.isArray(j)?j:[];KGAL.p=null;return KGAL.cat});return KGAL.p}
function kpMatch(c,cat){const nm=[c&&c.name,c&&c.alias].map(kNorm).filter(Boolean);
  return cat.filter(g=>[g.pj].concat(g.al||[]).map(kNorm).filter(Boolean).some(k=>nm.some(n=>n===k||n.split(/[\s,()\-]+/).includes(k))))}
function kpFind(cat,url){for(const g of(cat||[])){const f=(g.forms||[]).find(x=>x.f===url);if(f)return{g,f}}return null}
const KP_MAX=12;
function kpInfo(cat,url){if(!url)return null;
  if(/^id:/.test(url)){const c=(S.ids||[]).find(x=>'id:'+x.id===url);return c?{custom:true,id:c.id,url,n:c.n||'',nm:c.nm||'',bg:c.bg||'',di:c.di||'',img:c.img}:null}
  const r=kpFind(cat,url);if(!r)return null;const o=(S.formaInfo||{})[url]||{};
  const pick=(k)=>Object.prototype.hasOwnProperty.call(o,k)?o[k]:(r.f[k]||'');
  return{custom:false,url,n:r.f.n||'',nm:pick('nm'),bg:pick('bg'),di:pick('di'),img:r.f.f,pj:r.g.pj}}
function kpSmall(file){return shrinkImg(file).then(u=>new Promise((res)=>{const im=new Image();im.onerror=()=>res(u);im.onload=()=>{const M=300,k=Math.min(1,M/Math.max(im.width,im.height));const w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(im,0,0,w,h);let o='';try{o=cv.toDataURL('image/webp',.8)}catch(e){}
  if(!/^data:image\/webp/.test(o))o=/^data:image\/png/.test(u)?cv.toDataURL('image/png'):cv.toDataURL('image/jpeg',.8);res(o.length<u.length?o:u)};im.src=u}))}
async function kpStory(url,back){try{const cat=await kpCat();const r=kpInfo(cat,url||S.formaUrl);
  if(!r){toast('Elegí una identidad primero');return}
  const b=xModal('📖 '+(r.nm||r.n||'Identidad'),'',{wide:false});
  b.innerHTML='<div class="kpS"><img src="'+esc(r.img)+'" alt=""><div><div class="kpSn">'+esc(r.nm||r.n)+'</div><div class="kpSt">Forma: '+esc(r.n)+'</div>'
   +(r.bg?'<p>'+esc(r.bg)+'</p>':'<p style="opacity:.7">Todavía no tiene trasfondo. Tocá ✏️ Editar para escribirlo.</p>')+(r.di?'<p class="kpSd">'+esc(r.di)+'</p>':'')+'</div></div><div class="kgB"><button class="ghost" data-k="ed">✏️ Editar</button></div>';
  b.querySelector('[data-k=ed]').onclick=()=>kpEdit(r.url)}catch(e){toast('No se pudo abrir el trasfondo')}}
async function kpEdit(url){if(VIEW)return;const cat=await kpCat();const isNew=!url;const r=isNew?{custom:true,n:'',nm:'',bg:'',di:'',img:''}:kpInfo(cat,url);if(!r)return;
  if(isNew&&(S.ids||[]).length>=KP_MAX){toast('Máximo '+KP_MAX+' identidades propias');return}
  const b=xModal(isNew?'➕ Nueva identidad':'✏️ Editar identidad','',{wide:false});let img=r.img||'';
  b.innerHTML='<div class="kpF">'
   +(r.custom?'<div class="kpFi"><div class="kpPv" id="kpPv">'+(img?'<img src="'+esc(img)+'" alt="">':'<span>Sin imagen</span>')+'</div><button class="ghost" id="kpPick">📷 '+(isNew?'Elegir imagen':'Cambiar imagen')+'</button><input type="file" id="kpFile" accept="image/*" hidden></div>':'<div class="kpFi"><div class="kpPv"><img src="'+esc(img)+'" alt=""></div><div style="opacity:.7;font-size:12px">Forma: '+esc(r.n)+'</div></div>')
   +(r.custom?'<label>Nombre de la forma (ej: Noble, Mendigo)<input id="kpN" maxlength="40" value="'+esc(r.n)+'"></label>':'')
   +'<label>Nombre que se ve en el mapa<input id="kpNm" maxlength="40" value="'+esc(r.nm)+'" placeholder="'+esc(S.name||'')+'"></label>'
   +'<label>Trasfondo (para recordar quién sos)<textarea id="kpBg" rows="5" maxlength="700">'+esc(r.bg)+'</textarea></label>'
   +'<label>Frase de presentación<input id="kpDi" maxlength="160" value="'+esc(r.di)+'"></label>'
   +'<div class="kgB"><button data-k="ok">💾 Guardar</button>'+(r.custom&&!isNew?'<button class="ghost" data-k="rm">🗑️ Borrar identidad</button>':'')+'<button class="ghost" data-k="no">✖ Cancelar</button></div></div>';
  const q=i=>b.querySelector('#'+i);
  if(r.custom){q('kpPick').onclick=()=>q('kpFile').click();q('kpFile').onchange=async()=>{const f=q('kpFile').files[0];if(!f)return;try{img=await kpSmall(f);q('kpPv').innerHTML='<img src="'+esc(img)+'" alt="">'}catch(e){toast('No se pudo leer esa imagen')}}}
  b.querySelector('[data-k=no]').onclick=()=>{xClose();if(!isNew)kpStory(url);else kpDlg()};
  const rm=b.querySelector('[data-k=rm]');if(rm)rm.onclick=()=>{if(!confirm('¿Borrar esta identidad?'))return;S.ids=(S.ids||[]).filter(x=>'id:'+x.id!==url);
    if(S.formaUrl===url){S.formaUrl='';S.formaNm='';S.forma='';S.portrait=''}save();recalc();try{renderMesa&&renderMesa()}catch(e){}xClose();kpDlg()};
  b.querySelector('[data-k=ok]').onclick=()=>{const nm=q('kpNm').value.trim(),bg=q('kpBg').value.trim(),di=q('kpDi').value.trim();
    if(r.custom){const n=q('kpN').value.trim();if(!img){toast('Falta la imagen');return}if(!n&&!nm){toast('Poné al menos un nombre');return}
      let c;if(isNew){c={id:Math.random().toString(36).slice(2,9)};S.ids=(S.ids||[]).concat(c)}else c=S.ids.find(x=>'id:'+x.id===url);
      Object.assign(c,{n:n||nm,nm,bg,di,img});url='id:'+c.id;
      if(S.formaUrl===url){S.portrait=img;S.forma=c.n;S.formaNm=nm}}
    else{S.formaInfo=S.formaInfo||{};S.formaInfo[url]={nm,bg,di};if(S.formaUrl===url)S.formaNm=nm}
    save();recalc();try{renderMesa&&renderMesa()}catch(e){}toast('💾 Identidad guardada');xClose();kpStory(url)}}
async function kpUseC(id){if(VIEW)return;const c=(S.ids||[]).find(x=>x.id===id);if(!c)return;
  S.portrait=c.img;S.forma=c.n||'';S.formaUrl='id:'+c.id;S.formaNm=c.nm||'';recalc();save();try{renderMesa&&renderMesa()}catch(e){}
  try{xClose()}catch(e){}toast('🎭 Ahora sos: '+(c.nm||c.n||'otra forma'));
  try{if(typeof postRoll==='function'&&MESA&&MESA.ok)xMsg('🎭 '+(S.name||'Alguien')+' cambió de forma: '+(c.n||c.nm||'otra'))}catch(e){}
  if(c.bg)setTimeout(()=>kpStory('id:'+c.id),250)}
async function kpUse(url,lab,pj,nm){if(VIEW)return;try{toast('⏳ Cambiando…');
  const r=await fetch(url);if(!r.ok)throw 0;const b=await r.blob();const u=await shrinkImg(b);
  const _o=(S.formaInfo||{})[url];if(_o&&Object.prototype.hasOwnProperty.call(_o,'nm'))nm=_o.nm;S.portrait=u;S.forma=lab||'';S.formaUrl=url;S.formaNm=nm||'';recalc();save();try{renderMesa&&renderMesa()}catch(e){}
  try{xClose()}catch(e){}toast('🎭 Ahora sos: '+(nm||lab||'otra forma')+(nm&&lab&&nm!==lab?' ('+lab+')':''));
  try{if(typeof postRoll==='function'&&MESA&&MESA.ok)xMsg('🎭 '+(S.name||pj||'Alguien')+' cambió de forma: '+(lab||'otra'))}catch(e){}
  try{const cat=await kpCat();const r=kpInfo(cat,url);if(r&&r.bg)setTimeout(()=>kpStory(url),250)}catch(e){}
 }catch(e){toast('No se pudo cargar esa imagen')}}
async function kpDlg(){if(VIEW)return;const cat=await kpCat();const mine=kpMatch(S,cat);let all=false;
  const b=xModal('🎭 ¿Quién sos?','',{wide:true});
  const tools=(url,hasBg)=>`<span class="kgEd" role="button" data-ed="${esc(url)}" title="Editar nombre y trasfondo">✏️</span>${hasBg?`<span class="kgBg" role="button" data-bg="${esc(url)}" title="Ver trasfondo">📖</span>`:''}`;
  const card=(g,f)=>{const i=kpInfo(cat,f.f)||{};return `<button class="kgF${S.formaUrl===f.f?' on':''}" data-u="${esc(f.f)}" data-n="${esc(f.n)}" data-nm="${esc(i.nm||'')}" data-p="${esc(g.pj)}"><img src="${esc(f.f)}" alt="" loading="lazy"><b>${esc(f.n)}</b>${i.nm?`<small style="opacity:.8;font-size:11px;text-align:center">${esc(i.nm)}</small>`:''}${tools(f.f,!!i.bg)}</button>`};
  const ccard=c=>`<button class="kgF${S.formaUrl==='id:'+c.id?' on':''}" data-cid="${esc(c.id)}"><img src="${esc(c.img)}" alt=""><b>${esc(c.n||c.nm||'Identidad')}</b>${c.nm?`<small style="opacity:.8;font-size:11px;text-align:center">${esc(c.nm)}</small>`:''}${tools('id:'+c.id,!!c.bg)}</button>`;
  const draw=()=>{const gs=all?cat:mine;const ids=S.ids||[];
    b.innerHTML='<div class="kpW">'+gs.map(g=>`<div class="kgG"><div class="kgH">${esc(g.pj)}${all&&!mine.includes(g)?' <small>(otro personaje)</small>':''}</div><div class="kgL">${g.forms.map(f=>card(g,f)).join('')}</div></div>`).join('')
      +`<div class="kgG"><div class="kgH">✨ Mis identidades</div>${ids.length?`<div class="kgL">${ids.map(ccard).join('')}</div>`:`<p style="opacity:.75;margin:2px 0 8px">${gs.length?'':'Todavía no hay imágenes cargadas para <b>'+esc(S.name||'este personaje')+'</b>. '}Creá tus propias identidades con imagen, nombre y trasfondo.</p>`}</div>`
      +`<div class="kgB"><button data-k="new">➕ Nueva identidad</button>${kpInfo(cat,S.formaUrl)?'<button class="ghost" data-k="bg">📖 Mi trasfondo</button>':''}<button class="ghost" data-k="up">📷 Subir otra imagen</button>${S.portrait?'<button class="ghost" data-k="del">Quitar imagen</button>':''}</div></div>`;
    b.querySelectorAll('.kgF').forEach(x=>x.onclick=()=>x.dataset.cid?kpUseC(x.dataset.cid):kpUse(x.dataset.u,x.dataset.n,x.dataset.p,x.dataset.nm));
    b.querySelectorAll('.kgBg').forEach(x=>x.onclick=ev=>{ev.stopPropagation();ev.preventDefault();kpStory(x.dataset.bg)});
    b.querySelectorAll('.kgEd').forEach(x=>x.onclick=ev=>{ev.stopPropagation();ev.preventDefault();kpEdit(x.dataset.ed)});
    b.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const k=x.dataset.k;
      if(k==='new')kpEdit('');else if(k==='bg')kpStory(S.formaUrl);else if(k==='up'){xClose();$('portraitFile').click()}else if(k==='del'){xClose();$('portraitDel').onclick()}else{all=!all;draw()}})};
  draw()}
(function(){const p=$('portrait');if(p){p.style.cursor='pointer';p.title='Tocá para elegir tu imagen';p.onclick=()=>kpDlg()}
  const bx=document.querySelector('.portraitBtns');if(bx&&!bx.querySelector('#kpBtn')){const bt=document.createElement('button');bt.className='ghost';bt.id='kpBtn';bt.textContent='🎭 Formas';bt.onclick=()=>kpDlg();bx.insertBefore(bt,bx.firstChild)}
  const _pd=$('portraitDel').onclick;$('portraitDel').onclick=function(){if(!VIEW){S.forma='';S.formaUrl='';S.formaNm=''}return _pd.apply(this,arguments)};
  const pf=$('portraitFile');if(pf)pf.addEventListener('change',()=>{if(!VIEW){S.forma='';S.formaUrl='';S.formaNm=''}},true);
  const st=document.createElement('style');st.textContent=`
.kgF{position:relative}.kgEd,.kgBg{position:absolute;top:3px;background:rgba(0,0,0,.65);border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:13px;cursor:pointer}.kgEd{left:3px}.kgBg{right:3px}
.kpF label{display:block;margin:8px 0;font-size:12px;opacity:.9}.kpF input:not([type=file]),.kpF textarea{display:block;width:100%;box-sizing:border-box;margin-top:3px}.kpFi{display:flex;gap:10px;align-items:center}.kpPv{width:84px;height:84px;border-radius:10px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:11px;opacity:.9}.kpPv img{width:100%;height:100%;object-fit:cover}
.kgBgX{background:rgba(0,0,0,.65);border-radius:50%;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:13px;cursor:pointer}
.kpS{display:flex;gap:12px;align-items:flex-start}.kpS img{width:96px;height:96px;object-fit:cover;border-radius:10px;flex:none}.kpSn{font-weight:700;font-size:17px;color:var(--acc)}.kpSt{font-size:12px;opacity:.7;margin-bottom:6px}.kpS p{margin:6px 0;line-height:1.4}.kpSd{font-style:italic;opacity:.9}

.kpW{display:block;width:100%;flex:1 1 100%}.kpW .kgG{display:block;width:100%;margin-bottom:12px}.kgH{font-weight:700;margin:4px 0 8px;color:var(--acc)}.kgH small{font-weight:400;opacity:.7}
.kgL{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
.kpW .kgF{display:flex!important;flex-direction:column!important;width:100%;min-width:0;margin:0;align-items:center;gap:4px;padding:6px;border-radius:12px;border:2px solid var(--line);background:radial-gradient(circle at 50% 70%,rgba(255,255,255,.10),transparent 70%),var(--card,rgba(0,0,0,.2));color:inherit;cursor:pointer}
.kpW .kgF img{width:100%;height:140px;object-fit:contain;filter:drop-shadow(0 3px 5px rgba(0,0,0,.5))}
.kgF b{font-size:13px;text-align:center}.kgF.on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc) inset}
.kgB{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}`;document.head.appendChild(st)})();
(function(){const _r=recalc;recalc=function(){const o=_r.apply(this,arguments);try{const p=$('portrait');if(p)p.classList.toggle('kpFit',!!(S&&/^data:image\/(webp|png)/.test(S.portrait||'')))}catch(e){}return o};
  const st=document.createElement('style');st.textContent=`.portrait.kpFit{background-size:contain;background-position:center bottom;background-origin:content-box;padding:8px 6px 4px;box-sizing:border-box;background-color:color-mix(in srgb,var(--line) 70%,#000);box-shadow:inset 0 -26px 30px -18px rgba(0,0,0,.55),0 4px 14px rgba(0,0,0,.35)}`;document.head.appendChild(st);try{recalc()}catch(e){}})();
/* ===== Creaciones / compañeros con imagen propia (ej: la creación de Chippy) ===== */
kpCat();
async function kpData(url){const r=await fetch(url);if(!r.ok)throw 0;return shrinkImg(await r.blob())}
function kpComps(c){return KGAL.cat?kpMatch(c,KGAL.cat).flatMap(g=>(g.comp||[]).map(x=>Object.assign({pj:g.pj},x))):[]}
function kpArtLvl(c){let L=0;try{if(/artífice|artifice/i.test(c.cls||''))L+=Math.max(1,+c.level||1);mcList(c).forEach(m=>{if(/artífice|artifice/i.test(m.cls))L+=+m.level||0})}catch(e){}return L}
function kpCompHp(c,x){if(+x.hp>0)return +x.hp;const L=kpArtLvl(c);if(L)return Math.max(1,2+Math.floor(((+(c.attrs||{}).int||10)-10)/2)+5*L);return 20}
async function kpCompPlace(x,me){try{toast('⏳ Trayendo a '+x.n+'…');const img=await kpData(x.f);const nmI=$('rdSmN');const nm=((nmI&&nmI.value)||'').trim().slice(0,30)||x.n;
  const p=me?posOf(MESA.uid,me.id):null;const hp=kpCompHp(me||S,x);const m={i:'',t:'Constructo',n:x.n,ac:+x.ac||15,hp,sz:x.sz||'M'};
  MAP.metas._monimg=MAP.metas._monimg||{};const had=Object.prototype.hasOwnProperty.call(MAP.metas._monimg,''),old=MAP.metas._monimg[''];MAP.metas._monimg['']=img;
  try{xClose()}catch(e){}try{rdSummonPlace(m,nm,p,me)}finally{if(had)MAP.metas._monimg['']=old;else delete MAP.metas._monimg['']}
 }catch(e){toast('No se pudo cargar la imagen')}}
const _kpSum=rdSummon;rdSummon=function(){const r=_kpSum.apply(this,arguments);const me=!VIEW&&S&&!isBlankChar(S)?S:null;
  kpCat().then(()=>{const L=me?kpComps(me):[];const q=$('rdSmQ');if(!L.length||!q||document.getElementById('kpSmC'))return;
    const d=document.createElement('div');d.id='kpSmC';d.className='kpW';d.innerHTML=`<div class="kgH">⚙️ Tus creaciones</div><div class="kgL">${L.map((x,i)=>`<button type="button" class="kgF" data-ci="${i}"><img src="${esc(x.f)}" alt=""><b>${esc(x.n)}</b><small>CA ${+x.ac||15} · ${kpCompHp(me,x)} PG</small></button>`).join('')}</div><div class="kgH" style="margin-top:10px">🐾 O elegí otra criatura</div>`;
    q.parentNode.insertBefore(d,q);d.querySelectorAll('[data-ci]').forEach(b=>b.onclick=()=>kpCompPlace(L[+b.dataset.ci],me))});return r};
/* 🖼️ ponerle imagen a una ficha propia (creación hecha a mano, invocación) */
function kpImgDlg(id){const f=MAP.fichas[id];if(!f)return;const own=f.own===MESA.uid;const L=own&&!VIEW&&S?kpComps(S):[];
  const b=xModal('🖼️ Imagen de '+esc(f.name||'la ficha'),`<div class="kpW">${L.length?`<div class="kgH">De tu galería</div><div class="kgL">${L.map((x,i)=>`<button type="button" class="kgF" data-ci="${i}"><img src="${esc(x.f)}" alt=""><b>${esc(x.n)}</b></button>`).join('')}</div>`:''}
   <div class="kgB"><button type="button" class="ghost" data-kpf>📷 Subir otra imagen</button>${okImg(f.img)?'<button type="button" class="ghost" data-kpx>Quitar imagen</button>':''}</div></div>`,{wide:!!L.length});
  const set=v=>{setFicha(id,{img:v});xClose();toast(v?'🖼️ Imagen puesta':'Imagen quitada')};
  b.querySelectorAll('[data-ci]').forEach(x=>x.onclick=async()=>{try{toast('⏳ Cargando…');set(await kpData(L[+x.dataset.ci].f))}catch(e){toast('No se pudo cargar la imagen')}});
  const fi=b.querySelector('[data-kpf]');if(fi)fi.onclick=()=>{xClose();TOKIMG_FOR=id;$('tokFile').click()};
  const xx=b.querySelector('[data-kpx]');if(xx)xx.onclick=()=>set('')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mapSel [data-a="img"]');if(!b)return;const id=MAP.sel&&MAP.sel.t==='f'&&MAP.sel.id;const f=id&&MAP.fichas[id];
  if(!f||f.own!==MESA.uid||VIEW||!S||!kpComps(S).length)return;e.stopPropagation();e.preventDefault();kpImgDlg(id)},true);
(function(){const st=document.createElement('style');st.textContent=`.kpW .kgF small{font-size:11px;opacity:.75}#kpSmC{margin-bottom:8px}`;document.head.appendChild(st)})();
