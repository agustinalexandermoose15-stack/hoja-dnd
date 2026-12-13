/* ======= rules_m: grupos, facciones, viaje, pantalla del master, resumen, inspiración, fabricar ======= */
const KM_EM=['🛡️','⚔️','🐉','🦅','🐺','🦁','🔥','🌙','⭐','💀','👑','🗡️','🏹','🌲','🦊','⚡','🐻','🌊','🍀','🦂'];
const KM_COL=['#b8862e','#a33b2e','#2e6aa3','#3f8a3a','#6b3fa3','#2f2f2f','#c45d1f','#1f8a8a'];
const uidS=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
function kmMetaList(pre){return Object.entries(MAP.metas||{}).filter(([k,v])=>k.startsWith(pre)&&v&&!v.gone&&v.n).map(([k,v])=>Object.assign({},v,{id:k.slice(pre.length)})).sort((a,b)=>(+a.o||0)-(+b.o||0))}
async function kmPut(pre,o){const k=pre+o.id;const v=Object.assign({},o);delete v.id;MAP.metas[k]=v;try{await MESA.db.doc('mapameta/'+k).set(v)}catch(e){toast('No se pudo guardar');return false}return true}
async function kmDel(pre,id){MAP.metas[pre+id]={gone:1};try{await MESA.db.doc('mapameta/'+pre+id).set({gone:1})}catch(e){}}
function kmChars(){return mapChars().filter(e=>!isBlankChar(e.char))}
/* ---------- 🛡️ Grupos de aventureros ---------- */
const kgList=()=>kmMetaList('_grp_');
function kgOf(key,id){return kgList().find(g=>(g.mem||[]).some(m=>m.key===key&&m.id===id))||null}
function kgMineG(){return!VIEW&&S&&MESA.uid?kgOf(MESA.uid,S.id):null}
function kgMemChars(g){const L=kmChars();return(g.mem||[]).map(m=>L.find(e=>e.key===m.key&&e.char.id===m.id)).filter(Boolean)}
function kgCanEdit(g){return mapBoss()||!g||g.by===MESA.uid||(g.mem||[]).some(m=>m.key===MESA.uid)}
function kgDlg(){if(!MESA.db)return toast('🏰 Entrá a una sala para armar grupos');const G=kgList();const F=kfList();
  const b=xModal('🛡️ Grupos de aventureros',`${G.length?G.map(g=>{const M=kgMemChars(g);const lv=M.reduce((a,e)=>a+totLvl(e.char),0);
    const rep=F.map(f=>{const r=+((f.rep||{})[g.id])||0;return r?`<span class="kmRp" style="color:${kfCol(r)}">${f.em||'⚜️'} ${esc(f.n)}: ${kfLab(r)}</span>`:''}).filter(Boolean).join('');
    return`<div class="kmG" style="--gc:${esc(g.col||'#b8862e')}"><div class="kmGh"><span class="kmGe">${esc(g.em||'🛡️')}</span><div><b>${esc(g.n)}</b>${g.lema?`<small>“${esc(g.lema)}”</small>`:''}<small>${M.length} miembro(s) · nivel total ${lv}</small></div>
      ${kgCanEdit(g)?`<button type="button" class="ghost" data-kge="${g.id}">✏️</button>`:''}${mapBoss()||g.by===MESA.uid?`<button type="button" class="ghost" data-kgd="${g.id}">🗑️</button>`:''}</div>
      <div class="kmMs">${M.map(e=>`<span class="kmM">${charIconHtml(e.char,'')}<span><b>${esc(e.char.name||'')}</b><small>${esc([zpN(e.char,'race'),zpN(e.char,'cls')].filter(Boolean).join(' '))} ${totLvl(e.char)} · ❤️ ${+e.char.hpCur||0}/${+e.char.hpMax||0}</small></span></span>`).join('')||'<small class="muted">Sin miembros todavía</small>'}</div>${rep?`<div class="kmRps">${rep}</div>`:''}</div>`}).join(''):'<p class="muted">Todavía no hay grupos. Creá el de ustedes, por ejemplo “Wargreymon”, y sumá a los personajes.</p>'}
    <button type="button" class="go" id="kgNew" style="width:100%;margin-top:8px">➕ Crear grupo</button>`,{wide:true});
  b.querySelector('#kgNew').onclick=()=>kgEdit(null);b.querySelectorAll('[data-kge]').forEach(x=>x.onclick=()=>kgEdit(G.find(g=>g.id===x.dataset.kge)));
  b.querySelectorAll('[data-kgd]').forEach(x=>x.onclick=async()=>{const g=G.find(y=>y.id===x.dataset.kgd);if(!g||!confirm('¿Borrar el grupo '+g.n+'? (los personajes no se borran)'))return;await kmDel('_grp_',g.id);xMsg('🛡️ Se disolvió el grupo '+g.n);kgDlg()})}
