/* ======= 😴 descanso del grupo · ✉️ privados · 💰 botín por VD + 📦 cofre común · 💾 copia de seguridad ======= */
const RC={pmBox:[]};try{RC.pmBox=JSON.parse(localStorage.getItem('pmBox')||'[]')||[]}catch(e){}
function rcMine(){return(DB.chars||[]).filter(c=>!isBlankChar(c))}
function rcPartyChecks(party,name){return`<div class="xcl">${party.map((e,i)=>`<label class="xcr"><input type="checkbox" name="${name||'p'}${i}" value="1" checked><span>${esc(e.char.name)}</span></label>`).join('')}</div>`}
function rcCkF(f,id){const e=f.querySelector('#'+id);return!!(e&&e.checked)}
function rcCk(n){const e=document.querySelector(`#cmbAsk [name="${n}"]`);return!!(e&&e.checked&&!e.disabled)}
function rcPicked(party,name){return party.filter((e,i)=>{const cb=document.querySelector(`#cmbAsk [name="${name||'p'}${i}"]`);return cb?cb.checked:true})}

/* ---------- 😴 descanso del grupo ---------- */
function rcRestOn(c,k){c.res=c.res||[];c.slots=c.slots||{};
  if(k==='long'){c.res.forEach(x=>x.used=0);Object.values(c.slots).forEach(s=>s.used=0);c.hpCur=+c.hpMax||c.hpCur;c.hpTmp=0;if(+c.exh>0)c.exh=+c.exh-1;
    if(c.hdUsed){const L=Math.max(1,+c.level||1);c.hdUsed=Math.max(0,(+c.hdUsed||0)-Math.max(1,Math.floor(L/2)))}}
  else{c.res.forEach(x=>{if(x.short)x.used=0});if(/brujo|warlock/i.test(String(c.cls||'')))Object.values(c.slots).forEach(s=>s.used=0)}}
async function rcGroupRest(){if(!mapBoss())return toast('El descanso del grupo lo da el master');const party=xParty();if(!party.length)return toast('No hay personajes en la mesa');
  const v=await cmbForm('😴 Descanso del grupo',`<label>Tipo<select name="k"><option value="short">☕ Descanso corto (1 hora)</option><option value="long">🛌 Descanso largo (8 horas)</option></select></label>
    <p class="muted" style="font-size:.85em;margin:4px 0">Corto: recupera los recursos marcados “corto” (y los espacios del brujo). Largo: PG al máximo, todos los recursos y espacios, y baja un nivel de agotamiento.</p>
    ${rcPartyChecks(party)}<label class="xcr"><input type="checkbox" name="clk" value="1" checked><span>Adelantar el reloj de la campaña</span></label>`,'Dar descanso');
  if(!v)return;const tg=rcPicked(party).map(e=>({key:e.key,id:e.char.id,n:e.char.name}));if(!tg.length)return;const k=v.k==='long'?'long':'short';
  const R={id:'rs'+Date.now().toString(36),k,tg};xMsg((k==='long'?'🛌 Descanso largo':'☕ Descanso corto')+' para '+tg.map(t=>t.n).join(', '),{ev:'rest',R});rcRestApply(R);
  if(rcCk('clk')){try{rxCalAdd(k==='long'?480:60)}catch(e){}}}
function rcRestApply(R){(R.tg||[]).filter(t=>t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(R.id+'_'+t.id)))return;
  rcRestOn(c,R.k);if(!VIEW&&S&&S.id===c.id)Object.assign(S,c);xSave();xRefreshMine(c);toast((R.k==='long'?'🛌 Descanso largo: ':'☕ Descanso corto: ')+c.name+(R.k==='long'?' recupera todo':' recupera lo de descanso corto'))})}

/* ---------- ✉️ mensajes privados del master ---------- */
function rcPmVisible(d){return!(d&&d.k==='msg'&&d.ev==='pm'&&d.P&&d.u!==MESA.uid&&d.P.to!==MESA.uid)}
const _rcRenderLog=renderLog;renderLog=function(){try{Object.keys(RLOG.docs||{}).forEach(id=>{if(!rcPmVisible(RLOG.docs[id]))delete RLOG.docs[id]})}catch(e){}return _rcRenderLog.apply(this,arguments)};
function rcImg(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const k=Math.min(1,1200/Math.max(im.width,im.height));
  const cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext('2d');x.fillStyle='#222';x.fillRect(0,0,cv.width,cv.height);x.drawImage(im,0,0,cv.width,cv.height);
  let u=cvEnc(cv,.82);if(u.length>700000)u=cvEnc(cv,.6);res(u)};im.src=fr.result};fr.readAsDataURL(file)})}
