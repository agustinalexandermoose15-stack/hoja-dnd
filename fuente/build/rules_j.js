/* =================== rules_j: próxima sesión, aviso de turno del sistema, objetos y conjuros caseros =================== */
const JS={db:null,rsvp:{},tick:0,warned:''};
function jBoss(){try{return mapBoss()||!!MESA.owner}catch(e){return false}}
(function(){const css=`#sesBox{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;background:var(--chip)}#sesBox:empty{display:none}
#sesBox .sesT{font-size:1.02em}#sesBox .sesLeft{color:var(--acc);font-weight:700}#sesBox .sesBtns{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#sesBox .sesBtns button.on{outline:2px solid var(--acc);font-weight:700}#sesBox .sesWho{font-size:.88em;margin-top:6px;line-height:1.5}#sesBox .sesNote{font-size:.9em;margin-top:4px;white-space:pre-wrap}
.hbList{display:flex;flex-direction:column;gap:6px;margin:8px 0;max-height:50vh;overflow:auto}.hbIt{border:1px solid var(--line);border-radius:10px;padding:8px 10px}
.hbIt small{display:block;opacity:.8;white-space:pre-wrap}.hbIt .hbB{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}`;
  const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
/* ---------- próxima sesión ---------- */
function jSes(){const s=MESA.cfg&&MESA.cfg.sesion;return s&&+s.at>0?s:null}
function jLeft(at){const d=at-Date.now();if(d<-6*3600e3)return null;if(d<=0)return'¡Ya empezó!';const m=Math.round(d/6e4);if(m<60)return'faltan '+m+' min';
  const h=Math.floor(m/60);if(h<24)return'faltan '+h+' h'+(m%60?' '+(m%60)+' min':'');const dd=Math.floor(h/24);return'faltan '+dd+' día'+(dd>1?'s':'')+(h%24?' y '+(h%24)+' h':'')}
function jFmt(at){try{const t=new Date(at).toLocaleString('es-AR',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});return t.charAt(0).toUpperCase()+t.slice(1)+' h'}catch(e){return new Date(at).toString()}}
function jRender(){const card=$('mesaCard');if(!card)return;let b=$('sesBox');if(!b){const st=$('mesaState');(st||card.querySelector('h2')).insertAdjacentHTML('afterend','<div id="sesBox"></div>');b=$('sesBox')}
  if(!MESA.db){b.innerHTML='';return}const s=jSes();const boss=jBoss();let h='';
  if(s&&jLeft(+s.at)!==null){const L=Object.values(JS.rsvp).filter(r=>r&&+r.s===+s.at);const mine=(JS.rsvp[MESA.uid]||{});const my=+mine.s===+s.at?mine.v:'';
    const grp=v=>L.filter(r=>r.v===v).map(r=>esc(r.n||'Jugador'));const si=grp('si'),tal=grp('tal'),no=grp('no');
    h=`<div class="sesT">📅 <b>Próxima sesión:</b> ${esc(jFmt(+s.at))} · <span class="sesLeft">${jLeft(+s.at)}</span></div>${s.note?`<div class="sesNote">📝 ${esc(s.note)}</div>`:''}
      <div class="sesBtns"><button type="button" data-ses="si" class="${my==='si'?'on':''}">✅ Voy</button><button type="button" data-ses="tal" class="${my==='tal'?'on':''}">❔ Tal vez</button><button type="button" data-ses="no" class="${my==='no'?'on':''}">❌ No voy</button>${boss?'<button type="button" class="ghost" data-ses="edit">✏️ Cambiar</button><button type="button" class="ghost" data-ses="del">🗑️</button>':''}</div>
      <div class="sesWho">✅ ${si.length} ${si.join(', ')}${tal.length?` · ❔ ${tal.length} ${tal.join(', ')}`:''}${no.length?` · ❌ ${no.length} ${no.join(', ')}`:''}</div>`;
    const left=+s.at-Date.now();if(left>0&&left<2*3600e3&&JS.warned!==String(s.at)){JS.warned=String(s.at);setTimeout(()=>toast('📅 La sesión empieza en '+jLeft(+s.at).replace('faltan ','')),1500)}}
  else if(boss)h=`<div class="sesBtns" style="margin:0"><button type="button" class="ghost" data-ses="edit">📅 Poner fecha de la próxima sesión</button></div>`;
  if(boss)h+=`<div class="sesBtns"><button type="button" class="ghost" data-ses="hb">🧪 Objetos y conjuros caseros</button></div>`;
  if(b._h!==h){b._h=h;b.innerHTML=h}}
function jSub(){if(!MESA.db||JS.db===MESA.db)return;JS.db=MESA.db;JS.rsvp={};
  try{MESA.db.collection('sesion').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});JS.rsvp=o;jRender()},()=>{})}catch(e){}}