function kgEdit(g){const L=kmChars();const o=g?Object.assign({},g):{n:'',em:'🛡️',col:'#b8862e',lema:'',mem:!VIEW&&S?[{key:MESA.uid,id:S.id,n:S.name}]:[]};const has=(e)=>(o.mem||[]).some(m=>m.key===e.key&&m.id===e.char.id);
  const b=xModal(g?'✏️ Editar grupo':'➕ Nuevo grupo',`<form class="kgFm"><label>Nombre del grupo<input name="n" maxlength="40" required value="${esc(o.n)}" placeholder="Ej: Wargreymon"></label>
    <label>Lema <small>(opcional)</small><input name="lema" maxlength="80" value="${esc(o.lema||'')}" placeholder="Ej: Juntos hasta el último dado"></label>
    <div><b style="font-size:.9em">Emblema</b><div class="kmEm">${KM_EM.map(e=>`<button type="button" data-em="${e}" class="${o.em===e?'on':''}">${e}</button>`).join('')}</div></div>
    <div><b style="font-size:.9em">Color</b><div class="kmEm">${KM_COL.map(c=>`<button type="button" data-col="${c}" class="${o.col===c?'on':''}" style="background:${c};width:30px;height:30px"></button>`).join('')}</div></div>
    <div><b style="font-size:.9em">Miembros</b><div class="xcl">${L.map((e,i)=>`<label class="xcr"><input type="checkbox" name="m${i}"${has(e)?' checked':''}><span>${esc(e.char.name||'Sin nombre')} <small>${esc(e.player||'')} · nivel ${totLvl(e.char)}${(()=>{const og=kgOf(e.key,e.char.id);return og&&(!g||og.id!==g.id)?' · ya en '+esc(og.n):''})()}</small></span></label>`).join('')||'<p class="muted">No hay personajes en la mesa.</p>'}</div></div>
    <div class="kgEd"><button type="submit" class="go">💾 Guardar grupo</button><button type="button" class="ghost" id="kgBk">Volver</button></div></form>`,{wide:true});
  const f=b.querySelector('form');b.querySelector('#kgBk').onclick=kgDlg;
  b.querySelectorAll('[data-em]').forEach(x=>x.onclick=()=>{o.em=x.dataset.em;b.querySelectorAll('[data-em]').forEach(y=>y.classList.toggle('on',y===x))});
  b.querySelectorAll('[data-col]').forEach(x=>x.onclick=()=>{o.col=x.dataset.col;b.querySelectorAll('[data-col]').forEach(y=>y.classList.toggle('on',y===x))});
  f.onsubmit=async ev=>{ev.preventDefault();const mem=L.filter((e,i)=>f['m'+i]&&f['m'+i].checked).map(e=>({key:e.key,id:e.char.id,n:String(e.char.name||'').slice(0,40)}));
    const v={id:o.id||uidS(),o:o.o||Date.now(),by:o.by||MESA.uid,n:f.n.value.trim().slice(0,40)||'Grupo',lema:f.lema.value.trim().slice(0,80),em:o.em,col:o.col,mem};
    for(const og of kgList())if(og.id!==v.id&&(og.mem||[]).some(m=>mem.some(x=>x.key===m.key&&x.id===m.id))){const keep=(og.mem||[]).filter(m=>!mem.some(x=>x.key===m.key&&x.id===m.id));await kmPut('_grp_',Object.assign({},og,{mem:keep}))}
    if(await kmPut('_grp_',v)){xMsg(`${v.em} ${g?'Se actualizó':'Nace'} el grupo ${v.n}${mem.length?': '+mem.map(m=>m.n).join(', '):''}`);kgDlg()}}}
{const _kmrs=renderSide;renderSide=function(){const r=_kmrs.apply(this,arguments);try{const G=kgList();if(!G.length)return r;const side=$('mapSide');
  side.querySelectorAll('.it[data-k][data-id]').forEach(el=>{const g=kgOf(el.dataset.k,el.dataset.id);if(!g)return;const sp=el.querySelector(':scope>span:last-child');if(sp&&!sp.querySelector('.kmTg'))sp.insertAdjacentHTML('afterbegin',`<small class="kmTg" style="color:${esc(g.col||'#b8862e')}">${esc(g.em||'🛡️')} ${esc(g.n)}</small>`)});
  const sh=side.querySelector('.sh');if(sh&&!sh.querySelector('.kmSh')){sh.insertAdjacentHTML('beforeend',`<button type="button" class="kmSh" title="Grupos">${G.map(g=>esc(g.em||'🛡️')).join('')}</button>`);sh.querySelector('.kmSh').onclick=e=>{e.stopPropagation();kgDlg()}}}catch(e){}return r}}
/* ---------- ⚜️ Facciones y reputación ---------- */
const kfList=()=>kmMetaList('_fac_');
const KF_PRE=[['⚔️','La guardia de la ciudad','Mantiene el orden; no le gustan los problemas.'],['💰','Gremio de mercaderes','Controla el comercio y los precios.'],['⛪','El templo','Sacerdotes y fieles del dios local.'],['🗝️','Gremio de ladrones','Manda en los bajos fondos.'],
  ['🔮','Círculo de magos','Guarda los secretos de la magia.'],['👑','La corona','El rey, la nobleza y sus agentes.'],['🏴','Los bandidos del camino','Asaltan viajeros en la región.'],['🌲','Los druidas del bosque','Protegen la naturaleza.']];
function kfLab(r){return r<=-6?'Odiados':r<=-3?'Hostiles':r<0?'Desconfían':r===0?'Neutrales':r<3?'Amigables':r<6?'Respetados':'Héroes'}
function kfCol(r){return r<=-3?'#d9534f':r<0?'#e08a3c':r===0?'inherit':r<3?'#5aa95a':r<6?'#2f9f6f':'#d4a017'}
function kfMult(fid){try{if(!fid||VIEW||mapBoss())return 1;const f=kfList().find(x=>x.id===fid);const g=kgMineG();if(!f||!g)return 1;const r=+((f.rep||{})[g.id])||0;return Math.max(.7,Math.min(1.6,1-r*.05))}catch(e){return 1}}
function kfDlg(){if(!MESA.db)return toast('🏰 Entrá a una sala primero');const F=kfList(),G=kgList(),boss=mapBoss();
  const b=xModal('⚜️ Facciones y reputación',`<p class="kgI">Cuánto los quiere o los odia cada facción. Va de −10 (Odiados) a +10 (Héroes) y cambia los precios de los PNJ de esa facción.</p>
    ${!G.length?'<p class="muted">Primero armá un grupo en 🛡️ Grupos.</p>':''}
    ${F.map(f=>`<div class="kmG"><div class="kmGh"><span class="kmGe">${esc(f.em||'⚜️')}</span><div><b>${esc(f.n)}</b>${f.d?`<small>${esc(f.d)}</small>`:''}</div>${boss?`<button type="button" class="ghost" data-kfe="${f.id}">✏️</button><button type="button" class="ghost" data-kfd="${f.id}">🗑️</button>`:''}</div>
      ${G.map(g=>{const r=+((f.rep||{})[g.id])||0;return`<div class="kfR"><span>${esc(g.em||'🛡️')} ${esc(g.n)}</span><div class="kfBar"><i style="left:50%;width:0"></i><i style="${r>=0?'left:50%':'left:'+(50+r*5)+'%'};width:${Math.abs(r)*5}%;background:${kfCol(r)==='inherit'?'#999':kfCol(r)}"></i></div>
        <b style="color:${kfCol(r)};min-width:84px;text-align:right">${kfLab(r)} ${r>0?'+':''}${r}</b>${boss?`<button type="button" class="ghost" data-kfm="${f.id}|${g.id}|-1">−</button><button type="button" class="ghost" data-kfm="${f.id}|${g.id}|1">+</button>`:''}</div>`}).join('')}</div>`).join('')||'<p class="muted">Todavía no hay facciones.</p>'}
    ${boss?`<button type="button" class="go" id="kfNew" style="width:100%;margin-top:8px">➕ Nueva facción</button>`:''}`,{wide:true});
  const nb=b.querySelector('#kfNew');if(nb)nb.onclick=()=>kfEdit(null);b.querySelectorAll('[data-kfe]').forEach(x=>x.onclick=()=>kfEdit(F.find(f=>f.id===x.dataset.kfe)));
  b.querySelectorAll('[data-kfd]').forEach(x=>x.onclick=async()=>{const f=F.find(y=>y.id===x.dataset.kfd);if(f&&confirm('¿Borrar la facción '+f.n+'?')){await kmDel('_fac_',f.id);kfDlg()}});
  b.querySelectorAll('[data-kfm]').forEach(x=>x.onclick=async()=>{const[fid,gid,d]=x.dataset.kfm.split('|');const f=kfList().find(y=>y.id===fid);const g=G.find(y=>y.id===gid);if(!f||!g)return;const rep=Object.assign({},f.rep||{});const old=+rep[gid]||0;const nv=Math.max(-10,Math.min(10,old+(+d)));rep[gid]=nv;
    await kmPut('_fac_',Object.assign({},f,{rep}));if(kfLab(nv)!==kfLab(old))xMsg(`${f.em||'⚜️'} ${f.n} ahora ve a ${g.n} como: ${kfLab(nv)} (${nv>0?'+':''}${nv})`);kfDlg()})}