async function rcPmSend(pre){if(!mapBoss())return toast('Los mensajes privados los manda el master');const party=mapChars().filter(e=>e.key!==MESA.uid&&!isBlankChar(e.char));
  const people=[...new Map(party.map(e=>[e.key,e])).values()];if(!people.length)return toast('No hay jugadores en la mesa');
  const b=xModal('✉️ Mensaje privado',`<label>Para<select id="rcPmTo">${people.map(e=>`<option value="${esc(e.key)}"${pre===e.key?' selected':''}>${esc(e.char.name)}${e.char.player?' ('+esc(e.char.player)+')':''}</option>`).join('')}</select></label>
    <label>Mensaje<textarea id="rcPmTx" rows="5" maxlength="3000" style="width:100%" placeholder="Ej: Mientras los demás duermen, escuchás una voz que dice tu nombre…"></textarea></label>
    <div class="xbtns"><button type="button" id="rcPmImg">🖼️ Agregar imagen o carta</button><span id="rcPmImgOk" class="muted"></span></div><div class="cab"><button class="go" id="rcPmGo">✉️ Mandar</button></div>
    <p class="muted" style="font-size:.82em">Solo aparece en la pantalla de ese jugador; los demás no lo ven en el registro.</p>`,{});
  let img='';b.querySelector('#rcPmImg').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;try{img=await rcImg(f);$('rcPmImgOk').textContent='✔ imagen lista'}catch(e){toast('No pude leer esa imagen')}};i.click()};
  b.querySelector('#rcPmGo').onclick=()=>{const to=$('rcPmTo').value,tx=$('rcPmTx').value.trim();if(!tx&&!img)return toast('Escribí algo o agregá una imagen');const who=people.find(e=>e.key===to);
    const P={id:'pm'+Date.now().toString(36),to,tn:who?who.char.name:'',tx:tx.slice(0,3000),img};xMsg('✉️ Mensaje privado para '+(P.tn||'un jugador'),{ev:'pm',P});xClose();toast('✉️ Mandado solo a '+(P.tn||'ese jugador'))}}
function rcPmGot(d,fresh){const P=d.P;if(!P||P.to!==MESA.uid||RC.pmBox.some(x=>x.id===P.id))return;const e={id:P.id,tx:P.tx||'',img:P.img||'',from:d.p||'Master',at:+d.at||Date.now()};
  RC.pmBox.unshift(e);RC.pmBox=RC.pmBox.slice(0,40);try{localStorage.setItem('pmBox',JSON.stringify(RC.pmBox))}catch(x){try{RC.pmBox.forEach((m,i)=>{if(i>5)m.img=''});localStorage.setItem('pmBox',JSON.stringify(RC.pmBox))}catch(y){}}
  rcPmShow(e);try{xChime()}catch(x){}}
function rcPmHtml(e){return`<div class="rcPm"><small class="muted">De ${esc(e.from)} · ${new Date(e.at).toLocaleString('es-AR',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}</small>${e.tx?`<p>${esc(e.tx).replace(/\n/g,'<br>')}</p>`:''}${okImg(e.img)?`<img src="${e.img}" alt="">`:''}</div>`}
function rcPmShow(e){xModal('✉️ Mensaje privado',rcPmHtml(e)+`<p class="muted" style="font-size:.82em">Lo ves solo vos. Queda guardado en ✨ → ✉️ Mis mensajes.</p>`,{})}
function rcPmInbox(){xModal('✉️ Mis mensajes privados',RC.pmBox.length?RC.pmBox.map(rcPmHtml).join(''):'<p class="muted">Todavía no te mandaron nada.</p>',{})}

