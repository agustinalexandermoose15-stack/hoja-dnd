/* ---------- inventario y monedas ---------- */
const COINS=[['pc','PC (cobre)'],['pp','PP (plata)'],['pe','PE (electro)'],['po','PO (oro)'],['pt','PT (platino)']];
function buildInv(){if(!S.inv)S.inv=[];if(!S.coins)S.coins={};
  $('coinRow').innerHTML=COINS.map(([k,n])=>`<label class="coin"><span>${n}</span><input type="number" min="0" data-coin="${k}" value="${+S.coins[k]||0}"></label>`).join('');
  $('invList').innerHTML=S.inv.length?S.inv.map((it,i)=>`<div class="invrow"><input type="number" min="0" data-inv="${i}:qty" value="${+it.qty||0}" title="Cantidad"><input data-inv="${i}:name" value="${esc(it.name)}" placeholder="Objeto"><input data-inv="${i}:note" value="${esc(it.note)}" placeholder="Nota (mágico, sintonizado…)"><button class="ghost" data-invdel="${i}" title="Quitar">✕</button></div>`).join(''):'<p class="muted">Todavía no hay objetos. Tocá “+ Objeto”.</p>'}
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(VIEW)return;
  if(d.inv){const [i,k]=d.inv.split(':');S.inv[+i][k]=k==='qty'?Math.max(0,+t.value||0):t.value;return save()}
  if(d.coin){S.coins[d.coin]=Math.max(0,+t.value||0);return save()}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-invdel]');if(!t||VIEW)return;S.inv.splice(+t.dataset.invdel,1);buildInv();save()});
$('addInv').onclick=()=>{if(VIEW)return;S.inv.push({name:'',qty:1,note:''});buildInv();save();const r=$('invList').querySelectorAll('[data-inv$=":name"]');if(r.length)r[r.length-1].focus()};
function invText(c){c=c||S;const L=[];const co=COINS.filter(([k])=>+((c.coins||{})[k])).map(([k])=>`${c.coins[k]} ${k.toUpperCase()}`);
  if(co.length)L.push('MONEDAS: '+co.join(' · '));(c.inv||[]).filter(x=>x.name).forEach(x=>L.push(`- ${+x.qty||0}x ${x.name}${x.note?' ('+x.note+')':''}`));return L.length?'INVENTARIO\n'+L.join('\n'):''}

/* ---------- La Mesa (hojas compartidas) ---------- */
const MESA={db:null,uid:null,owner:false,canWrite:null,docs:{},fichas:{},ctrl:{},ok:false};
var VIEW=null;
function setMesa(t){const el=$('mesaState');if(el)el.textContent=t}
const keyOf=id=>String(id||'x').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120);
const parseJ=s=>{try{return typeof s==='string'?JSON.parse(s):s}catch(e){return null}};
function ago(t){if(!t)return'';const s=Math.max(0,(Date.now()-t)/1000);if(s<60)return'recién';if(s<3600)return'hace '+Math.round(s/60)+' min';if(s<86400)return'hace '+Math.round(s/3600)+' h';return'hace '+Math.round(s/86400)+' d'}
function mesaEntries(){const out=[],seen=new Set();
  Object.entries(MESA.docs).forEach(([k,d])=>{const cs=parseJ(d.chars)||[];cs.forEach(c=>{if(!c||!c.id)return;seen.add(c.id);out.push({src:'mesa',key:k,char:normalize(JSON.parse(JSON.stringify(c))),player:String(d.player||'Jugador'),updated:+d.updated||0,mine:k===MESA.uid})})});
  Object.entries(MESA.fichas).forEach(([k,d])=>{const c=parseJ(d.char);if(!c||!c.id||seen.has(c.id))return;out.push({src:'ficha',key:k,char:normalize(c),player:String(d.player||'Jugador'),updated:+d.updated||0,mine:DB.chars.some(x=>x.id===c.id)})});
  return out.sort((a,b)=>(b.mine-a.mine)||a.player.localeCompare(b.player)||String(a.char.name).localeCompare(String(b.char.name)))}
