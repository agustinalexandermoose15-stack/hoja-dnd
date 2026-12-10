/* ================= 📁 Carpetas de PNJ guardados (los al azar y los importados), para volver a usarlos ================= */
const ZPJ={dirs:{},npcs:{},db:null,un:[],cur:''};
(function(){try{const o=JSON.parse(localStorage.getItem('zPnj')||'null');if(o&&o.dirs){ZPJ.dirs=o.dirs;ZPJ.npcs=o.npcs||{}}}catch(e){}})();
function zPjStore(){try{const d=Object.assign({},ZPJ.dirs);delete d.__sin;localStorage.setItem('zPnj',JSON.stringify({dirs:d,npcs:ZPJ.npcs}))}catch(e){}}
function zPjSub(){if(!MESA.db||!MESA.uid||ZPJ.db===MESA.db)return;ZPJ.db=MESA.db;ZPJ.un.forEach(u=>{try{u()}catch(e){}});ZPJ.un=[];
  const sub=(col,tgt)=>{try{ZPJ.un.push(MESA.db.collection(`data/users/${MESA.uid}/${col}`).onSnapshot(s=>{let ch=false;s.docs.forEach(d=>{const v=d.data()||{};const id=d.id;const cur=tgt()[id];
      if(v.gone){if(cur&&(+cur.at||0)<=(+v.at||0)){delete tgt()[id];ch=true}return}if(!cur||(+cur.at||0)<(+v.at||0)){tgt()[id]=v;ch=true}});
    if(ch){zPjStore();try{if(ZPJ.redraw)ZPJ.redraw()}catch(e){}}},()=>{}))}catch(e){}};
  sub('pnjdir',()=>ZPJ.dirs);sub('pnj',()=>ZPJ.npcs)}
setInterval(()=>{try{zPjSub()}catch(e){}},3000);
function zPjPut(col,id,v){const tg=col==='pnjdir'?ZPJ.dirs:ZPJ.npcs;if(v)tg[id]=v;else delete tg[id];zPjStore();if(!MESA.db||!MESA.uid)return;
  MESA.db.doc(`data/users/${MESA.uid}/${col}/${id}`).set(v||{gone:1,at:Date.now()}).catch(()=>toast('No se pudo guardar en tu cuenta (quedó en este dispositivo)'))}
const zPjId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function zPjDirs(){return Object.entries(ZPJ.dirs).filter(([id,d])=>id!=='__sin'&&d&&d.n).sort((a,b)=>String(a[1].n).localeCompare(b[1].n))}
function zPjIn(dir){return Object.entries(ZPJ.npcs).filter(([,n])=>n&&n.d&&((n.dir&&n.dir!=='__sin'&&ZPJ.dirs[n.dir])?n.dir:'')===dir).sort((a,b)=>String(a[1].d.name).localeCompare(b[1].d.name))}
/* elegir carpeta (o crear una) */
async function zPjAskDir(title,def){const D=zPjDirs();const v=await cmbForm(title||'📁 ¿En qué carpeta?',`<label>Carpeta<select name="dir">${D.map(([id,d])=>`<option value="${esc(id)}"${id===def?' selected':''}>📁 ${esc(d.n)}</option>`).join('')}<option value="__new"${D.length?'':' selected'}>➕ Carpeta nueva…</option></select></label>
  <label class="zpjN">Nombre de la carpeta nueva<input name="nn" maxlength="40" placeholder="ej: Ciudad de Puerto Gris, Villanos, Taberna"></label>`,'💾 Guardar',f=>{const n=f.querySelector('.zpjN');if(n)n.style.display=f.querySelector('[name=dir]').value==='__new'?'':'none'});
  if(!v)return null;if(v.dir!=='__new')return v.dir;const n=String(v.nn||'').trim().slice(0,40);if(!n){toast('Ponele un nombre a la carpeta');return null}const id='d'+zPjId();zPjPut('pnjdir',id,{n,at:Date.now()});return id}
