/* ===== ⚙️ Compañeros y creaciones en la hoja (editable: vida, atributos, ataques, poderes) ===== */
const CP={open:{}};
function cpL(){if(!S)return[];if(!Array.isArray(S.comps))S.comps=[];return S.comps}
function cpMod(v){return Math.floor(((+v||10)-10)/2)}
function cpTpl(k,c,base){c=c||S;const P=(()=>{try{return pb()}catch(e){return 2}})();const im=cpMod((c.attrs||{}).int);
  const o={id:'cp'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:'Compañero',ty:'',img:'',src:'',ac:12,hpMax:10,hpCur:10,spd:'30 pies',
    attrs:{str:10,dex:10,con:10,int:10,wis:10,cha:10},atk:[],pw:[],notes:''};
  if(k==='def'){const L=(typeof kpArtLvl==='function'&&kpArtLvl(c))||(+c.level||1);const hp=Math.max(1,2+im+5*L);
    Object.assign(o,{n:'Defensor de acero',ty:'Constructo mediano',ac:15,hpMax:hp,hpCur:hp,spd:'40 pies',attrs:{str:14,dex:12,con:14,int:4,wis:10,cha:6},
      atk:[{n:'Desgarro potenciado',b:P+im,d:'1d8+'+P,t:'fuerza'}],
      pw:[{n:'Reparar',d:'Acción: se cura a sí mismo, o a un constructo u objeto a 1,5 m.',r:'2d8+'+P,u:3,x:0},
        {n:'Desviar ataque',d:'Reacción: le impone desventaja a un ataque contra otra criatura a 1,5 m que pueda ver.'},
        {n:'Vigilante',d:'No puede ser sorprendido. Visión en la oscuridad 18 m.'},
        {n:'Inmunidades',d:'Daño de veneno. No puede ser hechizado, envenenado ni agotarse.'},
        {n:'En combate',d:'Actúa justo después de tu turno. Si no le das una orden (acción adicional), solo se defiende (Esquivar).'}],
      notes:'Con un descanso largo recupera los usos de Reparar.'})}
  if(base)Object.assign(o,base);return o}
function cpSeed(){if(!S||VIEW||typeof kpComps!=='function'||!KGAL.cat)return;const L=kpComps(S);if(!L.length)return;const C=cpL();S.cpSeen=S.cpSeen||[];let ch=false;
  L.forEach(x=>{if(S.cpSeen.includes(x.f)||C.some(c=>c.src===x.f))return;S.cpSeen.push(x.f);ch=true;
    kpData(x.f).then(img=>{const c=cpTpl(x.tpl||'',S,{n:x.n,src:x.f,img});cpL().push(c);save();cpBuild();toast('⚙️ '+x.n+' quedó en tu hoja')}).catch(()=>{})});
  if(ch)save()}
function cpHead(c,i){const pct=Math.max(0,Math.min(100,100*(+c.hpCur||0)/Math.max(1,+c.hpMax||1)));
  return `<button type="button" class="cpHd" data-cpo="${i}">${okImg(c.img)?`<img src="${c.img}" alt="">`:'<span class="cpEm">⚙️</span>'}<span class="cpNm"><b>${esc(c.n||'Compañero')}</b><small>${esc(c.ty||'')}${c.ty?' · ':''}CA ${+c.ac||0} · ❤️ ${+c.hpCur||0}/${+c.hpMax||0}</small><i style="--p:${pct}%"></i></span><span class="cpAr">${CP.open[c.id]?'▾':'▸'}</span></button>`}
