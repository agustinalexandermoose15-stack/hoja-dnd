/* ---------- Salas (públicas / privadas) ---------- */
const HOJA_SITE=window.HOJA_SITE||'https://agustinalexandermoose15-stack.github.io/hoja-dnd/';
const SALA_ERR=/no existe|contraseña|No estás|dueño tiene|not_member|not_found|needs_password|bad_password|closed/i;
async function salaCall(b){if(!SALAS.cap)return{error:'Entrá con tu cuenta de Google para usar las salas',code:'no_cap'};
  try{const r=await SALAS.cap.call(b);if(!r)return{error:'Sin respuesta del servidor',code:'empty'};return r}
  catch(e){return{error:String((e&&e.message)||'No se pudo conectar'),code:(e&&e.code)||'net'}}}
const salaMemErr=r=>!!(r&&r.error&&(SALA_ERR.test(String(r.code||''))||SALA_ERR.test(String(r.error||''))));
function setSala(id,noReload){SALA=String(id||'principal');try{localStorage.setItem('hojaSala',SALA)}catch(e){}
  if(noReload)return;try{vozLeave(true)}catch(e){}toast('🏰 Entrando a la sala…');
  setTimeout(()=>{if(window.__salaReload)return window.__salaReload(SALA);if(APPB&&APPB.reload){try{APPB.reload();return}catch(e){}}try{window.top.location.reload()}catch(e){location.reload()}},350)}
function memName(uid){const m=SALAS.members.find(x=>String(x.userId)===String(uid));if(m)return m.name||'Jugador';const v=VOZ.docs[uid];if(v&&v.n)return String(v.n);
  const d=MESA.docs[uid];return d&&d.player?String(d.player):'Jugador'}
function salaMaster(){return masterId()||SALAS.masterId||''}
async function salaLoadMembers(){if(!SALAS.room)return;const r=await salaCall({action:'members',id:SALA});
  if(r&&r.ok){SALAS.members=r.members||[];SALAS.masterId=String(r.masterId||'');SALAS.canAssign=!!r.canAssign;try{renderBanner()}catch(e){}renderSalas();renderVoz()}}
async function salaLoadList(){const r=await salaCall({action:'list'});if(r&&r.ok){SALAS.mine=r.mine||[];SALAS.pub=r.public||[];SALAS.listed=true;renderSalas()}}
function salaChip(){const b=$('salaChip');if(!b)return;b.hidden=!SALAS.cap;if(SALAS.room)b.textContent='🏰 Sala: '+SALAS.room.name+' · 👥 '+(SALAS.members.length||SALAS.room.members||1);else b.textContent='🏰 Elegí una sala para jugar'}
async function salaBoot(){salaChip();if(SALAS.noRoom){openSalas();return}
  await salaLoadMembers();salaChip();vozSub();
  setInterval(()=>{if(!SALAS.room)return;salaCall({action:'ping',id:SALA});if(!$('salaView').hidden)salaLoadMembers()},60000);
  setInterval(()=>{if(SALAS.room&&!$('salaView').hidden)salaLoadMembers()},20000)}
function openSalas(){try{closeMk()}catch(e){}try{closeMap()}catch(e){}$('salaView').hidden=false;document.body.style.overflow='hidden';renderSalas();salaLoadMembers();salaLoadList()}
function closeSalas(){$('salaView').hidden=true;document.body.style.overflow='';SALAS.sel=null}
function salaCopy(txt,ok){const done=()=>toast(ok||'📋 Copiado');try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,()=>{prompt('Copiá esto:',txt)});return}}catch(e){}prompt('Copiá esto:',txt)}
function salaInvite(){const r=SALAS.room;if(!r)return;const t=`⚔️ Sumate a mi sala "${r.name}" en Mesa 5e.\n1) Entrá a ${HOJA_SITE} (o abrí la app) con tu cuenta de Google.\n2) ☰ → 🏰 Salas → "Entrar con código": ${r.code||r.id}`+(r.hasPassword?'\n3) La contraseña te la paso aparte.':'');
  if(APPB&&APPB.shareText){try{APPB.shareText(t);return}catch(e){}}
  if(navigator.share){navigator.share({title:'Sala de rol en Mesa 5e',text:t}).catch(()=>{});return}salaCopy(t,'📋 Invitación copiada: pegala en WhatsApp')}