function ctrlOf(c){const d=MESA.ctrl[keyOf(c.id)];return d?parseJ(d.snap):null}
function renderMesa(){const g=$('mesaGrid');if(!g)return;const list=mesaEntries();
  if(!MESA.db){g.innerHTML='';return}
  if(!list.length){g.innerHTML='<p class="mesa-empty">La mesa está vacía. Cuando los jugadores armen su hoja, aparecen acá.</p>';return}
  g.innerHTML=list.map((e,i)=>{const c=e.char;const {th,ra}=themeFor(c);const p=th?th.p:{bg:'#f3ece0',ink:'#2b2118',acc:'#8b4513',mut:'#7a6a58',line:'#d8c9b2'};
    let badge='';if(MESA.owner&&!e.mine){const snap=ctrlOf(c);if(!snap)badge='<span class="mbadge new">🆕 Sin revisar</span>';else{const n=charDiff(snap,c).length;badge=n?`<span class="mbadge warn">⚠️ ${n} cambio${n>1?'s':''}</span>`:'<span class="mbadge ok">✔ Revisado</span>'}}
    const tilt=((i*37)%7-3)*.6;
    return`<button class="mcard" data-mesa="${i}" style="--mbg:${p.bg};--mink:${p.ink};--macc:${p.acc};--mmut:${p.mut};--mline:${p.line};--tilt:${tilt}deg;font-family:${FONTS[th?th.font:'cinzel']}">
      <span class="micon">${th?th.icon:'🛡️'}</span>${badge}
      <b class="mname">${esc(c.name||'Sin nombre')}</b>
      <span class="mline">${esc(c.race||'¿raza?')} · ${esc(c.cls||'¿clase?')}${c.sub?' ('+esc(c.sub)+')':''}</span>
      <span class="mstats"><i>Nv ${+c.level||1}</i><i>CA ${esc(c.ac)}</i><i>PV ${esc(c.hpCur)}/${esc(c.hpMax)}</i></span>
      <span class="mfoot">${e.mine?'⭐ Tuyo':'👤 '+esc(e.player)} · ${ago(e.updated)}${e.src==='ficha'?' · 📨 enviada':''}</span></button>`}).join('');
  g._list=list}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mesa]');if(!b)return;const en=($('mesaGrid')._list||[])[+b.dataset.mesa];if(!en)return;
  if(en.mine&&DB.chars.some(x=>x.id===en.char.id)){if(VIEW)exitView(true);switchTo(en.char.id);window.scrollTo({top:0});return toast('Tu personaje: '+(en.char.name||''))}
  openView(en)});

/* ----- modo solo lectura ----- */
const KEEP_SEL='#mesaCard,#viewBanner,#diceCard,#themeBar,#pdfRow';
const ROLL_BTN='[data-atkroll],[data-dmgroll],[data-crit],[data-spatk],[data-spdmg],[data-spheal]';
function applyLock(){document.body.classList.toggle('viewing',!!VIEW);
  document.querySelectorAll('.wrap input,.wrap select,.wrap textarea,.wrap button,.wrap label.ghost').forEach(el=>{
    if(VIEW&&!el.closest(KEEP_SEL)&&!el.matches(ROLL_BTN)){if(!el.disabled||el.dataset.locked){el.disabled=true;el.dataset.locked='1'}if(el.tagName==='LABEL'){el.style.pointerEvents='none';el.dataset.locked='1'}}
    else if(el.dataset.locked){el.disabled=false;el.style.pointerEvents='';delete el.dataset.locked}})}
