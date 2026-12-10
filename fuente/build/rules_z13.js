/* ================= 🎒 Equipar y usar objetos · 👁️ vista previa en el inventario · 📬 los regalos del master no se pierden ================= */

/* ---------- 📬 buzón: lo que da el master queda guardado hasta que el jugador entra ---------- */
{const _g=jHbGive;jHbGive=async function(i){const before=Date.now();const r=await _g.apply(this,arguments);try{const L=Object.values(RLOG.docs||{}).filter(d=>d&&d.k==='msg'&&d.ev==='hb'&&d.H&&+d.at>=before-2000);for(const d of L)await zbzPut(d.H)}catch(e){}return r}}
async function zbzPut(H){if(!MESA.db||!H||!H.to)return;const ref=MESA.db.doc('mesa/buzon_'+H.to);let cur=[];try{const s=await ref.get();cur=(s&&s.exists&&s.data()&&s.data().L)||[]}catch(e){}if(cur.some(x=>x&&x.id===H.id))return;cur.push(H);try{await ref.set({L:cur.slice(-60),at:Date.now()})}catch(e){}}
function zbzDone(){try{return new Set(JSON.parse(localStorage.getItem('zBuzon_'+MESA.uid)||'[]'))}catch(e){return new Set()}}
async function zbzCheck(){if(!MESA.db||!MESA.uid||VIEW)return;let L=[];try{const s=await MESA.db.doc('mesa/buzon_'+MESA.uid).get();L=(s&&s.exists&&s.data()&&s.data().L)||[]}catch(e){return}if(!L.length)return;const done=zbzDone();let ch=false;
  for(const H of L){if(!H||done.has(H.id))continue;if(!xMyChar(H.to,H.cid)){continue}try{await jHbApply(H)}catch(e){}done.add(H.id);ch=true}
  if(ch)try{localStorage.setItem('zBuzon_'+MESA.uid,JSON.stringify([...done].slice(-200)))}catch(e){}}
setTimeout(()=>{zbzCheck();setInterval(zbzCheck,30000)},6000);

/* ---------- datos de un objeto del inventario ---------- */
function zeqData(it){if(!it)return null;if(it.it)return z5ItFix(it.it);const n=String(it.name||'').trim();let h=null;
  try{const a=Object.keys(ARMORS).find(k=>k.toLowerCase()===n.toLowerCase()||n.toLowerCase().startsWith(k.toLowerCase()+' '));if(a){h=z5ItFix({name:n,ty:'armadura',ac:ARMORS[a][0],acat:ARMORS[a][1]==='L'?'ligera':ARMORS[a][1]==='M'?'media':'pesada',arm:a})}}catch(e){}
  if(!h&&/^escudo\b/i.test(n))h=z5ItFix({name:n,ty:'escudo',ac:2});
  if(!h){try{const w=kWpnOf(n);if(w)h=z5ItFix({name:n,ty:'arma',dmg:w[1],wr:w[2]==='r'?'dist':'cc'})}catch(e){}}
  if(!h&&/poci[oó]n|elixir|ant[ií]doto/i.test(n))h=z5ItFix({name:n,ty:'pocion',cons:1});
  if(!h&&/anillo/i.test(n))h=z5ItFix({name:n,ty:'anillo'});
  try{const mi=typeof ZMI!=='undefined'&&ZMI.L?ZMI.L.find(x=>x.n&&x.n.toLowerCase()===n.toLowerCase()):null;if(mi){const m=zMiToIt(mi);h=Object.assign(h||{},z5ItFix(m))}}catch(e){}
  return h}
function zeqWear(h){return h&&/^(armadura|escudo|anillo|maravilloso|arma|baston|vara|varita)$/.test(h.ty)}
function zeqOn(it){const h=zeqData(it);return!!(it&&it.eq&&(!h||!h.at||it.sint))}
function zeqList(c){return(c&&c.inv||[]).filter(i=>i&&+i.qty!==0&&zeqOn(i))}
function zeqSintN(c){return(c&&c.inv||[]).filter(i=>i&&i.sint).length}
function zeqNum(s){const m=String(s||'').match(/-?\d+/);return m?+m[0]:0}