/* ---------- 📦 cofre común del grupo ---------- */
function rcChest(){const c=(MAP.metas&&MAP.metas._cofre)||{};return{co:Object.assign({},c.co||{}),it:(c.it||[]).map(x=>Object.assign({},x))}}
async function rcChestSave(c){MAP.metas._cofre=c;try{await MESA.db.doc('mapameta/_cofre').set({co:c.co,it:c.it,at:Date.now()})}catch(e){toast('No se pudo guardar el cofre')}}
function rcChestAdd(c,co,it){Object.entries(co||{}).forEach(([k,n])=>c.co[k]=(+c.co[k]||0)+(+n||0));(it||[]).forEach(x=>{const ex=c.it.find(y=>String(y.name).toLowerCase()===String(x.name).toLowerCase());if(ex)ex.qty=(+ex.qty||0)+(+x.qty||1);else c.it.push({name:x.name,qty:+x.qty||1})})}
function rcChestOpen(){if(!MESA.db)return toast('Entrá a una sala para usar el cofre del grupo');try{mapSub()}catch(e){}const c=rcChest();const me=!VIEW&&S&&!isBlankChar(S)?S:null;
  const coins=COINS.filter(([k])=>+c.co[k]>0);
  const b=xModal('📦 Cofre del grupo',`<p class="muted" style="font-size:.85em;margin-top:0">Lo que el grupo guarda en común. Cualquiera puede sacar o guardar${me?`; lo que saques va a <b>${esc(me.name)}</b>`:''}.</p>
    <div class="rcChest"><b>💰 Monedas</b>${coins.length?coins.map(([k,n])=>`<div class="rcRow"><span>${+c.co[k]} ${n.split(' ')[0]}</span>${me?`<button type="button" data-rc="tc:${k}">Sacar</button>`:''}</div>`).join(''):'<div class="muted">Vacío</div>'}
    <b>🎒 Objetos</b>${c.it.length?c.it.map((x,i)=>`<div class="rcRow"><span>${+x.qty>1?x.qty+'× ':''}${esc(x.name)}</span>${me?`<button type="button" data-rc="ti:${i}">Sacar</button>`:''}</div>`).join(''):'<div class="muted">Vacío</div>'}</div>
    ${me?`<div class="xbtns"><button type="button" data-rc="put">📥 Guardar algo de ${esc(me.name)}</button></div>`:'<p class="muted">Abrí la hoja de tu personaje para sacar o guardar cosas.</p>'}`,{});
  b.querySelectorAll('[data-rc]').forEach(x=>x.onclick=async()=>{const a=x.dataset.rc;const cc=rcChest();me.coins=me.coins||{};me.inv=me.inv||[];
    if(a.startsWith('tc:')){const k=a.slice(3);const have=+cc.co[k]||0;const v=await cmbForm('Sacar monedas',`<label>¿Cuántas ${k.toUpperCase()}? (hay ${have})<input name="n" type="number" min="1" max="${have}" value="${have}"></label>`,'Sacar');if(!v)return;
      const n=Math.max(0,Math.min(have,Math.round(+v.n||0)));if(!n)return;cc.co[k]=have-n;me.coins[k]=(+me.coins[k]||0)+n;await rcChestSave(cc);xSave();buildAll();xMsg('📦 '+me.name+' saca '+n+' '+k.toUpperCase()+' del cofre');rcChestOpen();return}
    if(a.startsWith('ti:')){const i=+a.slice(3);const it=cc.it[i];if(!it)return;let n=1;if(+it.qty>1){const v=await cmbForm('Sacar '+esc(it.name),`<label>¿Cuántos? (hay ${it.qty})<input name="n" type="number" min="1" max="${it.qty}" value="1"></label>`,'Sacar');if(!v)return;n=Math.max(1,Math.min(+it.qty,Math.round(+v.n||1)))}
      it.qty=(+it.qty||1)-n;if(it.qty<=0)cc.it.splice(i,1);const ex=me.inv.find(y=>String(y.name).toLowerCase()===String(it.name).toLowerCase());if(ex)ex.qty=(+ex.qty||0)+n;else me.inv.push({name:it.name,qty:n,note:'del cofre'});
      await rcChestSave(cc);xSave();buildAll();xMsg('📦 '+me.name+' saca '+(n>1?n+'× ':'')+it.name+' del cofre');rcChestOpen();return}
    if(a==='put'){const inv=me.inv.filter(y=>y&&y.name);const v=await cmbForm('📥 Guardar en el cofre',`<div class="xcoins">${COINS.map(([k,n])=>`<label>${n.split(' ')[0]} (${+me.coins[k]||0})<input name="co_${k}" type="number" min="0" max="${+me.coins[k]||0}" value=""></label>`).join('')}</div>
        ${inv.length?`<label>Objeto<select name="it"><option value="">— ninguno —</option>${inv.map((y,i)=>`<option value="${i}">${esc(y.name)} (${+y.qty||1})</option>`).join('')}</select></label><label>Cantidad<input name="q" type="number" min="1" value="1"></label>`:''}`,'Guardar');if(!v)return;
      const co={};COINS.forEach(([k])=>{const n=Math.max(0,Math.min(+me.coins[k]||0,Math.round(+v['co_'+k]||0)));if(n){co[k]=n;me.coins[k]=(+me.coins[k]||0)-n}});let its=[];
      if(v.it!==''&&v.it!=null&&inv[+v.it]){const y=inv[+v.it];const q=Math.max(1,Math.min(+y.qty||1,Math.round(+v.q||1)));y.qty=(+y.qty||1)-q;if(y.qty<=0)me.inv.splice(me.inv.indexOf(y),1);its=[{name:y.name,qty:q}]}
      if(!Object.keys(co).length&&!its.length)return;rcChestAdd(cc,co,its);await rcChestSave(cc);xSave();buildAll();
      xMsg('📦 '+me.name+' guarda en el cofre: '+[...Object.entries(co).map(([k,n])=>n+' '+k.toUpperCase()),...its.map(i=>(i.qty>1?i.qty+'× ':'')+i.name)].join(', '));rcChestOpen()}})}

/* ---------- 💰 botín generado por VD ---------- */
const RC_TRINK=['Poción de curación','Poción de curación','Poción de curación mayor','Pergamino de conjuro (nivel 1)','Pergamino de conjuro (nivel 2)','Antídoto','Gema (10 po)','Gema (50 po)','Anillo de plata (25 po)','Mapa viejo y arrugado','Llave de hierro sin dueño','Daga fina con empuñadura grabada','Bolsa de especias raras (15 po)','Ídolo pequeño de jade (75 po)','Poción de escalar','Poción de respirar bajo el agua','Munición +1 (5)','Aceite de afilar (arma +1 por 1 minuto)'];
function rcD(n,s){let t=0;for(let i=0;i<n;i++)t+=1+Math.floor(Math.random()*s);return t}
function rcIndiv(cr){const p=1+Math.floor(Math.random()*100);const o={};const add=(k,v)=>o[k]=(o[k]||0)+v;
  if(cr<=4){if(p<=30)add('pc',rcD(5,6));else if(p<=60)add('pp',rcD(4,6));else if(p<=70)add('pe',rcD(3,6));else if(p<=95)add('po',rcD(3,6));else add('pt',rcD(1,6))}
  else if(cr<=10){if(p<=30){add('pc',rcD(4,6)*100);add('pe',rcD(1,6)*10)}else if(p<=60){add('pp',rcD(6,6)*10);add('po',rcD(2,6)*10)}else if(p<=70){add('pe',rcD(3,6)*10);add('po',rcD(2,6)*10)}else if(p<=95)add('po',rcD(4,6)*10);else{add('po',rcD(2,6)*10);add('pt',rcD(3,6))}}
  else if(cr<=16){if(p<=20){add('pp',rcD(4,6)*100);add('po',rcD(1,6)*100)}else if(p<=35){add('pe',rcD(1,6)*100);add('po',rcD(1,6)*100)}else if(p<=75){add('po',rcD(2,6)*100);add('pt',rcD(1,6)*10)}else{add('po',rcD(2,6)*100);add('pt',rcD(2,6)*10)}}
  else{if(p<=15){add('pe',rcD(2,6)*1000);add('po',rcD(8,6)*100)}else if(p<=55){add('po',rcD(1,6)*1000);add('pt',rcD(1,6)*100)}else{add('po',rcD(1,6)*1000);add('pt',rcD(2,6)*100)}}return o}
