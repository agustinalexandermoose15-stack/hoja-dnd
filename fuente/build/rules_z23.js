/* ================= ↻ girar muros y áreas con forma a cualquier ángulo (2D y 3D, celu y compu) ================= */
/* Línea/muro y cono giran sobre su punta de inicio; el cubo gira sobre su centro. Tocás el mapa (o el piso en 3D)
   hacia donde apunta, o usás ↺ / ↻ de a 15°. Solo cambia hacia dónde mira el área: tamaño, daño y reglas igual. */
const Z23={t:0};
const z23Sh=sh=>sh==='linea'||sh==='cono'||sh==='cubo';
/* el área persistente pasa también su giro (para el cubo), su ancho y si sale desde un lado */
{const _aa=auA;auA=function(o){const r=_aa.apply(this,arguments);try{if(r&&o&&o.a){if(o.a.rot!=null)r.rot=+o.a.rot;if(o.a.w)r.w=+o.a.w;if(o.a.so)r.so=o.a.so}}catch(e){}return r}}
function z23Find(R){try{return auAll().find(x=>x.tk===R.tk&&x.a.i===R.i)||null}catch(e){return null}}
function z23Ang(a){if(a.sh==='cubo'&&a.rot!=null&&!a.so)return +a.rot||0;return Math.atan2(+a.dy||0,a.dx==null?1:(+a.dx||0))}
function z23Set(o,ang){const k=Math.round(ang*180/Math.PI);const r=((k%360)+360)%360;const rad=r*Math.PI/180;
  auUpd(o.tk,o.a.i,{dx:+Math.cos(rad).toFixed(4),dy:+Math.sin(rad).toFixed(4),rot:+rad.toFixed(4)});Z23.t=Date.now();
  const lb=document.getElementById('z23Deg');if(lb)lb.textContent=r+'°';setTimeout(()=>{try{xDraw()}catch(e){}try{if(Z3.on)z3Sync()}catch(e){}},60)}
function z23Close(){AU.rot=null;const b=document.getElementById('z23Bar');if(b)b.remove();clearInterval(Z23.iv)}
function z23Is3D(){try{return typeof z22Is3D==='function'?z22Is3D():!!(Z3&&Z3.on)}catch(e){return false}}
function auAim(o){if(!o||!o.a)return;if(!MAP.open){toast('Abrí el mapa primero');return}AU.plc=null;z23Close();AU.rot={tk:o.tk,i:o.a.i};Z23.t=Date.now();
  const a=o.a;const deg=((Math.round(z23Ang(a)*180/Math.PI)%360)+360)%360;
  const bar=document.createElement('div');bar.id='z23Bar';bar.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:9999;background:#123;color:#dff;border:1px solid #7fffe8;border-radius:12px;padding:8px 10px;font-weight:600;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;max-width:94vw';
  bar.innerHTML=`<span>↻ ${esc(a.n||'Área')} <b id="z23Deg">${deg}°</b></span><button type="button" data-z23="l" title="Girar 15° a la izquierda">↺ 15°</button><button type="button" data-z23="r" title="Girar 15° a la derecha">↻ 15°</button><button type="button" data-z23="ok">✅ Listo</button>`;
  document.body.appendChild(bar);
  bar.querySelectorAll('[data-z23]').forEach(b=>b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();const k=b.dataset.z23;if(k==='ok'){z23Close();toast('📍 Listo');return}
    const f=z23Find(AU.rot||{});if(!f){z23Close();return}z23Set(f,z23Ang(f.a)+(k==='r'?1:-1)*Math.PI/12)});
  clearInterval(Z23.iv);Z23.iv=setInterval(()=>{if(!AU.rot||!MAP.open||!z23Find(AU.rot)||Date.now()-Z23.t>60000)z23Close()},1500);
  const w=a.sh==='linea'?'hacia dónde va':(a.sh==='cono'?'hacia dónde apunta':'hacia dónde mira');
  toast('👆 Tocá '+(z23Is3D()?'el piso ':'el mapa ')+w+' '+(a.n||'el área')+' (o usá ↺ ↻). Podés tocar de nuevo para corregir')}