function kfEdit(f){const o=f?Object.assign({},f):{n:'',em:'⚜️',d:'',rep:{}};
  const b=xModal(f?'✏️ Editar facción':'➕ Nueva facción',`${f?'':`<div class="knCh">${KF_PRE.map((p,i)=>`<button type="button" data-kfp="${i}">${p[0]} ${esc(p[1])}</button>`).join('')}</div>`}
    <form class="kgFm"><div class="kgF3"><label>Ícono<input name="em" maxlength="4" value="${esc(o.em)}"></label><label style="grid-column:span 2">Nombre<input name="n" maxlength="50" required value="${esc(o.n)}"></label></div>
    <label>Descripción<input name="d" maxlength="160" value="${esc(o.d||'')}"></label><div class="kgEd"><button type="submit" class="go">💾 Guardar</button><button type="button" class="ghost" id="kfBk">Volver</button></div></form>`,{});
  const fm=b.querySelector('form');b.querySelector('#kfBk').onclick=kfDlg;b.querySelectorAll('[data-kfp]').forEach(x=>x.onclick=()=>{const p=KF_PRE[+x.dataset.kfp];fm.em.value=p[0];fm.n.value=p[1];fm.d.value=p[2]});
  fm.onsubmit=async ev=>{ev.preventDefault();const v=Object.assign({},o,{id:o.id||uidS(),o:o.o||Date.now(),n:fm.n.value.trim().slice(0,50),em:fm.em.value.trim()||'⚜️',d:fm.d.value.trim().slice(0,160)});if(await kmPut('_fac_',v))kfDlg()}}
/* ---------- ✨ Dar inspiración ---------- */
async function kiGive(){if(!mapBoss())return;const L=kmChars();const G=kgList();
  const v=await cmbForm('✨ Dar inspiración',`${G.length?`<div class="knCh">${G.map(g=>`<button type="button" data-kig="${g.id}">${esc(g.em||'🛡️')} Todo ${esc(g.n)}</button>`).join('')}</div>`:''}
    <div class="xcl">${L.map((e,i)=>`<label class="xcr"><input type="checkbox" name="p${i}" value="1"><span>${esc(e.char.name||'')} <small>tiene ${+e.char.insp||0}</small></span></label>`).join('')}</div>
    <label>¿Por qué? <small>(opcional)</small><input name="why" maxlength="80" placeholder="Ej: por la gran actuación con el dragón"></label>`,'✨ Dar',f=>{if(f._kb)return;f._kb=1;f.querySelectorAll('[data-kig]').forEach(x=>x.onclick=()=>{const g=G.find(y=>y.id===x.dataset.kig);L.forEach((e,i)=>{const cb=f.querySelector(`[name="p${i}"]`);if(cb&&g)cb.checked=(g.mem||[]).some(m=>m.key===e.key&&m.id===e.char.id)})})});
  if(!v)return;const tg=L.filter((e,i)=>{const cb=document.querySelector(`#cmbAsk [name="p${i}"]`);return cb?cb.checked:!!v['p'+i]}).map(e=>({key:e.key,id:e.char.id,n:e.char.name}));if(!tg.length)return toast('Elegí a quién');
  const I={id:'in'+uidS(),tg,why:String(v.why||'').slice(0,80)};xMsg('✨ Inspiración para '+tg.map(t=>t.n).join(', ')+(I.why?': '+I.why:''),{ev:'insp',I});kiApply(I)}
