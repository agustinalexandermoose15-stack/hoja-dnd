/* =================== rules_e: conectados, regalos, imagen a todos, deshacer vida, votaciones, estadísticas, niebla a mano =================== */
const RE={on:{},sub:null,db:null,hb:null,undo:[],noRec:0,fog:{edit:false,mode:0,br:1,pd:false,dirty:false,T:null}};
(function(){const css=`
.tok.reOn::before,.tok.reOff::before{content:'';position:absolute;top:-3px;right:calc(50% - 22px);width:10px;height:10px;border-radius:50%;border:2px solid #111;z-index:3;pointer-events:none}
.tok.reOn::before{background:#3fb950}.tok.reOff::before{background:#6e7681}.tok.reOff .tim{filter:grayscale(.6);opacity:.8}
.reDotTx{font-size:.85em}.reWho{display:flex;flex-direction:column;gap:6px;margin:4px 0}.reWho div{display:flex;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid var(--line);border-radius:8px}
.reGift{padding:2px 7px!important;min-width:0}.reGiveCo{margin:6px 0 2px;font-size:.9em}
.reImg{text-align:center}.reImg img{max-width:100%;max-height:72vh;border-radius:10px}
.rePoll .reOp{display:block;width:100%;text-align:left;margin:6px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card,transparent);position:relative;overflow:hidden}
.rePoll .reOp.me{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc) inset}.rePoll .reOp i{position:absolute;left:0;top:0;bottom:0;background:var(--acc);opacity:.18;pointer-events:none}
.rePoll .reOp b{position:relative}.rePoll .reOp small{position:relative;display:block;color:var(--mut)}
.reSt{width:100%;border-collapse:collapse;font-size:.9em}.reSt th,.reSt td{padding:4px 5px;border-bottom:1px solid var(--line);text-align:center}.reSt td:first-child,.reSt th:first-child{text-align:left}
.reAw{display:flex;flex-direction:column;gap:3px;margin:0 0 8px}
#reFogCv{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#reFogCv[hidden]{display:none!important}
#mapStage.reFogEd #reFogCv{pointer-events:auto;touch-action:none;cursor:crosshair;z-index:6}#mapStage.reFogEd #mapTokens{pointer-events:none;opacity:.5}
.tok.reFogHid{display:none!important}
#reFogBar{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:2000;display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:96vw;padding:7px;border-radius:12px;background:rgba(20,20,28,.94);border:1px solid #444;box-shadow:0 4px 18px #0008}
#reFogBar[hidden]{display:none!important}#reFogBar button{padding:6px 9px;border-radius:8px;border:1px solid #555;background:#2a2a36;color:#eee;font-size:.88em}
#reFogBar button.on{background:#5b4bd6;border-color:#8b7bff}#reFogBar button.ok{background:#238636;border-color:#2ea043}#reFogBar span{width:100%;text-align:center;color:#bbb;font-size:.78em}`;
  const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* ---------- 1) quién está conectado ---------- */
function reBeat(){if(!MESA.db||!MESA.uid)return;try{MESA.db.doc('gente/'+MESA.uid).set({at:document.hidden?0:Date.now(),n:myName()}).catch(()=>{})}catch(e){}}
function reOnline(key){if(!key)return null;if(key===MESA.uid)return true;const d=RE.on[key];if(!d)return null;return Date.now()-(+d.at||0)<150000}
function reGenteSub(){if(!MESA.db||!MESA.uid)return;if(RE.db===MESA.db&&RE.sub)return;try{RE.sub&&RE.sub()}catch(e){}RE.db=MESA.db;RE.on={};
  try{RE.sub=MESA.db.collection('gente').onSnapshot(s=>{const o={};s.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});RE.on=o;reDots()},()=>{})||(()=>{})}catch(e){RE.sub=null}
  reBeat();clearInterval(RE.hb);RE.hb=setInterval(()=>{reBeat();reDots()},60000)}