function rcLootGen(){const view=MAP.view||'main';const dead=Object.values(MAP.fichas).filter(f=>f.mon&&mOf(f)===view&&+f.hpMax>0&&+f.hp<=0);const co={},it=[];
  dead.forEach(f=>{const m=monById(f.mon);const cr=m?crNum(m.cr):0;if(m&&/^(Bestia|Cieno|Planta)$/.test(m.t))return;Object.entries(rcIndiv(cr)).forEach(([k,v])=>co[k]=(co[k]||0)+v);
    if(Math.random()<Math.min(.6,.12+cr*.04))it.push(RC_TRINK[Math.floor(Math.random()*RC_TRINK.length)])});
  const its=[];it.forEach(n=>{const e=its.find(x=>x[0]===n);if(e)e[1]++;else its.push([n,1])});return{n:dead.length,co,it:its.map(([n,q])=>(q>1?q+'x ':'')+n)}}
/* el formulario de botín de siempre, con generar por VD y mandar al cofre */
const _rcLoot=xLoot;xLoot=async function(){const p=_rcLoot();setTimeout(()=>{try{const f=document.querySelector('#cmbAsk form')||document.querySelector('#cmbAsk');if(!f||f.querySelector('#rcGen'))return;
    const sel=f.querySelector('[name="to"]');if(sel)sel.insertAdjacentHTML('beforeend','<option value="chest">📦 Cofre del grupo</option>');
    const coinsBox=f.querySelector('.xcoins');if(coinsBox)coinsBox.insertAdjacentHTML('beforebegin','<div class="xbtns"><button type="button" id="rcGen">💰 Juntar el botín de los derrotados</button></div><label class="xcr"><input type="checkbox" id="rcRnd" checked><span>🎲 A los que no les pusiste botín, sortearles por VD</span></label><label class="xcr"><input type="checkbox" name="toChest" value="1"><span>📦 Mandar todo al cofre del grupo (no se reparte)</span></label>');
    f.querySelector('#rcGen').onclick=()=>{const g=rcLootGen(rcCkF(f,'rcRnd'));if(!g.n)return toast('No hay monstruos derrotados sin juntar en este mapa');RC.genIds=g.ids;COINS.forEach(([k])=>{const i=f.querySelector(`[name="co_${k}"]`);if(i)i.value=g.co[k]||''});
      const ta=f.querySelector('[name="it"]');if(ta)ta.value=g.it.join('\n');toast('💰 Botín de '+g.n+' derrotado(s)'+(g.set?' · '+g.set+' con lo que vos pusiste':'')+(g.rnd?' · '+g.rnd+' sorteado(s) por VD':''))};
    const go=f.querySelector('.go');if(go){const orig=go.onclick;go.addEventListener('click',ev=>{const all=f.querySelector('[name="toChest"]');let chest=all&&all.checked;const toC=sel&&sel.value==='chest';if(!chest&&!toC)return;
      const co={};COINS.forEach(([k])=>{const n=Math.max(0,Math.round(+((f.querySelector(`[name="co_${k}"]`)||{}).value)||0));if(n)co[k]=n});
      const items=String((f.querySelector('[name="it"]')||{}).value||'').split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30).map(s=>{const m=s.match(/^(\d+)\s*x\s*(.+)$/i);return m?{name:m[2].slice(0,60),qty:+m[1]}:{name:s.slice(0,60),qty:1}});
      if(!chest&&!Object.keys(co).length)chest=true;const c=rcChest();rcChestAdd(c,chest?co:{},items);rcChestSave(c);
      if(chest){COINS.forEach(([k])=>{const i=f.querySelector(`[name="co_${k}"]`);if(i)i.value=''})}const ta=f.querySelector('[name="it"]');if(ta)ta.value='';if(sel&&toC)sel.selectedIndex=0;
      const txt=[...Object.entries(chest?co:{}).map(([k,n])=>n+' '+k.toUpperCase()),...items.map(i=>(i.qty>1?i.qty+'× ':'')+i.name)].join(', ');if(txt)xMsg('📦 Al cofre del grupo: '+txt);
      if(chest){ev.stopImmediatePropagation();ev.preventDefault();try{const x=document.querySelector('#cmbAsk [data-v="0"]');if(x)x.click();else $('cmbAsk').hidden=true}catch(e){}toast('📦 Guardado en el cofre del grupo')}},true)}}catch(e){}},60);return p};

