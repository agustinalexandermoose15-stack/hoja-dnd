/* rules_y: aviso cuando alguien ENTRA al área en su turno (además de cuando empieza adentro) */
const AUY={in:{},asked:{},busy:0};
async function auEnter(){if(AUY.busy||(MAP.drag&&MAP.drag.p))return;const T=cmbT();if(!T||!MAP.open||T.map!==(MAP.view||'main'))return;const e=cmbCurE(T);if(!e)return;const turn=T.cid+':'+cmbTN(T);
  for(const o of auAll().filter(x=>x.mine&&(x.a.f||x.a.sv))){if(o.tk===e.tk)continue;const A=auA(o);if(A.m!==(MAP.view||'main'))continue;
    const k=o.tk+'|'+o.a.i+'|'+e.tk,inside=xAreaToks(A).some(t=>xTk(t)===e.tk),was=AUY.in[k];AUY.in[k]=inside;
    if(!inside||was!==false)continue;const ak=k+'|'+turn;if(AUY.asked[ak])continue;AUY.asked[ak]=1;AUY.busy=1;
    try{const ok=await cmbAsk('🌀 '+esc(o.a.n),`<b>${esc(e.n||'')}</b> entró en el área de ${esc(o.a.n)}. ¿Le aplicás el efecto?`,'⚡ Sí','No');if(ok)await auApply(o,e.tk)}finally{AUY.busy=0}break}}
{const _xd=xDraw;xDraw=function(){const r=_xd.apply(this,arguments);try{if(!(MAP.drag&&MAP.drag.p))setTimeout(()=>{auEnter().catch(()=>{})},300)}catch(e){}return r}}

/* ---- darle el control de una ficha (monstruo, compañero, lo que sea) a un jugador ---- */
async function fCtl(fid){if(!mapBoss()||!MAP.fichas[fid])return;const f=MAP.fichas[fid];
  const seen={},opts=[];mapChars().forEach(e=>{if(seen[e.key])return;seen[e.key]=1;opts.push([e.key,e.char.name||'Jugador'])});
  const html=`<label>¿Quién la maneja?<select name="w"><option value="">🎲 Nadie (la manejo yo, master)</option>${opts.map(([k,n])=>`<option value="${esc(k)}" ${f.ow===k?'selected':''}>🎮 ${esc(n)}</option>`).join('')}</select></label><p class="muted" style="font-size:.85em">Esa persona la puede mover, ver sus stats y tirar sus ataques. Vos seguís pudiendo todo.</p>`;
  const v=await cmbForm('🎮 Control de '+esc(f.name||'la ficha'),html,'Listo');if(!v)return;
  const w=v.w||'';const n=w?(opts.find(o=>o[0]===w)||['',''])[1]:'';
  setFicha(fid,w?{ow:w,owN:n}:{ow:null,owN:null});toast(w?'🎮 '+(f.name||'La ficha')+' ahora la maneja '+n:'🎲 '+(f.name||'La ficha')+' vuelve al master');try{renderSel()}catch(e){}}

/* ---- acciones de monstruos con salvación (aliento, etc.): los objetivos tiran, no se aplica directo ---- */
const MSV_AB={fue:'str',str:'str',des:'dex',dex:'dex',con:'con',int:'int',sab:'wis',wis:'wis',car:'cha',cha:'cha'};
function monDc(m,ab){const cr=(()=>{try{return crNum(m.cr)}catch(x){return 1}})();const pb=cr<5?2:cr<9?3:cr<13?4:cr<17?5:cr<21?6:cr<25?7:cr<29?8:9;const idx={str:0,dex:1,con:2,int:3,wis:4,cha:5}[ab||'con']||0;return 8+pb+Math.floor(((+(m.ab||[])[idx]||10)-10)/2)}
function monSvOf(m,a){if(!a||a[1]!=null||!a[2])return null;const t=[a[0],a[3],a[4]].join(' ');const q=t.match(/CD\s*(\d*)\s*(fue|des|con|int|sab|car|str|dex|wis|cha)/i);if(!q)return null;const ab=MSV_AB[q[2].toLowerCase()];
  return{dc:+q[1]||monDc(m,ab),ab,half:/mitad|half/i.test(t)||(!!m.cu&&!/nada|sin da|no damage/i.test(t))}}