function avatarH(m){const n=String(m.name||'?').trim();return m.avatarUrl?`<img src="${esc(m.avatarUrl)}" referrerpolicy="no-referrer" alt="" onerror="this.replaceWith(Object.assign(document.createElement('i'),{textContent:'${esc(n.charAt(0).toUpperCase()).replace(/'/g,'')}'}))">`:`<i>${esc(n.charAt(0).toUpperCase()||'?')}</i>`}
function roomRowH(r,kind){const lock=r.hasPassword?'🔑 ':'';const tag=r.isPublic?'🌐':'🔒';
  return `<div class="sRoom"><button class="sRm" data-a="${kind}" data-id="${esc(r.id)}"><b>${tag} ${esc(r.name)} ${lock}</b><small>👥 ${r.members}${r.online?' · 🟢 '+r.online+' conectado'+(r.online>1?'s':''):''} · de ${esc(r.ownerName||'?')} · ${ago(r.lastActive)}</small>${r.descr?`<small class="sDs">${esc(r.descr)}</small>`:''}</button>`+
    (SALAS.pwFor===r.id?`<div class="sPw"><input type="password" id="sPwIn" placeholder="Contraseña de la sala" maxlength="60"><button data-a="pwGo" data-id="${esc(r.id)}" class="go">Entrar</button></div>`:'')+'</div>'}
