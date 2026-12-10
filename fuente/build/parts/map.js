/* ---------- menú ☰ y mapa ---------- */
const MAP={bg:'',fichas:{},pos:{},sel:null,arm:null,zoom:1,subbed:false,drag:null};
const okImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(s);
function mapBoss(){return !!MESA.owner||(!!masterId()&&masterId()===MESA.uid)}
function openDrawer(v){$('drawer').hidden=!v}
$('hamb').onclick=()=>openDrawer(true);
$('drawer').onclick=e=>{if(e.target.id==='drawer')openDrawer(false)};
$('drawer').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;openDrawer(false);
  if(g==='mapa')return openMap();closeMap();
  if(g==='hoja')window.scrollTo({top:0,behavior:'smooth'});
  else if(g==='mesa'){const m=$('mesaCard');if(m)m.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(g==='salas')toast('🔒 Las salas con contraseña vienen en la próxima versión')});
function closeMap(){MAP.open=false;$('mapView').hidden=true;document.body.style.overflow=''}
function openMap(){MAP.open=true;$('mapView').hidden=false;document.body.style.overflow='hidden';mapSub();renderMap()}
$('mapBack').onclick=closeMap;
$('mapZoomIn').onclick=()=>{MAP.zoom=Math.min(4,MAP.zoom*1.25);renderStage()};
$('mapZoomOut').onclick=()=>{MAP.zoom=Math.max(0.5,MAP.zoom/1.25);renderStage()};
function mapSub(){if(MAP.subbed||!MESA.db)return;MAP.subbed=true;const db=MESA.db;
  try{db.doc('mapa/main').onSnapshot(s=>{const d=s&&s.exists?s.data()||{}:{};MAP.bg=okImg(d.bg)?d.bg:'';renderMap()},()=>{})}catch(e){}
  try{db.collection('mapafichas').onSnapshot(s=>{const o={};s.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});MAP.fichas=o;renderTokens()},()=>{})}catch(e){}
  try{db.collection('mapapos').onSnapshot(s=>{const o={};s.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});MAP.pos=o;renderSide();renderTokens()},()=>{})}catch(e){}}
function mapChars(){let list=[];try{list=mesaEntries().filter(e=>e.src==='mesa')}catch(e){}
  if(!list.length&&MESA.uid)list=DB.chars.filter(c=>!isBlankChar(c)).map(c=>({key:MESA.uid,char:c,player:DB.player||'Vos',mine:true}));
  return list}
function posOf(key,id){const d=MAP.pos[key];const p=d&&d[id];return p&&typeof p.x==='number'?p:null}
const canMoveChar=e=>mapBoss()||e.mine;
function charIconHtml(c,cls){if(okImg(c.portrait))return`<img class="${cls}" src="${c.portrait}" alt="">`;let ic='🛡️';try{const t=themeFor(c).th;if(t&&t.icon)ic=t.icon}catch(e){}return`<span class="${cls} ic">${ic}</span>`}
function renderMap(){if(!MAP.open)return;$('mapBoss').hidden=!mapBoss();
  const em=$('mapEmpty');
  if(!MESA.db){em.textContent='🔒 El mapa funciona con tu cuenta: entrá desde la app o desde hoja-dnd.floot.app.';$('mapStage').style.display='none';renderSide();return}
  if(!MAP.bg){em.innerHTML=mapBoss()?'Todavía no hay mapa. Tocá <b>🖼️ Mapa</b> arriba para subir la imagen.':'El master todavía no subió el mapa.';$('mapStage').style.display='none'}
  else{em.textContent='';$('mapStage').style.display='';if($('mapImg').getAttribute('src')!==MAP.bg)$('mapImg').src=MAP.bg}
  renderStage();renderSide();renderTokens()}
function renderStage(){$('mapStage').style.width=(MAP.zoom*100)+'%'}
function renderSide(){if(!MAP.open)return;const side=$('mapSide');const list=mapChars();
  let h='<div class="sh">Personajes</div>';
  if(!list.length)h+='<p class="muted" style="font-size:.8em">Nadie en la mesa todavía.</p>';
  h+=list.map(e=>{const c=e.char,on=!!posOf(e.key,c.id),mv=canMoveChar(e);const arm=MAP.arm&&MAP.arm.id===c.id;
    return`<button class="it${on?' on':''}${mv?'':' no'}${arm?' arm':''}" data-k="${esc(e.key)}" data-id="${esc(c.id)}">${charIconHtml(c,'')}<span>${esc(c.name||'Sin nombre')}<small>${on?'📍 en el mapa':(mv?'Tocá y después el mapa':esc(e.player))}</small></span></button>`}).join('');
  const fs=Object.entries(MAP.fichas);if(fs.length)h+='<div class="sh">Fichas del master</div>'+fs.map(([id,f])=>`<button class="it on" data-f="${esc(id)}">${okImg(f.img)?`<img src="${f.img}" alt="" style="border-radius:6px">`:'<span class="ic">👹</span>'}<span>${esc(f.name||'Ficha')}</span></button>`).join('');
  side.innerHTML=h;
  side.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const e=list.find(x=>x.char.id===b.dataset.id&&x.key===b.dataset.k);if(!e)return;
    if(posOf(e.key,e.char.id)){selectTok({t:'c',key:e.key,id:e.char.id});return}
    if(!canMoveChar(e))return toast('Ese personaje lo mueve su jugador o el master');
    if(!MAP.bg)return toast('Primero el master tiene que subir el mapa');
    MAP.arm=MAP.arm&&MAP.arm.id===e.char.id?null:{key:e.key,id:e.char.id};renderSide();if(MAP.arm)toast('Tocá en el mapa dónde lo ponés')});
  side.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>selectTok({t:'f',id:b.dataset.f}))}