/* lo que se guarda de un PNJ */
function zPjFromFicha(f){const d={name:String(f.name||'PNJ').slice(0,40),em:f.em||'🧑',img:okImg(f.img)?f.img:'',mon:f.mon||'commoner',ac:+f.ac||0,hp:+f.hpMax||+f.hp||0,s:+f.s||0,rz:f.rz||'',rol:f.rol||'',nd:f.nd||'',oc:f.oc||'',tv:Array.isArray(f.tv)?f.tv:null,dres:f.dres||null};
  if(/^cx_/.test(d.mon)){const m=monById(d.mon);if(m)d.monJ=JSON.stringify(Object.assign({},m))}return d}
async function zPjSave(d,dir){dir=dir||await zPjAskDir('💾 Guardar '+esc(d.name||'PNJ')+' en una carpeta',ZPJ.cur);if(!dir)return;const id='n'+zPjId();zPjPut('pnj',id,{dir,d,at:Date.now()});
  toast('📁 '+(d.name||'PNJ')+' guardado en «'+((ZPJ.dirs[dir]||{}).n||'carpeta')+'»');return id}
/* poner en el mapa uno guardado */
function zPjPlace(id,k){const e=ZPJ.npcs[id];if(!e||!e.d)return;if(!MESA.db||!mapBoss())return toast('Los PNJ los pone el master');const d=e.d;let mon=d.mon;
  if(d.monJ&&!monById(mon)){try{const m=JSON.parse(d.monJ);const rid=String(mon).slice(3)||zPjId();const r=rxMonReg(rid,m);if(r){mon=r.i;rxMonSave(rid)}}catch(er){}}
  const m=monById(mon)||monById('commoner');k=Math.max(1,Math.min(10,+k||1));const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();
  const cx=MAP.bg&&st.width?Math.min(.9,Math.max(.1,((sr.left+sr.width/2)-st.left)/st.width)):.5,cy=MAP.bg&&st.height?Math.min(.9,Math.max(.1,((sr.top+sr.height/2)-st.top)/st.height)):.5;
  const s=+d.s||monSize(m?m.sz:'M');let first='';
  for(let i=0;i<k;i++){const ang=i*2.4,rad=i?s*.9*Math.sqrt(i):0;const fid='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+i;if(!first)first=fid;
    const nm=i&&typeof knName==='function'&&d.rz?knName(d.rz):d.name+(i?' '+(i+1):'');const hp=+d.hp||(m?m.hp:4);
    const v={img:d.img||'',em:d.em||'🧑',mon:m?m.i:'commoner',name:String(nm).slice(0,40),ac:+d.ac||(m?m.ac:10),hp,hpMax:hp,x:Math.min(.97,Math.max(.03,cx+Math.cos(ang)*rad)),y:Math.min(.97,Math.max(.03,cy+Math.sin(ang)*rad)),s,m:MAP.view||'main',at:Date.now(),npc:1,oc:d.oc||'',rz:d.rz||'',rol:d.rol||'',nd:d.nd||''};
    if(Array.isArray(d.tv))v.tv=d.tv;else if(d.rol)try{v.tv=knStock(d.rol)}catch(er){}if(d.dres)v.dres=d.dres;setFicha(fid,v)}
  xClose();if(first){MAP.sel={t:'f',id:first};renderTokens()}toast('📍 '+d.name+(k>1?' ×'+k:'')+' en el mapa')}