document.addEventListener('visibilitychange',()=>{reBeat();if(!document.hidden)setTimeout(reDots,500)});
setInterval(()=>{try{if(MESA.db&&MESA.uid&&RE.db!==MESA.db)reGenteSub()}catch(e){}},3000);
function reDots(){try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;let on=null;if(t&&t.t==='c'&&t.key!==MESA.uid)on=reOnline(t.key);el.classList.toggle('reOn',on===true);el.classList.toggle('reOff',on===false)})}catch(e){}}
function reWhoTx(key){const on=reOnline(key);if(on===null)return'';const d=RE.on[key]||{};return on?'🟢 conectado':'⚫ no está'+(+d.at?' ('+ago(+d.at)+')':'')}
function reWho(){const ppl=new Map();try{mapChars().forEach(e=>{if(!ppl.has(e.key))ppl.set(e.key,{n:e.player||'Jugador',ch:[]});ppl.get(e.key).ch.push(e.char.name||'')})}catch(e){}
  Object.entries(RE.on).forEach(([k,d])=>{if(!ppl.has(k))ppl.set(k,{n:d.n||'Jugador',ch:[]})});
  const rows=[...ppl.entries()].map(([k,p])=>{const on=k===MESA.uid?true:reOnline(k);return{k,p,on}}).sort((a,b)=>(b.on===true)-(a.on===true)||a.p.n.localeCompare(b.p.n));
  xModal('🟢 Quién está conectado',rows.length?`<div class="reWho">${rows.map(r=>`<div><span>${r.on===true?'🟢':'⚫'} <b>${esc(r.p.n)}</b>${r.k===MESA.uid?' (vos)':''}${r.p.ch.length?`<br><small class="muted">${esc(r.p.ch.filter(Boolean).join(', '))}</small>`:''}</span><small class="muted">${r.k===MESA.uid?'ahora':r.on===null?'sin datos':r.on?'ahora':(RE.on[r.k]&&+RE.on[r.k].at?ago(+RE.on[r.k].at):'hace rato')}</small></div>`).join('')}</div>
    <p class="muted" style="font-size:.82em">“Conectado” es que tiene la app abierta en este momento. Si alguien la deja en segundo plano, a los 2 o 3 minutos pasa a ⚫.</p>`:'<p class="muted">Todavía no hay nadie en la mesa.</p>',{})}

/* ---------- 2) pasar objetos y dinero ---------- */
function rePeople(){let L=[];try{L=mapChars().filter(e=>e.key!==MESA.uid&&!isBlankChar(e.char))}catch(e){}return L}
async function reGive(i){if(VIEW||!S)return toast('Abrí tu personaje para pasar cosas');if(!MESA.db)return toast('Entrá a una mesa para pasarle cosas a otro jugador');
  const L=rePeople();if(!L.length)return toast('No hay otros personajes en la mesa');const coin=i==null;const it=coin?null:S.inv[i];if(!coin&&!it)return;const mxq=Math.max(1,+(it&&it.qty)||1);
  const opts=L.map(e=>`<option value="${esc(e.key+'|'+e.char.id)}">${esc(e.char.name||'Sin nombre')} (${esc(e.player||'')})${reOnline(e.key)===false?' ⚫':''}</option>`).join('');
  const co=S.coins||{};const html=`<label>¿A quién?<select name="to">${opts}</select></label>`+(coin?COINS.map(([k,l])=>`<label>${l} <small class="muted">(tenés ${+co[k]||0})</small><input name="c_${k}" type="number" min="0" max="${+co[k]||0}" placeholder="0"></label>`).join('')
    :`<p><b>${esc(it.name||'Objeto')}</b>${mxq>1?` · tenés ${mxq}`:''}</p>${mxq>1?`<label>Cantidad<input name="n" type="number" min="1" max="${mxq}" value="1"></label>`:''}`);
  const v=await cmbForm(coin?'🎁 Pasar dinero':'🎁 Pasar objeto',html,'🎁 Pasar');if(!v)return;const [key,cid]=String(v.to||'').split('|');const who=L.find(e=>e.key===key&&e.char.id===cid);if(!who)return;
  const G={id:'gv'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),to:key,cid,tn:who.char.name||'',from:S.name||myName(),it:[],co:{}};
  if(coin){COINS.forEach(([k])=>{const n=Math.max(0,Math.floor(+v['c_'+k]||0));if(!n)return;if(n>(+co[k]||0)){G.bad=1;return}G.co[k]=n});if(G.bad)return toast('No tenés tanta plata');if(!Object.keys(G.co).length)return toast('Poné cuánto querés pasar');
    S.coins=S.coins||{};Object.entries(G.co).forEach(([k,n])=>S.coins[k]=(+S.coins[k]||0)-n)}
  else{const n=Math.max(1,Math.min(mxq,Math.floor(+v.n||1)));G.it.push({name:it.name||'Objeto',qty:n,note:it.note||''});it.qty=mxq-n;if(it.qty<=0)S.inv.splice(i,1)}
  const desc=[...Object.entries(G.co).map(([k,n])=>n+' '+k.toUpperCase()),...G.it.map(x=>(x.qty>1?x.qty+'× ':'')+x.name)].join(', ');
  delete G.bad;save();buildAll();xMsg('🎁 '+G.from+' le pasa '+desc+' a '+G.tn,{ev:'give',G});
  toast('🎁 Le pasaste '+desc+' a '+G.tn+(reOnline(key)===false?' (le llega cuando abra la app)':''))}