function renderSalas(){const box=$('salaBody');if(!box||$('salaView').hidden)return;const r=SALAS.room,me=String(MESA.uid||''),mm=salaMaster();
  const keepFocus=document.activeElement&&box.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);if(keepFocus&&!SALAS.force)return;SALAS.force=false;
  let h='';
  if(!SALAS.cap)h+='<section class="sCard"><p>🔒 Las salas funcionan entrando con tu cuenta de Google en la página o en la app. Tocá <b>Entrar con Google</b> arriba.</p><button data-a="login" class="go">Entrar con Google</button></section>';
  if(r){const on=SALAS.members.filter(m=>m.online).length;const amOwner=!!r.isOwner,amMaster=mm&&mm===me;
    h+=`<section class="sCard sCur"><div class="sHd"><div><small class="muted">Estás en</small><h3>${r.isPublic?'🌐':'🔒'} ${esc(r.name)}</h3>${r.descr?`<p class="muted">${esc(r.descr)}</p>`:''}<small class="muted">${r.isPublic?'Pública: aparece en la lista para cualquiera':'Privada: solo entra quien tenga el código'}${r.hasPassword?' · 🔑 con contraseña':' · sin contraseña'}</small></div></div>
      <div class="sCode">Código: <code>${esc(r.code||r.id)}</code><button data-a="copy">📋</button><button data-a="invite" class="go">📤 Invitar</button></div>`;
    if(r.id==='principal'&&amOwner&&!r.hasPassword)h+='<p class="sTip">💡 Para que entre gente nueva a esta mesa, ponele una contraseña en ⚙️ Ajustes y pasales el código <b>'+esc(r.code||'principal')+'</b> y la contraseña.</p>';
    h+=`<h4>👥 En la sala <small class="muted">(${SALAS.members.length} · ${on} conectado${on===1?'':'s'})</small></h4><div class="sMem">`;
    SALAS.members.forEach(m=>{const id=String(m.userId),isM=mm===id,inV=vozFresh(VOZ.docs[id]);
      h+=`<button class="sM${SALAS.sel===id?' sel':''}" data-a="mem" data-u="${id}"><span class="sDot ${m.online?'on':''}"></span><span class="sAv" data-vz="${id}">${avatarH(m)}</span><span class="sNm">${esc(m.name)}${id===me?' <small>(vos)</small>':''}</span>${isM?'<span class="sBd">👑 Máster</span>':''}${m.isOwner?'<span class="sBd">🏠</span>':''}${inV?'<span class="sBd">🎙️</span>':''}<small class="muted">${m.online?'conectado':ago(m.lastSeen)}</small></button>`;
      if(SALAS.sel===id){h+='<div class="sAct">';
        if(SALAS.canAssign)h+=isM?`<button data-a="unmaster" data-u="${id}">✖ Quitar de máster</button>`:`<button data-a="master" data-u="${id}" class="go">👑 Hacer máster${id===me?' (yo)':''}</button>`;
        else h+='<small class="muted">En las salas públicas el máster lo elige quien creó la sala o el máster actual.</small>';
        const en=mesaEntries().find(e=>e.src==='mesa'&&e.key===id);if(en&&id!==me)h+=`<button data-a="view" data-u="${id}">📜 Ver su hoja</button>`;
        if((amOwner||amMaster)&&!m.isOwner&&id!==me)h+=`<button data-a="kick" data-u="${id}" class="bad">🚪 Sacar de la sala</button>`;
        h+='</div>'}});
    h+='</div>';
    if(!mm)h+='<p class="sTip">👑 Todavía no hay máster: tocá a alguien de la lista para elegirlo.</p>';
    else h+=`<p class="muted sSm">${SALAS.canAssign?'Tocá a alguien para cambiar el máster.':''}</p>`;
    h+='<h4>🎙️ Sala de voz</h4><div id="sVozBox"></div>';
    if(amOwner)h+=`<details class="sDet"><summary>⚙️ Ajustes de la sala</summary><div class="sForm">
      <label>Nombre <input id="sEdName" maxlength="40" value="${esc(r.name)}"></label>
      <label>Código para entrar <input id="sEdCode" maxlength="20" value="${esc(r.code||'')}" placeholder="Ej: wargreymon (solo letras y números)" autocapitalize="off"></label>
      <label>Descripción <textarea id="sEdDescr" maxlength="200" rows="2" placeholder="Ej: campaña nueva, se buscan jugadores, nivel 1">${esc(r.descr||'')}</textarea></label>
      ${r.id==='principal'?'':`<label class="sChk"><input type="checkbox" id="sEdPub" ${r.isPublic?'checked':''}> 🌐 Pública (aparece en la lista para que cualquiera la encuentre)</label>`}
      <label>${r.hasPassword?'Cambiar contraseña':'Ponerle contraseña'} <input type="password" id="sEdPw" maxlength="60" placeholder="${r.hasPassword?'Dejalo vacío para no cambiarla':'Opcional'}" autocomplete="new-password"></label>
      ${r.hasPassword?'<label class="sChk"><input type="checkbox" id="sEdNoPw"> Sacarle la contraseña</label>':''}
      <button data-a="save" class="go">💾 Guardar</button></div></details>`;
    if(!(r.id==='principal'&&amOwner))h+=`<button data-a="leave" class="sLeave${SALAS.leaveArm?' arm':''}">${SALAS.leaveArm?'¿Seguro? Tocá de nuevo para salir':'🚪 Salir de esta sala'}</button>`;
    h+='</section>'}
  else if(SALAS.cap)h+='<section class="sCard"><h3>👋 Todavía no estás en ninguna sala</h3><p class="muted">Creá una para tu grupo, entrá con el código que te pasaron, o sumate a una pública para conocer gente y jugar.</p></section>';
  if(SALAS.cap){const others=SALAS.mine.filter(x=>!r||x.id!==r.id);
    if(others.length)h+='<section class="sCard"><h4>🗂️ Mis otras salas</h4>'+others.map(x=>roomRowH(x,'go')).join('')+'</section>';
    h+='<section class="sCard"><h4>🌐 Salas públicas</h4>'+(SALAS.listed?(SALAS.pub.length?SALAS.pub.map(x=>roomRowH(x,'join')).join(''):'<p class="muted">Todavía no hay salas públicas. ¡Creá la primera!</p>'):'<p class="muted">Cargando…</p>')+'<button data-a="refresh">🔄 Actualizar</button></section>';
    h+=`<section class="sCard"><details class="sDet"${r?'':' open'}><summary>➕ Crear una sala</summary><div class="sForm">
      <label>Nombre <input id="sNwName" maxlength="40" placeholder="Ej: La Taberna del Dragón"></label>
      <label>Descripción <textarea id="sNwDescr" maxlength="200" rows="2" placeholder="Opcional: qué campaña, si buscan jugadores…"></textarea></label>
      <label class="sChk"><input type="checkbox" id="sNwPub"> 🌐 Pública (cualquiera la ve en la lista)</label>
      <label>Contraseña <input type="password" id="sNwPw" maxlength="60" placeholder="Opcional" autocomplete="new-password"></label>
      <button data-a="create" class="go">🏰 Crear y entrar</button></div></details>
      <details class="sDet"><summary>🔑 Entrar con código</summary><div class="sForm">
      <label>Código de la sala <input id="sCdId" maxlength="40" placeholder="Te lo pasa quien la creó" autocapitalize="off"></label>
      <label>Contraseña <input type="password" id="sCdPw" maxlength="60" placeholder="Si la sala tiene"></label>
      <button data-a="code" class="go">Entrar</button></div></details></section>`}
  box.innerHTML=h;renderVoz()}
