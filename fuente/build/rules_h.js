/* =================== rules_h: planes pagos (Básico USD 1/mes, Completo USD 3/mes) =================== */
/* subs/{uid} lo escribe solo el verificador de pagos. Las salas de antes de los planes (Wargreymon y demás) quedan con todo gratis. */
const PH={plan:'',until:0,was:'',tier:'',roomFull:true,loaded:false,busy:false};
const PH_ON=()=>!!window.HOJA_COBRO; /* cobro apagado hasta publicar en Play Store: todo gratis */
const PH_URL=String(window.HOJA_PAY||'').replace(/\/+$/,'');
const PH_PKG='ar.mesa5e.app';
const PH_PROD={basic:'mesa5e_basico',full:'mesa5e_completo'};
const PH_NAME={'':'Gratis',basic:'Básico',full:'Completo'};
(function(){const css=`.phBox{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 10px;background:var(--chip)}
.phBox b{color:var(--acc)}.phPlans{display:grid;gap:10px;margin:8px 0}.phPlan{border:2px solid var(--line);border-radius:12px;padding:10px 12px}
.phPlan.top{border-color:var(--acc)}.phPlan h4{margin:0 0 4px}.phPlan ul{margin:4px 0 8px;padding-left:18px}.phPlan li{margin:2px 0}
.phPrice{font-size:1.25em;font-weight:700}.phPrice small{font-size:.65em;font-weight:400;opacity:.75}.phNote{font-size:.85em;opacity:.8}
.phLock{opacity:.55}`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
const phInPlay=()=>!!(window.HojaApp&&typeof window.HojaApp.buy==='function');
const phPlanTxt=()=>PH_NAME[PH.plan]||'Gratis';
function phLeft(){if(!PH.until)return'';const d=Math.ceil((PH.until-Date.now())/864e5);return d>0?`vence en ${d} día${d===1?'':'s'} (se renueva solo)`:'vencido'}
/* interceptar las respuestas del servidor de salas para saber el plan */
const _phCall=salaCall;salaCall=async function(b){const r=await _phCall(b);try{const a=b&&b.action;
    if(a==='members'&&r&&r.ok){PH.tier=r.tier||'';PH.roomFull=r.roomFull!==false;phApply()}
    if(a==='plan'&&r&&r.ok){PH.plan=r.plan||'';PH.until=+r.until||0;PH.was=r.was||'';PH.loaded=true;phApply()}
    if(a==='create'&&r&&(r.code==='no_plan'||r.code==='plan_limit'))setTimeout(()=>phPaywall(r.code==='plan_limit'?'full':'',r.error),50);
  }catch(e){}return r};
async function phLoad(){if(!SALAS.cap||!PH_ON())return;await salaCall({action:'plan'});
  /* si está por vencer o venció, que el verificador vuelva a mirar en Google Play (renovaciones) */
  if(PH.was&&PH_URL&&PH.until-Date.now()<2*864e5&&!phLoad.did){phLoad.did=1;phServer('refresh',{}).then(()=>salaCall({action:'plan'})).catch(()=>{})}}
function phApply(){try{renderSalas()}catch(e){}}
/* el plan va arriba de "Crear una sala" */
const _phRender=renderSalas;renderSalas=function(){_phRender.apply(this,arguments);try{const box=$('salaBody');if(!box||!SALAS.cap||!PH_ON())return;
    const det=[...box.querySelectorAll('details.sDet')].find(d=>d.querySelector('[data-a=create]'));if(!det||det.querySelector('.phBox'))return;
    const f=det.querySelector('.sForm');const d=document.createElement('div');d.className='phBox';
    d.innerHTML=PH.plan?`⭐ Tu plan: <b>${phPlanTxt()}</b> <small class="muted">${phLeft()}</small>${PH.plan==='basic'?'<br><small class="muted">Con el Básico tenés 1 sala, sin mapas ni voz.</small>':''} <button type="button" class="ghost" data-ph="see">Ver planes</button>`
      :`⭐ Tu plan: <b>Gratis</b>. Para crear tu propia sala necesitás el plan <b>Básico</b> (USD 1/mes) o el <b>Completo</b> (USD 3/mes). Unirte a la sala de un amigo es gratis. <button type="button" class="go" data-ph="see">Ver planes</button>`;
    f.insertBefore(d,f.firstChild);d.querySelector('[data-ph=see]').onclick=()=>phPaywall();
    if(SALAS.room&&!PH.roomFull){const v=$('sVozBox');if(v)v.innerHTML=`<p class="phNote">🔒 La voz es del plan <b>Completo</b>. ${SALAS.room.isOwner?'<button type="button" class="go" data-ph="up">Pasarme al Completo</button>':'Si el dueño de la sala tiene el plan Completo, se activa para todos.'}</p>`;const u=v&&v.querySelector('[data-ph=up]');if(u)u.onclick=()=>phPaywall('full')}
  }catch(e){}};
/* mapas, niebla y voz: solo en salas con plan Completo (las salas de antes de los planes tienen todo) */
function phNeedFull(what){if(!PH_ON()||PH.roomFull||!SALAS.room)return false;const own=SALAS.room&&SALAS.room.isOwner;
  if(own)phPaywall('full','Los '+what+' son del plan Completo.');else toast('🔒 Los '+what+' se activan cuando el dueño de la sala tiene el plan Completo');return true}
const _phMap=openMap;openMap=function(){if(phNeedFull('mapas'))return;return _phMap.apply(this,arguments)};
const _phVoz=vozJoin;vozJoin=function(){if(phNeedFull('chats de voz'))return;return _phVoz.apply(this,arguments)};
/* pantalla de planes */
function phPaywall(want,why){const cur=PH.plan;
  const card=(k,price,items,top)=>`<div class="phPlan${top?' top':''}"><h4>${k==='basic'?'🛡️ Básico':'👑 Completo'} ${cur===k?'<small>· tu plan</small>':''}</h4><div class="phPrice">USD ${price} <small>por mes</small></div><ul>${items.map(i=>'<li>'+i+'</li>').join('')}</ul>
    ${cur===k?'<small class="muted">'+phLeft()+'</small>':`<button type="button" class="go" data-buy="${k}">${cur&&k==='full'?'Pasarme al Completo':'Suscribirme'}</button>`}</div>`;
  const b=xModal('⭐ Planes de Mesa 5e',`${why?'<p><b>'+esc(why)+'</b></p>':''}
    <p class="phNote">La hoja de personaje es gratis siempre, y unirte a la sala de un amigo también.</p>
    <div class="phPlans">${card('basic',1,['Crear 1 sala para tu grupo','Tiradas compartidas, chat y combate','Ver las hojas de tus jugadores'],want==='basic')}
    ${card('full',3,['Salas ilimitadas','🗺️ Mapas con fichas, paredes y niebla','🎙️ Chat de voz','Todo lo que tiene el Básico'],want!=='basic')}</div>
    <p class="phNote">${phInPlay()?'El pago lo hace Google Play. Lo cancelás cuando quieras desde Play Store → Pagos y suscripciones.':'Las suscripciones se compran desde la app <b>Mesa 5e</b> de Google Play. Lo que compres ahí te sirve también acá en la web, con la misma cuenta de Google.'}</p>
    <div class="cab"><button type="button" data-ph="sync">🔄 Ya pagué, actualizar</button>${phInPlay()?(cur?'<button type="button" data-ph="manage">Administrar / cancelar</button>':''):`<button type="button" class="go" data-ph="store">Abrir en Google Play</button>`}</div>`,{});
  const mg=b.querySelector('[data-ph=manage]');if(mg)mg.onclick=()=>{try{HojaApp.manageSubs()}catch(e){}};
  b.querySelectorAll('[data-buy]').forEach(x=>x.onclick=()=>phBuy(x.dataset.buy));
  const st=b.querySelector('[data-ph=store]');if(st)st.onclick=()=>{const u='https://play.google.com/store/apps/details?id='+PH_PKG;try{if(window.HojaApp&&HojaApp.openUrl)return HojaApp.openUrl(u)}catch(e){}window.open(u,'_blank')};
  b.querySelector('[data-ph=sync]').onclick=async()=>{toast('🔄 Buscando tu suscripción…');try{if(phInPlay())HojaApp.restore();else if(PH_URL)await phServer('refresh',{})}catch(e){}await salaCall({action:'plan'});toast(PH.plan?'⭐ Tu plan: '+phPlanTxt():'Todavía no figura ninguna suscripción activa');if(PH.plan)xClose()}}
function phBuy(k){if(!SALAS.cap)return toast('Entrá con tu cuenta de Google primero');if(!phInPlay())return toast('Las suscripciones se compran desde la app Mesa 5e de Google Play');
  if(!PH_URL)return toast('⚠️ Los pagos todavía no están activados');
  /* la compra queda atada a tu cuenta: Google guarda este código y el verificador lo compara */
  (async()=>{let h='';try{const me=window.HOJA_ME&&HOJA_ME();if(me&&me.uid){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mesa5e:'+me.uid));h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}
    try{HojaApp.buy(PH_PROD[k]||PH_PROD.full,h)}catch(e){toast('⚠️ No se pudo abrir el pago')}})()}
/* el verificador de pagos: confirma la compra con Google y guarda el plan */
async function phServer(path,body){if(!PH_URL)throw new Error('sin verificador');const t=await salaCall({action:'token'});if(!t||!t.ok)throw new Error((t&&t.error)||'sin cuenta');
  const r=await fetch(PH_URL+'/'+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t.t},body:JSON.stringify(Object.assign({pkg:PH_PKG},body))});
  const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||('Error '+r.status));return j}
/* la app de Android avisa acá cada compra (nueva o al abrir la app) */
window.onPlayPurchase=async function(list){try{list=typeof list==='string'?JSON.parse(list):list}catch(e){list=[]}if(!Array.isArray(list)||!list.length)return;
  if(PH.busy)return;PH.busy=true;let ok=0,err='';
  for(const p of list){try{await phServer('verify',{productId:p.productId,purchaseToken:p.token});ok++}catch(e){err=String(e.message||e)}}
  PH.busy=false;await salaCall({action:'plan'});
  if(ok&&list.some(p=>p.isNew))toast('⭐ ¡Listo! Ya tenés el plan '+phPlanTxt());else if(err&&list.some(p=>p.isNew))toast('⚠️ El pago se hizo pero no se pudo confirmar: '+err+'. Tocá “Ya pagué, actualizar”.')};
window.onPlayError=function(msg){toast('⚠️ '+String(msg||'No se pudo completar el pago'))};
/* arrancar */
setTimeout(function w(){if(typeof SALAS==='undefined'||!SALAS.cap){if((w.n=(w.n||0)+1)<40)setTimeout(w,1500);return}phLoad()},2500);