async function reGiveApply(G){if(!G||G.to!==MESA.uid)return;const c=xMyChar(G.to,G.cid);if(!c)return;if(!(await xOnce(G.id)))return;c.coins=c.coins||{};c.inv=c.inv||[];
  Object.entries(G.co||{}).forEach(([k,n])=>c.coins[k]=(+c.coins[k]||0)+(+n||0));
  (G.it||[]).forEach(it=>{const ex=c.inv.find(x=>String(x.name).toLowerCase()===String(it.name).toLowerCase());if(ex)ex.qty=(+ex.qty||0)+(+it.qty||1);else c.inv.push({name:it.name,qty:+it.qty||1,note:it.note||('de '+G.from)})});
  xSave();xRefreshMine(c);toast('🎁 '+(G.from||'Alguien')+' le pasó a '+c.name+': '+[...Object.entries(G.co||{}).map(([k,n])=>n+' '+k.toUpperCase()),...(G.it||[]).map(i=>(i.qty>1?i.qty+'× ':'')+i.name)].join(', '));try{xChime()}catch(e){}}
const _reBuildInv=buildInv;buildInv=function(){_reBuildInv.apply(this,arguments);try{if(!S||VIEW)return;const list=$('invList');if(!list)return;
  list.querySelectorAll('.invrow').forEach((row,i)=>{if(row.querySelector('[data-regive]')||!S.inv[i])return;const del=row.querySelector('[data-invdel]');const b=document.createElement('button');b.type='button';b.className='ghost reGift';b.dataset.regive=i;b.dataset.locked='';b.title='Pasárselo a otro jugador';b.textContent='🎁';if(del)row.insertBefore(b,del);else row.appendChild(b)});
  const cr=$('coinRow');if(cr&&!$('reGiveCo')){cr.insertAdjacentHTML('afterend','<div class="reGiveCo"><button type="button" class="ghost" id="reGiveCo" data-locked="">🎁 Pasar dinero a otro jugador</button></div>')}}catch(e){}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-regive],#reGiveCo');if(!b)return;e.preventDefault();e.stopPropagation();reGive(b.id==='reGiveCo'?null:+b.dataset.regive)},true);

/* ---------- 3) mostrar una imagen a todos ---------- */
function reImgShow(I,auto){if(!I||!okImg(I.img))return;const m=$('xModal');if(auto&&m&&!m.hidden){toast('🖼️ '+(I.by||'El master')+' mostró una imagen: tocá ✨ → 🖼️ Última imagen');return}
  xModal('🖼️ '+esc(I.t||'Imagen'),`<div class="reImg"><img src="${I.img}" alt=""></div><p class="muted" style="font-size:.82em">De ${esc(I.by||'el master')}. Queda guardada en ✨ → 🖼️ Última imagen.</p>`,{wide:true})}
function reImgGot(d){const I=d.I;if(!I||!okImg(I.img))return;try{localStorage.setItem('reLastImg',JSON.stringify(I))}catch(e){}if(d.u===MESA.uid)return;reImgShow(I,true);try{xChime()}catch(e){}}
function reImgLast(){let I=null;try{I=JSON.parse(localStorage.getItem('reLastImg')||'null')}catch(e){}if(!I)return toast('Todavía no se mostró ninguna imagen');reImgShow(I)}
function reImgSend(){if(!mapBoss())return toast('Las imágenes para todos las manda el master');const b=xModal('🖼️ Mostrar una imagen a todos',`<label>Título (opcional)<input id="reImT" maxlength="80" placeholder="Ej: La carta del duque"></label>
  <div class="xbtns"><button type="button" id="reImPick">📷 Elegir imagen</button><span id="reImOk" class="muted"></span></div><div class="cab"><button class="go" id="reImGo">🖼️ Mostrar a todos</button></div>
  <p class="muted" style="font-size:.82em">Se le abre en la pantalla a cada jugador (una carta, un mapa del tesoro, la cara de un PNJ…).</p>`,{});
  let img='';b.querySelector('#reImPick').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;try{img=await rcImg(f);$('reImOk').textContent='✔ imagen lista'}catch(e){toast('No pude leer esa imagen')}};i.click()};
  b.querySelector('#reImGo').onclick=()=>{if(!img)return toast('Elegí una imagen primero');const I={id:'im'+Date.now().toString(36),img,t:$('reImT').value.trim().slice(0,80),by:(!VIEW&&S&&S.name&&!mapBoss()?S.name:'El master')};
    try{localStorage.setItem('reLastImg',JSON.stringify(I))}catch(e){}xMsg('🖼️ '+I.by+' muestra una imagen'+(I.t?': '+I.t:''),{ev:'img',I});xClose();toast('🖼️ Imagen mostrada a todos')}}