/* ---------- efectos de lo equipado: CA, armadura propia, salvaciones, resistencias ---------- */
{const _ca=calcAC;calcAC=function(){let[ac,txt]=_ca.apply(this,arguments);try{const L=zeqList(S);
    const arm=L.map(zeqData).find(h=>h&&h.ty==='armadura'&&!h.arm&&zeqNum(h.ac)>0);
    if(arm&&!ARMORS[S.armor]){const d=mod('dex');const base=zeqNum(arm.ac);const cat=String(arm.acat||'ligera');const dm=/pesada/.test(cat)?0:/media/.test(cat)?Math.min(d,zeqNum(arm.dexMax)||2):d;
      const old=ac;ac=base+dm+(S.shield?2:0)+(+S.acBonus||0);txt=base+' '+String(arm.name||'armadura').toLowerCase()+(dm?' '+sg(dm)+' DES':'')+(S.shield?' +2 escudo':'')+((+S.acBonus||0)?' '+sg(+S.acBonus)+' otros':'');void old}
    L.forEach(i=>{const h=zeqData(i);const b=zeqNum(h&&h.acB);if(b){ac+=b;txt+=' '+sg(b)+' '+String(h.name||i.name).toLowerCase()}})}catch(e){}return[ac,txt]}}
{const _bf=kBf;kBf=function(k,c){let v=_bf.apply(this,arguments);try{if(k==='sv'){const ch=c||S;zeqList(ch).forEach(i=>{v+=zeqNum((zeqData(i)||{}).svB)})}}catch(e){}return v}}
/* resistencias e inmunidades de objetos: solo si están equipados (ver rules_z11: rxDefC) */

/* ---------- equipar / sintonizar / usar ---------- */
function zeqToggle(i){if(VIEW||!S)return;const it=S.inv[i];if(!it)return;const h=zeqData(it);const on=!it.eq;
  if(on&&h){if(h.ty==='armadura'){S.inv.forEach((x,j)=>{if(j!==i&&x&&x.eq&&(zeqData(x)||{}).ty==='armadura')x.eq=false});S.armor=h.arm||'';}
    if(h.ty==='escudo'){S.inv.forEach((x,j)=>{if(j!==i&&x&&x.eq&&(zeqData(x)||{}).ty==='escudo')x.eq=false});S.shield=true}}
  if(!on&&h){if(h.ty==='armadura'&&(h.arm||'')===(S.armor||''))S.armor='';if(h.ty==='escudo')S.shield=false}
  it.eq=on;try{buildAll()}catch(e){}save();toast((on?'✅ Equipaste ':'↩️ Te sacaste ')+it.name+(on&&h&&h.at&&!it.sint?' · ⚠️ requiere sintonización para sus poderes':''))}