/* ---------- 💾 copia de seguridad ---------- */
function rcLs(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
async function rcBackup(){toast('💾 Armando la copia…');const o={app:'hoja-dnd',v:1,at:Date.now(),by:(typeof myName==='function'?myName():''),chars:DB.chars||[],mons:RX_MC,mkMaps:rcLs('mkMaps'),mkAssets:rcLs('mkAssets'),pm:RC.pmBox};
  if(MESA.db&&mapBoss()){try{mapSub()}catch(e){}const room={metas:MAP.metas||{},fichas:MAP.fichas||{},pos:MAP.pos||{},bg:{}};
    for(const id of Object.keys(MAP.metas||{}).filter(k=>k[0]!=='_')){try{const s=await MESA.db.doc('mapa/'+id).get();const d=s&&s.exists?s.data()||{}:{};if(okImg(d.bg))room.bg[id]=d.bg}catch(e){}}o.room=room}
  const txt=JSON.stringify(o);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));
  const d=new Date();a.download=`copia-mesa5e-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
  toast('💾 Copia descargada ('+Math.max(1,Math.round(txt.length/1024))+' KB)')}
function rcRestore(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;let o;try{o=JSON.parse(await f.text())}catch(e){return toast('Ese archivo no es una copia válida')}
    if(!o||o.app!=='hoja-dnd')return toast('Ese archivo no es una copia de Mesa 5e');
    const nC=(o.chars||[]).length,nM=Object.keys(o.mons||{}).length,nMk=Object.keys(o.mkMaps||{}).length,nR=o.room?Object.keys(o.room.metas||{}).filter(k=>k[0]!=='_').length:0;
    const v=await cmbForm('♻️ Restaurar copia',`<p class="muted" style="font-size:.88em;margin-top:0">Copia del ${new Date(+o.at||0).toLocaleString('es-AR')}. Lo que elijas se agrega o reemplaza lo que tenga el mismo nombre interno; lo demás no se toca.</p>
      <label class="xcr"><input type="checkbox" name="ch" value="1"${nC?' checked':' disabled'}><span>🧙 Personajes (${nC})</span></label><label class="xcr"><input type="checkbox" name="mo" value="1"${nM?' checked':' disabled'}><span>⭐ Monstruos propios (${nM})</span></label>
      <label class="xcr"><input type="checkbox" name="mk" value="1"${nMk?' checked':' disabled'}><span>🛠️ Mapas del creador (${nMk})</span></label>
      <label class="xcr"><input type="checkbox" name="rm" value="1"${nR&&mapBoss()?'':' disabled'}><span>🗺️ Mapas, fichas y crónicas de la sala (${nR})${nR&&!mapBoss()?' · solo el master':''}</span></label>`,'Restaurar');if(!v)return;
    let n=0;v.ch=rcCk('ch');v.mo=rcCk('mo');v.mk=rcCk('mk');v.rm=rcCk('rm');if(v.ch&&nC){o.chars.forEach(c=>{if(!c||!c.id)return;const i=DB.chars.findIndex(x=>x.id===c.id);if(i>=0)DB.chars[i]=c;else DB.chars.push(c);n++});xSave()}
    if(v.mo&&nM){Object.entries(o.mons).forEach(([id,m])=>{rxMonReg(id,m);rxMonSave(id);n++})}
    if(v.mk&&nMk){const cur=rcLs('mkMaps')||{};Object.assign(cur,o.mkMaps);try{localStorage.setItem('mkMaps',JSON.stringify(cur))}catch(e){}
      if(o.mkAssets){const ca=rcLs('mkAssets')||{};Object.assign(ca,o.mkAssets);try{localStorage.setItem('mkAssets',JSON.stringify(ca))}catch(e){}}
      if(MESA.db&&MESA.uid)Object.values(o.mkMaps).forEach(d=>{if(d&&d.id)MESA.db.doc(`data/users/${MESA.uid}/mapas/${d.id}`).set({json:JSON.stringify(d),at:Date.now()}).catch(()=>{})});n+=nMk}
    if(v.rm&&nR&&MESA.db&&mapBoss()){toast('♻️ Subiendo los mapas de la sala…');const R=o.room;
      for(const [id,m] of Object.entries(R.metas||{})){try{await MESA.db.doc('mapameta/'+id).set(m)}catch(e){}}for(const [id,bg] of Object.entries(R.bg||{})){try{await MESA.db.doc('mapa/'+id).set({bg,at:Date.now(),by:MESA.uid})}catch(e){}}
      for(const [id,f] of Object.entries(R.fichas||{})){try{await MESA.db.doc('mapafichas/'+id).set(f)}catch(e){}}n+=nR}
    toast('♻️ Copia restaurada');setTimeout(()=>location.reload(),1500)};i.click()}

/* ---------- avisos entre clientes y menú ---------- */
const _rcOnMsg=cmbOnMsg;cmbOnMsg=function(d){try{if(d.ev==='rest'&&d.R){rcRestApply(d.R);return}if(d.ev==='pm'&&d.P){rcPmGot(d,true);return}}catch(e){}return _rcOnMsg(d)};
const _rcStale=xStale;xStale=function(id,d){try{if(d&&d.k==='msg'&&Date.now()-(+d.at||0)<3*86400e3){if(d.ev==='rest'&&d.R)rcRestApply(d.R);if(d.ev==='pm'&&d.P)rcPmGot(d,false)}}catch(e){}return _rcStale(id,d)};
const _rcXMenu=xMenu;xMenu=function(){_rcXMenu.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m)return;const boss=mapBoss();
    const it=(x,ic,t,sub)=>`<button type="button" data-rcm="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;
    m.insertAdjacentHTML('beforeend',(boss?it('rest','😴','Descanso del grupo','Corto o largo para todos de una')+it('pm','✉️','Mensaje privado','Texto o imagen que ve un solo jugador'):'')+it('chest','📦','Cofre del grupo','Monedas y objetos en común')+(RC.pmBox.length?it('inbox','📬','Mis mensajes ('+RC.pmBox.length+')','Lo que te mandó el master'):'')+it('bk','💾','Copia de seguridad','Descargar o restaurar todo'));
    m.querySelectorAll('[data-rcm]').forEach(x=>x.onclick=()=>{const a=x.dataset.rcm;xClose();({rest:rcGroupRest,pm:()=>rcPmSend(),chest:rcChestOpen,inbox:rcPmInbox,bk:rcBackupMenu})[a]()})}catch(e){}};