function stageXY(ev){const r=$('mapStage').getBoundingClientRect();return{x:Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height))}}
$('mapStage').addEventListener('click',ev=>{if(ev.target.closest('.tok'))return;
  if(MAP.arm){const a=MAP.arm;MAP.arm=null;const p=stageXY(ev);setPos(a.key,a.id,{x:p.x,y:p.y,s:0.06});renderSide();return}
  if(MAP.sel){MAP.sel=null;renderTokens();renderSel()}});
function setPos(key,id,v){MAP.pos[key]=Object.assign({},MAP.pos[key]||{},{[id]:v});renderTokens();renderSide();
  if(!MESA.db)return;MESA.db.doc('mapapos/'+key).set({[id]:v},{merge:true}).catch(()=>toast('No se pudo mover: ¿sos el master o es tu personaje?'))}
function setFicha(id,v){if(v)MAP.fichas[id]=Object.assign({},MAP.fichas[id]||{},v);else delete MAP.fichas[id];renderTokens();renderSide();
  if(!MESA.db)return;const ref=MESA.db.doc('mapafichas/'+id);(v?ref.set(v,{merge:true}):ref.delete()).catch(()=>toast('Solo el master puede cambiar las fichas'))}
function tokList(){const out=[];mapChars().forEach(e=>{const p=posOf(e.key,e.char.id);if(p)out.push({t:'c',key:e.key,id:e.char.id,p,c:e.char,mv:canMoveChar(e),mine:e.mine})});
  Object.entries(MAP.fichas).forEach(([id,f])=>{if(typeof f.x==='number')out.push({t:'f',id,p:f,f,mv:mapBoss()})});return out}
const tkey=t=>t.t+':'+(t.key||'')+':'+t.id;
function renderTokens(){if(!MAP.open)return;const box=$('mapTokens');const list=tokList();const seen=new Set();
  list.forEach(t=>{const k=tkey(t);seen.add(k);let el=box.querySelector(`[data-tk="${CSS.escape(k)}"]`);
    if(!el){el=document.createElement('div');el.dataset.tk=k;box.appendChild(el);bindTok(el)}
    el._t=t;el.className='tok'+(t.t==='f'?' f':'')+(t.mine?' mine':'')+(t.mv?'':' lock')+(MAP.sel&&tkey(MAP.sel)===k?' sel':'');
    const name=t.t==='f'?(t.f.name||'Ficha'):(t.c.name||'');const img=t.t==='f'?(okImg(t.f.img)?`<img class="tim" src="${t.f.img}" alt="" draggable="false">`:'<span class="tim">👹</span>'):charIconHtml(t.c,'tim');
    const sig=img.length+'|'+name;if(el._sig!==sig){el._sig=sig;el.innerHTML=img+`<span class="tn">${esc(name)}</span>`}
    if(!(MAP.drag&&MAP.drag.el===el)){el.style.left=(t.p.x*100)+'%';el.style.top=(t.p.y*100)+'%'}
    el.style.width=(Math.min(.4,Math.max(.015,+t.p.s||0.06))*100)+'%'});
  box.querySelectorAll('.tok').forEach(el=>{if(!seen.has(el.dataset.tk))el.remove()});renderSel()}
function bindTok(el){el.addEventListener('pointerdown',ev=>{const t=el._t;if(!t)return;ev.stopPropagation();selectTok(t,true);if(!t.mv)return;
    ev.preventDefault();try{el.setPointerCapture(ev.pointerId)}catch(e){}MAP.drag={el,moved:false,sx:ev.clientX,sy:ev.clientY}});
  el.addEventListener('pointermove',ev=>{const d=MAP.drag;if(!d||d.el!==el)return;if(!d.moved&&Math.hypot(ev.clientX-d.sx,ev.clientY-d.sy)<4)return;d.moved=true;const p=stageXY(ev);el.style.left=(p.x*100)+'%';el.style.top=(p.y*100)+'%';d.p=p});
  const end=ev=>{const d=MAP.drag;if(!d||d.el!==el)return;MAP.drag=null;if(!d.moved||!d.p)return;const t=el._t;
    if(t.t==='c')setPos(t.key,t.id,Object.assign({},t.p,{x:d.p.x,y:d.p.y}));else setFicha(t.id,{x:d.p.x,y:d.p.y})};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('click',ev=>ev.stopPropagation())}