function zeqSint(i){if(VIEW||!S)return;const it=S.inv[i];if(!it)return;if(!it.sint&&zeqSintN(S)>=3)return toast('🔗 Ya tenés 3 objetos sintonizados (el máximo). Quitale la sintonía a otro primero');it.sint=!it.sint;try{buildAll()}catch(e){}save();toast(it.sint?'🔗 Sintonizado con '+it.name+' (lleva un descanso corto)':'🔗 Ya no estás sintonizado con '+it.name)}
async function zeqUse(i,mode,spi){if(VIEW||!S)return;const it=S.inv[i];if(!it)return;const h=zeqData(it)||{};
  if(mode==='rd'){xClose();return rdUse(i)}
  if(h.at&&!it.sint&&mode!=='rd')return toast('🔗 Primero sintonizate con '+it.name+' para usar sus poderes (botón 🔗 Sintonizar)');
  const rs=(S.res||[]).find(r=>h.id&&r.hb===h.id);
  if(rs){const left=(+rs.max||0)-(+rs.used||0);if(left<=0)return toast('🔋 '+it.name+' no tiene cargas (se recarga '+(h.rec||rs.short?'con el descanso':'al amanecer')+')');rs.used=(+rs.used||0)+1}
  else if(h.cons||/^(pocion|pergamino)$/.test(h.ty)){if(!(+it.qty>0))return toast('No te queda '+it.name);it.qty=Math.max(0,(+it.qty||1)-1)}
  const sp=spi!=null?(S.spells||[])[spi]:null;let sd=null;try{if(sp)sd=spData(sp)}catch(e){}
  xClose();save();try{buildAll()}catch(e){}
  /* conjuros del objeto: se tiran como cualquier conjuro de la hoja (salvación, área, ataque), sin gastar espacios */
  if(sd&&spi!=null){const k=sd.at?'spatk':((sd.ds||sd.dc)?'spdmg':(sd.hs?'spheal':''));xMsg('✨ '+(S.name||myName())+' usa '+it.name+' para lanzar '+sd.n+(rs?' (quedan '+Math.max(0,+rs.max-rs.used)+' cargas)':''));
    if(k){const b=document.createElement('button');b.type='button';b.dataset[k]=spi;b.style.display='none';document.body.appendChild(b);setTimeout(()=>{b.click();setTimeout(()=>b.remove(),200)},60)}else toast('✨ Lanzaste '+sd.n);return}
  const nm=sd?sd.n:it.name;xMsg('✨ '+(S.name||myName())+' usa '+it.name+(sd?' para lanzar '+sd.n:'')+(rs?' (queda'+((+rs.max-rs.used)===1?'':'n')+' '+(+rs.max-rs.used)+' carga'+((+rs.max-rs.used)===1?'':'s')+')':''));
  /* si tiene dados (daño o curación), se tira con objetivo */
  let f='',heal=false,dt='';try{if(sd){heal=!!(sd.hs&&!(sd.ds||sd.dc));f=spFormula(sp,sd.l||0,heal);dt=(sp.custom?sp.dt:(SPI[sp.i]||{}).dt)||''}else if(h.ty!=='arma'&&h.dmg&&/\d+d\d+/.test(h.dmg)&&!/^(armadura|escudo)$/.test(h.ty)){f=h.dmg;dt=h.dt||'';heal=/cura|curaci/i.test(h.txt||'')}else{const m=String(h.txt||it.note||'').match(/(\d+d\d+(?:\s*\+\s*\d+)?)/);if(m){f=m[1].replace(/\s+/g,'');heal=/cura|recupera|curaci/i.test(h.txt||it.note||'')}}}catch(e){}
  if(!f){toast('✨ Usaste '+it.name);return}
  let g=[];try{g=await pickTargets(heal?'heal':'dmg',(heal?'💚 ¿A quién curás con ':'🎯 ¿A quién apuntás con ')+nm+'?')}catch(e){g=[]}if(g===null)return;
  const q=rollFormula(f);postRoll({k:heal?'heal':'dmg',l:nm+(heal?' (curación)':' (daño '+dt+')'),t:q.t,d:q.txt,g:g||[],dice:diceFromDetail(q.txt),c:S.name||''});toast((heal?'💚 ':'💥 ')+nm+': '+q.t)}