async function salaJoin(id,pw){if(!id)return;if(SALAS.room&&id===SALAS.room.id)return toast('Ya estás en esta sala');const r=await salaCall({action:'join',id,password:pw||undefined});
  if(r&&r.ok)return setSala((r.room&&r.room.id)||id);if(/contraseña/i.test(r.error||'')&&!/incorrecta/i.test(r.error||'')&&!pw){SALAS.pwFor=id;SALAS.force=true;renderSalas();setTimeout(()=>{const i=$('sPwIn');if(i)i.focus()},50);return toast('🔑 Esta sala tiene contraseña')}
  toast('⚠️ '+(r.error||'No se pudo entrar'))}
async function salaSetMaster(uid){if(!SALAS.room){return}const r=await salaCall({action:'master',id:SALA,userId:uid?String(uid):null});
  if(r&&r.ok){SALAS.masterId=String(r.masterId||'');toast(uid?'👑 '+memName(uid)+' ahora es el máster':'Ya no hay máster');SALAS.sel=null;salaLoadMembers()}else toast('⚠️ '+(r.error||'No se pudo cambiar el máster'))}
$('salaBody').addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,u=b.dataset.u,id=b.dataset.id;if(a!=='leave')SALAS.leaveArm=false;
  if(a==='mem'){SALAS.sel=SALAS.sel===u?null:u;SALAS.force=true;renderSalas();return}
  if(a==='master')return salaSetMaster(u);if(a==='unmaster')return salaSetMaster(null);
  if(a==='view'){const en=mesaEntries().find(x=>x.src==='mesa'&&x.key===u);if(en){closeSalas();openView(en)}return}
  if(a==='kick'){if(!confirm('¿Sacar a '+memName(u)+' de la sala?'))return;const r=await salaCall({action:'kick',id:SALA,userId:String(u)});toast(r.ok?'🚪 Listo':'⚠️ '+r.error);SALAS.sel=null;salaLoadMembers();return}
  if(a==='copy')return salaCopy(SALAS.room.code||SALAS.room.id,'📋 Código copiado');if(a==='invite')return salaInvite();
  if(a==='refresh'){toast('🔄 Actualizando…');return salaLoadList()}
  if(a==='go')return setSala(id);if(a==='join')return salaJoin(id);
  if(a==='pwGo'){const p=($('sPwIn')||{}).value||'';if(!p)return toast('Escribí la contraseña');return salaJoin(id,p)}
  if(a==='login'){if(window.HOJA_LOGIN)window.HOJA_LOGIN();return}
  if(a==='code'){const c=($('sCdId').value||'').trim();if(!c)return toast('Escribí el código');return salaJoin(c,$('sCdPw').value||'')}
  if(a==='create'){const n=$('sNwName').value.trim();if(!n)return toast('Ponele un nombre a la sala');b.disabled=true;
    const r=await salaCall({action:'create',name:n.slice(0,40),descr:$('sNwDescr').value.trim().slice(0,200),isPublic:$('sNwPub').checked,password:$('sNwPw').value||undefined});b.disabled=false;
    if(r&&r.ok&&r.room){toast('🏰 Sala creada');return setSala(r.room.id)}return toast('⚠️ '+(r.error||'No se pudo crear'))}
  if(a==='save'){const o={action:'update',id:SALA};const n=$('sEdName').value.trim();if(n)o.name=n.slice(0,40);o.descr=$('sEdDescr').value.trim().slice(0,200);
    if($('sEdCode'))o.code=$('sEdCode').value.trim();if($('sEdPub'))o.isPublic=$('sEdPub').checked;const p=$('sEdPw').value;if(p)o.password=p;else if($('sEdNoPw')&&$('sEdNoPw').checked)o.clearPassword=true;
    b.disabled=true;const r=await salaCall(o);b.disabled=false;if(r&&r.ok&&r.room){SALAS.room=r.room;SALAS.force=true;salaChip();renderSalas();toast('💾 Guardado'+(p?' (contraseña nueva)':''))}else toast('⚠️ '+(r.error||'No se pudo guardar'));return}
  if(a==='leave'){if(!SALAS.leaveArm){SALAS.leaveArm=true;SALAS.force=true;renderSalas();setTimeout(()=>{if(SALAS.leaveArm){SALAS.leaveArm=false;SALAS.force=true;renderSalas()}},4000);return}
    SALAS.leaveArm=false;const r=await salaCall({action:'leave',id:SALA});if(r&&r.ok){toast('🚪 Saliste de la sala');const nx=SALAS.mine.find(x=>x.id!==SALA);setSala(nx?nx.id:'principal')}else toast('⚠️ '+(r.error||'No se pudo salir'));return}
  if(a==='vozIn')return vozJoin();if(a==='vozOut')return vozLeave();if(a==='vozMute')return vozMute()});