const MSV_C={};
async function monSvAsk(m,a,j){const key=m.i+'|'+j;if(MSV_C[key]==='dir')return null;
  const v=await cmbForm('🛡️ '+esc(a[0]),`<p class="muted" style="margin:0 0 6px;font-size:.9em">Esta habilidad no tiene salvación cargada. ¿Cómo se resuelve? Lo recuerdo para la próxima.</p>
    <label>Cómo<select name="mode"><option value="sv">Los objetivos tiran salvación</option><option value="dir">Daño directo (sin salvación)</option></select></label>
    <label>Salvación de<select name="ab">${Object.entries(xAbName).map(([k,n])=>`<option value="${k}"${k==='dex'?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>CD<input name="dc" type="number" min="1" max="40" value="${monDc(m,'con')}"></label>
    <label>Si la supera<select name="half"><option value="1">Recibe la mitad</option><option value="0">No recibe nada</option></select></label>`,'Listo');
  if(!v)return undefined;if(v.mode==='dir'){MSV_C[key]='dir';return null}
  const dc=Math.max(1,Math.round(+v.dc||13));a[4]=('CD '+dc+' '+xAbName[v.ab]+(v.half==='1'?' mitad':' nada')+(a[4]?'; '+String(a[4]).replace(/CD\s*\d*\s*\w*/i,'').trim():'')).replace(/;\s*$/,'');return monSvOf(m,a)}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-mo="dmg"]');if(!b||VIEW||!MESA.db)return;const fid=MAP.miniF;const f=fid&&MAP.fichas[fid];const m=f&&monById(f.mon);if(!m)return;
  const jj=+b.dataset.j,a=m.at[jj];let sv=monSvOf(m,a);const noAtk=a&&a[1]==null&&a[2]&&a[3]!=='curación'&&!/curaci/i.test(a[0]);if(!sv&&!noAtk)return;e.preventDefault();e.stopImmediatePropagation();
  if(!sv){const r=await monSvAsk(m,a,jj);if(r===undefined)return;sv=r;if(!sv){b.dataset.moDir='1';return mDirect(b,m,fid,a)}}
  const g=await pickTargets('dmg',null,true);if(g===null)return;const out=$('moRoll');const name=f.name||m.n;
  const o=rollFormula(monF(a[2]));const tot=o.t,txt=o.txt;
  if(!g.length){if(out)out.innerHTML=`💥 ${esc(a[0])}: <b>${tot}</b> ${esc(a[3]||'')} <small>${esc(txt)}</small><br><small>🛡️ salvación de ${xAbName[sv.ab]} CD ${sv.dc} · ${sv.half?'mitad si la supera':'nada si la supera'}</small>`;return}
  const S1={id:'sv'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),ab:sv.ab,dc:sv.dc,dmg:tot,dtx:txt,dt:a[3]||'',half:sv.half,why:String(a[0]).slice(0,40),tg:g,by:name};
  xMsg(`🛡️ ${name} · ${a[0]}: salvación de ${xAbName[sv.ab]} CD ${sv.dc} para ${g.map(t=>t.n).join(', ')} · daño ${tot}${a[3]?' '+a[3]:''} (${txt}) · ${sv.half?'mitad si la supera':'nada si la supera'}`,{ev:'sv',S:S1});xSvResolve(S1,true);
  if(out)out.innerHTML=`💥 ${esc(a[0])}: <b>${tot}</b> ${esc(a[3]||'')} <small>${esc(txt)}</small><br><small>🛡️ salvación de ${xAbName[sv.ab]} CD ${sv.dc} · ${sv.half?'mitad si la supera':'nada si la supera'}<br>${esc(g.map(t=>t.n).join(', '))}</small>`},true);

/* daño directo: lo que hacía antes (sin salvación) */
async function mDirect(b,m,fid,a){const f=MAP.fichas[fid];const name=(f&&f.name)||m.n;const g=await pickTargets('dmg',null,true);if(g===null)return;const out=$('moRoll');
  const o=rollFormula(monF(a[2]));const X=monExtras(a[4]);let tot=o.t,txt=o.txt;const px=[];X.x.forEach(x=>{const y=rollFormula(monF(x.f));tot+=y.t;txt+=' + '+y.txt+(x.ty?' '+x.ty:'');px.push([y.t,x.ty||''])});
  try{const q={k:'dmg',l:String(a[0]+' (daño '+(a[3]||'')+')').slice(0,80),t:tot,d:String(txt).slice(0,160),g,dice:diceFromDetail(txt),c:name};if(px.length)q.px=px;postRoll(q)}catch(x){}
  if(out)out.innerHTML=`💥 ${esc(a[0])}: <b>${tot}</b> ${esc(a[3]||'')} <small>${esc(o.txt)}</small>`+(g.length?`<br><small>🎯 a ${esc(tgNames(g))}</small>`:'')}

/* ---- ⏸️ Pausar la partida: el master la frena y todos ven el resumen ---- */
const PZ={seen:0,hid:0};
function pzOn(){const p=MAP&&MAP.metas&&MAP.metas._pause;return p&&+p.on&&Date.now()-(+p.at||0)<36*3600e3?p:null}
async function pzSet(p){MAP.metas=MAP.metas||{};MAP.metas._pause=p;try{if(MESA.db)await MESA.db.doc('mapameta/_pause').set(p)}catch(e){toast('Solo el master puede pausar la partida')}try{pzCheck()}catch(e){}}
function pzDlg(){if(!mapBoss())return toast('Solo el master pausa la partida');let h=6;const b=xModal('⏸️ Pausar la partida','<div class="krB"></div>',{wide:true});
  const draw=()=>{const box=b.querySelector('.krB');if(!box)return;const t=krText(krData(h),h);
    box.innerHTML=`<p class="muted" style="margin:0 0 6px;font-size:.9em">Todos van a ver este resumen hasta que sigas la partida. Podés corregirlo antes.</p><label>Contar las últimas <select id="pzH">${[3,6,12,24].map(x=>`<option${x===h?' selected':''}>${x}</option>`).join('')}</select> horas</label><textarea id="pzT" rows="12" style="width:100%;box-sizing:border-box;margin-top:6px">${esc(t)}</textarea>
      <div class="xbtns"><button type="button" class="go" id="pzGo">⏸️ Pausar y mostrar a todos</button></div>`;
    box.querySelector('#pzH').onchange=e=>{h=+e.target.value;draw()};
    box.querySelector('#pzGo').onclick=()=>{const tx=box.querySelector('#pzT').value.trim().slice(0,3500);xClose();pzSet({on:1,at:Date.now(),txt:tx,by:myName()});xMsg('⏸️ La partida está en pausa')}};draw()}
function pzShow(p){let ov=$('pzOv');if(ov)ov.remove();const boss=mapBoss();ov=document.createElement('div');ov.id='pzOv';
  ov.innerHTML=`<div class="pzC"><h3>⏸️ Partida en pausa</h3><div class="pzT">${esc(p.txt||'El master pausó la partida.').replace(/\n/g,'<br>')}</div><div class="xbtns">${boss?'<button type="button" class="go" data-pz="go">▶️ Seguir la partida</button><button type="button" class="ghost" data-pz="cr">📜 Guardar en Crónicas</button>':''}<button type="button" class="ghost" data-pz="x">Cerrar</button></div></div>`;
  document.body.appendChild(ov);
  ov.querySelectorAll('[data-pz]').forEach(x=>x.onclick=()=>{const a=x.dataset.pz;if(a==='x'){ov.remove();PZ.hid=+p.at}
    else if(a==='go'){ov.remove();pzSet({on:0,at:Date.now()});xMsg('▶️ Seguimos la partida')}
    else if(a==='cr'){try{const L=xDiario();const n=Math.max(0,...L.filter(y=>y.ty==='s').map(y=>+y.n||0))+1;const fe=new Date().toLocaleDateString('es-AR');xDiarioOp({op:'add',e:{id:'e'+uidS(),ty:'s',n,fe,ti:'Sesión '+n+' · '+fe,tx:String(p.txt||'').slice(0,6000),at:Date.now(),by:myName()}});toast('📜 Guardado en Crónicas')}catch(e){}}})}
function pzFab(){let f=$('pzFab');const on=(()=>{try{return !!MESA.db&&!VIEW&&mapBoss()}catch(e){return false}})();
  if(!on){if(f)f.remove();return}
  if(!f){f=document.createElement('button');f.id='pzFab';f.type='button';document.body.appendChild(f);f.onclick=()=>{if(pzOn()){pzSet({on:0,at:Date.now()});xMsg('▶️ Seguimos la partida')}else pzDlg()}}
  const p=!!pzOn();f.textContent=p?'▶️':'⏸️';f.title=p?'Seguir la partida':'Pausar la partida (muestra el resumen a todos)';f.classList.toggle('on',p)}
function pzCheck(){try{pzFab()}catch(e){}const p=pzOn();let bn=$('pzBn');
  if(!p){const ov=$('pzOv');if(ov)ov.remove();if(bn)bn.remove();if(PZ.seen){PZ.seen=0;PZ.hid=0;toast('▶️ Seguimos la partida')}return}
  if(!bn){bn=document.createElement('button');bn.id='pzBn';bn.type='button';document.body.appendChild(bn);bn.onclick=()=>{const q=pzOn();if(q)pzShow(q)}}
  bn.textContent='⏸️ Partida en pausa'+(mapBoss()?' · tocá para seguir':'');
  if(+p.at!==PZ.seen){PZ.seen=+p.at;pzShow(p)}}
setInterval(()=>{try{pzCheck()}catch(e){}},1500);
{const _pzm=xMenu;xMenu=function(){_pzm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m||m.querySelector('[data-pzm]')||!mapBoss())return;
  m.insertAdjacentHTML('afterbegin',`<button type="button" data-pzm="1"><span>${pzOn()?'▶️':'⏸️'}</span><b>${pzOn()?'Seguir la partida':'Pausar la partida'}</b><small>${pzOn()?'Termina la pausa para todos':'Muestra a todos el resumen de lo que pasó'}</small></button>`);
  m.querySelector('[data-pzm]').onclick=()=>{xClose();if(pzOn()){pzSet({on:0,at:Date.now()});xMsg('▶️ Seguimos la partida')}else pzDlg()}}catch(e){}}}
(function(){const st=document.createElement('style');st.textContent=`#pzOv{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:12px}.pzC{background:var(--card,#fff8ea);color:var(--ink,#2b1d0e);border-radius:14px;max-width:560px;width:100%;max-height:88vh;overflow:auto;padding:16px;box-shadow:0 10px 40px rgba(0,0,0,.5)}.pzC h3{margin:0 0 8px}.pzT{font-size:.95em;line-height:1.45;margin-bottom:10px}
#pzFab{position:fixed;left:10px;bottom:10px;z-index:8500;width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(40,28,14,.88);color:#fff;font-size:20px;line-height:1;padding:0;box-shadow:0 2px 10px rgba(0,0,0,.45);cursor:pointer}#pzFab.on{background:#b8862e}
#pzBn{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9400;padding:6px 14px;border-radius:20px;border:0;background:#b8862e;color:#fff;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.4);cursor:pointer}`;document.head.appendChild(st)})();

/* ---- ataques de la hoja con salvación (casilla en la edición del ataque) ---- */
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(!d||!d.atsv||VIEW||!S)return;const[i,k]=d.atsv.split(':');const a=S.attacks[+i];if(!a)return;
  if(k==='on'){a.sv=t.checked?(a.svAb||'dex'):'';buildAtks()}else if(k==='ab'){a.sv=t.value;a.svAb=t.value}else if(k==='dc'){a.svDc=t.value===''?0:Math.max(1,Math.min(40,+t.value||0))}else if(k==='half'){a.svHalf=+t.value}
  save()});
function atkSvGo(c,at,tot,txt,g,out){if(!at||!at.sv||!Array.isArray(g)||!g.length)return false;const ab=at.sv;
  const dc=+at.svDc||(()=>{try{return withChar(c,()=>8+pb()+mod(at.stat||'str')+(+at.magic||0))}catch(e){return 13}})();const half=at.svHalf!==0;const nm=at.name||'Ataque';
  const S1={id:'sv'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),ab,dc,dmg:tot,dtx:txt,half,why:String(nm).slice(0,40),tg:g,by:c.name||myName()};
  xMsg(`🛡️ ${nm}: salvación de ${xAbName[ab]} CD ${dc} para ${g.map(t=>t.n).join(', ')} · daño ${tot} (${txt}) · ${half?'mitad si la supera':'nada si la supera'}`,{ev:'sv',S:S1});xSvResolve(S1,true);
  const m=`💥 ${esc(nm)}: <b>${tot}</b> de daño<br><small>🛡️ salvación de ${xAbName[ab]} CD ${dc} · ${half?'mitad si la supera':'nada si la supera'}<br>${esc(g.map(t=>t.n).join(', '))}</small>`;
  if(out)out.innerHTML=m;else{$('result').textContent=tot;$('resultTxt').textContent=`${nm}: ${txt} · salvación de ${xAbName[ab]} CD ${dc} para ${g.map(t=>t.n).join(', ')}`;toast('🛡️ '+nm+': '+tot+' de daño, cada uno tira su salvación')}return true}