/* ---------- 👁️ vista previa ---------- */
function zeqView(i,cc,ro0){try{if(typeof ZMI!=='undefined'&&!ZMI.L&&typeof zMiLoad==='function')zMiLoad()}catch(e){}let c=cc||S;if(cc&&S&&cc.id===S.id&&!ro0)c=S;const it=c&&c.inv&&c.inv[i];if(!it)return;const h=zeqData(it);const lines=h?z5ItLines(h):[];const ro=!!(VIEW||ro0||c!==S);
  const ic=h?(z5ItTy(h).split(' ')[0]||'📦'):'📦';const on=zeqOn(it);const rs=h&&h.id?(c.res||[]).find(r=>r.hb===h.id):null;
  const sps=h&&h.id?(c.spells||[]).map((s,k)=>[s,k]).filter(([s])=>s.hb===h.id):[];const rd=typeof rdUseOf==='function'?rdUseOf(it):null;
  const usable=rd||rs||(h&&(h.cons||/^(pocion|pergamino)$/.test(h.ty)))||sps.length;
  const st=[it.eq?'<span class="zeqS on">✅ Equipado</span>':'',h&&h.at?(it.sint?'<span class="zeqS on">🔗 Sintonizado</span>':'<span class="zeqS">🔗 Requiere sintonización</span>'):'',rs?`<span class="zeqS">🔋 ${Math.max(0,(+rs.max||0)-(+rs.used||0))}/${+rs.max||0} cargas</span>`:'',+it.qty>1?`<span class="zeqS">× ${+it.qty}</span>`:''].filter(Boolean).join('');
  const img=h&&okImg(h.img)?`<img class="zeqI" src="${esc(h.img)}" alt="">`:'';
  const b=xModal(ic+' '+esc(it.name||'Objeto'),`<div class="zeqV">${img}<div>${st?`<div class="zeqSt">${st}</div>`:''}${lines.length?lines.map((l,k)=>`<p${k?'':' class="zeqL0"'}>${esc(l)}</p>`).join(''):'<p class="muted">Objeto común.</p>'}
    ${h&&h.txt?`<p class="zeqT">${esc(h.txt)}</p>`:''}${it.note&&!it.it?`<p class="muted" style="font-size:.88em">📝 ${esc(it.note)}</p>`:''}
    ${h&&h.at&&!it.sint&&it.eq?'<p class="muted" style="font-size:.85em">⚠️ Sin sintonizar, sus poderes mágicos no funcionan.</p>':''}</div></div>
    ${ro?'':`<div class="xbtns zeqB">${h&&zeqWear(h)?`<button type="button" class="${it.eq?'ghost':'go'}" data-zq="eq">${it.eq?'↩️ Sacármelo':h.ty==='arma'?'⚔️ Empuñar':'🧥 Equipar'}</button>`:''}${h&&h.at?`<button type="button" class="ghost" data-zq="sint">${it.sint?'🔗 Quitar sintonía':'🔗 Sintonizar ('+zeqSintN(c)+'/3)'}</button>`:''}
    ${rd?`<button type="button" class="go" data-zq="rd">${(rd.h?'🧪 ':'✋ ')+esc(rd.v)}</button>`:usable&&!sps.length?`<button type="button" class="go" data-zq="use">✨ Usar${rs?' (1 carga)':''}</button>`:''}
    ${sps.map(([s,k])=>{let d=null;try{d=spData(s)}catch(e){}return`<button type="button" class="go" data-zq="sp" data-k="${k}">✨ Lanzar ${esc((d&&d.n)||s.n||'conjuro')}${rs?' (1 carga)':''}</button>`}).join('')}
    <button type="button" class="ghost" data-zq="give">🎁 Dar</button></div>`}`,{});
  b.querySelectorAll('[data-zq]').forEach(x=>x.onclick=()=>{const a=x.dataset.zq;if(a==='eq'){zeqToggle(i);xClose();return zeqView(i)}if(a==='sint'){zeqSint(i);xClose();return zeqView(i)}
    if(a==='rd')return zeqUse(i,'rd');if(a==='use')return zeqUse(i);if(a==='sp')return zeqUse(i,'sp',+x.dataset.k);if(a==='give'){xClose();try{reGive(i)}catch(e){}}})}