/* ---------- 4) deshacer el último cambio de vida ---------- */
function rePush(u){u.at=Date.now();RE.undo.push(u);RE.undo=RE.undo.slice(-15)}
function reUndoTop(){RE.undo=RE.undo.filter(u=>Date.now()-u.at<30*60e3);return RE.undo[RE.undo.length-1]||null}
const _reMh=manualHp;manualHp=function(e,v){const own=e&&e.mine?DB.chars.find(x=>x.id===e.char.id):null;const prev=own?+own.hpCur||0:0;const r=_reMh.apply(this,arguments);
  try{if(!RE.noRec&&e&&e.char&&v){if(own){if((+own.hpCur||0)!==prev)rePush({t:'own',list:[[own.id,prev]],lbl:(own.name||'')+' '+(v>0?'+':'−')+Math.abs(v)+' PV'})}
    else if(mapBoss()){rePush({t:'o',key:e.key,id:e.char.id,v,lbl:(e.char.name||'')+' '+(v>0?'+':'−')+Math.abs(v)+' PV'});
      if(reOnline(e.key)===false){try{clearTimeout((window.RD_HPW||{})[e.key])}catch(x){}toast('⏳ '+(e.player||'Ese jugador')+' no tiene la app abierta: el cambio se le aplica cuando entre')}}}}catch(x){}
  try{reUndoBtn()}catch(x){}return r};
const _reSetF=setFicha;setFicha=function(id,o){try{const f=MAP.fichas[id];if(!RE.noRec&&f&&o&&('hp' in o||'dt' in o||'tmp' in o)){const prev={};['hp','dt','tmp'].forEach(k=>{if(k in o)prev[k]=f[k]==null?0:f[k]});
    const nv='hp' in o?o.hp:null;const d=nv!=null?(+nv||0)-(+f.hp||0):0;if(JSON.stringify(prev)!==JSON.stringify(Object.fromEntries(Object.keys(prev).map(k=>[k,o[k]]))))rePush({t:'f',fid:id,prev,lbl:(f.name||'Ficha')+(d?' '+(d>0?'+':'−')+Math.abs(d)+' PV':'')})}}catch(e){}
  return _reSetF.apply(this,arguments)};
const _reAR=applyRoll;applyRoll=async function(id,d){const snap=DB.chars.map(c=>[c.id,+c.hpCur||0]);const r=await _reAR.apply(this,arguments);
  try{const ch=snap.filter(([cid,h])=>{const c=DB.chars.find(x=>x.id===cid);return c&&(+c.hpCur||0)!==h});if(ch.length){const c0=DB.chars.find(x=>x.id===ch[0][0]);const dv=(+c0.hpCur||0)-ch[0][1];
    rePush({t:'own',list:ch,lbl:(c0.name||'')+' '+(dv>0?'+':'−')+Math.abs(dv)+' PV ('+(d.c||d.p||'')+')'});reUndoBtn()}}catch(e){}return r};
function reUndo(){const u=reUndoTop();if(!u)return toast('No hay ningún cambio de vida para deshacer');RE.undo.pop();RE.noRec=1;
  try{if(u.t==='own'){u.list.forEach(([cid,h])=>{const c=DB.chars.find(x=>x.id===cid);if(!c)return;c.hpCur=h;try{if(!VIEW&&S.id===c.id)sync()}catch(e){}xRefreshMine(c)});save();
      try{if(MAP.mini&&MAP.mini.key===MESA.uid)openMini(MAP.mini.key,MAP.mini.id)}catch(e){}}
    else if(u.t==='o'){const e=mapChars().find(x=>x.key===u.key&&x.char.id===u.id);if(!e){toast('Ese personaje ya no está en la mesa');return}manualHp(e,-u.v)}
    else if(u.t==='f'){if(!MAP.fichas[u.fid]){toast('Esa ficha ya no está en el mapa');return}setFicha(u.fid,u.prev);try{if(MAP.miniF===u.fid)openMiniF(u.fid)}catch(e){}}
    toast('↩️ Deshecho: '+u.lbl)}finally{RE.noRec=0;try{renderTokens()}catch(e){}reUndoBtn()}}
function reUndoBtn(){try{const box=$('mapMini');if(!box||box.hidden)return;const ctl=box.querySelector('.msHpCtl');if(!ctl)return;let b=ctl.querySelector('[data-reundo]');const u=reUndoTop();
  if(!u){if(b)b.remove();return}if(!b){b=document.createElement('button');b.type='button';b.dataset.reundo='1';b.textContent='↩️';ctl.appendChild(b)}b.title='Deshacer: '+u.lbl}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-reundo]');if(!b)return;e.preventDefault();e.stopPropagation();reUndo()},true);