$('salaBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='sPwIn'){const b=document.querySelector('[data-a="pwGo"]');if(b)b.click()}});
$('salaBack').onclick=closeSalas;$('salaChip').onclick=openSalas;

/* ---------- Sala de voz (WebRTC entre todos) ---------- */
const VOZ={on:false,stream:null,muted:false,pcs:{},docs:{},handled:{},sess:0,hb:null,unsubSig:null,au:{},ana:{},actx:null,tries:{},subbed:false,talkT:null};
const VOZ_ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun2.l.google.com:19302']}];
const vozFresh=d=>!!d&&Date.now()-(+d.at||0)<150e3;
const vozLess=(a,b)=>{const x=Number(a),y=Number(b);return isFinite(x)&&isFinite(y)?x<y:String(a)<String(b)};
function vozSub(){if(VOZ.subbed||!MESA.db)return;VOZ.subbed=true;
  try{MESA.db.collection('voz').onSnapshot(s=>{const o={};s.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});VOZ.docs=o;vozSync();renderVoz()},()=>{})}catch(e){}
  setInterval(()=>{vozSync();renderVoz()},15000)}
function vozPeers(){const me=String(MESA.uid||'');return Object.entries(VOZ.docs).filter(([id,d])=>vozFresh(d)&&id!==me).map(([id])=>id)}
function vozBeat(){if(!VOZ.on||!MESA.db)return Promise.resolve();return MESA.db.doc('voz/'+MESA.uid).set({n:String(memName(MESA.uid)||DB.player||'Jugador').slice(0,60),at:Date.now(),m:VOZ.muted?1:0,s:VOZ.sess}).catch(()=>{})}
/* en la APK: servicio en primer plano para que la voz siga en segundo plano */
function vozBgSet(){try{if(APPB&&APPB.vozBg)APPB.vozBg(!!VOZ.on,!!VOZ.muted,String((SALAS.room&&SALAS.room.name)||''))}catch(e){}}
async function vozJoin(){if(VOZ.on)return;if(!MESA.db||!MESA.uid)return toast('Entrá a una sala con tu cuenta para usar la voz');
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.RTCPeerConnection)return toast('Este navegador no deja usar el micrófono');
  try{VOZ.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false})}
  catch(e){const den=e&&(e.name==='NotAllowedError'||e.name==='SecurityError');
    if(den&&APPB&&APPB.appSettings&&!(APPB.micGranted&&APPB.micGranted())){if(confirm('🎙️ La app no tiene permiso de micrófono. ¿Abro los ajustes para activarlo? (Permisos → Micrófono → Permitir)'))APPB.appSettings();return}
    return toast(den?'🎙️ Necesito permiso para usar el micrófono: activalo en el candado de la barra del navegador':'No pude abrir el micrófono')}
  try{VOZ.actx=VOZ.actx||new (window.AudioContext||window.webkitAudioContext)();VOZ.actx.resume&&VOZ.actx.resume()}catch(e){}
  VOZ.on=true;VOZ.muted=false;VOZ.sess=Date.now();VOZ.tries={};VOZ.handled={};vozAna(String(MESA.uid),VOZ.stream);
  await vozBeat();VOZ.hb=setInterval(vozBeat,20000);
  try{VOZ.unsubSig=MESA.db.collection('vozsig').onSnapshot(s=>{s.docs.forEach(d=>{if(d.exists)vozSig(d.id,d.data())})},()=>{})}catch(e){}
  VOZ.talkT=setInterval(vozTalk,160);vozSync();renderVoz();SALAS.force=true;renderSalas();vozBgSet();toast('🎙️ Entraste a la voz'+(APPB&&APPB.vozBg?': sigue andando aunque uses otras apps':''))}