function kiApply(I){(I.tg||[]).filter(t=>t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(I.id+'_'+t.id)))return;c.insp=Math.min(99,(+c.insp||0)+1);xSave();xRefreshMine(c);toast('✨ '+c.name+' recibe inspiración'+(I.why?': '+I.why:'')+'. Gastala para tirar con ventaja');try{xChime()}catch(e){}})}
/* ---------- 🧭 Viaje por el mapa del mundo ---------- */
const KT_PACE={lento:[18,'🐢 Lento','Pueden moverse en sigilo'],normal:[24,'🚶 Normal',''],rapido:[30,'🏃 Rápido','−5 a la Percepción pasiva']};
function ktTok(){const v=MAP.view||'main';return Object.entries(MAP.fichas||{}).find(([id,f])=>f&&f.trv&&mOf(f)===v)||null}
function ktMembers(f){const g=f.gid&&kgList().find(x=>x.id===f.gid);const L=g?kgMemChars(g):xParty();return L.map(e=>({key:e.key,id:e.char.id,n:e.char.name,c:e.char}))}
function ktRations(c){return(c.inv||[]).filter(i=>/raci[oó]n|raciones/i.test(i.name||'')).reduce((a,i)=>a+(+i.qty||0),0)}
function ktDlg(){if(!mapBoss())return;const T=ktTok();if(!T)return ktSetup();const[id,f]=T;const p=KT_PACE[f.pc]||KT_PACE.normal;const M=ktMembers(f);
  const b=xModal('🧭 Viaje: '+esc(f.name||'El grupo'),`<p style="font-size:1.1em"><b>📅 Día ${(+f.dd||0)+1} de viaje · ${Math.round(+f.mi||0)} millas</b> <small class="muted">(${Math.round((+f.mi||0)%p[0])}/${p[0]} millas de hoy)</small></p>
    <p class="kgI">Arrastrá la ficha del grupo por el mapa: cada casilla son ${+f.sc||6} millas. Cada ${p[0]} millas pasa un día: avanza el calendario, cada uno come una ración y se tira por un encuentro (${+f.enc||17}+ en 1d20).</p>
    <div class="kgF3"><label>Ritmo<select id="ktPc">${Object.entries(KT_PACE).map(([k,v])=>`<option value="${k}"${(f.pc||'normal')===k?' selected':''}>${v[1]} (${v[0]} mi/día)</option>`).join('')}</select></label><label>Millas por casilla<input id="ktSc" type="number" min="0.1" step="any" value="${+f.sc||6}"></label><label>Encuentro con<input id="ktEn" type="number" min="2" max="21" value="${+f.enc||17}"></label></div>
    ${p[2]?`<p class="muted" style="font-size:.85em">${p[2]}</p>`:''}
    <div class="kmMs">${M.map(m=>{const r=ktRations(m.c);return`<span class="kmM"><span><b>${esc(m.n||'')}</b><small style="color:${r?'inherit':'#d9534f'}">🍞 ${r} ración(es)</small></span></span>`}).join('')}</div>
    <div class="xbtns"><button type="button" data-kt="day">☀️ Pasar un día a mano</button><button type="button" data-kt="enc">🎲 Encuentro ahora</button><button type="button" class="ghost" data-kt="end">🏁 Terminar el viaje</button></div>`,{wide:true});
  const up=o=>setFicha(id,o);b.querySelector('#ktPc').onchange=e=>up({pc:e.target.value});b.querySelector('#ktSc').onchange=e=>up({sc:Math.max(.1,+e.target.value||6)});b.querySelector('#ktEn').onchange=e=>up({enc:Math.max(2,Math.min(21,+e.target.value||17))});
  b.querySelector('[data-kt=day]').onclick=()=>{xClose();const nd=(+f.dd||0)+1;setFicha(id,{dd:nd,mi:Math.max(+f.mi||0,nd*p[0])});ktDays(id,f,1,nd)};
  b.querySelector('[data-kt=enc]').onclick=()=>{xClose();try{rxRandomEnc()}catch(e){}};
  b.querySelector('[data-kt=end]').onclick=()=>{if(!confirm('¿Terminar el viaje y sacar la ficha del grupo?'))return;xClose();xMsg(`🏁 ${f.name} llegó a destino: ${(+f.dd||0)} día(s), ${Math.round(+f.mi||0)} millas`);try{MESA.db.doc('mapafichas/'+id).delete()}catch(e){}}}
async function ktSetup(){const G=kgList();const v=await cmbForm('🧭 Empezar un viaje',`<p class="kgI">Ponelo en el mapa de la región o del mundo. Movés la ficha del grupo y el viaje cuenta millas, días, raciones y encuentros.</p>
  <label>Quién viaja<select name="g">${G.map(g=>`<option value="${g.id}">${esc(g.em||'🛡️')} ${esc(g.n)}</option>`).join('')}<option value="">Todos los de la mesa</option></select></label>
  <div class="kgF3"><label>Ritmo<select name="pc">${Object.entries(KT_PACE).map(([k,v])=>`<option value="${k}"${k==='normal'?' selected':''}>${v[1]} (${v[0]} mi/día)</option>`).join('')}</select></label><label>Millas por casilla<input name="sc" type="number" min="0.1" step="any" value="6"></label><label>Encuentro con (1d20)<input name="enc" type="number" min="2" max="21" value="17"></label></div>`,'🧭 Poner al grupo en el mapa');
  if(!v)return;const g=G.find(x=>x.id===v.g);const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();const gr=cmbGrid();
  const x=MAP.bg&&st.width?Math.min(.95,Math.max(.05,((sr.left+sr.width/2)-st.left)/st.width)):.5,y=MAP.bg&&st.height?Math.min(.95,Math.max(.05,((sr.top+sr.height/2)-st.top)/st.height)):.5;
  const id='t'+uidS();setFicha(id,{img:'',em:g?g.em||'🛡️':'🧭',name:g?g.n:'El grupo',x,y,lx:x,ly:y,s:Math.max(.035,1.3/gr.gw),m:MAP.view||'main',at:Date.now(),trv:1,gid:g?g.id:'',pc:v.pc||'normal',sc:Math.max(.1,+v.sc||6),enc:Math.max(2,Math.min(21,+v.enc||17)),mi:0,dd:0});
  MAP.sel={t:'f',id};renderTokens();xMsg('🧭 '+(g?g.n:'El grupo')+' sale de viaje');toast('🧭 Arrastrá la ficha del grupo por el mapa')}
function ktDays(id,f,n,nd){try{rxCalAdd(1440*n)}catch(e){}const M=ktMembers(f);const E={id:'te'+uidS(),n,tg:M.map(m=>({key:m.key,id:m.id,n:m.n}))};xMsg(`🧭 ${f.name}: día ${nd} de viaje · cada uno come ${n} ración(es)`,{ev:'trvEat',E});ktEat(E);
  const thr=+f.enc||17;const hits=[];for(let i=0;i<n;i++){const r=1+Math.floor(Math.random()*20);if(r>=thr)hits.push(r)}
  if(hits.length)setTimeout(()=>{xAsk1('⚔️ ¡Posible encuentro!',`En el camino salió ${hits.join(', ')} en el d20 (con ${thr} o más hay encuentro).`,'🎲 Armar encuentro').then(ok=>{if(ok)try{rxRandomEnc()}catch(e){}})},600)}