function curEntry(){if(!VIEW)return null;return mesaEntries().find(e=>e.char.id===VIEW.charId)||null}
function openView(en){VIEW={charId:en.char.id,src:en.src,key:en.key,player:en.player,json:JSON.stringify(en.char)};S=en.char;curThemeKey=null;buildAll();renderBanner();window.scrollTo({top:0});toast('Viendo la hoja de '+(en.char.name||'un jugador'))}
function exitView(quiet){VIEW=null;S=DB.chars.find(c=>c.id===DB.cur)||DB.chars[0];curThemeKey=null;buildAll();renderBanner();if(!quiet)toast('Volviste a tus personajes')}
function renderBanner(){const b=$('viewBanner');if(!b)return;if(!VIEW){b.hidden=true;b.innerHTML='';return}const en=curEntry();b.hidden=false;
  let h=`<div class="vb-top"><span>👁️ Estás viendo la hoja de <b>${esc(S.name||'Sin nombre')}</b> · jugador: ${esc(VIEW.player)}${en?' · actualizada '+ago(en.updated):''}. <i>Solo lectura.</i></span><button id="vbBack">⬅ Volver a mis personajes</button></div>`;
  if(MESA.owner){const snap=ctrlOf(S);const ad=MESA.ctrl[keyOf(S.id)];
    h+='<div class="ctrl"><b>🛡️ Control del Master</b>';
    if(!snap)h+='<p class="muted">Todavía no revisaste esta hoja. Mirala y tocá “Aprobar” para guardar este estado como base: desde ahí vas a ver todo lo que se agregue, quite o cambie.</p>';
    else{const df=charDiff(snap,S);h+=`<p class="muted">Última aprobación: ${ago(+ad.at)} (${new Date(+ad.at).toLocaleString()}).</p>`;
      h+=df.length?'<ul class="diff">'+df.map(([t,s])=>`<li class="d${t==='+'?'add':t==='-'?'del':'mod'}">${t==='+'?'➕':t==='-'?'➖':'✏️'} ${esc(s)}</li>`).join('')+'</ul>':'<p class="dok">✔ Sin cambios desde tu última aprobación.</p>'}
    h+=`<div class="tracker"><button id="vbApprove">✔ Aprobar estado actual</button>${VIEW.src==='ficha'?'<button class="ghost" id="vbRemove">🗑 Quitar de la mesa</button>':''}</div></div>`}
  b.innerHTML=h;$('vbBack').onclick=()=>exitView();
  const ap=$('vbApprove');if(ap)ap.onclick=approveCur;const rm=$('vbRemove');if(rm)rm.onclick=removeFicha}
async function approveCur(){if(!MESA.owner||!VIEW)return;const c=curEntry();if(!c)return toast('No encontré la hoja en la mesa');
  try{await MESA.db.doc('control/'+keyOf(c.char.id)).set({snap:JSON.stringify(c.char),at:Date.now(),name:String(c.char.name||'')});toast('✔ Aprobada: este es el nuevo estado base')}catch(e){toast('No se pudo guardar la aprobación')}}
async function removeFicha(){if(!MESA.owner||!VIEW||VIEW.src!=='ficha')return;if(!confirmTxt('¿Quitar esta hoja de la mesa?'))return;
  try{await MESA.db.doc('fichas/'+keyOf(VIEW.key)).delete();exitView(true);toast('Hoja quitada de la mesa')}catch(e){toast('No se pudo quitar')}}
function confirmTxt(m){try{return window.confirm(m)}catch(e){return true}}