function vozLeave(quiet){if(!VOZ.on)return;VOZ.on=false;clearInterval(VOZ.hb);clearInterval(VOZ.talkT);
  Object.keys(VOZ.pcs).forEach(p=>vozClose(p));try{VOZ.unsubSig&&VOZ.unsubSig()}catch(e){}VOZ.unsubSig=null;
  try{VOZ.stream.getTracks().forEach(t=>t.stop())}catch(e){}VOZ.stream=null;delete VOZ.ana[String(MESA.uid)];
  if(MESA.db){MESA.db.doc('voz/'+MESA.uid).delete().catch(()=>{});vozPeers().forEach(p=>MESA.db.doc('vozsig/'+MESA.uid+'_'+p).delete().catch(()=>{}))}
  delete VOZ.docs[String(MESA.uid)];renderVoz();SALAS.force=true;renderSalas();vozBgSet();if(!quiet)toast('📴 Saliste de la voz')}
function vozMute(){if(!VOZ.on)return;VOZ.muted=!VOZ.muted;try{VOZ.stream.getAudioTracks().forEach(t=>t.enabled=!VOZ.muted)}catch(e){}vozBeat();renderVoz();vozBgSet();toast(VOZ.muted?'🔇 Micrófono apagado':'🎤 Micrófono prendido')}
function vozClose(p){const c=VOZ.pcs[p];if(c){delete VOZ.pcs[p];try{c.pc.close()}catch(e){}}const a=VOZ.au[p];if(a){try{a.srcObject=null;a.remove()}catch(e){}delete VOZ.au[p]}delete VOZ.ana[p]}
function vozPc(p,ps,role){vozClose(p);const pc=new RTCPeerConnection({iceServers:VOZ_ICE});const c={pc,ps,role};VOZ.pcs[p]=c;
  VOZ.stream.getTracks().forEach(t=>pc.addTrack(t,VOZ.stream));
  pc.ontrack=e=>{let a=VOZ.au[p];if(!a){a=document.createElement('audio');a.autoplay=true;a.setAttribute('playsinline','');a.className='vozAu';document.body.appendChild(a);VOZ.au[p]=a}
    a.srcObject=(e.streams&&e.streams[0])||new MediaStream([e.track]);const pl=a.play();if(pl&&pl.catch)pl.catch(()=>toast('🔈 Tocá la pantalla para escuchar la voz'));vozAna(p,a.srcObject)};
  pc.onconnectionstatechange=()=>{const st=pc.connectionState;if(st==='connected')VOZ.tries[p]=0;
    if((st==='failed'||st==='closed')&&VOZ.pcs[p]&&VOZ.pcs[p].pc===pc){vozClose(p);VOZ.tries[p]=(VOZ.tries[p]||0)+1;if(VOZ.tries[p]===3)toast('⚠️ No se pudo conectar la voz con '+memName(p)+' (puede ser la red)');if(VOZ.tries[p]<3)setTimeout(vozSync,1500+Math.random()*2500)}renderVoz()};
  return c}