function ktEat(E){(E.tg||[]).filter(t=>t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(E.id+'_'+t.id)))return;let need=+E.n||1;
  (c.inv||[]).forEach(i=>{if(need>0&&/raci[oó]n|raciones/i.test(i.name||'')){const u=Math.min(need,+i.qty||0);i.qty=(+i.qty||0)-u;need-=u}});c.inv=(c.inv||[]).filter(i=>!(/raci[oó]n|raciones/i.test(i.name||''))||+i.qty>0);xSave();xRefreshMine(c);
  if(need>0){toast('⚠️ '+c.name+' se quedó sin raciones');xMsg('⚠️ '+c.name+' no tiene raciones (le faltan '+need+'): sin comer, puede ganar agotamiento')}else toast('🍞 '+c.name+' comió '+E.n+' ración(es)')})}
{const _ktrt=renderTokens;renderTokens=function(){const r=_ktrt.apply(this,arguments);try{
  if(mapBoss())Object.entries(MAP.fichas||{}).forEach(([id,f])=>{if(!f||!f.trv||typeof f.x!=='number')return;const lx=typeof f.lx==='number'?f.lx:f.x,ly=typeof f.ly==='number'?f.ly:f.y;if(Math.abs(f.x-lx)<1e-4&&Math.abs(f.y-ly)<1e-4)return;
    const g=cmbGrid();const cells=Math.hypot((f.x-lx)*g.gw,(f.y-ly)*g.gh);f.lx=f.x;f.ly=f.y;const p=KT_PACE[f.pc]||KT_PACE.normal;const mi=(+f.mi||0)+cells*(+f.sc||6);const od=+f.dd||0;const nd=Math.floor(mi/p[0]);f.mi=mi;f.dd=Math.max(od,nd);
    setFicha(id,{lx:f.x,ly:f.y,mi,dd:f.dd});if(nd>od)ktDays(id,f,Math.min(10,nd-od),nd+1)});
  document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;const f=t&&t.t==='f'&&t.f;let b=el.querySelector(':scope>.ktTag');if(!f||!f.trv){if(b)b.remove();return}
    if(!b){b=document.createElement('span');b.className='ktTag';el.appendChild(b)}b.textContent='📅 '+((+f.dd||0)+1)+' · '+Math.round(+f.mi||0)+' mi'})}catch(e){}return r}}
/* ---------- 🧙 Pantalla del master ---------- */
const KS_RULES=[['🎯 Dificultad (CD)','Muy fácil 5 · Fácil 10 · Media 15 · Difícil 20 · Muy difícil 25 · Casi imposible 30'],
 ['🛡️ Cobertura','Media cobertura: +2 CA y DES · Tres cuartos: +5 CA y DES · Total: no se lo puede apuntar directo'],
 ['💥 Daño improvisado','Molestia 1d10 · Peligroso 2d10 · Grave 4d10 · Mortal 10d10. Fuego/caída de rocas por nivel: 1-4 2d10, 5-10 4d10, 11-16 10d10, 17-20 18d10'],
 ['🪂 Caídas','1d6 de contundente cada 10 pies (máx. 20d6). Cae tumbado salvo que evite el daño.'],
 ['🫁 Respiración','Aguanta 1 + mod. CON minutos (mín. 30 s). Después, sus rondas = mod. CON (mín. 1); al terminar cae a 0 PG.'],
 ['💀 Muerte','A 0 PG: salvación de muerte (CD 10) cada turno. 3 éxitos se estabiliza, 3 fallos muere. 1 natural = 2 fallos, 20 natural = recupera 1 PG. Daño a 0 PG = 1 fallo (crítico = 2). Daño ≥ PG máx. restante = muerte instantánea.'],
 ['😴 Descansos','Corto: 1 hora, gasta dados de golpe. Largo: 8 horas, recupera todos los PG y la mitad de los dados de golpe (mín. 1); 1 por día.'],
 ['😫 Agotamiento','1 desventaja en pruebas · 2 velocidad a la mitad · 3 desventaja en ataques y salvaciones · 4 PG máx. a la mitad · 5 velocidad 0 · 6 muerte. Un descanso largo baja 1 nivel.'],
 ['🧭 Viaje','Rápido 30 mi/día (−5 Percepción pasiva) · Normal 24 · Lento 18 (sigilo). Marcha forzada: CON CD 10 +1 por hora extra o agotamiento.'],
 ['🌙 Luz y visión','Luz tenue: desventaja en Percepción por vista. Oscuridad: cegado salvo visión en la oscuridad (que ve la oscuridad como luz tenue).'],
 ['🍞 Comida y agua','1 libra de comida y 1 galón de agua por día. Sin comer: aguanta 3 + mod. CON días; después agotamiento cada día. Con media agua: CON CD 15 o agotamiento.'],
 ['🤼 Agarre y empujón','Atletismo contra Atletismo o Acrobacias del otro. Agarrado: velocidad 0. Empujar: tumbado o 5 pies atrás.'],
 ['🎯 Ventaja','Tira 2d20 y usa el mayor. Varias ventajas no se suman; ventaja y desventaja juntas se anulan.']];