/* ----- diferencias para el master ----- */
function charDiff(a,b){a=normalize(JSON.parse(JSON.stringify(a)));b=normalize(JSON.parse(JSON.stringify(b)));const out=[];const add=(t,s)=>out.push([t,s]);
  const sc=(lab,x,y)=>{x=x??'';y=y??'';if(String(x)!==String(y))add('~',`${lab}: ${x===''?'—':x} → ${y===''?'—':y}`)};
  [['Nombre','name'],['Raza','race'],['Clase','cls'],['Subclase','sub'],['Nivel','level'],['CA','ac'],['Velocidad','speed'],['PV máximos','hpMax'],['Atributo de conjuros','castStat']].forEach(([l,k])=>sc(l,a[k],b[k]));
  ATTRS.forEach(([k,n])=>sc(n,a.attrs[k],b.attrs[k]));
  const setd=(lab,A,B,names)=>{Object.keys({...A,...B}).forEach(k=>{if(!!A[k]!==!!B[k])add(B[k]?'+':'-',`${lab}: ${names(k)}`)})};
  setd('Competencia en salvación',a.saves,b.saves,k=>(ATTRS.find(x=>x[0]===k)||[,k])[1]);
  const skn=k=>(SKILLS.find(s=>s[0]===k)||[,k])[1];setd('Competencia',a.prof,b.prof,skn);setd('Pericia',a.exp,b.exp,skn);
  const multi=(lab,A,B,key,desc)=>{const ca={},cb={};A.forEach(x=>{const k=key(x);(ca[k]=ca[k]||[]).push(x)});B.forEach(x=>{const k=key(x);(cb[k]=cb[k]||[]).push(x)});
    Object.keys({...ca,...cb}).forEach(k=>{const na=(ca[k]||[]).length,nb=(cb[k]||[]).length;if(nb>na)for(let i=0;i<nb-na;i++)add('+',`${lab}: ${desc(cb[k][0])}`);else if(na>nb)for(let i=0;i<na-nb;i++)add('-',`${lab}: ${desc(ca[k][0])}`)})};
  multi('Ataque',a.attacks,b.attacks,x=>[x.name,x.dmg,x.extra,+x.magic||0,x.stat].join('|'),x=>`${x.name} (${x.dmg}${+x.magic?' +'+x.magic+' mágico':''}${x.extra?' + '+x.extra:''})`);
  multi('Recurso',a.res,b.res,x=>[x.name,+x.max||0].join('|'),x=>`${x.name||'(sin nombre)'} máx. ${+x.max||0}`);
  const spn=x=>{const s=spData(x);return s?s.n+(s.l?' (nv '+s.l+')':' (truco)'):(x.n||'?')};
  multi('Conjuro',a.spells,b.spells,x=>x.custom?'c:'+x.n:'s:'+x.i,spn);
  for(let L=1;L<=9;L++){const x=+((a.slots[L]||{}).max)||0,y=+((b.slots[L]||{}).max)||0;if(x!==y)add('~',`Espacios de nivel ${L}: ${x} → ${y}`)}
  const inv=c=>{const m={};(c.inv||[]).forEach(it=>{const n=String(it.name||'').trim();if(!n)return;const k=n.toLowerCase();if(!m[k])m[k]={n,q:0,notes:new Set()};m[k].q+=+it.qty||0;if(it.note)m[k].notes.add(String(it.note).trim())});return m};
  const ia=inv(a),ib=inv(b);Object.keys({...ia,...ib}).forEach(k=>{const x=ia[k],y=ib[k];
    if(!x)add('+',`Objeto: ${y.q}x ${y.n}${y.notes.size?' ('+[...y.notes].join(', ')+')':''}`);else if(!y)add('-',`Objeto: ${x.q}x ${x.n}`);
    else{if(x.q!==y.q)add(y.q>x.q?'+':'-',`Objeto: ${y.n} ${x.q} → ${y.q}`);const nx=[...x.notes].join(', '),ny=[...y.notes].join(', ');if(nx!==ny)add('~',`Nota de ${y.n}: ${nx||'—'} → ${ny||'—'}`)}});
  COINS.forEach(([k,n])=>{const x=+((a.coins||{})[k])||0,y=+((b.coins||{})[k])||0;if(x!==y)add(y>x?'+':'-',`${n}: ${x} → ${y}`)});
  const lines=t=>String(t||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);const la=lines(a.notes),lb=lines(b.notes);
  const cnt=l=>l.reduce((m,s)=>(m[s]=(m[s]||0)+1,m),{});const ma=cnt(la),mb=cnt(lb);
  Object.keys({...ma,...mb}).forEach(s=>{const d=(mb[s]||0)-(ma[s]||0);if(d>0)add('+','Notas: '+s.slice(0,140));else if(d<0)add('-','Notas: '+s.slice(0,140))});
  return out}

/* ----- conexión ----- */
let mesaT=null,mesaBusy=false,mesaAgain=false;
function mesaBody(){return{player:String(DB.player||'').slice(0,60)||'Jugador',updated:Date.now(),chars:JSON.stringify(DB.chars)}}
async function mesaPush(){if(!MESA.db||!MESA.uid||MESA.canWrite===false)return;if(mesaBusy){mesaAgain=true;return}mesaBusy=true;
  try{await MESA.db.doc('mesa/'+MESA.uid).set(mesaBody());if(MESA.canWrite!==true){MESA.canWrite=true;mesaStateMsg()}}
  catch(e){if(e&&e.code==='invalid_argument'){MESA.canWrite=false;mesaStateMsg()}else if(e&&e.code==='quota_exceeded')toast('La mesa está llena: no se pudo compartir tu hoja')}
  mesaBusy=false;if(mesaAgain){mesaAgain=false;mesaPush()}}
function mesaSchedule(){if(!MESA.db||!MESA.uid||MESA.canWrite===false)return;clearTimeout(mesaT);mesaT=setTimeout(mesaPush,1500)}
function mesaStateMsg(){if(!MESA.db)return setMesa('🔒 La mesa compartida funciona abriendo el link con una cuenta de Claude (gratis). Igual podés mandarle tu hoja al master con el botón de abajo.');
  const n=mesaEntries().length;const base=n?`${n} personaje${n>1?'s':''} en la mesa. `:'';
  if(MESA.owner)return setMesa(`🛡️ Sos el master. ${base}Tocá una carta para ver la hoja y controlar qué cambió.`);
  if(MESA.canWrite===false)return setMesa(`👀 ${base}Con tu acceso podés ver la mesa, pero tu hoja no se sube sola: mandásela al master con “📤 Enviar mi hoja al master”.`);
  setMesa(`🟢 ${base}Tus personajes se comparten solos en la mesa. Tocá una carta para ver la hoja de otro.`)}