async function jSetDate(){if(!jBoss()||!MESA.db)return;const s=jSes();const pad=n=>String(n).padStart(2,'0');
  let d=s&&+s.at>Date.now()?new Date(+s.at):(()=>{const x=new Date();x.setDate(x.getDate()+((6-x.getDay()+7)%7||7));x.setHours(21,0,0,0);return x})();
  const v0=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const v=await cmbForm('📅 Próxima sesión',`<label>Día y hora<input type="datetime-local" name="at" value="${v0}" required></label><label>Nota (opcional)<input name="note" maxlength="140" value="${esc(s&&s.note||'')}" placeholder="ej: en lo de Nico, traer dados"></label>`,'📅 Guardar');
  if(!v||!v.at)return;const at=new Date(v.at).getTime();if(!(at>0))return toast('Fecha inválida');
  try{await MESA.db.doc('config/sesion').set({at,note:String(v.note||'').slice(0,140),by:myName(),set:Date.now()});MESA.cfg=MESA.cfg||{};MESA.cfg.sesion={at,note:v.note||''};jRender();
    xMsg('📅 Próxima sesión: '+jFmt(at)+(v.note?' · '+v.note:'')+'. ¡Confirmen si van!');toast('📅 Fecha guardada')}catch(e){toast('No se pudo guardar: solo el dueño o el máster')}}
async function jRsvp(v){const s=jSes();if(!s||!MESA.db||!MESA.uid)return;const doc={v,n:myName(),s:+s.at,at:Date.now()};JS.rsvp[MESA.uid]=doc;jRender();
  try{await MESA.db.doc('sesion/'+MESA.uid).set(doc);toast({si:'✅ Anotado: vas',tal:'❔ Anotado: tal vez',no:'❌ Anotado: no vas'}[v])}catch(e){toast('No se pudo guardar tu respuesta')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#sesBox [data-ses]');if(!b)return;const k=b.dataset.ses;
  if(k==='edit')jSetDate();else if(k==='hb')jHbOpen();
  else if(k==='del'){if(!jBoss()||!confirm('¿Quitar la fecha de la próxima sesión?'))return;MESA.db.doc('config/sesion').delete().then(()=>{if(MESA.cfg)delete MESA.cfg.sesion;jRender()}).catch(()=>toast('No se pudo quitar'))}
  else jRsvp(k)});
setInterval(()=>{try{jSub();jRender()}catch(e){}},2000);
/* ---------- aviso del sistema cuando te toca y tenés la app minimizada ---------- */
function jNotifyOk(){try{if(window.HojaApp&&typeof HojaApp.notify==='function')return true;return'Notification' in window&&Notification.permission==='granted'}catch(e){return false}}
function jNotify(title,body){try{if(window.HojaApp&&typeof HojaApp.notify==='function'){HojaApp.notify(title,body);return}
  if('Notification' in window&&Notification.permission==='granted'){const n=new Notification(title,{body,tag:'mesa5e-turno',renotify:true,icon:'icon-192.png'});n.onclick=()=>{try{window.focus();n.close()}catch(e){}}}}catch(e){}}