function cpBody(c,i){const A=c.attrs||{};const f=(k,l,t,w)=>`<label${w?` style="flex:${w}"`:''}>${l}<input ${t||''} data-cpf="${i}:${k}" value="${esc(c[k]??'')}"></label>`;
  return `<div class="cpBd">
  <div class="cpTop"><button type="button" class="cpPic" data-cpimg="${i}" title="Cambiar imagen">${okImg(c.img)?`<img src="${c.img}" alt="">`:'<span>🖼️<br><small>Imagen</small></span>'}</button>
   <div class="cpF">${f('n','Nombre','maxlength="40"',2)}${f('ty','Tipo','placeholder="ej: Constructo mediano"',2)}
   <div class="row2">${f('ac','CA','type="number"',1)}${f('spd','Velocidad','',1)}</div>
   <div class="cpHp"><span>❤️ PG</span><button type="button" data-cphp="${i}:-5">−5</button><button type="button" data-cphp="${i}:-1">−1</button><input type="number" data-cpf="${i}:hpCur" value="${+c.hpCur||0}"> / <input type="number" data-cpf="${i}:hpMax" value="${+c.hpMax||0}"><button type="button" data-cphp="${i}:1">+1</button><button type="button" data-cphp="${i}:5">+5</button></div></div></div>
  <div class="cpSub">Atributos <small>(tocá el dado para tirar)</small></div>
  <div class="cpAt">${ATTRS.map(([k,n])=>`<div><small>${n.slice(0,3)}</small><input type="number" data-cpa="${i}:${k}" value="${+A[k]||10}"><button type="button" class="cpR" data-cpchk="${i}:${k}">🎲 ${sg(cpMod(A[k]))}</button></div>`).join('')}</div>
  <div class="cpSub">Ataques</div>
  ${(c.atk||[]).map((a,j)=>`<div class="cpAk"><div class="row2"><label style="flex:2">Nombre<input data-cpk="${i}:${j}:n" value="${esc(a.n||'')}"></label><label style="flex:1">Bono<input type="number" data-cpk="${i}:${j}:b" value="${+a.b||0}"></label><label style="flex:1.4">Daño<input data-cpk="${i}:${j}:d" value="${esc(a.d||'')}" placeholder="1d8+2"></label><label style="flex:1.2">Tipo<input data-cpk="${i}:${j}:t" value="${esc(a.t||'')}"></label></div>
   <div class="row2"><button type="button" class="cpR" data-cpak="${i}:${j}">Atacar ${sg(+a.b||0)}</button><button type="button" class="ghost cpR" data-cpdm="${i}:${j}">Daño</button><button type="button" class="ghost cpR" data-cpcr="${i}:${j}">Crítico</button><button type="button" class="ghost" data-cpkx="${i}:${j}" style="margin-left:auto">✕</button></div></div>`).join('')||'<p class="muted" style="margin:4px 0">Sin ataques.</p>'}
  <button type="button" class="ghost" data-cpka="${i}">➕ Ataque</button>
  <div class="cpSub">Poderes y rasgos</div>
  ${(c.pw||[]).map((p,j)=>`<div class="cpPw"><div class="row2"><label style="flex:2">Nombre<input data-cpp="${i}:${j}:n" value="${esc(p.n||'')}"></label><label style="flex:1">Dados<input data-cpp="${i}:${j}:r" value="${esc(p.r||'')}" placeholder="ej: 2d8+3"></label><label style="flex:.8">Usos<input type="number" min="0" max="20" data-cpp="${i}:${j}:u" value="${+p.u||0}"></label></div>
   <textarea rows="2" data-cpp="${i}:${j}:d" placeholder="Qué hace">${esc(p.d||'')}</textarea>
   <div class="tracker" style="margin:2px 0 0">${+p.u?pips(Math.min(20,+p.u),+p.x||0,`data-cppip="${i}:${j}" data-j`):''}${p.r?`<button type="button" class="ghost cpR" data-cppr="${i}:${j}">🎲 ${esc(p.r)}</button>`:''}<button type="button" class="ghost" data-cppx="${i}:${j}" style="margin-left:auto">✕</button></div></div>`).join('')||'<p class="muted" style="margin:4px 0">Sin poderes cargados.</p>'}
  <button type="button" class="ghost" data-cppa="${i}">➕ Poder o rasgo</button>
  <div class="cpSub">Notas</div><textarea rows="3" data-cpf="${i}:notes">${esc(c.notes||'')}</textarea>
  <div class="row2" style="margin-top:8px"><button type="button" data-cpmap="${i}">🗺️ Llevar al mapa</button><button type="button" class="ghost" data-cprest="${i}">🛌 Descanso largo</button><button type="button" class="ghost" data-cpdel="${i}" style="margin-left:auto">🗑️ Borrar</button></div></div>`}