/* ---------- inventario: 👁️ en cada objeto, marca de equipado y resumen ---------- */
{const _bi=buildInv;buildInv=function(){const r=_bi.apply(this,arguments);try{const list=$('invList');if(!list||!S)return r;
    list.querySelectorAll('.invrow').forEach((row,i)=>{const it=S.inv[i];if(!it)return;row.classList.toggle('zeqOn',!!it.eq);row.classList.toggle('zeqSi',!!it.sint);
      if(!row.querySelector('[data-zeqv]')){const b=document.createElement('button');b.type='button';b.className='ghost zeqVB';b.dataset.zeqv=i;b.dataset.locked='';b.title='Ver, equipar y usar';b.textContent=it.eq?'✅':'👁️';row.insertBefore(b,row.firstChild)}else row.querySelector('[data-zeqv]').textContent=it.eq?'✅':'👁️'});
    let sm=$('zeqSum');if(!sm){sm=document.createElement('div');sm.id='zeqSum';list.before(sm)}const L=(S.inv||[]).filter(x=>x&&x.eq);
    sm.innerHTML=L.length?`<div class="zeqSm">🎒 <b>Equipado:</b> ${L.map(x=>esc(x.name)+(x.sint?' 🔗':'')).join(', ')}${zeqSintN(S)?` <small class="muted">· sintonizados ${zeqSintN(S)}/3</small>`:''}</div>`:'<div class="zeqSm muted">🎒 Tocá 👁️ en un objeto para verlo, equiparlo o usarlo.</div>'}catch(e){}return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zeqv]');if(!b)return;e.preventDefault();e.stopPropagation();zeqView(+b.dataset.zeqv)},true);
/* al recibir algo del master, aviso de cómo usarlo */
{const _ha=jHbApply;jHbApply=async function(H){const r=await _ha.apply(this,arguments);try{if(H&&H.to===MESA.uid&&H.it&&H.it.k!=='conj')setTimeout(()=>toast('🎁 Llegó '+(H.it.name||'un objeto')+': en Inventario tocá 👁️ para verlo, equiparlo o usarlo'),2200)}catch(e){}return r}}

{const st=document.createElement('style');st.textContent=`.invrow .zeqVB{padding:4px 8px;flex:none}.invrow.zeqOn{box-shadow:inset 3px 0 0 #3ddc84;border-radius:8px}.zeqSm{margin:4px 0 8px;font-size:.9em}
.zeqV{display:flex;gap:12px;align-items:flex-start}.zeqV p{margin:.35em 0;line-height:1.35;font-size:.92em}.zeqL0{font-style:italic;opacity:.85}.zeqT{white-space:pre-wrap;border-top:1px dashed var(--line);padding-top:6px}
.zeqI{width:92px;height:92px;object-fit:contain;border-radius:10px;background:var(--chip);flex:none}.zeqSt{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px}.zeqS{font-size:.78em;padding:2px 8px;border-radius:10px;border:1px solid var(--line);background:var(--chip)}.zeqS.on{border-color:#3ddc84;color:#3ddc84}
.zeqB{flex-wrap:wrap}@media(max-width:520px){.zeqV{flex-direction:column}.zeqI{width:72px;height:72px}}`;document.head.appendChild(st)}
GD_N.unshift(['🎒','Equipar y usar objetos','En Inventario cada objeto tiene 👁️: abre una ventana con todo lo que hace (tipo, rareza, daño, CA, bonos, cargas, conjuros y descripción) y botones para 🧥 Equipar / ⚔️ Empuñar, 🔗 Sintonizar (máximo 3), ✨ Usar (gasta una carga o el consumible y tira los dados con objetivo), ✨ Lanzar el conjuro que da el objeto y 🎁 Dar. Lo equipado se marca en verde y aparece arriba en «🎒 Equipado». La armadura y el escudo equipados cambian la CA solos; los bonos a la CA y a las salvaciones, y las resistencias e inmunidades de los objetos, cuentan solo si están equipados (y sintonizados si lo piden). Lo que da el máster ahora queda guardado en un buzón: le llega al jugador aunque no esté conectado en ese momento.']);

/* ---------- 🔒 «solo lectura»: explica por qué y, si en esta cuenta está el mismo personaje, lo pone en el mapa ---------- */
{const _om=openMini;openMini=function(key,id){const r=_om.apply(this,arguments);try{const box=$('mapMini');const n=box&&box.querySelector('.msRoNote');if(!n||n.dataset.z)return r;n.dataset.z=1;
    const e=mapChars().find(x=>x.key===key&&x.char.id===id);const me=window.HOJA_ME&&HOJA_ME();const mineSame=DB.chars.find(c=>c.id===id)||DB.chars.find(c=>e&&c.name&&c.name===e.char.name);
    let h='🔒 Solo lectura: esta ficha del mapa es de la cuenta de <b>'+esc((e&&e.player)||'otro jugador')+'</b>'+(me&&me.email?'; vos entraste como <b>'+esc(me.email)+'</b>':'')+'.';
    if(mineSame)h+='<br>En esta cuenta también tenés a <b>'+esc(mineSame.name)+'</b>: <button type="button" class="go" data-zmine="'+esc(mineSame.id)+'">📍 Usar el mío acá</button>';
    else h+='<br>Si es tu personaje, entrá con la misma cuenta de Google que usás en la otra compu o celular (tocá tu foto abajo a la derecha).';
    n.innerHTML=h;const b=n.querySelector('[data-zmine]');if(b)b.onclick=()=>{const p=posOf(key,id);const cid=b.dataset.zmine;setPos(MESA.uid,cid,Object.assign({},p||{x:.5,y:.5,s:.05,m:MAP.view||'main'}));toast('📍 Listo: tu '+(mineSame.name||'personaje')+' está en el mapa (la otra copia es de la otra cuenta)');try{closeMini()}catch(x){}}}catch(x){}return r}}

/* ---------- 📱 nada se sale para el costado (celular, APK y PC) ---------- */
{const st=document.createElement('style');st.textContent=`html,body{overflow-x:clip;max-width:100%}
.portraitBox{flex:0 1 340px!important;max-width:100%;min-width:0}.portraitBtns{max-width:100%;min-width:0}
.portraitBtns>span{display:contents}.portraitBtns .btnlike,.portraitBtns button{flex:0 1 auto;max-width:100%;white-space:normal;text-align:center}
#m3dSt{flex:1 1 100%;text-align:center;overflow-wrap:anywhere;font-size:.82em}#m3dSt:empty{display:none}
#cpStrip{max-width:100%;min-width:0}
@media(max-width:640px){.portraitBox{flex:1 1 100%!important}.lookGrid{flex:1 1 100%!important;min-width:0}}
.card{max-width:100%;box-sizing:border-box;min-width:0}.grid>*{min-width:0}`;document.head.appendChild(st)}

/* ---------- ▾ las secciones que se agregan después (Compañeros y creaciones, etc.) también se pliegan ---------- */
document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('section.card>h2');if(!h)return;const s=h.parentElement;if(!s||s.dataset.fb==='1')return;if(e.target.closest('button,a,input,select,label'))return;try{secFold(s,!s.classList.contains('fold'))}catch(x){}});
setTimeout(()=>{try{document.querySelectorAll('section.card').forEach(s=>{if(s.dataset.fb!=='1'&&FOLD[secKey(s)])s.classList.add('fold')})}catch(e){}},1500);