const _jTurn=xTurnCheck;xTurnCheck=function(){const before=XT.k;_jTurn.apply(this,arguments);try{if(XT.k===before||before===null||!xTurnOn())return;const T=cmbT();const e=T&&cmbCurE(T);
  if(e&&cmbMine(e.tk)&&document.hidden)jNotify('🔔 ¡Te toca!','Es el turno de '+(e.n||'tu personaje')+' en la mesa')}catch(x){}};
const _jXMenu=xMenu;xMenu=function(){_jXMenu.apply(this,arguments);try{const lab=document.querySelector('#xModal #xTurnAl');if(!lab)return;const L=lab.closest('label');
  if(!('Notification' in window)||jNotifyOk()||Notification.permission==='denied'||document.getElementById('jNotiBtn'))return;
  L.insertAdjacentHTML('afterend','<button type="button" id="jNotiBtn" class="ghost mini">📳 Avisarme también con la app minimizada</button>');
  $('jNotiBtn').onclick=async()=>{try{const p=await Notification.requestPermission();toast(p==='granted'?'📳 Listo: te aviso aunque la tengas minimizada':'No diste permiso para avisos');if(p==='granted')$('jNotiBtn').remove()}catch(e){}}}catch(e){}
  try{const m=document.querySelector('#xModal .xmenu');if(m&&jBoss()&&!m.querySelector('[data-jhb]')){m.insertAdjacentHTML('beforeend','<button type="button" data-jhb="1"><span>🧪</span><b>Objetos y conjuros caseros</b><small>Creá los tuyos y dáselos a un jugador</small></button>');m.querySelector('[data-jhb]').onclick=()=>{xClose();jHbOpen()}}}catch(e){}};
/* ---------- objetos y conjuros caseros del máster ---------- */
function jHbList(){if(!Array.isArray(DB.hb)){let b=null;try{b=JSON.parse(localStorage.getItem('hojaHB')||'null')}catch(e){}DB.hb=Array.isArray(b)?b:[]}return DB.hb}
function jHbSave(){try{localStorage.setItem('hojaHB',JSON.stringify(DB.hb||[]))}catch(e){}try{xSave()}catch(e){}}
const HB_K={arma:'⚔️ Arma',obj:'💎 Objeto mágico',conj:'✨ Conjuro'};
function jHbDesc(h){if(h.k==='arma')return[`Daño ${h.dmg||'1d6'}${h.extra?' + '+h.extra:''}`,h.magic?'+'+h.magic+' mágico':'','usa '+({str:'Fuerza',dex:'Destreza',con:'Constitución',int:'Inteligencia',wis:'Sabiduría',cha:'Carisma'}[h.stat]||'Fuerza'),h.txt].filter(Boolean).join(' · ');
  if(h.k==='conj')return[(+h.l?'Nivel '+h.l:'Truco'),h.t,h.r,h.d,h.dmg?'Tirada '+h.dmg:'',h.txt].filter(Boolean).join(' · ');return h.txt||''}
function jHbOpen(){if(!jBoss())return toast('Solo el máster o el dueño crean cosas caseras');const L=jHbList();
  const b=xModal('🧪 Objetos y conjuros caseros',`<p class="muted" style="margin:0">Lo que creás queda guardado en tu cuenta. Con 🎁 se lo das a un jugador y le aparece en su hoja.</p>
    <div class="hbList">${L.length?L.map((h,i)=>`<div class="hbIt"><b>${HB_K[h.k]||''}: ${esc(h.name)}</b><small>${esc(jHbDesc(h))}</small><div class="hbB"><button type="button" class="go" data-hbg="${i}">🎁 Dar</button><button type="button" class="ghost" data-hbe="${i}">✏️</button><button type="button" class="ghost" data-hbd="${i}">🗑️</button></div></div>`).join(''):'<p class="muted">Todavía no creaste nada.</p>'}</div>
    <button type="button" class="go" id="hbNew">➕ Crear arma, objeto o conjuro</button>`,{});
  b.querySelector('#hbNew').onclick=()=>{xClose();jHbEdit(-1)};
  b.querySelectorAll('[data-hbe]').forEach(x=>x.onclick=()=>{xClose();jHbEdit(+x.dataset.hbe)});
  b.querySelectorAll('[data-hbg]').forEach(x=>x.onclick=()=>{xClose();jHbGive(+x.dataset.hbg)});
  b.querySelectorAll('[data-hbd]').forEach(x=>x.onclick=()=>{const i=+x.dataset.hbd;if(!confirm('¿Borrar '+L[i].name+'? A quien ya se lo diste le queda.'))return;L.splice(i,1);jHbSave();xClose();jHbOpen()})}