function ksNotesKey(){return'dmNotes_'+(MESA.owner||'x')}
function kdDlg(){if(!mapBoss())return;let tab='r';const b=xModal('🧙 Pantalla del master','<div class="kdB"></div>',{wide:true});
  const draw=()=>{const box=b.querySelector('.kdB');if(!box)return;const tabs=`<div class="kgV">${[['r','📋 Reglas'],['g','👥 Grupo'],['n','📝 Notas']].map(([k,t])=>`<button type="button" data-kd="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div>`;let h='';
    if(tab==='r')h=`<input id="kdQ" placeholder="Buscar regla o estado…" style="width:100%;box-sizing:border-box;padding:7px;margin:6px 0">`+KS_RULES.map(r=>`<details class="kdR"><summary>${r[0]}</summary><p>${esc(r[1])}</p></details>`).join('')+`<div class="kgLv">Estados</div>`+(typeof XCOND!=='undefined'?XCOND:[]).map(c=>`<details class="kdR"><summary>${c[1]} ${esc(c[2])}</summary><p>${esc(c[3]||'')}</p></details>`).join('');
    else if(tab==='g'){const L=kmChars();h=`<table class="kdT"><tr><th>Personaje</th><th>CA</th><th>PG</th><th>Nv</th><th>✨</th><th>🍞</th></tr>${L.map(e=>{const c=e.char;const g=kgOf(e.key,c.id);return`<tr><td>${g?esc(g.em||'')+' ':''}<b>${esc(c.name||'')}</b><small> ${esc(c.cls||'')}</small></td><td>${+c.ac||'—'}</td><td style="color:${+c.hpCur<=+c.hpMax/3?'#d9534f':'inherit'}">${+c.hpCur||0}/${+c.hpMax||0}</td><td>${totLvl(c)}</td><td>${+c.insp||0}</td><td>${ktRations(c)}</td></tr>`}).join('')}</table>`}
    else{let t='';try{t=localStorage.getItem(ksNotesKey())||''}catch(e){}h=`<p class="kgI">Solo vos las ves. Quedan guardadas en este aparato.</p><textarea id="kdN" rows="14" style="width:100%;box-sizing:border-box" placeholder="Giros de la historia, secretos de los PNJ, qué pasa si…">${esc(t)}</textarea>`}
    box.innerHTML=tabs+h;box.querySelectorAll('[data-kd]').forEach(x=>x.onclick=()=>{tab=x.dataset.kd;draw()});
    const q=box.querySelector('#kdQ');if(q)q.oninput=()=>{const k=kNorm(q.value);box.querySelectorAll('.kdR').forEach(d=>{const m=!k||kNorm(d.textContent).includes(k);d.hidden=!m;d.open=!!k&&m})};
    const n=box.querySelector('#kdN');if(n)n.oninput=()=>{try{localStorage.setItem(ksNotesKey(),n.value)}catch(e){}}};draw()}
/* ---------- 📝 Resumen de la sesión ---------- */
function krData(h){const since=Date.now()-h*3600e3;const P={};const ev=[];Object.values(RLOG.docs||{}).filter(d=>d&&+d.at>=since).sort((a,b)=>a.at-b.at).forEach(d=>{
  if(d.k==='msg'){const m=String(d.m||'');if(/^(🏆|💰|🛒|🎬|⚜️|💀|⬆️|✨|⚒️|🧭|🏁|🛡️|🐉|☠️|⚠️|📜)/.test(m)&&!/^📜 .*(actualizó)/.test(m))ev.push(m);return}if(d.man||d.l==='Ajuste de vida del master')return;
  const n=String(d.c||d.p||'Alguien');const s=P[n]||(P[n]={n,r:0,n20:0,n1:0,dmg:0,heal:0,top:0});s.r++;(d.dice||[]).forEach(x=>{if(Array.isArray(x)&&+x[0]===20){if(+x[1]===20)s.n20++;if(+x[1]===1)s.n1++}});
  if(d.k==='dmg'){s.dmg+=+d.t||0;s.top=Math.max(s.top,+d.t||0)}if(d.k==='heal')s.heal+=+d.t||0});return{P:Object.values(P),ev:[...new Set(ev)]}}
function krText(D,h){const L=D.P.slice().sort((a,b)=>b.dmg-a.dmg);const lines=[];const G=kgList();if(G.length)lines.push('Grupo: '+G.map(g=>g.em+' '+g.n).join(', '));
  if(L.length){const top=L[0];if(top.dmg)lines.push(`⚔️ Más daño: ${top.n} (${top.dmg}${top.top?', golpe más fuerte '+top.top:''}).`);const hl=L.slice().sort((a,b)=>b.heal-a.heal)[0];if(hl&&hl.heal)lines.push(`💚 Más curación: ${hl.n} (${hl.heal}).`);
    const c20=L.slice().sort((a,b)=>b.n20-a.n20)[0];if(c20&&c20.n20)lines.push(`🎯 Más 20 naturales: ${c20.n} (${c20.n20}).`);const c1=L.slice().sort((a,b)=>b.n1-a.n1)[0];if(c1&&c1.n1)lines.push(`🤦 Más 1 naturales: ${c1.n} (${c1.n1}).`);
    lines.push('','Por personaje:');L.forEach(s=>lines.push(`• ${s.n}: ${s.r} tiradas, ${s.dmg} de daño${s.heal?', '+s.heal+' de curación':''}${s.n20?', '+s.n20+'×20':''}${s.n1?', '+s.n1+'×1':''}`))}
  if(D.ev.length){lines.push('','Lo que pasó:');D.ev.slice(-40).forEach(e=>lines.push('• '+e))}return lines.join('\n')||'No hubo tiradas ni eventos en las últimas '+h+' horas.'}
function krDlg(){let h=6;const b=xModal('📝 Resumen de la sesión','<div class="krB"></div>',{wide:true});
  const draw=()=>{const box=b.querySelector('.krB');if(!box)return;const D=krData(h);const t=krText(D,h);
    box.innerHTML=`<label>Contar las últimas <select id="krH">${[3,6,12,24].map(x=>`<option${x===h?' selected':''}>${x}</option>`).join('')}</select> horas</label><textarea id="krT" rows="14" style="width:100%;box-sizing:border-box;margin-top:6px">${esc(t)}</textarea>
      <div class="xbtns"><button type="button" class="go" id="krSv">📜 Guardar en Crónicas</button><button type="button" class="ghost" id="krCp">📋 Copiar</button></div><p class="muted" style="font-size:.82em">Podés corregirlo o sumarle cosas antes de guardarlo.</p>`;
    box.querySelector('#krH').onchange=e=>{h=+e.target.value;draw()};box.querySelector('#krCp').onclick=()=>{try{navigator.clipboard.writeText(box.querySelector('#krT').value);toast('📋 Copiado')}catch(e){}};
    box.querySelector('#krSv').onclick=()=>{const tx=box.querySelector('#krT').value.trim();if(!tx)return;const L=xDiario();const n=Math.max(0,...L.filter(x=>x.ty==='s').map(x=>+x.n||0))+1;const fe=new Date().toLocaleDateString('es-AR');
      xDiarioOp({op:'add',e:{id:'e'+uidS(),ty:'s',n,fe,ti:'Sesión '+n+' · '+fe,tx:tx.slice(0,6000),at:Date.now(),by:myName()}});xClose();toast('📜 Guardado en Crónicas')}};draw()}