/* ventana de carpetas */
function zPjDlg(){if(!mapBoss())return toast('Las carpetas de PNJ son del master');zPjSub();const b=xModal('📁 Mis PNJ guardados','<div class="zpj"></div>',{wide:true,onClose:()=>{ZPJ.redraw=null}});
  const draw=()=>{const box=b.querySelector('.zpj');if(!box)return;const cur=ZPJ.cur&&ZPJ.dirs[ZPJ.cur]?ZPJ.cur:'';ZPJ.cur=cur;const D=zPjDirs();const loose=zPjIn('');
    let h=`<div class="xbtns" style="flex-wrap:wrap"><button type="button" class="ghost" data-zp="back">⬅️ Volver a poner PNJ</button><button type="button" class="go" data-zp="newd">➕ Carpeta nueva</button><button type="button" class="ghost" data-zp="imp">📥 Importar JSON a ${cur?'esta carpeta':'una carpeta'}</button></div>`;
    if(!cur){h+=D.length||loose.length?`<div class="zpjG">${D.map(([id,d])=>`<button type="button" class="zpjD" data-zd="${esc(id)}"><span>📁</span><b>${esc(d.n)}</b><small>${zPjIn(id).length} PNJ</small></button>`).join('')}${loose.length?`<button type="button" class="zpjD" data-zd="__sin"><span>🗂️</span><b>Sin carpeta</b><small>${loose.length} PNJ</small></button>`:''}</div>`
      :`<p class="muted">Todavía no tenés carpetas. Creá una (ej: «Taberna del Ciervo», «Villanos») y guardá ahí los PNJ: al armar uno al azar tocá <b>💾 Guardar en carpeta</b>, o desde la mini hoja de cualquier PNJ del mapa.</p>`}
    else{const dn=ZPJ.dirs[cur].n;const L=zPjIn(cur);h+=`<div class="zpjH"><button type="button" class="ghost" data-zp="up">⬅️</button><b>📁 ${esc(dn)}</b>${cur==='__sin'?'':'<button type="button" class="ghost" data-zp="ren">✏️ Renombrar</button><button type="button" class="ghost" data-zp="deld">🗑️ Borrar carpeta</button>'}</div>`;
      h+=L.length?L.map(([id,n])=>{const d=n.d;const m=monById(d.mon);return`<div class="zpjN2"><span class="knXi">${d.img?`<img src="${esc(d.img)}" alt="">`:esc(d.em||'🧑')}</span><div class="zpjT"><b>${esc(d.name)}</b><small>${esc([d.oc,d.rz,d.rol&&KN_ROLES[d.rol]?KN_ROLES[d.rol].replace(/^\S+\s/,'vende '):'',`CA ${d.ac||(m&&m.ac)||'?'}`,`${d.hp||(m&&m.hp)||'?'} PG`].filter(Boolean).join(' · '))}</small>${d.nd?`<small class="muted">${esc(d.nd).slice(0,140)}</small>`:''}</div>
        <div class="zpjB"><button type="button" class="go" data-zn="put" data-id="${esc(id)}">📍 Poner</button><button type="button" class="ghost" data-zn="put3" data-id="${esc(id)}" title="Poner varios">×3</button><button type="button" class="ghost" data-zn="ren" data-id="${esc(id)}" title="Renombrar">✏️</button><button type="button" class="ghost" data-zn="mv" data-id="${esc(id)}" title="Mover a otra carpeta">📂</button><button type="button" class="ghost" data-zn="exp" data-id="${esc(id)}" title="Exportar JSON">📤</button><button type="button" class="ghost" data-zn="del" data-id="${esc(id)}">🗑️</button></div></div>`}).join(''):'<p class="muted">Esta carpeta está vacía.</p>'}
    box.innerHTML=h;
    box.querySelectorAll('[data-zd]').forEach(x=>x.onclick=()=>{ZPJ.cur=x.dataset.zd==='__sin'?'':x.dataset.zd;if(x.dataset.zd==='__sin'){ZPJ.cur='__sin';ZPJ.dirs.__sin={n:'Sin carpeta'}}draw()});
    const q=k=>box.querySelector(`[data-zp="${k}"]`);
    q('back').onclick=()=>{delete ZPJ.dirs.__sin;knPickDlg()};
    q('newd').onclick=async()=>{const v=await cmbForm('📁 Carpeta nueva','<label>Nombre<input name="n" maxlength="40" required placeholder="ej: Puerto Gris"></label>','➕ Crear');if(!v)return;const n=String(v.n||'').trim().slice(0,40);if(!n)return;const id='d'+zPjId();zPjPut('pnjdir',id,{n,at:Date.now()});ZPJ.cur=id;draw()};
    q('imp').onclick=()=>zNpcJson(async ms=>{let dir=ZPJ.cur&&ZPJ.cur!=='__sin'?ZPJ.cur:await zPjAskDir('📥 ¿A qué carpeta van?');if(!dir)return;
      ms.forEach(m=>{const d={name:String(m.n||'PNJ').slice(0,40),em:m.em&&!/⭐/.test(m.em)?m.em:'🧑',img:'',mon:m.i,ac:+m.ac||10,hp:+m.hp||1,monJ:JSON.stringify(m)};zPjPut('pnj','n'+zPjId(),{dir,d,at:Date.now()})});
      toast('📥 '+ms.length+' PNJ guardado'+(ms.length>1?'s':'')+' en «'+(ZPJ.dirs[dir]||{}).n+'»');ZPJ.cur=dir;zPjDlg()});
    if(q('up'))q('up').onclick=()=>{if(ZPJ.cur==='__sin')delete ZPJ.dirs.__sin;ZPJ.cur='';draw()};
    if(q('ren'))q('ren').onclick=async()=>{const d=ZPJ.dirs[ZPJ.cur];const v=await cmbForm('✏️ Renombrar carpeta',`<label>Nombre<input name="n" maxlength="40" required value="${esc(d.n)}"></label>`,'💾 Guardar');if(!v||!String(v.n||'').trim())return;zPjPut('pnjdir',ZPJ.cur,Object.assign({},d,{n:String(v.n).trim().slice(0,40),at:Date.now()}));draw()};
    if(q('deld'))q('deld').onclick=()=>{const L=zPjIn(ZPJ.cur);if(!confirm(L.length?`¿Borrar la carpeta «${ZPJ.dirs[ZPJ.cur].n}» y sus ${L.length} PNJ?`:`¿Borrar la carpeta «${ZPJ.dirs[ZPJ.cur].n}»?`))return;L.forEach(([id])=>zPjPut('pnj',id,null));zPjPut('pnjdir',ZPJ.cur,null);ZPJ.cur='';draw()};
    box.querySelectorAll('[data-zn]').forEach(x=>x.onclick=async()=>{const id=x.dataset.id,e=ZPJ.npcs[id];if(!e)return;const a=x.dataset.zn;
      if(a==='put')zPjPlace(id,1);else if(a==='put3')zPjPlace(id,3);
      else if(a==='ren'){const v=await cmbForm('✏️ Renombrar PNJ',`<label>Nombre<input name="n" maxlength="40" required value="${esc(e.d.name)}"></label><label>Nota para la historia<textarea name="nd" rows="2" maxlength="400">${esc(e.d.nd||'')}</textarea></label>`,'💾 Guardar');if(!v)return;zPjPut('pnj',id,Object.assign({},e,{d:Object.assign({},e.d,{name:String(v.n||e.d.name).trim().slice(0,40),nd:String(v.nd||'').slice(0,400)}),at:Date.now()}));draw()}
      else if(a==='mv'){const dir=await zPjAskDir('📂 Mover '+esc(e.d.name)+' a…',e.dir);if(!dir)return;zPjPut('pnj',id,Object.assign({},e,{dir,at:Date.now()}));draw()}
      else if(a==='exp'){const d=e.d;let m=null;try{m=d.monJ?JSON.parse(d.monJ):monById(d.mon)}catch(er){}const AB=['str','dex','con','int','wis','cha'];const ab=(m&&m.ab)||[10,10,10,10,10,10];
        zDl(String(d.name).replace(/[^\w áéíóúñÁÉÍÓÚÑ-]/g,'').trim().slice(0,40)+'.json',JSON.stringify({name:d.name,type:'npc',img:d.img||'',system:{abilities:Object.fromEntries(AB.map((k,i)=>[k,{value:+ab[i]||10}])),attributes:{ac:{flat:+d.ac||10,calc:'flat'},hp:{value:+d.hp||1,max:+d.hp||1}},details:{cr:m&&m.cr||0,biography:{value:d.nd||''}}},
          items:((m&&m.at)||[]).map(t=>({name:t[0],type:'weapon',system:{attack:{bonus:t[1]!=null?String(t[1]):''},damage:{parts:t[2]?[[String(t[2]),t[3]||'']]:[]},description:{value:t[4]||''},actionType:'mwak'}})),flags:{mesa5e:{rz:d.rz||'',rol:d.rol||'',nd:d.nd||'',oc:d.oc||'',em:d.em||''}}},null,1));toast('📤 Exporté '+d.name)}
      else if(a==='del'){if(!confirm('¿Borrar '+e.d.name+' de la carpeta?'))return;zPjPut('pnj',id,null);draw()}})};
  ZPJ.redraw=draw;draw()}