function selectTok(t,quiet){MAP.sel=t?{t:t.t,key:t.key,id:t.id}:null;renderTokens();if(!quiet&&t){const el=$('mapTokens').querySelector(`[data-tk="${CSS.escape(tkey(t))}"]`);if(el)el.scrollIntoView({behavior:'smooth',block:'center',inline:'center'})}}
function curSelTok(){if(!MAP.sel)return null;return tokList().find(t=>tkey(t)===tkey(MAP.sel))||null}
function renderSel(){const box=$('mapSel');const t=curSelTok();if(!t||!MAP.open){box.hidden=true;return}box.hidden=false;
  const name=t.t==='f'?(t.f.name||'Ficha'):(t.c.name||'');let h=`<b>${esc(name)}</b>`;
  if(t.mv)h+=`<button data-a="small" title="Achicar">➖</button><button data-a="big" title="Agrandar">➕</button>`;
  if(t.t==='f'&&t.mv)h+=`<input data-a="name" value="${esc(t.f.name||'')}" placeholder="Nombre" maxlength="40"><button data-a="del">🗑️ Borrar</button>`;
  if(t.t==='c'&&t.mv)h+=`<button data-a="off">Sacar del mapa</button>`;
  h+=`<button data-a="x">✕</button>`;
  const k=tkey(t)+'|'+h;if(box._k===k)return;box._k=k;box.innerHTML=h;
  box.querySelectorAll('[data-a]').forEach(b=>{const a=b.dataset.a;
    if(a==='name'){b.onchange=()=>setFicha(t.id,{name:b.value.slice(0,40)});return}
    b.onclick=()=>{const cur=curSelTok();if(!cur)return;const s=+cur.p.s||0.06;
      if(a==='x'){MAP.sel=null;renderTokens();return}
      if(a==='small'||a==='big'){const ns=Math.min(.4,Math.max(.015,s*(a==='big'?1.2:1/1.2)));if(cur.t==='f')setFicha(cur.id,{s:ns});else setPos(cur.key,cur.id,Object.assign({},cur.p,{s:ns}));return}
      if(a==='off'){MAP.sel=null;setPos(cur.key,cur.id,null);return}
      if(a==='del'){MAP.sel=null;setFicha(cur.id,null);return}}})}
function imgData(file,max,type,q){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
  const k=Math.min(1,max/Math.max(im.width,im.height));const w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d');if(type==='image/jpeg'){cx.fillStyle='#222';cx.fillRect(0,0,w,h)}cx.drawImage(im,0,0,w,h);
  let u=cv.toDataURL(type,q);if(type==='image/webp'&&!/^data:image\/webp/.test(u))u=cv.toDataURL('image/png');res(u)};im.src=fr.result};fr.readAsDataURL(file)})}
$('mapUp').onclick=()=>$('mapFile').click();$('mapAdd').onclick=()=>$('tokFile').click();
$('mapFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!MESA.db)return;toast('Subiendo mapa…');
  try{let u=await imgData(f,1800,'image/jpeg',.74);if(u.length>1300000)u=await imgData(f,1400,'image/jpeg',.62);if(u.length>1300000)u=await imgData(f,1100,'image/jpeg',.55);
    await MESA.db.doc('mapa/main').set({bg:u,at:Date.now(),by:MESA.uid||''});MAP.bg=u;renderMap();toast('🗺️ Mapa listo: ya lo ven todos')}
  catch(err){toast('No se pudo subir el mapa: solo el master o el dueño pueden')}};
$('tokFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!MESA.db)return;
  try{const u=await imgData(f,256,'image/webp',.85);const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();
    const x=MAP.bg?Math.min(.95,Math.max(.05,((sr.left+sr.width/2)-st.left)/st.width)):.5,y=MAP.bg?Math.min(.95,Math.max(.05,((sr.top+sr.height/2)-st.top)/st.height)):.5;
    const name=String(f.name||'Ficha').replace(/\.[a-z0-9]+$/i,'').slice(0,40);
    setFicha(id,{img:u,name,x,y,s:0.08,at:Date.now()});MAP.sel={t:'f',id};renderTokens();toast('👹 Ficha agregada: arrastrala y cambiale el tamaño')}
  catch(err){toast('No se pudo agregar la ficha')}};
setInterval(()=>{if(MAP.open){renderSide();renderTokens();$('mapBoss').hidden=!mapBoss()}},4000);