function rcBackupMenu(){const b=xModal('💾 Copia de seguridad',`<p style="font-size:.92em;margin-top:0">Descarga un archivo con tus personajes, tus monstruos propios y tus mapas del creador${mapBoss()?', y además los mapas, fichas y crónicas de esta sala':''}. Guardalo en el Drive o en la compu.</p>
  <div class="xbtns"><button type="button" class="go" data-bk="dl">⬇️ Descargar copia</button><button type="button" data-bk="up">♻️ Restaurar desde un archivo</button></div>`,{});
  b.querySelector('[data-bk="dl"]').onclick=()=>{xClose();rcBackup()};b.querySelector('[data-bk="up"]').onclick=()=>{xClose();rcRestore()}}
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}

/* ======= 💰 botín y XP que decide el master, por bicho y por cofre ======= */
function rcLtTxt(lt){if(!lt)return'';return[...COINS.filter(([k])=>+(lt.co||{})[k]>0).map(([k])=>lt.co[k]+' '+k.toUpperCase()),...(lt.it||[]).map(i=>(+i.qty>1?i.qty+'× ':'')+i.name)].join(', ')}
function rcLtHas(lt){return!!lt&&!lt.got&&(Object.values(lt.co||{}).some(n=>+n>0)||(lt.it||[]).length>0)}
function rcParseItems(t){return String(t||'').split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30).map(s=>{const m=s.match(/^(\d+)\s*[x×]\s*(.+)$/i);return m?{name:m[2].slice(0,60),qty:+m[1]}:{name:s.slice(0,60),qty:1}})}
async function rcLtEdit(fid){if(!mapBoss())return;const f=MAP.fichas[fid];if(!f)return;const lt=f.lt||{};const isMon=!!f.mon&&!f.lk;const base=isMon?(()=>{const m=monById(f.mon);return m?XCRXP[String(m.cr)]||0:0})():0;
  const v=await cmbForm('💰 Botín de '+esc(f.name||(f.lk?'el cofre':'la ficha')),`<p class="muted" style="font-size:.85em;margin-top:0">${f.lk?'Lo recibe quien abra el cofre (o lo manda al cofre del grupo).':'Sale cuando lo derrotan y tocás 💰 Botín → “Juntar el botín”.'} Solo vos lo ves.</p>
    <div class="xcoins">${COINS.map(([k,n])=>`<label>${n.split(' ')[0]}<input name="co_${k}" type="number" min="0" value="${+(lt.co||{})[k]||''}"></label>`).join('')}</div>
    <label>Objetos (uno por renglón, ej: "2x Poción de curación")<textarea name="it" rows="3">${esc((lt.it||[]).map(i=>(+i.qty>1?i.qty+'x ':'')+i.name).join('\n'))}</textarea></label>
    ${isMon?`<label>XP que da${base?` (por VD: ${base})`:''}<input name="xp" type="number" min="0" value="${lt.xp!=null?+lt.xp:''}" placeholder="${base||'0'}"></label>`:''}
    ${lt.got?`<label class="xcr"><input type="checkbox" name="re" value="1"><span>Ya lo juntaron: volver a dejarlo disponible</span></label>`:''}`,'💾 Guardar');
  if(!v)return;const co={};COINS.forEach(([k])=>{const n=Math.max(0,Math.round(+v['co_'+k]||0));if(n)co[k]=n});const re=lt.got&&rcCk('re');
  const nl={co,it:rcParseItems(v.it),xp:isMon&&String(v.xp||'').trim()!==''?Math.max(0,Math.round(+v.xp)):null,got:re?0:(lt.got||0),id:lt.id&&!re?lt.id:'lt'+Date.now().toString(36)};
  setFicha(fid,{lt:nl});toast('💰 Guardado'+(rcLtTxt(nl)?': '+rcLtTxt(nl):'')+(nl.xp!=null?' · '+nl.xp+' XP':''))}
/* botón en la barra de la ficha seleccionada */
const _rcSelHtml=cmbSelHtml;cmbSelHtml=function(t){let h='';try{h=_rcSelHtml(t)||''}catch(e){}try{if(t&&t.t==='f'&&mapBoss()){const lt=t.f.lt;h=`<button type="button" data-rclt="${esc(t.id)}">💰 Botín${rcLtHas(lt)?' ✔':lt&&lt.got?' (juntado)':''}</button>`+h}}catch(e){}return h};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rclt]');if(!b)return;e.preventDefault();e.stopPropagation();rcLtEdit(b.dataset.rclt)},true);
/* XP: si el master la puso, manda esa */
const _rcMonXp=xMonXp;xMonXp=function(f){if(f&&f.lt&&f.lt.xp!=null)return+f.lt.xp||0;return _rcMonXp(f)};
/* juntar el botín de los derrotados: lo que pusiste; sorteo por VD solo si no le pusiste nada y lo pedís */
rcLootGen=function(rand){const view=MAP.view||'main';const dead=Object.entries(MAP.fichas).filter(([id,f])=>f.mon&&!f.lk&&mOf(f)===view&&+f.hpMax>0&&+f.hp<=0&&!(f.lt&&f.lt.got));const co={},its=[],ids=[];let set=0,rnd=0;
  const addIt=x=>{const e=its.find(y=>y.name.toLowerCase()===x.name.toLowerCase());if(e)e.qty+=+x.qty||1;else its.push({name:x.name,qty:+x.qty||1})};
  dead.forEach(([id,f])=>{ids.push(id);const lt=f.lt;if(lt&&(rcLtHas(lt)||lt.xp!=null||lt.id)){set++;Object.entries(lt.co||{}).forEach(([k,v])=>co[k]=(co[k]||0)+(+v||0));(lt.it||[]).forEach(addIt);return}
    if(!rand)return;const m=monById(f.mon);const cr=m?crNum(m.cr):0;if(m&&/^(Bestia|Cieno|Planta)$/.test(m.t))return;rnd++;Object.entries(rcIndiv(cr)).forEach(([k,v])=>co[k]=(co[k]||0)+v);
    if(Math.random()<Math.min(.6,.12+cr*.04))addIt({name:RC_TRINK[Math.floor(Math.random()*RC_TRINK.length)],qty:1})});
  return{n:dead.length,set,rnd,ids,co,it:its.map(x=>(x.qty>1?x.qty+'x ':'')+x.name)}};