/* ---------- ⏱️ cuánto tarda cada cuadro del 3D (va en el reporte de errores) ---------- */
{const _l=z3Loop;z3Loop=function(){const t0=performance.now();try{return _l.apply(this,arguments)}finally{const d=performance.now()-t0;if(d>4){const P=window.ZPERF||(window.ZPERF={});const e=P['cuadro del 3D']||(P['cuadro del 3D']={n:0,tot:0,max:0,ms:'cada cuadro'});e.n++;e.tot+=d;if(d>e.max)e.max=d}}}}

/* ---------- 🎒 en la hoja mini del mapa: tocar un objeto abre su ventana (ver, equipar, usar, lanzar) ---------- */
{const _om=openMini;openMini=function(key,id){const r=_om.apply(this,arguments);try{const box=$('mapMini');const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!box||!e)return r;
    const hd=[...box.querySelectorAll('.msH')].find(x=>/Inventario/.test(x.textContent));const ch=hd&&hd.nextElementSibling;if(!ch||ch.dataset.zeq)return r;ch.dataset.zeq=1;
    const own=e.mine&&DB.chars.find(c=>c.id===id);const c=own||e.char;const list=(c.inv||[]).filter(i=>i&&i.name);
    [...ch.children].forEach((sp,k)=>{const it=list[k];if(!it)return;const idx=(c.inv||[]).indexOf(it);const b=document.createElement('button');b.type='button';b.className='zeqMs'+(it.eq?' on':'');b.innerHTML=(it.eq?'✅ ':'')+sp.innerHTML;b.title='Ver, equipar y usar';
      b.onclick=ev=>{ev.stopPropagation();if(own&&S&&S.id!==own.id){try{switchTo(own.id)}catch(x){}}zeqView(idx,own?(S&&S.id===own.id?S:own):e.char,!own)};sp.replaceWith(b)})}catch(x){}return r}}
{const st=document.createElement('style');st.textContent=`#mapMini .zeqMs{font:inherit;font-size:.85em;padding:3px 9px;border-radius:12px;border:1px solid var(--line);background:var(--chip);color:inherit;cursor:pointer;margin:2px}#mapMini .zeqMs.on{border-color:#3ddc84}`;document.head.appendChild(st)}