/* sin carpeta: los que quedan sueltos se ven como «Sin carpeta» */
{const _in=zPjIn;zPjIn=function(dir){return _in(dir==='__sin'?'':dir)}}
/* botón en «Poner un PNJ» */
{const _kp=knPickDlg;knPickDlg=function(){const r=_kp.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const P=b&&b.querySelector('.knP');if(P&&!P.querySelector('[data-zpj]')){zPjSub();const n=Object.keys(ZPJ.npcs).length;const d=document.createElement('div');d.className='xbtns';d.style.margin='0 0 8px';
  d.innerHTML=`<button type="button" class="go" data-zpj="1">📁 Mis PNJ guardados${n?' ('+n+')':''}</button>`;P.insertBefore(d,P.firstChild);d.querySelector('[data-zpj]').onclick=()=>zPjDlg()}}catch(e){console.warn(e)}return r}}
/* al armar un PNJ (al azar o importado): guardarlo en una carpeta sin ponerlo, o ponerlo y guardarlo */
{const _ks=knSetup;knSetup=function(n){const r=_ks.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const f=b&&b.querySelector('form');const ed=f&&f.querySelector('.kgEd');if(!ed||ed.querySelector('[data-zps]'))return r;
  const bt=document.createElement('button');bt.type='button';bt.className='ghost';bt.dataset.zps=1;bt.textContent='💾 Guardar en carpeta';ed.insertBefore(bt,ed.children[1]||null);
  bt.onclick=async()=>{const m=(typeof KNX!=='undefined'&&KNX&&KNX.mon)||monById(n[4])||monById('commoner');const d={name:String(f.nm.value.trim()||n[2]).slice(0,40),em:n[1],img:(typeof KNX!=='undefined'&&KNX&&KNX.img)||'',mon:m?m.i:'commoner',ac:m?m.ac:10,hp:m?m.hp:4,rz:f.rz.value,rol:f.rol.value,nd:f.nd.value.trim(),oc:n[2]};
    if(m&&/^cx_/.test(m.i))d.monJ=JSON.stringify(m);await zPjSave(d)}}catch(e){console.warn(e)}return r}}