setMesa('Conectando con la mesa…');
(async()=>{const user=await capP('user'),db=await capP('db');
  if(!db){MESA.db=null;mesaStateMsg();renderMesa();return}MESA.db=db;
  try{MESA.uid=user?await user.id():null}catch(e){}
  try{MESA.owner=user?!!(await user.isOwner()):false}catch(e){}
  try{const c=user?await user.can('data.write'):null;if(c===false)MESA.canWrite=false}catch(e){}
  if(!MESA.uid&&!MESA.owner)MESA.canWrite=false;
  $('loadFicha').style.display=MESA.owner?'':'none';$('sendMaster').style.display=MESA.owner?'none':'';
  let got=false;const timer=setTimeout(()=>{if(!got)setMesa('La mesa no responde todavía; probá en un rato.')},10000);
  const done=()=>{got=true;clearTimeout(timer);mesaStateMsg();renderMesa();if(VIEW){const en=curEntry();if(en&&JSON.stringify(en.char)!==VIEW.json){VIEW.json=JSON.stringify(en.char);S=en.char;buildAll()}renderBanner()}};
  const sub=(path,store)=>{try{db.collection(path).onSnapshot(snap=>{const o={};snap.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});MESA[store]=o;done()},err=>{got=true;clearTimeout(timer);mesaStateMsg()})}catch(e){}};
  sub('mesa','docs');sub('fichas','fichas');sub('control','ctrl');
  if(MESA.uid&&MESA.canWrite!==false)mesaPush()})();
$('playerName').value=DB.player||'';
$('playerName').addEventListener('input',e=>{DB.player=e.target.value;DB.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(x){}mesaSchedule();if(typeof cloudSchedule==='function')cloudSchedule()});

/* ----- enviar / cargar hojas sin acceso de escritura ----- */
$('sendMaster').onclick=async()=>{const c=VIEW?null:S;if(!c)return toast('Volvé a tus personajes para enviar tu hoja');
  if(!(DB.player||'').trim()){$('playerName').focus();return toast('Primero poné tu nombre de jugador')}
  const code=JSON.stringify({app:'hoja-dnd-ficha',player:DB.player,char:c});const fn=safeName(c.name)+' - para el master.txt';
  try{if(navigator.share){const f=new File([code],fn,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Hoja de '+(c.name||'')});return toast('Enviado')}}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(code);toast('Hoja copiada: pegásela al master por WhatsApp')}catch(e){offerFile(fn,code,'text/plain')}};
async function loadFichaText(txt){if(!MESA.owner)return;let o;try{o=JSON.parse(txt)}catch(e){return toast('Ese código no es una hoja válida')}
  let list=o.char?[{player:o.player,char:o.char}]:o.chars?o.chars.map(c=>({player:o.player||'',char:c})):o.attrs?[{player:'',char:o}]:null;if(!list)return toast('Ese código no es una hoja válida');
  let ok=0;for(const it of list){const c=normalize(it.char);const pl=it.player||prompt('¿De qué jugador es '+(c.name||'esta hoja')+'?')||'Jugador';
    try{await MESA.db.doc('fichas/'+keyOf(c.id)).set({player:String(pl).slice(0,60),updated:Date.now(),char:JSON.stringify(c)});ok++}catch(e){toast('No se pudo cargar: '+(e&&e.code||''))}}
  if(ok){toast(ok===1?'Hoja cargada en la mesa':ok+' hojas cargadas en la mesa');$('fichaTxt').style.display='none';$('fichaTxt').value=''}}
$('loadFicha').onclick=()=>{const ta=$('fichaTxt');if(ta.style.display!=='block'||!ta.value.trim()){ta.style.display='block';ta.focus();return toast('Pegá el código o elegí el archivo que te mandó')}loadFichaText(ta.value)};
$('fichaFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>loadFichaText(rd.result);rd.readAsText(f);e.target.value=''};
setInterval(()=>{if(MESA.db)renderMesa()},60000);