/* ---------- ⚔️ las armas que da el master aparecen en Ataques (con su daño, tipo y bonificador mágico) ---------- */
function zeqWpnSync(c){if(!c||!c.inv)return false;let ch=false;c.attacks=c.attacks||[];c.inv.forEach(i=>{const h=i&&i.it&&z5ItFix(i.it);if(!h||h.ty!=='arma'||!h.id)return;if(c.attacks.some(a=>a.hb===h.id))return;
    const props=(h.props||[]).join(' ').toLowerCase();const st=['str','dex','con','int','wis','cha'].includes(h.stat)?h.stat:(/sutil|finesse/.test(props)||h.wr==='dist'?'dex':'str');
    const dm=String(h.dmg||'1d6')+(+h.db?(+h.db>0?'+':'')+(+h.db):'');c.attacks.push({name:h.name,stat:st,magic:(+h.magic||0)+(+h.ab||0),dmg:dm,dt:h.dt||'',extra:'',extraTxt:(h.dt?'Daño '+h.dt:'')+(h.extra?' · '+h.extra:'')+(h.wr==='dist'&&(h.rn||h.rl)?' · '+(h.rn||'')+(h.rl?'/'+h.rl:'')+' pies':''),hb:h.id});ch=true});return ch}
{const _bi2=buildInv;let busy=false;buildInv=function(){const r=_bi2.apply(this,arguments);try{if(!busy&&!VIEW&&S&&zeqWpnSync(S)){busy=true;try{buildAtks();recalc()}catch(e){}save();busy=false}}catch(e){busy=false}return r}}
{const _ha2=jHbApply;jHbApply=async function(H){const r=await _ha2.apply(this,arguments);try{const c=H&&xMyChar(H.to,H.cid);if(c&&zeqWpnSync(c)){if(S&&c.id===S.id){try{buildAtks();recalc()}catch(e){}save()}else xSave()}}catch(e){}return r}}

/* ---------- ✨ efectos de habilidades más visibles, y efectos para habilidades propias y armas con daño elemental ---------- */
{const _ab=fx2Ability;fx2Ability=function(kind,ps,src){const big=p=>p&&Object.assign({},p,{r:Math.max(30,(p.r||16)*1.7)});const P=(ps||[]).map(big),S2=big(src);const r=_ab.call(this,kind,P,S2);
    /* un segundo golpe un poquito después: se nota más (menos en furia/aura, que ya dura) */
    if(!/rage|wild|inspire/.test(kind))setTimeout(()=>{try{_ab.call(this,kind,P,S2)}catch(e){}},260);return r}}
const ZEFX_DT={'fuego':'fire','frío':'cold','relámpago':'light','trueno':'thunder','ácido':'acid','veneno':'poison','necrótico':'necro','radiante':'radiant','psíquico':'psychic','fuerza':'force'};
{const _so=sfxOnRoll;sfxOnRoll=function(d){const r=_so.apply(this,arguments);try{if(!d||!MAP.open||!(d.k==='dmg'||d.k==='heal'))return r;const txt=String((d.l||'')+' '+(d.m||''));
    if(sfxSpell(d))return r;if(FX2_AB.some(([re])=>re.test(txt)))return r;
    const g=Array.isArray(d.g)?d.g:[];const tg=g.map(wfxTok).filter(Boolean);const src=wfxSrc(d);
    if(d.k==='heal'){const ps=tg.length?tg:(src?[src]:[]);if(ps.length)setTimeout(()=>{try{fx2Ability('selfheal',ps,src)}catch(e){}},420);return r}
    const m=String(d.l||'').match(/\(daño ([^)]+)\)/);let dt=(m&&zDtNorm(m[1]))||zDtNorm(d.dt)||'';if(!dt||!ZEFX_DT[dt]){const g2=zDtGuess(rxLblName(d.l),'');if(g2&&ZEFX_DT[g2])dt=g2}
    const ty=ZEFX_DT[dt];if(!ty||!tg.length)return r;
    /* arma con daño elemental: el golpe del arma ya se ve, encima va el elemento en el objetivo; habilidad propia: sale del que la usa */
    let isW=false;try{isW=/arrow|sling|throw|slash|stab|blunt|claw|bite/.test(wfxKind(d.l))&&!!rxWdt(rxLblName(d.l))}catch(e){}
    setTimeout(()=>{try{if(isW||!src)tg.forEach(p=>sfxBurst(ty,p,false,0));else sfxPlay(ty,src,tg,false,false)}catch(e){}},isW?420:260)}catch(e){}return r}}