/* desde la mini hoja de un PNJ o monstruo del mapa */
{const _mh=monHtml;monHtml=function(m,fid){let h=_mh.apply(this,arguments);try{if(fid&&mapBoss()&&MAP.fichas[fid]&&!/data-mpj/.test(h))h=h.replace('<div class="msRoll" id="moRoll">','<div class="xbtns" style="margin:2px 0 6px"><button type="button" class="ghost" data-mpj="1">📁 Guardar en carpeta</button></div><div class="msRoll" id="moRoll">')}catch(e){}return h}}
{const _bm=bindMon;bindMon=function(box,m,fid){const r=_bm.apply(this,arguments);try{const b=box.querySelector('[data-mpj]');if(b)b.onclick=ev=>{ev.stopPropagation();const f=MAP.fichas[fid];if(f)zPjSave(zPjFromFicha(f))}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.zpjG{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:8px}.zpjD{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border-radius:12px}.zpjD span{font-size:28px}.zpjD small{opacity:.75}
.zpjH{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:8px 0}.zpjH b{flex:1;font-size:1.05em}.zpjN2{display:flex;gap:10px;align-items:center;border:1px solid var(--line);border-radius:10px;padding:8px;margin-bottom:6px;flex-wrap:wrap}.zpjT{flex:1;min-width:140px;display:flex;flex-direction:column;gap:2px}.zpjT small{font-size:.78em;opacity:.8}.zpjB{display:flex;gap:4px;flex-wrap:wrap}.zpjB button{padding:5px 8px}`;document.head.appendChild(st)}
GD_N.unshift(['📁','Carpetas de PNJ','El master, en 🧑 PNJ → 📁 Mis PNJ guardados, arma carpetas con el nombre que quiera (ej: «Taberna», «Villanos») y guarda ahí los PNJ: al armar uno al azar con 💾 Guardar en carpeta, importándolos de un JSON de Foundry, o desde la mini hoja de cualquier PNJ del mapa. Después los vuelve a poner con 📍 Poner (o ×3). Las carpetas quedan en tu cuenta, en todos tus dispositivos.']);