/* al repartir (o mandar al cofre) quedan marcados como juntados, así no se cobra dos veces */
document.addEventListener('click',e=>{const go=e.target.closest&&e.target.closest('#cmbAsk .go');if(!go||!RC.genIds||!go.closest('form').querySelector('#rcGen'))return;
  const ids=RC.genIds;RC.genIds=null;ids.forEach(id=>{const f=MAP.fichas[id];if(f)setFicha(id,{lt:Object.assign({},f.lt||{},{got:Date.now()})})})},true);
/* cofres: lo que tenga adentro le sale a quien lo abre */
const _rcLkDo=lkDo;lkDo=function(kind,ref,o,msg){const before=kind==='k'?MAP.fichas[ref]:null;const r=_rcLkDo.apply(this,arguments);
  try{if(kind==='k'&&o&&o.open&&before&&rcLtHas(before.lt))setTimeout(()=>rcChestFound(ref,before),mapBoss()?300:2100)}catch(e){}return r};
async function rcChestFound(ref,f){const lt=f.lt;const txt=rcLtTxt(lt);const boss=mapBoss();
  if(boss){const b=xModal('🧰 '+esc(f.name||'Cofre'),`<p>Adentro hay: <b>${esc(txt)}</b></p><div class="xbtns"><button type="button" class="go" data-cf="give">💰 Repartirlo</button><button type="button" data-cf="chest">📦 Al cofre del grupo</button><button type="button" data-cf="no">Dejarlo ahí</button></div>`,{});
    b.querySelectorAll('[data-cf]').forEach(x=>x.onclick=async()=>{const a=x.dataset.cf;xClose();if(a==='no')return;setFicha(ref,{lt:Object.assign({},lt,{got:Date.now()})});
      if(a==='chest'){const c=rcChest();rcChestAdd(c,lt.co,lt.it);await rcChestSave(c);xMsg('📦 Al cofre del grupo: '+txt);toast('📦 Guardado en el cofre del grupo');return}
      xLoot();setTimeout(()=>{const fm=document.querySelector('#cmbAsk form');if(!fm)return;COINS.forEach(([k])=>{const i=fm.querySelector(`[name="co_${k}"]`);if(i)i.value=+(lt.co||{})[k]||''});const ta=fm.querySelector('[name="it"]');if(ta)ta.value=(lt.it||[]).map(i=>(+i.qty>1?i.qty+'x ':'')+i.name).join('\n')},200)});return}
  let who=null;try{who=lkWho({x:f.x,y:f.y})}catch(e){}const c=who&&who.t&&who.t.c;const mine=c&&xMyChar(MESA.uid,c.id);if(!mine)return;
  const b=xModal('🧰 ¡Encontraste algo!',`<p>${esc(f.name&&f.name!=='Cofre'?f.name:'El cofre')} tiene: <b>${esc(txt)}</b></p><div class="xbtns"><button type="button" class="go" data-cf="me">🎒 Se lo queda ${esc(mine.name)}</button><button type="button" data-cf="chest">📦 Al cofre del grupo</button></div>`,{});
  b.querySelectorAll('[data-cf]').forEach(x=>x.onclick=()=>{const a=x.dataset.cf;xClose();xMsg(a==='me'?'🧰 '+mine.name+' se queda con: '+txt:'🧰 '+mine.name+' manda al cofre del grupo: '+txt,{ev:'chestLt',CL:{ref,lid:lt.id||ref,a,key:MESA.uid,id:mine.id,co:lt.co,it:lt.it}});rcChestLtApply({ref,lid:lt.id||ref,a,key:MESA.uid,id:mine.id,co:lt.co,it:lt.it})})}
async function rcChestLtApply(CL){const f=MAP.fichas[CL.ref];
  if(mapBoss()){let prim=true;try{prim=cmbPrimary()}catch(e){}if(prim&&f&&f.lt&&!f.lt.got){setFicha(CL.ref,{lt:Object.assign({},f.lt,{got:Date.now()})});if(CL.a==='chest'){const c=rcChest();rcChestAdd(c,CL.co,CL.it);await rcChestSave(c)}}}
  if(CL.a==='me'&&CL.key===MESA.uid){const c=xMyChar(CL.key,CL.id);if(!c)return;if(!(await xOnce('cl_'+CL.lid+'_'+CL.id)))return;c.coins=c.coins||{};c.inv=c.inv||[];
    Object.entries(CL.co||{}).forEach(([k,n])=>c.coins[k]=(+c.coins[k]||0)+(+n||0));(CL.it||[]).forEach(it=>{const ex=c.inv.find(x=>String(x.name).toLowerCase()===String(it.name).toLowerCase());if(ex)ex.qty=(+ex.qty||0)+(+it.qty||1);else c.inv.push({name:it.name,qty:+it.qty||1,note:'de un cofre'})});
    xSave();xRefreshMine(c);toast('🎒 '+c.name+' guardó lo del cofre')}}