function cpBuild(){const box=$('cpList');if(!box||!S)return;const C=cpL();
  box.innerHTML=C.map((c,i)=>`<div class="cpC${CP.open[c.id]?' on':''}">${cpHead(c,i)}${CP.open[c.id]?cpBody(c,i):''}</div>`).join('')||'<p class="muted">Sin compañeros todavía. Agregá tu familiar, compañero animal, creación o montura.</p>';
  const st=$('cpStrip');if(st){st.innerHTML=C.length?`<div class="cpStT">Compañeros</div><div class="cpStL">${C.map((c,i)=>`<button type="button" data-cpgo="${i}" title="${esc(c.n||'')}">${okImg(c.img)?`<img src="${c.img}" alt="">`:'<span>⚙️</span>'}<small>${esc(c.n||'Compañero')}</small></button>`).join('')}</div>`:'';
    st.querySelectorAll('[data-cpgo]').forEach(b=>b.onclick=()=>{const c=C[+b.dataset.cpgo];if(!c)return;CP.open[c.id]=1;cpBuild();setTimeout(()=>{const el=$('cpCard');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},50)})}
  try{applyLock()}catch(e){}}
function cpSyncMap(c){try{if(c.fid&&MAP.fichas&&MAP.fichas[c.fid]&&MESA.db){setFicha(c.fid,Object.assign({hp:+c.hpCur||0,hpMax:+c.hpMax||0,ac:+c.ac||0,name:c.n||'Compañero'},typeof zCompPatch==='function'?zCompPatch(c):{}));c.fhp=+c.hpCur||0}}catch(e){}}
function cpRoll(lbl,f,crit){const x=rollFormula(f||'0',crit);show(lbl,x.t,x.txt)}
async function cpImg(i){const c=cpL()[i];if(!c)return;const G=(typeof kpComps==='function'&&KGAL.cat?kpComps(S):[]);
  const b=xModal('🖼️ Imagen de '+esc(c.n||'tu compañero'),`<div class="kpW">${G.length?`<div class="kgH">De tu galería</div><div class="kgL">${G.map((x,j)=>`<button type="button" class="kgF" data-gi="${j}"><img src="${esc(x.f)}" alt=""><b>${esc(x.n)}</b></button>`).join('')}</div>`:''}
   <div class="kgB"><label class="ghost btnlike">📷 Subir imagen<input type="file" accept="image/*" hidden data-gf></label>${c.img?'<button type="button" class="ghost" data-gx>Quitar imagen</button>':''}</div></div>`,{wide:!!G.length});
  const set=v=>{c.img=v;save();cpBuild();xClose();try{if(c.fid&&MAP.fichas[c.fid])setFicha(c.fid,{img:v})}catch(e){}toast(v?'🖼️ Imagen puesta':'Imagen quitada')};
  b.querySelectorAll('[data-gi]').forEach(x=>x.onclick=async()=>{try{toast('⏳ Cargando…');set(await kpData(G[+x.dataset.gi].f))}catch(e){toast('No se pudo cargar la imagen')}});
  const fi=b.querySelector('[data-gf]');fi.onchange=async()=>{const fl=fi.files&&fi.files[0];if(!fl)return;try{set(await shrinkImg(fl))}catch(e){toast('No se pudo leer esa imagen')}};
  const xx=b.querySelector('[data-gx]');if(xx)xx.onclick=()=>set('')}
function cpPlace(c){if(!MESA.db)return toast('Entrá a una sala para usar el mapa');
  if(!MAP.open){try{openMap()}catch(e){}return setTimeout(()=>cpPlace(c),900)}
  const me=!VIEW&&S&&!isBlankChar(S)?S:null;const p=me?posOf(MESA.uid,me.id):null;if(!mapBoss()&&(!p||mOf(p)!==MAP.view))return toast('Poné a tu personaje en este mapa primero');
  if(c.fid&&MAP.fichas[c.fid]){MAP.sel={t:'f',id:c.fid};renderTokens();return toast(c.n+' ya está en el mapa')}
  const m={i:'',t:'Constructo',n:c.n||'Compañero',ac:+c.ac||10,hp:+c.hpCur||+c.hpMax||1,sz:'M'};
  MAP.metas._monimg=MAP.metas._monimg||{};const had=Object.prototype.hasOwnProperty.call(MAP.metas._monimg,''),old=MAP.metas._monimg[''];MAP.metas._monimg['']=okImg(c.img)?c.img:'';
  try{rdSummonPlace(m,c.n||'Compañero',p,me)}finally{if(had)MAP.metas._monimg['']=old;else delete MAP.metas._monimg['']}
  try{const id=MAP.sel&&MAP.sel.id;if(id){c.fid=id;c.fhp=m.hp;save();setTimeout(()=>{try{setFicha(id,{hpMax:+c.hpMax||m.hp});cpSyncMap(c)}catch(e){}},400)}}catch(e){}}