const _reOM=openMini;openMini=function(key,id){const r=_reOM.apply(this,arguments);try{reUndoBtn();if(key!==MESA.uid){const tx=reWhoTx(key);const sub=[...document.querySelectorAll('#mapMini .msHead .msSub')].find(x=>x.textContent.includes('👤'));if(tx&&sub&&!sub.querySelector('.reDotTx'))sub.insertAdjacentHTML('beforeend',` · <span class="reDotTx">${tx}</span>`)}}catch(e){}return r};
const _reOMF=openMiniF;openMiniF=function(){const r=_reOMF.apply(this,arguments);try{reUndoBtn()}catch(e){}return r};

/* ---------- 5) votaciones ---------- */
function rePollVotes(P){return Object.entries(MAP.metas||{}).filter(([k,v])=>k.startsWith('_vote_')&&v&&v.pid===P.id).map(([k,v])=>({uid:k.slice(6),o:+v.o,n:v.n||'Alguien'}))}
function rePollHtml(){const P=(MAP.metas||{})._poll;if(!P||!P.id)return'<p class="muted">No hay ninguna votación todavía.</p>';const V=rePollVotes(P);const mine=V.find(x=>x.uid===MESA.uid);const tot=V.length||1;
  return`<div class="rePoll"><p><b>${esc(P.q||'¿Qué hacemos?')}</b><br><small class="muted">La armó ${esc(P.by||'alguien')} · ${V.length} voto${V.length===1?'':'s'}${P.open?'':' · 🔒 cerrada'}</small></p>
    ${(P.ops||[]).map((o,i)=>{const w=V.filter(x=>x.o===i);return`<button type="button" class="reOp${mine&&mine.o===i?' me':''}" data-revo="${i}"${P.open?'':' disabled'}><i style="width:${Math.round(100*w.length/tot)}%"></i><b>${esc(o)} — ${w.length}</b>${w.length?`<small>${esc(w.map(x=>x.n).join(', '))}</small>`:''}</button>`}).join('')}
    <div class="xbtns">${P.open&&(P.uid===MESA.uid||mapBoss())?'<button type="button" data-repc="1">🔒 Cerrar votación</button>':''}<button type="button" data-repn="1">➕ Nueva votación</button></div></div>`}
function rePollShow(auto){const m=$('xModal');if(auto&&m&&!m.hidden&&!$('rePollBox')){toast('🗳️ Hay una votación nueva: tocá ✨ → 🗳️ Votación');return}
  const b=xModal('🗳️ Votación','<div id="rePollBox"></div>',{});rePollRender()}
function rePollRender(){const box=$('rePollBox');if(!box)return;box.innerHTML=rePollHtml();
  box.querySelectorAll('[data-revo]').forEach(x=>x.onclick=()=>rePollVote(+x.dataset.revo));const c=box.querySelector('[data-repc]');if(c)c.onclick=rePollClose;const n=box.querySelector('[data-repn]');if(n)n.onclick=rePollNew}
async function rePollVote(i){const P=(MAP.metas||{})._poll;if(!P||!P.open||!MESA.db)return;const v={pid:P.id,o:i,n:(!VIEW&&S&&S.name)||myName()};MAP.metas['_vote_'+MESA.uid]=v;rePollRender();
  try{await MESA.db.doc('mapameta/_vote_'+MESA.uid).set(v)}catch(e){toast('No se pudo guardar el voto')}}
async function rePollNew(){if(!MESA.db)return toast('Entrá a una mesa para votar');xClose();const v=await cmbForm('🗳️ Nueva votación',`<label>Pregunta<input name="q" maxlength="120" placeholder="¿Vamos al bosque o a la cueva?"></label><label>Opciones (una por renglón)<textarea name="o" rows="4" placeholder="Bosque&#10;Cueva"></textarea></label>`,'🗳️ Lanzar');
  if(!v)return;const ops=String(v.o||'').split('\n').map(s=>s.trim()).filter(Boolean).slice(0,8);if(ops.length<2)return toast('Poné por lo menos dos opciones, una por renglón');
  const P={id:'vt'+Date.now().toString(36),q:String(v.q||'').trim().slice(0,120)||'¿Qué hacemos?',ops:ops.map(s=>s.slice(0,60)),by:(!VIEW&&S&&S.name)||myName(),uid:MESA.uid,at:Date.now(),open:1};
  MAP.metas._poll=P;try{await MESA.db.doc('mapameta/_poll').set(P)}catch(e){return toast('No se pudo crear la votación')}xMsg('🗳️ Votación: '+P.q,{ev:'poll',V:{id:P.id}});rePollShow()}