async function jHbEdit(i){const L=jHbList();const h=i>=0?L[i]:{k:'arma',name:'',stat:'str',magic:0,dmg:'1d8',extra:'',txt:'',l:1,t:'1 acción',r:'',d:'Instantáneo'};const q=x=>esc(x==null?'':String(x));
  const v=await cmbForm(i>=0?'✏️ Editar':'🧪 Crear algo casero',`<label>Tipo<select name="k">${Object.entries(HB_K).map(([k,t])=>`<option value="${k}" ${h.k===k?'selected':''}>${t}</option>`).join('')}</select></label>
    <label>Nombre<input name="name" maxlength="50" required value="${q(h.name)}" placeholder="ej: Hacha de la Brasa"></label>
    <div class="hbA"><label>Daño<input name="dmg" maxlength="20" value="${q(h.dmg)}" placeholder="1d8"></label><label>Daño extra (dados)<input name="extra" maxlength="20" value="${q(h.extra)}" placeholder="ej: 1d6 de fuego"></label>
      <label>Bono mágico<input name="magic" type="number" min="0" max="5" value="${+h.magic||0}"></label><label>Usa<select name="stat"><option value="str" ${(h.stat||'str')==='str'?'selected':''}>Fuerza</option><option value="dex" ${(h.stat||'str')==='dex'?'selected':''}>Destreza</option><option value="con" ${(h.stat||'str')==='con'?'selected':''}>Constitución</option><option value="int" ${(h.stat||'str')==='int'?'selected':''}>Inteligencia</option><option value="wis" ${(h.stat||'str')==='wis'?'selected':''}>Sabiduría</option><option value="cha" ${(h.stat||'str')==='cha'?'selected':''}>Carisma</option></select></label></div>
    <div class="hbS"><label>Nivel<select name="l">${[0,1,2,3,4,5,6,7,8,9].map(n=>`<option value="${n}" ${+h.l===n?'selected':''}>${n?'Nivel '+n:'Truco'}</option>`).join('')}</select></label><label>Tiempo de lanzamiento<input name="t" maxlength="30" value="${q(h.t)}"></label>
      <label>Alcance<input name="r" maxlength="30" value="${q(h.r)}" placeholder="ej: 60 pies"></label><label>Duración<input name="d" maxlength="40" value="${q(h.d)}"></label><label>Tirada (daño o curación)<input name="sdmg" maxlength="20" value="${q(h.k==='conj'?h.dmg:'')}" placeholder="ej: 3d8"></label></div>
    <label>Descripción<textarea name="txt" rows="4" maxlength="800" placeholder="Qué hace, cuántas cargas tiene, propiedades…">${q(h.txt)}</textarea></label>`,'💾 Guardar',f=>{const k=f.querySelector('[name=k]').value;f.querySelector('.hbA').style.display=k==='arma'?'':'none';f.querySelector('.hbS').style.display=k==='conj'?'':'none'});
  if(!v)return;const name=String(v.name||'').trim().slice(0,50);if(!name)return toast('Ponele un nombre');
  const o={id:h.id||'hb'+Date.now().toString(36),k:v.k,name,txt:String(v.txt||'').slice(0,800)};
  if(v.k==='arma')Object.assign(o,{dmg:String(v.dmg||'1d6').slice(0,20),extra:String(v.extra||'').slice(0,20),magic:Math.max(0,Math.min(5,+v.magic||0)),stat:(['str','dex','con','int','wis','cha'].includes(v.stat)?v.stat:'str')});
  if(v.k==='conj')Object.assign(o,{l:Math.max(0,Math.min(9,+v.l||0)),t:String(v.t||'').slice(0,30),r:String(v.r||'').slice(0,30),d:String(v.d||'').slice(0,40),dmg:String(v.sdmg||'').slice(0,20)});
  if(i>=0)L[i]=o;else L.unshift(o);jHbSave();toast('🧪 Guardado: '+name);jHbOpen()}