/* sección en la hoja */
(function(){const al=$('atkList');const sec=al&&al.closest('section');if(!sec||$('cpCard'))return;
  const s=document.createElement('section');s.className='card';s.id='cpCard';
  s.innerHTML=`<h2>⚙️ Compañeros y creaciones</h2><p class="muted" style="margin:-4px 0 8px">Familiar, compañero animal, creación, montura… Tocá uno para ver y editar sus ataques y poderes.</p><div id="cpList"></div>
   <div class="row2" style="margin-top:8px"><button type="button" class="ghost" id="cpAdd">➕ Agregar compañero</button></div>`;
  const lk=$('lookCard');(lk||sec).after(s);
  const pb0=document.querySelector('.portraitBox');if(pb0&&!$('cpStrip')){const d=document.createElement('div');d.id='cpStrip';pb0.appendChild(d)}
  $('cpAdd').onclick=async()=>{if(VIEW)return;const v=await cmbForm('➕ Agregar compañero',`<label>¿Cómo arranca?<select name="t"><option value="">Vacío, lo cargo yo</option><option value="def">Defensor de acero (mecanista rúnico)</option></select></label><label>Nombre<input name="n" maxlength="40" placeholder="ej: Sombra"></label>`,'Agregar');
    if(!v)return;const c=cpTpl(v.t||'');if((v.n||'').trim())c.n=v.n.trim().slice(0,40);cpL().push(c);CP.open[c.id]=1;save();cpBuild()};
  const _b=buildAll;buildAll=function(){const r=_b.apply(this,arguments);try{cpBuild();kpCat().then(()=>{cpSeed()})}catch(e){}return r};
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#cpCard button');if(!t)return;const d=t.dataset;const C=cpL();
    const ij=k=>String(k).split(':');
    if(d.cpo!=null){const c=C[+d.cpo];if(c){CP.open[c.id]=!CP.open[c.id];cpBuild()}return}
    if(d.cpchk){const [i,k]=ij(d.cpchk);const c=C[+i];if(!c)return;const nm=(ATTRS.find(a=>a[0]===k)||[])[1]||k;return check((c.n||'Compañero')+': '+nm,cpMod((c.attrs||{})[k]))}
    if((d.cpak||d.cpdm||d.cpcr)&&MESA.db&&!tgtPass)return;
    const cpSrc=c=>{try{FX2.sf=c&&c.fid&&MAP.fichas&&MAP.fichas[c.fid]?(c.n||''):''}catch(e){}};
    if(d.cpak){const [i,j]=ij(d.cpak);const c=C[+i],a=c&&c.atk[+j];if(!a)return;const g=TGT_PENDING&&TGT_PENDING.g;cpSrc(c);const x=d20($('dMode').value);show((c.n||'')+': '+(a.n||'Ataque'),x.v+(+a.b||0),`${x.txt} ${sg(+a.b||0)}`,x.v);cpSrc(null);
      if(g&&g.length)try{xAutoDmg(g,cr=>{const bb=document.querySelector(`#cpCard [data-${cr?'cpcr':'cpdm'}="${i}:${j}"]`);if(bb){bb.click();return true}})}catch(e){}return}
    if(d.cpdm||d.cpcr){const [i,j]=ij(d.cpdm||d.cpcr);const c=C[+i],a=c&&c.atk[+j];if(!a)return;cpSrc(c);try{return cpRoll((c.n||'')+': '+(a.n||'Daño')+(a.t?' ('+a.t+')':'')+(d.cpcr?' · crítico':''),a.d,!!d.cpcr)}finally{cpSrc(null)}}
    if(d.cppr){const [i,j]=ij(d.cppr);const c=C[+i],p=c&&c.pw[+j];if(!p)return;const lb=(c.n||'')+': '+(p.n||'Poder');
      if(!MESA.db||!String(p.r||'').trim())return cpRoll(lb,p.r);
      const heal=/repar|cura|sana|vida|recupera/i.test((p.n||'')+' '+(p.d||''));const onMap=c.fid&&MAP.fichas&&MAP.fichas[c.fid];
      if(heal&&onMap){TGT_PENDING={k:'heal',g:[{t:'f',id:c.fid,n:c.n||'Compañero'}]};cpSrc(c);try{cpRoll(lb,p.r)}finally{cpSrc(null)}return}
      pickTargets(heal?'heal':'dmg').then(g=>{if(g==null)return;TGT_PENDING={k:heal?'heal':'dmg',g};cpSrc(c);try{cpRoll(lb,p.r)}finally{cpSrc(null);TGT_PENDING=null}});return}
    if(VIEW)return;let ch=true;
    if(d.cphp){const [i,v]=ij(d.cphp);const c=C[+i];if(!c)return;c.hpCur=Math.max(0,Math.min(+c.hpMax||999,(+c.hpCur||0)+(+v)));cpSyncMap(c)}
    else if(d.cpka){const c=C[+d.cpka];c.atk=c.atk||[];c.atk.push({n:'',b:0,d:'1d6',t:''})}
    else if(d.cpkx){const [i,j]=ij(d.cpkx);C[+i].atk.splice(+j,1)}
    else if(d.cppa){const c=C[+d.cppa];c.pw=c.pw||[];c.pw.push({n:'',d:'',u:0,x:0})}
    else if(d.cppx){const [i,j]=ij(d.cppx);C[+i].pw.splice(+j,1)}
    else if(d.cppip!=null&&d.j!=null){const [i,j]=ij(d.cppip);const p=C[+i].pw[+j];const k=+d.j;p.x=(+p.x||0)>k?k:k+1}
    else if(d.cprest){const c=C[+d.cprest];c.hpCur=+c.hpMax||0;(c.pw||[]).forEach(p=>p.x=0);cpSyncMap(c);toast('🛌 '+(c.n||'Compañero')+' descansó')}
    else if(d.cpimg){ch=false;cpImg(+d.cpimg)}
    else if(d.cpmap){ch=false;cpPlace(C[+d.cpmap])}
    else if(d.cpdel){ch=false;const c=C[+d.cpdel];cmbAsk('🗑️ Borrar','¿Borrás a <b>'+esc(c.n||'este compañero')+'</b> de tu hoja?','Borrar','No').then(y=>{if(!y)return;C.splice(C.indexOf(c),1);save();cpBuild()})}
    else ch=false;
    if(ch){e.stopPropagation();save();cpBuild()}},true);
  document.addEventListener('change',e=>{const t=e.target;if(!t.closest||!t.closest('#cpCard')||VIEW)return;const d=t.dataset;const C=cpL();const ij=k=>String(k).split(':');let c=null;
    if(d.cpf){const [i,k]=ij(d.cpf);c=C[+i];if(!c)return;c[k]=['ac','hpCur','hpMax'].includes(k)?(+t.value||0):t.value;if(k==='hpCur'||k==='hpMax'||k==='ac'||k==='n')cpSyncMap(c)}
    else if(d.cpa){const [i,k]=ij(d.cpa);c=C[+i];c.attrs=c.attrs||{};c.attrs[k]=+t.value||10}
    else if(d.cpk){const [i,j,k]=ij(d.cpk);c=C[+i];c.atk[+j][k]=k==='b'?(+t.value||0):t.value}
    else if(d.cpp){const [i,j,k]=ij(d.cpp);c=C[+i];const p=c.pw[+j];p[k]=k==='u'?Math.max(0,Math.min(20,+t.value||0)):t.value;if(k==='u')p.x=Math.min(+p.x||0,p.u)}
    else return;e.stopPropagation();try{if(c)cpSyncMap(c)}catch(x){}save();if(d.cpf&&!/^(\d+):notes$/.test(d.cpf)||d.cpa||d.cpk&&/:b$/.test(d.cpk)||d.cpp&&/:(u|r)$/.test(d.cpp))cpBuild()},true);
  /* mapa → hoja: si le bajan la vida en el mapa, se actualiza en la hoja */
  setInterval(()=>{try{if(!S||VIEW||!MAP.fichas)return;let ch=false;cpL().forEach(c=>{const f=c.fid&&MAP.fichas[c.fid];if(!f)return;const h=+f.hp;if(isFinite(h)&&h!==+c.fhp){c.fhp=h;if(h!==+c.hpCur){c.hpCur=h;ch=true}}});if(ch){save();cpBuild()}}catch(e){}},3000);
  const st=document.createElement('style');st.textContent=`
#cpCard .cpC{border:1px solid var(--line);border-radius:12px;margin-bottom:8px;overflow:hidden}
#cpCard .cpHd{display:flex;align-items:center;gap:10px;width:100%;padding:8px;background:transparent;border:0;color:inherit;text-align:left;cursor:pointer}
#cpCard .cpHd img{width:84px;height:96px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}
#cpCard .cpEm{font-size:44px;width:84px;text-align:center}
#cpCard .cpNm{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}#cpCard .cpNm small{opacity:.75}#cpCard .cpNm b{font-size:1.1em}
#cpCard .cpNm i{display:block;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--good,#3a8) var(--p),rgba(128,128,128,.25) var(--p))}
#cpCard .cpAr{opacity:.6}
#cpCard .cpBd{padding:0 10px 10px}
#cpCard .cpTop{display:flex;gap:10px;align-items:flex-start}
#cpCard .cpPic{flex:0 0 96px;height:120px;border-radius:10px;border:2px dashed var(--line);background:color-mix(in srgb,var(--line) 45%,transparent);padding:4px;cursor:pointer}
#cpCard .cpPic img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5))}
#cpCard .cpF{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0}#cpCard .cpF label,#cpCard .cpAk label,#cpCard .cpPw label{display:flex;flex-direction:column;font-size:12px;min-width:0}
#cpCard .cpHp{display:flex;align-items:center;gap:4px;flex-wrap:wrap}#cpCard .cpHp input{width:52px}#cpCard .cpHp button{padding:4px 8px}
#cpCard .cpSub{font-weight:700;color:var(--acc);margin:10px 0 4px}#cpCard .cpSub small{font-weight:400;opacity:.7}
#cpCard .cpAt{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}#cpCard .cpAt>div{display:flex;flex-direction:column;align-items:center;gap:2px}
#cpCard .cpAt input{width:100%;text-align:center}#cpCard .cpAt button{padding:3px 4px;font-size:12px;width:100%}
#cpCard .cpAk,#cpCard .cpPw{border-top:1px dashed var(--line);padding:6px 0}#cpCard .cpPw textarea{width:100%;margin-top:4px}
#cpStrip{width:100%}#cpStrip .cpStT{font-size:12px;opacity:.7;text-align:center;margin:4px 0 2px}
#cpStrip .cpStL{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
#cpStrip button{display:flex;flex-direction:column;align-items:center;gap:2px;width:100px;padding:4px;border-radius:10px;border:1px solid var(--line);background:color-mix(in srgb,var(--line) 35%,transparent);color:inherit;cursor:pointer}
#cpStrip img{width:86px;height:86px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}#cpStrip span{font-size:40px;line-height:64px}
#cpStrip small{font-size:11px;line-height:1.15;max-width:100%;text-align:center;font-weight:600}
@media(max-width:520px){#cpCard .cpAt{grid-template-columns:repeat(3,1fr)}}`;document.head.appendChild(st)})();
/* el diálogo de invocar muestra primero los compañeros de la hoja */
const _cpSum=rdSummon;rdSummon=function(){const r=_cpSum.apply(this,arguments);try{const C=!VIEW&&S?cpL():[];const q=$('rdSmQ');if(C.length&&q&&!$('cpSmC')){
  const d=document.createElement('div');d.id='cpSmC';d.className='kpW';d.innerHTML=`<div class="kgH">⚙️ De tu hoja</div><div class="kgL">${C.map((c,i)=>`<button type="button" class="kgF" data-ci="${i}">${okImg(c.img)?`<img src="${c.img}" alt="">`:'<span style="font-size:48px">⚙️</span>'}<b>${esc(c.n||'Compañero')}</b><small>CA ${+c.ac||0} · ${+c.hpCur||0} PG</small></button>`).join('')}</div><div class="kgH" style="margin-top:10px">🐾 O elegí otra criatura</div>`;
  q.parentNode.insertBefore(d,q);d.querySelectorAll('[data-ci]').forEach(b=>b.onclick=()=>{xClose();cpPlace(C[+b.dataset.ci])});
  setTimeout(()=>{const k=$('kpSmC');if(k)k.remove()},60)}}catch(e){}return r};