async function rePollClose(){const P=(MAP.metas||{})._poll;if(!P)return;const V=rePollVotes(P);const n=(P.ops||[]).map((o,i)=>[o,V.filter(x=>x.o===i).length]).sort((a,b)=>b[1]-a[1]);
  const Q=Object.assign({},P,{open:0});MAP.metas._poll=Q;try{await MESA.db.doc('mapameta/_poll').set(Q)}catch(e){}
  xMsg('🗳️ Resultado de “'+P.q+'”: '+n.map(x=>x[0]+' '+x[1]).join(' · ')+(n.length>1&&n[0][1]===n[1][1]?' (empate)':' → gana '+n[0][0]));rePollRender()}
const _reMeta=cmbOnMeta;cmbOnMeta=function(){const r=_reMeta.apply(this,arguments);try{rePollRender()}catch(e){}try{reFogDraw()}catch(e){}return r};

/* ---------- 6) estadísticas de dados ---------- */
function reStatsData(){const P={};Object.values(RLOG.docs||{}).forEach(d=>{if(!d||d.k==='msg'||d.man||d.l==='Ajuste de vida del master'||Date.now()-(+d.at||0)>12*3600e3)return;const n=String(d.c||d.p||'Alguien');const s=P[n]||(P[n]={n,r:0,d20:[],n20:0,n1:0,dmg:0,heal:0});s.r++;
  (d.dice||[]).forEach(x=>{if(Array.isArray(x)&&+x[0]===20){const v=+x[1];s.d20.push(v);if(v===20)s.n20++;if(v===1)s.n1++}});
  if(d.k==='dmg')s.dmg+=+d.t||0;if(d.k==='heal')s.heal+=+d.t||0});
  return Object.values(P).map(s=>Object.assign(s,{avg:s.d20.length?s.d20.reduce((a,b)=>a+b,0)/s.d20.length:0}))}
function reStatsAw(L){const aw=[];const best=(f,ok)=>{const c=L.filter(ok||(()=>true));if(!c.length)return null;return c.reduce((a,b)=>f(b)>f(a)?b:a)};
  let x=best(s=>s.n20,s=>s.n20>0);if(x)aw.push('🎯 Más 20 naturales: '+x.n+' ('+x.n20+')');x=best(s=>s.n1,s=>s.n1>0);if(x)aw.push('🤡 Más 1 naturales: '+x.n+' ('+x.n1+')');
  x=best(s=>s.avg,s=>s.d20.length>=3);if(x)aw.push('🍀 El más suertudo: '+x.n+' (promedio '+x.avg.toFixed(1)+' en el d20)');x=best(s=>-s.avg,s=>s.d20.length>=3);if(x&&L.filter(s=>s.d20.length>=3).length>1)aw.push('💀 El más yeta: '+x.n+' (promedio '+x.avg.toFixed(1)+')');
  x=best(s=>s.dmg,s=>s.dmg>0);if(x)aw.push('💥 Más daño tirado: '+x.n+' ('+x.dmg+')');x=best(s=>s.heal,s=>s.heal>0);if(x)aw.push('💚 Más curación: '+x.n+' ('+x.heal+')');return aw}
function reStats(){const L=reStatsData().sort((a,b)=>b.n20-a.n20||b.avg-a.avg);if(!L.length)return xModal('📊 Estadísticas de dados','<p class="muted">Todavía no hay tiradas en esta sesión (cuentan las de las últimas 12 horas).</p>',{});
  const aw=reStatsAw(L);const b=xModal('📊 Estadísticas de dados',`<div class="reAw">${aw.map(a=>`<div>${esc(a)}</div>`).join('')}</div>
    <table class="reSt"><tr><th>Quién</th><th>Tiradas</th><th>d20</th><th>Prom.</th><th>20</th><th>1</th><th>Daño</th></tr>${L.map(s=>`<tr><td>${esc(s.n)}</td><td>${s.r}</td><td>${s.d20.length}</td><td>${s.d20.length?s.avg.toFixed(1):'—'}</td><td>${s.n20}</td><td>${s.n1}</td><td>${s.dmg||''}</td></tr>`).join('')}</table>
    <p class="muted" style="font-size:.82em">Cuenta las tiradas de las últimas 12 horas.</p><div class="cab"><button class="go" type="button" id="reStSh">📢 Mandarlo al chat</button></div>`,{wide:true});
  b.querySelector('#reStSh').onclick=()=>{xMsg('📊 Estadísticas de la sesión — '+(aw.length?aw.join(' · '):'pocas tiradas todavía'));xClose();toast('📢 Mandado al chat')}}