async function jHbGive(i){const h=jHbList()[i];if(!h||!MESA.db)return;let P=[];try{P=mapChars().filter(e=>!isBlankChar(e.char))}catch(e){}if(!P.length)return toast('No hay personajes en la mesa todavía');
  const v=await cmbForm('🎁 Dar '+esc(h.name),`<label>¿A quién?<select name="to">${P.map(e=>`<option value="${esc(e.key+'|'+e.char.id)}">${esc(e.char.name||'Sin nombre')} (${esc(e.player||'')})</option>`).join('')}</select></label><p class="muted" style="font-size:.85em">${esc(jHbDesc(h))}</p>`,'🎁 Dar');
  if(!v)return;const [key,cid]=String(v.to||'').split('|');const who=P.find(e=>e.key===key&&e.char.id===cid);if(!who)return;
  const H={id:'hbg'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),to:key,cid,tn:who.char.name||'',from:myName(),it:h};
  xMsg('🎁 El máster le da '+(HB_K[h.k]||'').replace(/^\S+ /,'').toLowerCase()+' «'+h.name+'» a '+H.tn,{ev:'hb',H});if(key===MESA.uid)jHbApply(H);toast('🎁 Se lo diste a '+H.tn)}
async function jHbApply(H){if(!H||H.to!==MESA.uid||!H.it)return;const c=xMyChar(H.to,H.cid);if(!c)return;if(!(await xOnce(H.id)))return;const h=H.it;
  if(h.k==='arma'){c.attacks=c.attacks||[];if(!c.attacks.some(a=>a.hb===h.id))c.attacks.push({name:h.name,stat:(['str','dex','con','int','wis','cha'].includes(h.stat)?h.stat:'str'),magic:+h.magic||0,dmg:h.dmg||'1d6',extra:h.extra||'',extraTxt:h.txt||'',hb:h.id});
    c.inv=c.inv||[];if(!c.inv.some(x=>x.hb===h.id))c.inv.push({name:h.name,qty:1,note:'Arma casera del máster',hb:h.id})}
  else if(h.k==='conj'){c.spells=c.spells||[];if(!c.spells.some(x=>x.hb===h.id))c.spells.push({i:'custom-'+h.id,custom:true,open:false,n:h.name,l:+h.l||0,t:h.t||'',r:h.r||'',d:h.d||'',dmg:h.dmg||'',desc:h.txt||'',prep:true,note:'Conjuro casero del máster',hb:h.id})}
  else{c.inv=c.inv||[];if(!c.inv.some(x=>x.hb===h.id))c.inv.push({name:h.name,qty:1,note:h.txt||'Objeto casero del máster',hb:h.id})}
  xSave();xRefreshMine(c);toast('🎁 '+c.name+' recibió '+h.name+(h.k==='conj'?' (en Conjuros)':h.k==='arma'?' (en Ataques e inventario)':' (en el inventario)'))}
const _jOnMsg=cmbOnMsg;cmbOnMsg=function(d){try{if(d.ev==='hb'&&d.H){jHbApply(d.H);return}}catch(e){}return _jOnMsg(d)};
const _jStale=xStale;xStale=function(id,d){try{if(d&&d.k==='msg'&&d.ev==='hb'&&d.H&&Date.now()-(+d.at||0)<3*86400e3)jHbApply(d.H)}catch(e){}return _jStale(id,d)};