const vozIce=pc=>new Promise(res=>{if(pc.iceGatheringState==='complete')return res();const t=setTimeout(res,3500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);res()}})});
async function vozOffer(p){const ps=+(VOZ.docs[p]||{}).s||0;const c=vozPc(p,ps,'o');const pc=c.pc;
  try{await pc.setLocalDescription(await pc.createOffer());await vozIce(pc);if(VOZ.pcs[p]!==c||!VOZ.on)return;
    await MESA.db.doc('vozsig/'+MESA.uid+'_'+p).set({k:'o',sdp:pc.localDescription.sdp,at:Date.now(),s:VOZ.sess,ps})}catch(e){if(VOZ.pcs[p]===c)vozClose(p)}}
async function vozSig(id,d){if(!VOZ.on||!d)return;const me=String(MESA.uid);const i=id.indexOf('_');const from=id.slice(0,i),to=id.slice(i+1);if(to!==me||from===me)return;
  const key=id+':'+d.at+':'+d.k;if(VOZ.handled[key])return;VOZ.handled[key]=1;if(Date.now()-(+d.at||0)>90e3)return;
  if(d.k==='o'){if(+d.ps!==VOZ.sess)return;const c=vozPc(from,+d.s||0,'a');const pc=c.pc;
    try{await pc.setRemoteDescription({type:'offer',sdp:d.sdp});await pc.setLocalDescription(await pc.createAnswer());await vozIce(pc);if(VOZ.pcs[from]!==c||!VOZ.on)return;
      await MESA.db.doc('vozsig/'+me+'_'+from).set({k:'a',sdp:pc.localDescription.sdp,at:Date.now(),s:VOZ.sess,ps:+d.s||0})}catch(e){if(VOZ.pcs[from]===c)vozClose(from)}}
  else if(d.k==='a'){const c=VOZ.pcs[from];if(!c||c.role!=='o'||+d.ps!==VOZ.sess||c.pc.signalingState!=='have-local-offer')return;try{await c.pc.setRemoteDescription({type:'answer',sdp:d.sdp})}catch(e){}}}