/* ---------- 7) niebla pintada a mano ---------- */
function reFogKey(){return'_mf_'+(MAP.view||'main')}
function reFogDoc(){const d=(MAP.metas||{})[reFogKey()];return d&&d.on&&+d.c>0&&+d.r>0&&typeof d.b==='string'?d:null}
function reFogNew(full){const A=visAspect()||1;const c=32,r=Math.max(6,Math.min(80,Math.round(c/A)));return{on:1,c,r,b:(full?'1':'0').repeat(c*r)}}
function reFogCv(){let cv=$('reFogCv');const st=$('mapStage');if(!st)return null;if(!cv){cv=document.createElement('canvas');cv.id='reFogCv';cv.hidden=true;st.insertBefore(cv,$('mapTokens'));reFogBind(cv);try{new ResizeObserver(()=>reFogDraw()).observe(st)}catch(e){}}return cv}
function reFogAt(D,x,y){const i=Math.min(D.c-1,Math.max(0,Math.floor(x*D.c))),j=Math.min(D.r-1,Math.max(0,Math.floor(y*D.r)));return D.b[j*D.c+i]==='1'}
function reFogDraw(){const cv=reFogCv();if(!cv)return;const D=MAP.open?reFogDoc():null;const boss=mapBoss();const st=$('mapStage');
  document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;const hid=!!(D&&!boss&&t&&t.t==='f'&&!(t.f&&t.f.own===MESA.uid)&&t.p&&reFogAt(D,t.p.x,t.p.y));el.classList.toggle('reFogHid',hid)});
  if(!D){cv.hidden=true;return}const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;const k=Math.min(2,window.devicePixelRatio||1,2200/Math.max(W,H));cv.hidden=false;
  if(cv.width!==Math.round(W*k)||cv.height!==Math.round(H*k)){cv.width=Math.round(W*k);cv.height=Math.round(H*k)}const x=cv.getContext&&cv.getContext('2d');if(!x)return;
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);const cw=cv.width/D.c,ch=cv.height/D.r;x.fillStyle=boss?'rgba(8,8,14,.5)':'#0b0b10';
  for(let j=0;j<D.r;j++){let i=0;while(i<D.c){if(D.b[j*D.c+i]==='1'){let e=i;while(e<D.c&&D.b[j*D.c+e]==='1')e++;x.fillRect(Math.floor(i*cw),Math.floor(j*ch),Math.ceil((e-i)*cw)+1,Math.ceil(ch)+1);i=e}else i++}}
  if(RE.fog.edit){x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1;x.beginPath();for(let i=1;i<D.c;i++){x.moveTo(i*cw,0);x.lineTo(i*cw,cv.height)}for(let j=1;j<D.r;j++){x.moveTo(0,j*ch);x.lineTo(cv.width,j*ch)}x.stroke()}}
function reFogPaint(ev){const D=reFogDoc();if(!D)return;const cv=$('reFogCv');const R=cv.getBoundingClientRect();if(!R.width)return;const fx=(ev.clientX-R.left)/R.width,fy=(ev.clientY-R.top)/R.height;
  const ci=Math.floor(fx*D.c),cj=Math.floor(fy*D.r);const rr=RE.fog.br-1;const a=D.b.split('');let ch=false;const val=RE.fog.mode?'1':'0';
  for(let j=cj-rr;j<=cj+rr;j++)for(let i=ci-rr;i<=ci+rr;i++){if(i<0||j<0||i>=D.c||j>=D.r)continue;const p=j*D.c+i;if(a[p]!==val){a[p]=val;ch=true}}
  if(!ch)return;D.b=a.join('');MAP.metas[reFogKey()]=D;RE.fog.dirty=true;reFogDraw();clearTimeout(RE.fog.T);RE.fog.T=setTimeout(reFogSave,500)}