/* tocar hacia dónde apunta: dirección desde la punta (línea, cono) o el centro (cubo) */
function z23Aim(q){const f=z23Find(AU.rot||{});if(!f){z23Close();return}let A;try{A=auA(f)}catch(e){return}const F=zFt();
  const vx=(q.x-A.x)*F.kx,vy=(q.y-A.y)*F.ky;if(Math.hypot(vx,vy)<2.5){toast('Tocá un poco más lejos del área para elegir hacia dónde apunta');return}z23Set(f,Math.atan2(vy,vx))}
/* 2D */
document.addEventListener('pointerdown',e=>{if(!AU.rot)return;if(!MAP.open){z23Close();return}const st=$('mapStage');if(!st||!st.contains(e.target))return;e.preventDefault();e.stopPropagation();
  let q;try{q=stageXY(e)}catch(x){return}if(q)z23Aim(q)},true);
/* 3D: tocar el piso gira el área (no mueve tu personaje) */
{const _p=z3Pick;z3Pick=function(ev){try{if(AU.rot&&Z3.on&&!document.getElementById('zPkBar')){const g=z3PickGround(ev);if(g){const q={x:Math.min(1,Math.max(0,g.x)),y:Math.min(1,Math.max(0,g.y))};z23Aim(q);try{z3Mark(q.x,q.y)}catch(e){}}return null}}catch(e){}return _p.apply(this,arguments)}}
/* mover un área cierra el modo girar (nunca los dos a la vez) */
{const _m=auMove;auMove=function(o){z23Close();return _m.apply(this,arguments)}}
/* al dejar en el mapa una línea, muro, cono o cubo, enseguida te deja apuntarlo */
{const _u=auUpd;auUpd=function(tk,i,patch){const plc=!!(patch&&patch.fol===0&&patch.x!=null&&patch.m!=null&&!('fx' in patch)&&!('dx' in patch));const r=_u.apply(this,arguments);
  if(plc&&!AU.plc){try{const f=auAll().find(x=>x.tk===tk&&x.a.i===i);if(f&&f.mine&&z23Sh(f.a.sh))setTimeout(()=>{try{if(!AU.plc&&!AU.rot)auAim(z23Find({tk,i})||f)}catch(e){}},250)}catch(e){}}return r}}
/* ↻ Girar abre el modo girar libre, también para el cubo (panel y mini hoja) */
{const _h=auHub;auHub=function(tk){const r=_h.apply(this,arguments);try{const mine=auAll().filter(o=>o.mine||mapBoss());document.querySelectorAll('[data-ua^="rm:"]').forEach(b=>{const j=+b.dataset.ua.split(':')[1];const o=mine[j];if(!o)return;
    let g=b.parentNode.querySelector('[data-ua="rot:'+j+'"]');if(!g&&o.a.sh==='cubo'){b.insertAdjacentHTML('beforebegin',`<button data-ua="rot:${j}">↻ Girar</button>`);g=b.parentNode.querySelector('[data-ua="rot:'+j+'"]')}
    if(g)g.onclick=ev=>{ev.stopPropagation();xClose();auAim(o)}})}catch(e){}return r}}
{const _am=auMini;auMini=function(key,id){const r=_am.apply(this,arguments);try{const box=$('mapMini');const d=box&&box.querySelector('.auMini');if(!d)return r;const tk='c:'+key+':'+id;
  const act=auAll().filter(o=>o.tk===tk);const ch=d.querySelector('.msChips');if(!ch)return r;
  act.forEach((o,j)=>{if(o.a.fol)return;let g=ch.querySelector('[data-aum19="rot:'+j+'"]');if(!g&&o.a.sh==='cubo'){const mv=ch.querySelector('[data-aum19="mv:'+j+'"]');if(mv){mv.insertAdjacentHTML('afterend',`<button data-aum19="rot:${j}" title="Girar ${esc(o.a.n)}">↻ Girar</button>`);g=ch.querySelector('[data-aum19="rot:'+j+'"]')}}
    if(g)g.onclick=ev=>{ev.stopPropagation();try{closeMini()}catch(e){}auAim(o)}})}catch(e){}return r}}