/* ---------- ⚒️ Fabricar y alquimia ---------- */
/* [nombre, cantidad, materiales [[regex, nombre, cant]], oro (pc), herramienta [regex, nombre] o null, atributo, CD, tiempo, nota] */
const KC_REC=[
 ['Hierbas curativas',2,[],0,null,'wis',12,'2 horas','Recolectar en el campo (Naturaleza/Supervivencia)'],
 ['Raciones (1 día)',2,[],0,null,'wis',12,'4 horas','Cazar o recolectar comida'],
 ['Antorcha',3,[],0,null,'wis',5,'30 minutos','Ramas y trapos'],
 ['Poción de curación',1,[[/hierbas? curativas?/i,'Hierbas curativas',2]],2500,[/herborister|herbolar/i,'Kit de herboristería'],'int',13,'1 día','Cura 2d4+2'],
 ['Antitoxina',1,[[/hierbas? curativas?/i,'Hierbas curativas',1]],1000,[/herborister|herbolar/i,'Kit de herboristería'],'int',12,'medio día',''],
 ['Poción de curación mayor',1,[[/hierbas? curativas?/i,'Hierbas curativas',4],[/^poci[oó]n de curaci[oó]n$/i,'Poción de curación',1]],10000,[/herborister|herbolar/i,'Kit de herboristería'],'int',16,'3 días','Cura 4d4+4'],
 ['Fuego de alquimista',1,[[/aceite/i,'Aceite (frasco)',1]],1500,[/alquimista/i,'Suministros de alquimista'],'int',14,'1 día',''],
 ['Ácido (vial)',1,[],1000,[/alquimista/i,'Suministros de alquimista'],'int',13,'1 día',''],
 ['Veneno básico (vial)',1,[[/mandr[aá]gora|hierbas?/i,'Raíz de mandrágora o hierbas',1]],3000,[/envenenador|veneno/i,'Kit de envenenador'],'int',14,'1 día','1d4 de veneno extra en un arma'],
 ['Flechas',10,[],100,[/tallista|carpinter|flecher/i,'Herramientas de tallista'],'dex',10,'medio día',''],
 ['Virotes',10,[],100,[/tallista|carpinter|herrer/i,'Herramientas de tallista'],'dex',10,'medio día',''],
 ['Pergamino de conjuro',1,[[/pergamino en blanco|papel|pergamino \(/i,'Pergamino en blanco',1],[/tinta/i,'Tinta',1]],1500,null,'int',12,'1 día','Truco: 15 po, CD 12 · Nivel 1: 25 po, CD 13 (tenés que conocer el conjuro)']];
function kcHas(c,re){return(c.inv||[]).filter(i=>re.test(i.name||'')).reduce((a,i)=>a+(+i.qty||0),0)}
function kcDlg(){if(VIEW||!S)return toast('Abrí tu personaje para fabricar');const c=S;
  const b=xModal('⚒️ Fabricar y alquimia',`<p class="kgI">Con materiales, oro y la herramienta justa hacés pociones, munición y más. Tirás 1d20 + el atributo (+ tu competencia si tenés la herramienta). Si fallás por 5 o más se pierden los materiales.</p>
    ${KC_REC.map((r,i)=>{const tl=!r[4]||kcHas(c,r[4][0])>0;const mt=r[2].every(m=>kcHas(c,m[0])>=m[2]);const gold=rxPurse(c)>=r[3];const ok=tl&&mt&&gold;
      return`<div class="knR"><div class="knRn"><b>${esc(r[0])}${r[1]>1?' ×'+r[1]:''}</b><small>${[r[2].map(m=>`${m[2]}× ${esc(m[1])} ${kcHas(c,m[0])>=m[2]?'✅':'❌'}`).join(', '),r[3]?rxPrice(r[3])+(gold?' ✅':' ❌'):'',r[4]?'🔧 '+esc(r[4][1])+(tl?' ✅':' ❌'):'',ATTR_NAME(r[5])+' CD '+r[6],'⏳ '+r[7]].filter(Boolean).join(' · ')}</small>${r[8]?`<small>${esc(r[8])}</small>`:''}</div>
      <button type="button" data-kc="${i}"${ok?'':' disabled'}>Fabricar</button></div>`}).join('')}`,{wide:true});
  b.querySelectorAll('[data-kc]').forEach(x=>x.onclick=()=>kcDo(+x.dataset.kc))}
function ATTR_NAME(k){return({str:'FUE',dex:'DES',con:'CON',int:'INT',wis:'SAB',cha:'CAR'})[k]||k}
async function kcDo(i){const c=S;const r=KC_REC[i];if(!r||!c)return;let name=r[0],cost=r[3],cd=r[6];
  if(name==='Pergamino de conjuro'){const sp=(c.spells||[]).map(x=>SPI[x.i]).filter(s=>s&&s.l<=1);if(!sp.length)return toast('No conocés trucos ni conjuros de nivel 1');
    const v=await cmbForm('📜 ¿Qué conjuro copiás?',`<label>Conjuro<select name="s">${sp.map(s=>`<option value="${s.i}">${esc(s.n)} (${s.l?'nivel 1':'truco'})</option>`).join('')}</select></label>`,'Seguir');if(!v)return;const s=SPI[v.s];if(!s)return;name='Pergamino de '+s.n;if(s.l>=1){cost=2500;cd=13}}
  if(rxPurse(c)<cost)return toast('💸 No te alcanza el oro');const tool=r[4]&&kcHas(c,r[4][0])>0;const pbv=tool?pb():0;const m=mod(r[5]);const d=1+Math.floor(Math.random()*20);const tot=d+m+pbv;const ok=tot>=cd||d===20;const lose=!ok&&tot<=cd-5;
  const take=()=>{r[2].forEach(mt=>{let need=mt[2];(c.inv||[]).forEach(it=>{if(need>0&&mt[0].test(it.name||'')){const u=Math.min(need,+it.qty||0);it.qty=(+it.qty||0)-u;need-=u}})});c.inv=(c.inv||[]).filter(it=>+it.qty>0||it.qty==null);if(cost)rxPay(c,cost)};
  if(ok||lose)take();if(ok){const ex=(c.inv=c.inv||[]).find(y=>kNorm(y.name)===kNorm(name));const q=r[1];if(ex)ex.qty=(+ex.qty||0)+q;else c.inv.push({name,qty:q,note:r[8]||''})}
  save();try{buildInv();buildAtks()}catch(e){}const det=`🎲 ${d}${m>=0?'+':''}${m}${pbv?'+'+pbv:''} = ${tot} contra CD ${cd}`;
  xMsg(`⚒️ ${c.name||''} ${ok?'fabrica':'intenta fabricar'} ${name}${r[1]>1&&ok?' ×'+r[1]:''}: ${det} → ${ok?'✅ ¡Le salió!':lose?'❌ Se arruinó y perdió los materiales':'❌ No le salió (no perdió nada)'} · ⏳ ${r[7]}`);
  toast(ok?'✅ '+name+' al inventario':lose?'❌ Se arruinaron los materiales':'❌ No salió; podés volver a intentar');kcDlg()}
/* ---------- eventos y menú ---------- */
{const _kmom=cmbOnMsg;cmbOnMsg=function(d){try{if(d&&d.ev==='insp'&&d.I){kiApply(d.I);return}if(d&&d.ev==='trvEat'&&d.E){ktEat(d.E);return}}catch(e){}return _kmom.apply(this,arguments)}}
{const _kmst=xStale;xStale=function(id,d){try{if(d&&d.k==='msg'&&Date.now()-(+d.at||0)<3*86400e3){if(d.ev==='insp'&&d.I)kiApply(d.I);if(d.ev==='trvEat'&&d.E)ktEat(d.E)}}catch(e){}return _kmst.apply(this,arguments)}}
{const _kmxm=xMenu;xMenu=function(){_kmxm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m||m.querySelector('[data-kmm]'))return;const boss=mapBoss();
  const it=(x,ic,t,sub)=>`<button type="button" data-kmm="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;const g=kgMineG();
  m.insertAdjacentHTML('afterbegin',it('grp','🛡️','Grupos de aventureros',g?'Tu grupo: '+esc(g.em||'')+' '+esc(g.n):'Armá el grupo y sumá a los personajes')+it('fac','⚜️','Facciones y reputación','Quién los quiere y quién los odia')
    +(boss?it('dm','🧙','Pantalla del master','Reglas rápidas, el grupo de un vistazo y notas secretas')+it('trv','🧭','Viaje'+(ktTok()?' (en curso)':''),'Millas, días, raciones y encuentros en el mapa del mundo')+it('insp','✨','Dar inspiración','A uno o a todo el grupo')+it('res','📝','Resumen de la sesión','Qué pasó, quién pegó más; se guarda en Crónicas'):it('craft','⚒️','Fabricar y alquimia','Pociones, munición, pergaminos y más')));
  m.querySelectorAll('[data-kmm]').forEach(x=>x.onclick=()=>{const a=x.dataset.kmm;xClose();({grp:kgDlg,fac:kfDlg,dm:kdDlg,trv:ktDlg,insp:kiGive,res:krDlg,craft:kcDlg})[a]()})}catch(e){}}}
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}
(function(){const st=document.createElement('style');st.textContent=`.kmG{border:1.5px solid var(--gc,rgba(140,90,30,.4));border-radius:10px;padding:8px;margin:0 0 8px}.kmGh{display:flex;gap:8px;align-items:center}.kmGh>div{flex:1;min-width:0;display:flex;flex-direction:column}.kmGh small{opacity:.75;font-size:.8em}
.kmGe{font-size:1.9em;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:color-mix(in srgb,var(--gc,#b8862e) 25%,transparent)}.kmMs{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.kmM{display:flex;gap:6px;align-items:center;padding:4px 8px 4px 4px;border-radius:20px;background:rgba(140,90,30,.1);font-size:.85em}.kmM img,.kmM .ic{width:26px;height:26px;border-radius:50%;object-fit:cover}.kmM>span{display:flex;flex-direction:column}.kmM small{opacity:.75;font-size:.8em}
.kmRps{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;font-size:.8em}.kmEm{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.kmEm button{padding:4px;min-width:34px;background:transparent;color:inherit;border:1.5px solid rgba(140,90,30,.3);box-shadow:none;font-size:1.2em}.kmEm button.on{outline:3px solid var(--acc,#c8902e);outline-offset:1px}
.kmTg{display:block;font-size:.72em!important;font-weight:700}.kmSh{float:right;padding:0 4px;background:transparent;border:0;box-shadow:none;font-size:1em;cursor:pointer}
.kfR{display:flex;align-items:center;gap:6px;margin:5px 0;font-size:.88em}.kfR>span{min-width:90px}.kfBar{flex:1;height:8px;border-radius:4px;background:rgba(140,90,30,.15);position:relative;overflow:hidden}.kfBar i{position:absolute;top:0;bottom:0}.kfBar i:first-child{border-left:2px solid rgba(0,0,0,.35)}.kfR button{padding:2px 9px}
.tok>.ktTag{position:absolute;left:50%;top:-16px;transform:translateX(-50%);font-size:10px;white-space:nowrap;background:rgba(0,0,0,.75);color:#fff;padding:1px 5px;border-radius:6px;pointer-events:none;z-index:3}
.kdR{border-bottom:1px solid rgba(140,90,30,.18);padding:5px 0}.kdR summary{cursor:pointer;font-weight:600}.kdR p{margin:4px 0 2px;font-size:.9em}.kdT{width:100%;border-collapse:collapse;font-size:.88em;margin-top:6px}.kdT td,.kdT th{padding:5px 4px;border-bottom:1px solid rgba(140,90,30,.18);text-align:left}`;(document.body||document.head).appendChild(st)})();