function vozSync(){if(!VOZ.on)return;const me=String(MESA.uid);const peers=vozPeers();
  Object.keys(VOZ.pcs).forEach(p=>{const d=VOZ.docs[p];if(!peers.includes(p)||(d&&+d.s!==VOZ.pcs[p].ps&&VOZ.pcs[p].ps))vozClose(p)});
  peers.forEach(p=>{if(VOZ.pcs[p]||(VOZ.tries[p]||0)>=3)return;if(vozLess(me,p))vozOffer(p)})}
function vozAna(id,stream){try{if(!VOZ.actx)return;const src=VOZ.actx.createMediaStreamSource(stream);const an=VOZ.actx.createAnalyser();an.fftSize=512;src.connect(an);VOZ.ana[id]={an,buf:new Uint8Array(an.fftSize)}}catch(e){}}
function vozTalk(){const me=String(MESA.uid);Object.entries(VOZ.ana).forEach(([id,o])=>{let lvl=0;try{o.an.getByteTimeDomainData(o.buf);let s=0;for(let i=0;i<o.buf.length;i++){const v=(o.buf[i]-128)/128;s+=v*v}lvl=Math.sqrt(s/o.buf.length)}catch(e){}
  const talk=lvl>0.035&&!(id===me&&VOZ.muted);if(talk)o.last=Date.now();const on=Date.now()-(o.last||0)<350;
  document.querySelectorAll('[data-vz="'+id+'"]').forEach(el=>el.classList.toggle('talk',on))})}
function renderVoz(){const me=String(MESA.uid||'');const ids=Object.entries(VOZ.docs).filter(([id,d])=>vozFresh(d)).map(([id])=>id);if(VOZ.on&&!ids.includes(me))ids.unshift(me);
  const chip=id=>{const d=VOZ.docs[id]||{};const st=id===me?'':(VOZ.pcs[id]?(VOZ.pcs[id].pc.connectionState==='connected'?'':' ⏳'):(VOZ.on?' ⏳':''));
    return `<span class="vzC" data-vz="${esc(id)}">${(id===me?VOZ.muted:+d.m)?'🔇':'🎙️'} ${esc(id===me?'Vos':memName(id))}${st}</span>`};
  const bx=$('sVozBox');if(bx){bx.innerHTML=(ids.length?'<div class="vzL">'+ids.map(chip).join('')+'</div>':'<p class="muted sSm">Nadie en la voz todavía.</p>')+
    (VOZ.on?`<div class="sAct"><button data-a="vozMute">${VOZ.muted?'🎤 Prender micrófono':'🔇 Silenciarme'}</button><button data-a="vozOut" class="bad">📴 Salir de la voz</button></div>`:`<button data-a="vozIn" class="go vzIn">🎙️ Entrar a la voz${ids.length?' ('+ids.length+')':''}</button>`)+
    '<p class="muted sSm">Hablan todos los que están en la voz de esta sala. Usá auriculares para que no haya eco.</p>'}
  const pill=$('vozPill');if(pill){pill.hidden=!VOZ.on;if(VOZ.on)pill.innerHTML=`<span class="vzMe" data-vz="${esc(me)}">🎙️</span><b>${ids.length}</b><button data-p="mute" title="Micrófono">${VOZ.muted?'🔇':'🎤'}</button><button data-p="out" title="Salir de la voz">📴</button>`}
  if(!VOZ.on&&$('vozPill'))$('vozPill').hidden=true}
$('vozPill').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b){openSalas();return}if(b.dataset.p==='mute')vozMute();else vozLeave()});
document.addEventListener('click',()=>{if(VOZ.on){try{VOZ.actx&&VOZ.actx.state==='suspended'&&VOZ.actx.resume()}catch(e){}Object.values(VOZ.au).forEach(a=>{if(a.paused)a.play().catch(()=>{})})}},true);
window.addEventListener('pagehide',()=>{try{if(VOZ.on&&MESA.db)MESA.db.doc('voz/'+MESA.uid).delete().catch(()=>{})}catch(e){}});