const _rcOnMsg2=cmbOnMsg;cmbOnMsg=function(d){try{if(d.ev==='chestLt'&&d.CL){rcChestLtApply(d.CL);return}}catch(e){}return _rcOnMsg2(d)};

/* ======= 💥 ataques de bichos sin fórmula de daño ======= */
const RX_DICE_RE=/(\d+\s*d\s*\d+(?:\s*[+\-−]\s*\d+)?)/i;
function rxDtNear(s){s=String(s||'').toLowerCase();const w=s.match(/(bludgeoning|piercing|slashing|fire|cold|lightning|thunder|acid|poison|necrotic|radiant|force|psychic|contundente|perforante|cortante|fuego|fr[ií]o|rel[aá]mpago|trueno|[aá]cido|veneno|necr[oó]tico|radiante|fuerza|ps[ií]quico)/);
  if(!w)return'';const x=w[1].replace('frio','frío').replace('relampago','relámpago').replace('acido','ácido').replace('necrotico','necrótico').replace('psiquico','psíquico');return rxDtEs(x)}
function rxFindDice(o,depth){depth=depth||0;if(o==null||depth>5)return null;if(typeof o==='string'||typeof o==='number'){const s=rxStrip(String(o));const m=s.match(RX_DICE_RE);if(!m)return null;
    return[m[1].replace(/\s+/g,'').replace('−','-'),rxDtNear(s.slice(m.index,m.index+80))||rxDtNear(s)]}
  if(Array.isArray(o)){for(const x of o){const r=rxFindDice(x,depth+1);if(r)return r}return null}
  if(typeof o==='object'){const pri=Object.keys(o).sort((a,b)=>(/da[ñn]o|damage|dmg|dice|dados|formula|f[oó]rmula|roll/i.test(b)?1:0)-(/da[ñn]o|damage|dmg|dice|dados|formula|f[oó]rmula|roll/i.test(a)?1:0));
    for(const k of pri){if(/^(name|nombre|img|image|_id|id)$/i.test(k))continue;const r=rxFindDice(o[k],depth+1);if(r)return r}}return null}
/* el importador: si un ataque quedó sin dados, los busca en todo el objeto original */
const _rxMonConv2=rxMonConv;rxMonConv=function(o){const m=_rxMonConv2(o);if(!m||!o||typeof o!=='object')return m;try{
    const src=[].concat(o.items||[],o.action||[],o.actions||[],o.acciones||[],o.ataques||[]);
    m.at.forEach(a=>{if(a[2])return;const nm=String(a[0]||'').toLowerCase();const s=src.find(x=>x&&String(x.name||x.nombre||'').toLowerCase()===nm);if(!s)return;const d=rxFindDice(s);if(d){a[2]=d[0];if(!a[3])a[3]=d[1]||''}})}catch(e){}return m};
/* en la ficha del bicho: si un ataque no tiene daño, botón para ponerlo y tirarlo */
const _rcMonHtml3=monHtml;monHtml=function(m,fid){let h=_rcMonHtml3(m,fid);try{(m.at||[]).forEach((a,j)=>{if(a[2])return;
    h=h.replace(new RegExp(`(<button data-mo="atk" data-j="${j}">[^<]*</button>)<span></span>`),`$1<button type="button" data-rcdm="${j}" class="rcNoDmg">💥 Daño</button>`)})}catch(e){}return h};
const _rcBindMon3=bindMon;bindMon=function(box,m,fid){_rcBindMon3(box,m,fid);box.querySelectorAll('[data-rcdm]').forEach(b=>b.onclick=async()=>{const j=+b.dataset.rcdm;const a=m.at[j];if(!a)return;
  const v=await cmbForm('💥 Daño de '+esc(a[0]),`<p class="muted" style="font-size:.85em;margin-top:0">Este ataque vino sin fórmula de daño. Ponela una vez y queda guardada${m.cu?' en tu monstruo':' para esta partida'}.</p>
    <label>Fórmula<input name="f" placeholder="ej: 3d10+7" value=""></label><label>Tipo de daño<select name="t">${['',...RX_DT].map(t=>`<option value="${t}"${t===(a[3]||'')?' selected':''}>${t||'—'}</option>`).join('')}</select></label>`,'💥 Guardar y tirar');
  if(!v)return;const f=String(v.f||'').replace(/\s+/g,'').replace('−','-');if(!/^\d*d\d+([+-]\d+)*$/i.test(f)&&!/^\d+$/.test(f))return toast('Esa fórmula no la entiendo: probá algo como 3d10+7');
  a[2]=f;if(v.t)a[3]=v.t;if(m.cu){const id=String(m.i).slice(3);if(RX_MC[id]){RX_MC[id].at=m.at;rxMonSave(id)}}
  if(fid&&$('mapMini')&&!$('mapMini').hidden){try{openMiniF(fid)}catch(e){}}else{box.innerHTML=monHtml(m,fid);bindMon(box,m,fid)}
  setTimeout(()=>{const root=fid&&$('mapMini')&&!$('mapMini').hidden?$('mapMini'):box;const d=root.querySelector(`[data-mo="dmg"][data-j="${j}"]`);if(d)d.click()},250)})};