async function reFogSave(){clearTimeout(RE.fog.T);if(!RE.fog.dirty||!MESA.db)return;RE.fog.dirty=false;const k=reFogKey();const D=MAP.metas[k]||{on:0};try{await MESA.db.doc('mapameta/'+k).set(D)}catch(e){toast('No se pudo guardar la niebla')}}
function reFogBind(cv){cv.addEventListener('pointerdown',e=>{if(!RE.fog.edit)return;e.preventDefault();e.stopPropagation();RE.fog.pd=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}reFogPaint(e)});
  cv.addEventListener('pointermove',e=>{if(!RE.fog.edit||!RE.fog.pd)return;e.preventDefault();e.stopPropagation();reFogPaint(e)});
  ['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,e=>{if(!RE.fog.pd)return;RE.fog.pd=false;reFogSave()}))}
function reFogBar(){let b=$('reFogBar');if(!b){b=document.createElement('div');b.id='reFogBar';b.hidden=true;document.body.appendChild(b)}if(!RE.fog.edit){b.hidden=true;return}b.hidden=false;
  b.innerHTML=`<button data-rf="m0" class="${RE.fog.mode?'':'on'}">🖌️ Destapar</button><button data-rf="m1" class="${RE.fog.mode?'on':''}">⬛ Tapar</button>${[1,2,3].map(n=>`<button data-rf="b${n}" class="${RE.fog.br===n?'on':''}">${['Fino','Medio','Grueso'][n-1]}</button>`).join('')}
    <button data-rf="all1">Tapar todo</button><button data-rf="all0">Destapar todo</button><button data-rf="off">🗑️ Sacar niebla</button><button data-rf="ok" class="ok">✅ Listo</button><span>Pasá el dedo por el mapa. Vos la ves transparente; los jugadores la ven negra y no ven los bichos tapados.</span>`;
  b.querySelectorAll('[data-rf]').forEach(x=>x.onclick=async()=>{const a=x.dataset.rf;const k=reFogKey();
    if(a==='m0'||a==='m1')RE.fog.mode=+a[1];else if(a[0]==='b')RE.fog.br=+a.slice(1);
    else if(a==='all1'||a==='all0'){const D=reFogDoc()||reFogNew(true);D.b=(a==='all1'?'1':'0').repeat(D.c*D.r);MAP.metas[k]=D;RE.fog.dirty=true;await reFogSave()}
    else if(a==='off'){MAP.metas[k]={on:0};RE.fog.dirty=true;await reFogSave();reFogEdit(false);toast('🌫️ Niebla sacada de este mapa');return}
    else if(a==='ok'){await reFogSave();reFogEdit(false);return}reFogBar();reFogDraw()})}
async function reFogEdit(on){if(on&&!mapBoss())return;if(on&&!MAP.open)return toast('Abrí el mapa primero');if(on)try{closeMini()}catch(e){}RE.fog.edit=!!on;const st=$('mapStage');if(st)st.classList.toggle('reFogEd',RE.fog.edit);
  if(on&&!reFogDoc()){const k=reFogKey();MAP.metas[k]=reFogNew(true);RE.fog.dirty=true;await reFogSave();RE.fog.mode=0;toast('🌫️ Tapé todo el mapa: pasá el dedo para ir destapando')}
  reFogCv();reFogBar();reFogDraw()}
const _reRT=renderTokens;renderTokens=function(){const r=_reRT.apply(this,arguments);try{reDots()}catch(e){}try{reFogDraw()}catch(e){}return r};

/* ---------- mensajes, pendientes y menú ---------- */
const _reOnMsg=cmbOnMsg;cmbOnMsg=function(d){try{if(d.ev==='give'&&d.G){reGiveApply(d.G);return}if(d.ev==='img'&&d.I){reImgGot(d);return}
  if(d.ev==='poll'&&d.V){if(d.u!==MESA.uid){try{mapSub()}catch(e){}setTimeout(()=>{rePollShow(true);try{xChime()}catch(e){}},900)}return}}catch(e){}return _reOnMsg(d)};
const _reStale=xStale;xStale=function(id,d){try{if(d&&d.k==='msg'&&d.ev==='give'&&d.G&&Date.now()-(+d.at||0)<3*86400e3)reGiveApply(d.G)}catch(e){}return _reStale(id,d)};
const _reXMenu=xMenu;xMenu=function(){_reXMenu.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m)return;const boss=mapBoss();const P=(MAP.metas||{})._poll;
    const it=(x,ic,t,sub)=>`<button type="button" data-rem="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;const u=reUndoTop();const nOn=Object.keys(RE.on).filter(k=>k!==MESA.uid&&reOnline(k)).length;
    m.insertAdjacentHTML('afterbegin',it('who','🟢','Quién está conectado',nOn?nOn+' con la app abierta además de vos':'Ver quién tiene la app abierta')+it('poll','🗳️','Votación',P&&P.open?'Hay una abierta: '+esc(P.q||''):'Que el grupo vote qué hacer')+it('st','📊','Estadísticas de dados','Quién sacó más 20, más 1 y quién es el más yeta')+it('img','🖼️','Última imagen','La última que mostró el master')+(u?it('undo','↩️','Deshacer: '+esc(u.lbl),'Vuelve la vida a como estaba'):''));
    if(boss)m.insertAdjacentHTML('beforeend',it('imgs','🖼️','Mostrar imagen a todos','Una carta, un mapa del tesoro, la cara de un PNJ…')+it('fog','🌫️','Niebla a mano'+(reFogDoc()?' (activa)':''),'Tapá el mapa y andá destapando a medida que exploran'));
    m.querySelectorAll('[data-rem]').forEach(x=>x.onclick=()=>{const a=x.dataset.rem;xClose();if(a==='who')return reWho();if(a==='poll')return P?rePollShow():rePollNew();if(a==='st')return reStats();if(a==='img')return reImgLast();
      if(a==='undo')return reUndo();if(a==='imgs')return reImgSend();if(a==='fog')return reFogEdit(true)})}catch(e){}};
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}
