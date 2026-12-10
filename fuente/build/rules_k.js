/* rules_k: panel de personajes del mapa plegable */
(function(){const css=document.createElement('style');css.textContent=`
#kSideT{position:absolute;top:50%;transform:translateY(-50%);left:150px;z-index:5;padding:6px 7px;border:1px solid var(--line);border-left:none;border-radius:0 10px 10px 0;background:var(--card);color:inherit;font:inherit;font-size:.85em;cursor:pointer;box-shadow:2px 2px 8px rgba(0,0,0,.25);line-height:1}
#mapView.kSideOff #mapSide{display:none}
#mapView.kSideOff #kSideT{left:0}
@media (max-width:640px){#kSideT{left:104px}}
#drawer .dpanel{overflow-y:auto}#drawer .dlic{overflow-wrap:anywhere}`;(document.body||document.head).appendChild(css)})();
function kSideSet(off,save){const v=$('mapView');if(!v)return;v.classList.toggle('kSideOff',!!off);const b=$('kSideT');
  if(b){b.textContent=off?'👥 ▶':'◀';b.title=off?'Mostrar personajes':'Ocultar personajes (ver el mapa completo)'}
  if(save)try{localStorage.setItem('kSideOff',off?'1':'')}catch(e){}
  try{window.dispatchEvent(new Event('resize'))}catch(e){}}
(function(){const body=document.querySelector('#mapView .mbody');if(!body||$('kSideT'))return;const b=document.createElement('button');b.id='kSideT';b.type='button';
  body.insertBefore(b,$('mapScroll'));b.onclick=()=>kSideSet(!$('mapView').classList.contains('kSideOff'),true);
  let off=false;try{off=localStorage.getItem('kSideOff')==='1'}catch(e){}kSideSet(off,false)})();

/* ===== estilos de las mejoras ===== */
(function(){const css=document.createElement('style');css.textContent=`
#driveState:empty{display:none}
/* mapa: barra en una fila en el celular */
@media (max-width:640px){
 #mapView .mbar{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:thin;-webkit-overflow-scrolling:touch}
 #mapView .mbar>*{flex:none}
 #mapView.tOpen #mapBoss{flex-wrap:nowrap!important;width:auto!important;flex:none}
 #mapView .mbar .msp{flex:0 0 4px}#mapView .mbar>b{display:none}
 #mapEdit{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:thin}
 #mapEdit>*{flex:none}#mapEdit input{flex:none;width:130px;min-width:0}
}
/* mapa: pantalla completa */
#kFullX{display:none;position:absolute;left:8px;top:8px;z-index:7;padding:7px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;font-size:.85em;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.3);opacity:.85}
#mapView.kFull #kFullX{display:block}
#mapView.kFull .mbar,#mapView.kFull #mapTabs,#mapView.kFull #mapEdit,#mapView.kFull #mapSide,#mapView.kFull #kSideT{display:none!important}
body.kMapFull #hamb,body.kMapFull #hojaAuth{display:none!important}
/* hoja: barra de atajos */
#kJump{position:sticky;top:0;z-index:50;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -12px 10px;padding:8px 12px 8px 56px;background:var(--bg);border-bottom:1px solid var(--line);box-shadow:0 4px 10px -8px rgba(0,0,0,.4)}
#kJump::-webkit-scrollbar{display:none}
#kJump button{flex:none;padding:6px 11px;border-radius:18px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;font-size:.82em;cursor:pointer;white-space:nowrap}
#kJump button.on{background:var(--acc);border-color:var(--acc);color:#fff}
.wrap section.card{scroll-margin-top:58px}
/* conjuros: espacios en grilla */
#slotList{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#slotList .slotrow{grid-template-columns:auto 1fr;gap:4px 6px;margin:0;padding:6px;border:1px solid var(--line);border-radius:10px}
#slotList .slotrow>span{font-size:.85em;font-weight:700;color:var(--mut)}
#slotList .slotrow input{width:100%;min-width:0;padding:5px}
#slotList .slotrow .tracker{grid-column:1/-1;min-height:0;flex-wrap:wrap}
#slotList .slotrow .tracker:empty{display:none}
.kNoMagNote{display:none}
section.kNoMag>.kNoMagNote{display:block}
section.card.kNoMag:not(.fold)>:not(h2):not(.kNoMagNote){display:none!important}
section.card.fold>.kNoMagNote{display:none!important}
/* casilleros más grandes */
input[data-save],input[data-prof],input[data-exp]{width:24px;height:24px;cursor:pointer}
td.kTap{cursor:pointer}
/* botón de cuenta: se aclara mientras bajás */
#hojaAuth.in{transition:opacity .25s,transform .25s}
#hojaAuth.in.kFade{opacity:.3;transform:scale(.85)}
@media (max-width:640px){#hojaAuth.in button{width:30px;height:30px}}`;(document.body||document.head).appendChild(css)})();

/* ===== mapa: pantalla completa ===== */
let kFullFs=false;
function kFullSet(on){const v=$('mapView');if(!v)return;v.classList.toggle('kFull',!!on);document.body.classList.toggle('kMapFull',!!on);
  const de=document.documentElement;
  try{if(on&&!document.fullscreenElement&&de.requestFullscreen){de.requestFullscreen().then(()=>{kFullFs=true}).catch(()=>{})}
    else if(!on&&kFullFs&&document.fullscreenElement&&document.exitFullscreen){kFullFs=false;document.exitFullscreen().catch(()=>{})}}catch(e){}
  try{window.dispatchEvent(new Event('resize'))}catch(e){}}
(function(){const bar=document.querySelector('#mapView .mbar');const zi=$('mapZoomIn');if(bar&&!$('kFullB')){const b=document.createElement('button');b.id='kFullB';b.type='button';b.title='Pantalla completa: solo el mapa';b.textContent='⛶';
    if(zi&&zi.parentElement===bar)zi.after(b);else bar.appendChild(b);b.onclick=()=>kFullSet(true)}
  const body=document.querySelector('#mapView .mbody');if(body&&!$('kFullX')){const x=document.createElement('button');x.id='kFullX';x.type='button';x.textContent='✕ Salir de pantalla completa';x.onclick=()=>kFullSet(false);body.appendChild(x)}
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&kFullFs){kFullFs=false;if($('mapView').classList.contains('kFull'))kFullSet(false)}});
  if(typeof closeMap==='function'){const _k=closeMap;closeMap=function(){try{if($('mapView').classList.contains('kFull'))kFullSet(false)}catch(e){}return _k.apply(this,arguments)}}})();

/* ===== hoja: barra de atajos ===== */
const K_SHORT=[['personajes','👥 Personajes'],['la mesa','🎲 Mesa'],['informaci','📋 Básico'],['apariencia','🧑 Aspecto'],['atributos','💪 Atributos'],['habilidades','🎯 Habilidades'],['ataques','⚔️ Ataques'],['acciones','⚡ Acciones'],['recursos','🔋 Recursos'],['conjuros','✨ Conjuros'],['tirada','🎲 Dados'],['notas','📝 Notas'],['inventario','🎒 Inventario'],['respaldo','💾 Respaldo']];
function kShort(s){const k=secKey(s);const m=K_SHORT.find(([p])=>k.startsWith(p));if(m)return m[1];const t=s.querySelector(':scope>h2').textContent.trim();return t.length>14?t.slice(0,13)+'…':t}
let kJumpSig='';
function kJumpBuild(){const L=secCards().filter(s=>s.offsetParent||s.classList.contains('fold'));const sig=L.map(kShort).join('|');if(sig===kJumpSig&&$('kJump'))return;kJumpSig=sig;
  let bar=$('kJump');if(!bar){const first=L[0];if(!first)return;bar=document.createElement('nav');bar.id='kJump';bar.setAttribute('aria-label','Ir a una parte de la hoja');first.parentElement.insertBefore(bar,first);
    bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=(kJump.L||[])[+b.dataset.i];if(!s)return;secFold(s,false);setTimeout(()=>s.scrollIntoView({behavior:'smooth',block:'start'}),40)})}
  kJump.L=L;bar.innerHTML=L.map((s,i)=>`<button type="button" data-i="${i}">${esc(kShort(s))}</button>`).join('');kJumpOn()}
const kJump={L:[]};
function kJumpOn(){const bar=$('kJump');if(!bar||!kJump.L.length)return;let cur=0;kJump.L.forEach((s,i)=>{if(s.getBoundingClientRect().top<90)cur=i});
  bar.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===cur));const b=bar.children[cur];
  if(b&&bar.dataset.cur!==String(cur)){bar.dataset.cur=cur;const l=b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2;try{bar.scrollTo({left:Math.max(0,l),behavior:'smooth'})}catch(e){bar.scrollLeft=l}}}
(function(){let t=0;window.addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;kJumpOn()})},{passive:true});
  setTimeout(kJumpBuild,800);setInterval(kJumpBuild,4000)})();

/* ===== conjuros: personajes sin magia ===== */
const K_MAGSHOW=new Set();
function kNoMagic(){try{if(!S||!S.cls)return false;const C=CLASSES[S.cls];if(!C||C.cast)return false;if(S.castStat)return false;
  if(Object.values(S.slots||{}).some(x=>x&&+x.max>0))return false;if((S.spells||[]).length)return false;
  if(typeof mcList==='function'&&mcList(S).some(m=>CLASSES[m.cls]&&CLASSES[m.cls].cast))return false;return !K_MAGSHOW.has(S.id||S.name||'')}catch(e){return false}}
function kMagSync(){const sl=$('slotList');if(!sl)return;const sec=sl.closest('section');if(!sec)return;let n=sec.querySelector(':scope>.kNoMagNote');
  if(!n){n=document.createElement('div');n.className='kNoMagNote';n.innerHTML='<p class="muted" style="margin:0 0 8px">Este personaje no usa magia, así que achicamos esta parte. Si después aprende algún conjuro (por una raza, un objeto o una dote), la abrís acá.</p><button type="button" class="ghost">✨ Mostrar conjuros igual</button>';
    sec.querySelector(':scope>h2').after(n);n.querySelector('button').onclick=()=>{K_MAGSHOW.add(S.id||S.name||'');kMagSync()}}
  sec.classList.toggle('kNoMag',kNoMagic())}
{const _kbs=buildSpells;buildSpells=function(){const r=_kbs.apply(this,arguments);try{kMagSync()}catch(e){}return r}}
{const _kbl=buildSlots;buildSlots=function(){const r=_kbl.apply(this,arguments);try{kMagSync()}catch(e){}return r}}
setTimeout(()=>{try{kMagSync()}catch(e){}},500);

/* ===== casilleros: tocar la celda también marca ===== */
document.addEventListener('click',e=>{if(e.target.matches('input'))return;const td=e.target.closest('td');if(!td)return;const cb=td.querySelector(':scope>input[data-save],:scope>input[data-prof],:scope>input[data-exp]');
  if(!cb||cb.disabled)return;cb.click()});
setInterval(()=>{document.querySelectorAll('td>input[data-save],td>input[data-prof],td>input[data-exp]').forEach(i=>i.parentElement.classList.add('kTap'))},2000);

/* ===== botón de cuenta: se aclara mientras bajás ===== */
(function(){let t=0;window.addEventListener('scroll',()=>{const a=$('hojaAuth');if(!a)return;a.classList.add('kFade');clearTimeout(t);t=setTimeout(()=>a.classList.remove('kFade'),1200)},{passive:true})})();

/* ===== guía de bienvenida ===== */
const K_GUIDE=[
 ['👋','Bienvenido a Mesa 5e','Tu hoja de personaje de D&D 5e. Todo lo que cambiás se guarda solo, y tu grupo la ve en la mesa y en el mapa.<br><br>Son 6 pasos cortos. Podés volver a verlos cuando quieras en <b>☰ → ❓ Cómo se usa</b>.'],
 ['🔑','Entrá con tu cuenta','Tocá <b>Entrá con Google</b> en el cartel de abajo. Así tus personajes quedan guardados y los ves igual en el celular y en la PC.'],
 ['📜','Armá tu personaje','En <b>Información básica</b> elegí raza, clase y nivel: la hoja calcula sola la competencia, la CA y las salvaciones.<br><br>Con la <b>barrita de arriba</b> saltás directo a Atributos, Ataques, Conjuros o Inventario. Tocá cualquier <b>número en color</b> para tirar el dado.'],
 ['🏰','Entrá a la sala de tu grupo','Abrí <b>☰ → 🏰 Salas y voz → 🔑 Entrar con código</b> y poné el código que te pasó el master.<br><br>Desde ahí también se habla por voz con el grupo.'],
 ['🗺️','Movete por el mapa','Abrí <b>☰ → 🗺️ Mapa</b>. Tocá tu personaje en la lista de la izquierda y después el lugar del mapa donde va. Para moverlo, arrastralo.<br><br>Con <b>dos dedos</b> (o la ruedita del mouse) agrandás y achicás; en la PC lo movés arrastrando con el mouse. <b>◀</b> esconde la lista y <b>⛶</b> pone el mapa en pantalla completa.'],
 ['🎲','Atacá y tirá dados','En el mapa, <b>🎲</b> te deja elegir el dado y a quién se lo tirás. Tus ataques y conjuros salen con efectos sobre la ficha del enemigo, y en <b>💬</b> ves todas las tiradas y el chat.<br><br>¿Sos el master? En <b>🛠️ Herramientas</b> tenés monstruos, fichas, iniciativa, paredes y niebla.<br><br>¡A jugar!']];
(function(){const css=document.createElement('style');css.textContent=`
#kGuide{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.55);display:grid;place-items:center;padding:16px}
#kGuide[hidden]{display:none}
#kGuide .kgC{width:min(420px,100%);background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:18px;padding:22px 20px 16px;box-shadow:0 12px 50px rgba(0,0,0,.5);animation:kgIn .2s ease-out}
@keyframes kgIn{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}
#kGuide .kgE{font-size:44px;line-height:1;text-align:center}
#kGuide h3{margin:10px 0 8px;text-align:center;color:var(--acc);font-size:1.15em}
#kGuide .kgT{font-size:.95em;line-height:1.45;min-height:7.5em}
#kGuide .kgD{display:flex;justify-content:center;gap:6px;margin:14px 0 12px}
#kGuide .kgD i{width:8px;height:8px;border-radius:50%;background:var(--line)}#kGuide .kgD i.on{background:var(--acc);width:20px;border-radius:4px}
#kGuide .kgB{display:flex;gap:8px;align-items:center}
#kGuide .kgB button{padding:9px 14px;border-radius:10px;border:1px solid var(--line);background:var(--chip);color:inherit;font:inherit;cursor:pointer}
#kGuide .kgB .kgN{margin-left:auto;background:var(--acc);border-color:var(--acc);color:#fff;font-weight:700}
#kGuide .kgB .kgS{border:none;background:none;color:var(--mut);padding:9px 4px}`;(document.body||document.head).appendChild(css)})();
function kGuideOpen(){let g=$('kGuide');if(!g){g=document.createElement('div');g.id='kGuide';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');document.body.appendChild(g);
    g.addEventListener('click',e=>{if(e.target===g)return kGuideClose();const b=e.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k;
      if(k==='s')return kGuideClose();if(k==='p')g._i=Math.max(0,g._i-1);if(k==='n'){if(g._i>=K_GUIDE.length-1)return kGuideClose();g._i++}kGuideDraw()})}
  g._i=0;g.hidden=false;kGuideDraw()}
function kGuideDraw(){const g=$('kGuide');const i=g._i,[e,t,x]=K_GUIDE[i],last=i===K_GUIDE.length-1;
  g.innerHTML=`<div class="kgC"><div class="kgE">${e}</div><h3>${t}</h3><div class="kgT">${x}</div><div class="kgD">${K_GUIDE.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>
   <div class="kgB">${last?'':'<button type="button" class="kgS" data-k="s">Saltar</button>'}${i?'<button type="button" data-k="p">← Atrás</button>':''}<button type="button" class="kgN" data-k="n">${last?'¡Listo!':'Siguiente →'}</button></div></div>`;
  const n=g.querySelector('.kgN');if(n)try{n.focus({preventScroll:true})}catch(e){}}
function kGuideClose(){const g=$('kGuide');if(g)g.hidden=true;try{localStorage.setItem('kGuide1','1')}catch(e){}}
document.addEventListener('keydown',e=>{const g=$('kGuide');if(g&&!g.hidden&&e.key==='Escape')kGuideClose()});
(function(){const pr=[...document.querySelectorAll('#drawer .dpanel button')].find(b=>b.textContent.includes('Privacidad'));
  if(pr&&!$('kGuideBtn')){const b=document.createElement('button');b.type='button';b.id='kGuideBtn';b.textContent='❓ Cómo se usa';b.onclick=()=>{openDrawer(false);kGuideOpen()};pr.before(b)}
  let seen=false;try{seen=localStorage.getItem('kGuide1')==='1'}catch(e){}
  if(!seen&&!navigator.webdriver)setTimeout(()=>{try{if(!localStorage.getItem('kGuide1'))kGuideOpen()}catch(e){kGuideOpen()}},1200)})();

/* ===== mapa: zoom con la ruedita y con dos dedos ===== */
const K_ZMIN=.4,K_ZMAX=10;
function kZoomAt(z,cx,cy,fx,fy){const sc=$('mapScroll'),st=$('mapStage');if(!sc||!st)return;MAP.zoom=Math.max(K_ZMIN,Math.min(K_ZMAX,z));renderStage();
  const r=st.getBoundingClientRect();if(!r.width)return;sc.scrollLeft+=r.left+fx*r.width-cx;sc.scrollTop+=r.top+fy*r.height-cy}
function kFrac(cx,cy){const r=$('mapStage').getBoundingClientRect();return{fx:r.width?(cx-r.left)/r.width:.5,fy:r.height?(cy-r.top)/r.height:.5}}
function kZoomBusy(){const st=$('mapStage');return !st||st.style.display==='none'||st.classList.contains('wallEdit')||st.classList.contains('reFogEd')}
(function(){const sc=$('mapScroll');if(!sc)return;sc.style.touchAction='pan-x pan-y';
  /* ruedita del mouse (y pellizco del touchpad) */
  sc.addEventListener('wheel',e=>{if(kZoomBusy()||!e.deltaY)return;
    e.preventDefault();const f=kFrac(e.clientX,e.clientY);const k=e.ctrlKey?Math.exp(-e.deltaY*.01):(e.deltaY<0?1.15:1/1.15);kZoomAt(MAP.zoom*k,e.clientX,e.clientY,f.fx,f.fy)},{passive:false});
  /* dos dedos en el celular: agrandar, achicar y mover */
  let P=null,raf=0,last=null;
  const mid=t=>({x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1});
  sc.addEventListener('touchstart',e=>{if(e.touches.length!==2||kZoomBusy())return;const m=mid(e.touches);const f=kFrac(m.x,m.y);P={d:m.d,z:MAP.zoom,fx:f.fx,fy:f.fy};MAP.pinch=true;
    try{if(MAP.drag){MAP.drag=null;renderTokens()}}catch(x){}},{passive:true});
  sc.addEventListener('touchmove',e=>{if(!P||e.touches.length<2)return;e.preventDefault();last=mid(e.touches);
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(P&&last)kZoomAt(P.z*last.d/P.d,last.x,last.y,P.fx,P.fy)})},{passive:false});
  const end=e=>{if(P&&e.touches.length<2){P=null;last=null;setTimeout(()=>{MAP.pinch=false},120)}};
  sc.addEventListener('touchend',end,{passive:true});sc.addEventListener('touchcancel',end,{passive:true});
  /* los botones − y + agrandan desde el centro de lo que estás viendo */
  const btn=(id,k)=>{const b=$(id);if(!b)return;b.onclick=()=>{const r=sc.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const f=kFrac(cx,cy);kZoomAt(MAP.zoom*k,cx,cy,f.fx,f.fy)}};
  btn('mapZoomIn',1.25);btn('mapZoomOut',1/1.25)})();

/* ===== mapa en la PC: arrastrar con el mouse para moverlo (la ruedita queda para el zoom) ===== */
(function(){const sc=$('mapScroll');if(!sc)return;let D=null,noClick=0;
  sc.addEventListener('mousedown',e=>{if(e.button===1)e.preventDefault()});
  sc.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||(e.button!==0&&e.button!==1)||kZoomBusy())return;const tg=e.target;
    if(tg.closest('[data-tk],.tok,button,input,select,textarea,a,.lkD,#mapMini,#kSideT,#kFullX'))return;if(!(tg===sc||tg.closest('#mapStage')))return;
    const pad=$('xPad');if(pad&&!pad.hidden&&pad.dataset.m)return;try{if(VIS.edit||XS.dtEdit||(typeof RE!=='undefined'&&RE.fog.edit)||MAP.arm)return}catch(x){}
    D={x:e.clientX,y:e.clientY,sl:sc.scrollLeft,st:sc.scrollTop,mv:false,id:e.pointerId}},true);
  window.addEventListener('pointermove',e=>{if(!D||e.pointerId!==D.id)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.mv&&Math.hypot(dx,dy)<6)return;
    D.mv=true;sc.scrollLeft=D.sl-dx;sc.scrollTop=D.st-dy;sc.style.cursor='grabbing'});
  const up=()=>{if(!D)return;if(D.mv)noClick=Date.now();D=null;sc.style.cursor=''};window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  sc.addEventListener('click',e=>{if(Date.now()-noClick<350){e.stopPropagation();e.preventDefault()}},true)})();

/* ===== dados a mano: la pestaña de habilidades se ve entera ===== */
try{XDK[4][2]='Habilidad';XDK[4][3]='Prueba de habilidad: tirás 1d20 + tu bono en esa habilidad (Persuasión, Historia, Intimidación…) o característica. Si iguala o supera la CD que pide el master, lo lográs.'}catch(e){}
(function(){const css=document.createElement('style');css.textContent=`
.xdq .kSkG{display:flex;flex-wrap:wrap;gap:6px;max-height:210px;overflow-y:auto;padding:2px 0}
.xdq .kSkG button{flex:0 0 auto}
.xdq .kSkT{flex:0 0 100%;margin:6px 0 4px;font-weight:700;font-size:.8em;color:var(--mut)}`;(document.body||document.head).appendChild(css)})();
{const _kxd=xDRender;xDRender=function(){const r=_kxd.apply(this,arguments);try{if(XD.k==='chk'){const q=document.querySelector('.xdq');const row=q&&q.querySelector(':scope>div');
  if(row&&!row.classList.contains('kSkG')){const sk=[...row.querySelectorAll('[data-xq^="k"]')],ab=[...row.querySelectorAll('[data-xq^="c"]')];
    row.classList.add('kSkG');row.innerHTML='';const t1=document.createElement('span');t1.className='kSkT';t1.textContent='Habilidades';const t2=t1.cloneNode();t2.textContent='Características';
    row.append(t1,...sk,t2,...ab);const n=document.getElementById('xdN');if(n)n.placeholder='Ej: Persuasión'}}}catch(e){}return r}}

/* ===== bichos del master: salvaciones, habilidades e iniciativa para tirar ===== */
const K_AIX={str:0,dex:1,con:2,int:3,wis:4,cha:5};
{const _kmh=monHtml;monHtml=function(m,fid){let h=_kmh.apply(this,arguments);try{
  const md=k=>Math.floor(((m.ab||[])[k]-10)/2)||0;const sk=m.sk||{};
  const x=`<div class="msH">🛡️ Salvaciones</div><div class="msChips">${ATTRS.map(([id,n],k)=>`<button type="button" data-mk="sv" data-k="${k}">${n.slice(0,3)} ${sg(kSvB(m,fid,id,md(k)))}${kBfS(fid,'sv')}</button>`).join('')}<button type="button" data-mk="ini">⚡ Iniciativa ${sg(md(1))}${kBfS(fid,'ini')}</button></div>
   <div class="msH">🎯 Habilidades</div><div class="msChips">${SKILLS.map(s=>{const b=(sk[s[0]]!=null?+sk[s[0]]:md(K_AIX[s[2]]));return`<button type="button" data-mk="sk" data-s="${s[0]}">${esc(s[1])} ${sg(b)}${kBfS(fid,'chk')}</button>`}).join('')}</div>`;
  const i=h.indexOf('<div class="msH">⚔️ Acciones');h=i>=0?h.slice(0,i)+x+h.slice(i):h.replace('<div class="msRoll"',x+'<div class="msRoll"')}catch(e){}return h}}
{const _kbm=bindMon;bindMon=function(box,m,fid){const r0=_kbm.apply(this,arguments);try{box.querySelectorAll('[data-mk]').forEach(b=>b.onclick=()=>{const a=b.dataset.mk;
  const md=k=>Math.floor(((m.ab||[])[k]-10)/2)||0;const name=(fid&&MAP.fichas[fid]&&MAP.fichas[fid].name)||m.n;let lab,bn;
  if(a==='sv'){const k=+b.dataset.k;bn=kSvB(m,fid,ATTRS[k][0],md(k));lab='Salvación de '+ATTRS[k][1]}
  else if(a==='ini'){bn=md(1);lab='Iniciativa'}
  else{const s=SKILLS.find(x=>x[0]===b.dataset.s);if(!s)return;const sk=m.sk||{};bn=sk[s[0]]!=null?+sk[s[0]]:md(K_AIX[s[2]]);lab=s[1]}
  const bo=kFbf(fid,a==='sv'?'sv':a==='ini'?'ini':'chk');const n=r(20);const dt=`[${n}] ${sg(bn)}${bo?' '+sg(bo)+' bono':''}`;bn+=bo;const out=box.querySelector('#moRoll');
  if(out)out.innerHTML=`🎲 ${esc(lab)}: <b style="color:${n===20?'var(--good)':n===1?'var(--bad)':'inherit'}">${n+bn}</b> <small>${esc(dt)}</small>`;
  try{postRoll({k:a==='ini'?'ini':'roll',l:lab,t:n+bn,d:dt,g:[],dice:[[20,n]],c:name})}catch(x){}
  if(a==='ini')try{if(typeof setFicha==='function'&&fid)setFicha(fid,{ini:n+bn})}catch(x){}})}catch(e){}return r0}}

/* ===== armas del inventario → ataques (para poder pegar desde el mapa) ===== */
const K_WPN=[['daga','1d4','f'],['clava','1d4',''],['garrote grande','1d8',''],['garrote','1d4',''],['baston','1d6',''],['hacha de mano','1d6',''],['jabalina','1d6',''],['martillo ligero','1d4',''],['maza','1d6',''],['hoz','1d4',''],['lanza de caballeria','1d12',''],['lanza','1d6',''],
 ['ballesta ligera','1d8','r'],['ballesta de mano','1d6','r'],['ballesta pesada','1d10','r'],['ballesta','1d8','r'],['dardo','1d4','r'],['arco corto','1d6','r'],['arco largo','1d8','r'],['arco','1d6','r'],['honda','1d4','r'],['cerbatana','1','r'],
 ['hacha de batalla','1d8',''],['gran hacha','1d12',''],['mangual','1d8',''],['guja','1d10',''],['gran espada','2d6',''],['mandoble','2d6',''],['alabarda','1d10',''],['espada larga','1d8',''],['mazo','2d6',''],['lucero del alba','1d8',''],['pica','1d10',''],
 ['estoque','1d8','f'],['cimitarra','1d6','f'],['espada corta','1d6','f'],['tridente','1d6',''],['pico de guerra','1d8',''],['martillo de guerra','1d8',''],['latigo','1d4','f']];
const kNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
function kWpnOf(name){let n=kNorm(name).replace(/\s*\(.*?\)\s*/g,' ').replace(/\s*[+]\s*\d+\s*$/,'').trim();if(!n)return null;
  const hit=w=>n===w[0]||n.startsWith(w[0]+' ')||(n.endsWith('s')&&n.slice(0,-1)===w[0])||(n.endsWith('es')&&n.slice(0,-2)===w[0]);return K_WPN.find(hit)||null}
function kAutoAtk(){try{if(VIEW||!S||!Array.isArray(S.inv))return false;S.attacks=S.attacks||[];S.atkNo=S.atkNo||[];let ch=false;
  const has=nm=>S.attacks.some(a=>{const an=kNorm(a.name).replace(/\s*[+]\s*\d+\s*$/,'');return an===nm||an.startsWith(nm+' ')||nm.startsWith(an+' ')||(kWpnOf(a.name)||[])[0]===nm});
  const add=(name,dmg,fl,magic,why)=>{const key=kNorm(name);if(S.atkNo.includes(key)||has(key))return;const st=fl==='r'?'dex':fl==='f'?(mod('dex')>=mod('str')?'dex':'str'):'str';
    S.attacks.push({name,stat:st,magic:magic||0,dmg,extra:'',extraTxt:why||'',auto:1});ch=true};
  S.inv.forEach(it=>{if(!it||!it.name)return;const w=kWpnOf(it.name);if(!w)return;const mg=(String(it.name).match(/[+]\s*(\d+)\s*$/)||[])[1];
    const nice=String(it.name).replace(/\s*[+]\s*\d+\s*$/,'').trim();add(nice.charAt(0).toUpperCase()+nice.slice(1),w[1],w[2],+mg||0,'')});
  const sub=kNorm(S.sub||'');const lv=+S.level||1;
  if(kNorm(S.cls)==='picaro'&&/soulknife|filo del alma/.test(sub)&&lv>=3){
    add('Cuchilla psíquica','1d6','f',0,'Daño psíquico. Arrojadiza 60 pies; desaparece al golpear.');add('Segunda cuchilla psíquica','1d4','f',0,'Acción adicional, después de atacar con la primera. Daño psíquico.')}
  return ch}catch(e){return false}}
function kAutoAtkRun(){if(kAutoAtk()){try{buildAtks();recalc()}catch(e){}try{save()}catch(e){}}}
{const _kba=buildAll;buildAll=function(){const r=_kba.apply(this,arguments);setTimeout(kAutoAtkRun,50);return r}}
(function(){let t=0;document.addEventListener('input',e=>{if(!e.target.closest('#invList'))return;clearTimeout(t);t=setTimeout(kAutoAtkRun,2500)},true);
  document.addEventListener('click',e=>{if(e.target.closest('#addInv,[data-invdel]'))setTimeout(kAutoAtkRun,300);
    const d=e.target.closest('#atkList [data-del]');if(d&&!VIEW){const a=(S.attacks||[])[+d.dataset.del];if(a&&a.auto){S.atkNo=S.atkNo||[];const k=kNorm(String(a.name).replace(/\s*[+]\s*\d+\s*$/,''));if(!S.atkNo.includes(k))S.atkNo.push(k)}}},true);
  setTimeout(kAutoAtkRun,1500)})();

/* ===== daño sin objetivo: va al último al que le tiraste el ataque ===== */
const K_LASTG={};
{const _kpr=postRoll;postRoll=function(o){try{if(o&&MESA.db){const who=String(o.c||(!VIEW&&S&&S.name)||'');const g=Array.isArray(o.g)?o.g:[];
  if(o.k==='atk'&&g.length)K_LASTG[who]={g:g.slice(),at:Date.now()};
  else if(o.k==='dmg'&&!g.length){const L=K_LASTG[who];if(L&&Date.now()-L.at<180000){o.g=L.g.slice();try{toast('🎯 Daño a '+tgNames(o.g)+' (el de tu último ataque)')}catch(e){}}
    else setTimeout(()=>{try{toast('⚠️ Ese daño no tiene a quién: no se descontó vida. La próxima elegí 🎯 a quién le pegás.')}catch(e){}},400)}}}catch(e){}return _kpr.apply(this,arguments)}}

/* ---- el master edita los ataques de los bichos ---- */
function kAtOv(m,fid){try{const f=fid&&MAP.fichas[fid];if(f&&f.atj){const at=JSON.parse(f.atj);if(Array.isArray(at))return Object.assign({},m,{at})}}catch(e){}return m}
function kCanEdAt(m,fid){return fid?!!(MESA.db&&mapBoss()):!!(m&&m.cu)}
function kXtraTxt(s){return monExtras(s).x.map(e=>e.f+(e.ty?' '+e.ty:'')).join(' + ')}
function kXtraParse(s){return[...String(s||'').matchAll(/(\d+d\d+(?:\s*[+-]\s*\d+(?!\s*d))?)\s*([a-záéíóúñ]+)?/gi)].map(x=>'+'+x[1].replace(/\s+/g,'')+(x[2]?' '+(rxDtEs(x[2])||x[2].toLowerCase()):'')).join(' ')}
const KSV_ES={str:'Fue',dex:'Des',con:'Con',int:'Int',wis:'Sab',cha:'Car'};
function kAtRow(a,i){a=a||['',null,'','',''];const X=monExtras(a[4]);const sm=a[1]==null?String(X.rest||'').match(/CD\s*(\d*)\s*(fue|des|con|int|sab|car|str|dex|wis|cha)[a-záéíóúñ]*\s*(mitad|nada)?\s*;?/i):null;
  const SVm=sm?{dc:sm[1],ab:({fue:'str',str:'str',des:'dex',dex:'dex',con:'con',int:'int',sab:'wis',wis:'wis',car:'cha',cha:'cha'})[sm[2].toLowerCase()],half:!/nada/i.test(sm[3]||'')}:null;const restTxt=sm?String(X.rest).replace(sm[0],'').trim().replace(/^;\s*/,''):X.rest;const op=v=>`<option value="">—</option>`+RX_DT.map(x=>`<option value="${x}"${v===x?' selected':''}>${RX_DTEM[x]||''} ${x}</option>`).join('');
  return `<div class="kAtE" data-i="${i}"><div class="kAtR"><input data-f="n" placeholder="Nombre (ej: Mordisco)" value="${esc(a[0]||'')}" maxlength="40"><button type="button" class="kAtDel" title="Sacar este ataque">🗑️</button></div>
  <div class="kAtR"><label>Al ataque<input data-f="b" type="number" placeholder="+0" value="${a[1]==null?'':a[1]}"></label><label>Daño<input data-f="d" placeholder="2d6+3" value="${esc(a[2]||'')}"></label><label>Tipo<select data-f="t">${op(a[3]||'')}</select></label></div>
  <div class="kAtR"><label style="flex:1">Daño extra <small>(ej: 2d10 relámpago)</small><input data-f="x" placeholder="nada" value="${esc(kXtraTxt(a[4]))}"></label></div>
  <div class="kAtR kAtSv"><label style="flex:2;flex-direction:row;align-items:center;gap:6px"><input type="checkbox" data-f="sv" ${SVm?'checked':''}> 🛡️ Los objetivos pueden tirar salvación <small>(en vez de tirar para pegar)</small></label><label>Salvación<select data-f="sa">${Object.entries(KSV_ES).map(([k,n])=>`<option value="${k}"${SVm&&SVm.ab===k||!SVm&&k==='dex'?' selected':''}>${n}</option>`).join('')}</select></label><label>CD<input data-f="sd" type="number" min="1" max="40" placeholder="auto" value="${SVm&&SVm.dc?SVm.dc:''}"></label><label>Si la supera<select data-f="sh"><option value="1"${SVm&&!SVm.half?'':' selected'}>Mitad</option><option value="0"${SVm&&!SVm.half?' selected':''}>Nada</option></select></label></div>
  <div class="kAtR"><label style="flex:1">Nota<input data-f="o" placeholder="alcance, etc." value="${esc(restTxt)}" maxlength="80"></label></div></div>`}
function kAtEdit(m,fid){const mm=kAtOv(m,fid);const f=fid?MAP.fichas[fid]:null;
  const same=fid?Object.entries(MAP.fichas).filter(([id,x])=>id!==fid&&x&&x.mon===f.mon).map(([id])=>id):[];
  const b=xModal('✏️ Ataques de '+esc((f&&f.name)||m.n),`<p class="muted" style="margin:0 0 6px;font-size:.88em">Cambiá, agregá o sacá ataques y daños. Si dejás "Al ataque" vacío, no tira para pegar (sirve para alientos o efectos con salvación).</p>
    <div id="kAtL">${mm.at.map((a,i)=>kAtRow(a,i)).join('')}</div><button type="button" class="ghost" id="kAtAdd" style="width:100%;margin:6px 0">➕ Agregar ataque</button>
    ${same.length?`<label class="kAtChk"><input type="checkbox" id="kAtAll" checked> Cambiar también los otros ${same.length} «${esc(m.n)}» del mapa</label>`:''}
    ${fid&&m.cu?`<label class="kAtChk"><input type="checkbox" id="kAtMine"> Guardarlo también en ⭐ Mis monstruos</label>`:''}
    <div style="display:flex;gap:6px;margin-top:8px">${f&&f.atj?'<button type="button" class="ghost" id="kAtRst">↩️ Volver al original</button>':''}<button type="button" class="go" id="kAtOk" style="flex:1">💾 Guardar</button></div>`);
  const L=b.querySelector('#kAtL');const bindDel=()=>L.querySelectorAll('.kAtDel').forEach(x=>x.onclick=()=>x.closest('.kAtE').remove());bindDel();
  b.querySelector('#kAtAdd').onclick=()=>{L.insertAdjacentHTML('beforeend',kAtRow(null,L.children.length));bindDel();const n=L.lastElementChild.querySelector('[data-f="n"]');n.focus()};
  const reopen=()=>{xClose();if(fid)openMiniF(fid);else{const n=monById(m.i);if(n)rxMonShow(n)}};
  const rs=b.querySelector('#kAtRst');if(rs)rs.onclick=()=>{const all=b.querySelector('#kAtAll');[fid].concat(all&&all.checked?same:[]).forEach(id=>setFicha(id,{atj:''}));toast('↩️ Ataques originales');reopen()};
  b.querySelector('#kAtOk').onclick=()=>{const at=[];L.querySelectorAll('.kAtE').forEach(r=>{const g=k=>(r.querySelector(`[data-f="${k}"]`)||{}).value||'';const n=g('n').trim();if(!n)return;
      const svOn=!!(r.querySelector('[data-f="sv"]')||{}).checked;const bs=svOn?'':g('b').trim();const d=g('d').replace(/\s+/g,'');const svTxt=svOn?('CD '+(g('sd')||'')+' '+KSV_ES[g('sa')||'dex']+' '+(g('sh')==='0'?'nada':'mitad')).replace(/\s+/g,' '):'';const note=[kXtraParse(g('x')),svTxt,g('o').trim()].filter(Boolean).join('; ');
      at.push([n.slice(0,40),bs===''?null:(+bs.replace('+','')||0),d,g('t'),note.slice(0,120)])});
    const bad=at.find(a=>a[2]&&!/^\d*d\d+([+-]\d+)?([+-]\d*d\d+([+-]\d+)?)*$|^\d+$/i.test(a[2]));if(bad)return toast('⚠️ Revisá el daño de «'+bad[0]+'» (ej: 2d6+3)');
    if(fid){const all=b.querySelector('#kAtAll');const js=JSON.stringify(at);[fid].concat(all&&all.checked?same:[]).forEach(id=>setFicha(id,{atj:js}));
      const mine=b.querySelector('#kAtMine');if(mine&&mine.checked){const id=String(m.i).slice(3);rxMonReg(id,Object.assign({},RX_MC[id]||m,{at}));rxMonSave(id)}}
    else{const id=String(m.i).slice(3);rxMonReg(id,Object.assign({},RX_MC[id]||m,{at}));rxMonSave(id);try{renderMonList()}catch(e){}}
    toast('💾 Ataques guardados');reopen()}}
{const _kmh2=monHtml;monHtml=function(m,fid){m=kAtOv(m,fid);let h=_kmh2.call(this,m,fid);try{if(kCanEdAt(m,fid)){const btn=`<button type="button" class="kAtEdB" data-mk2="ated">✏️ Editar</button>`;
    const i=h.indexOf('<div class="msH">⚔️ Acciones');
    if(i>=0){const j=h.indexOf('</div>',i);h=h.slice(0,j)+btn+h.slice(j)}
    else{const k=h.indexOf('<div class="msRoll"');const s=`<div class="msH">⚔️ Acciones ${btn}</div>`;h=k>=0?h.slice(0,k)+s+h.slice(k):h+s}}}catch(e){}return h};
  const _kbm2=bindMon;bindMon=function(box,m,fid){m=kAtOv(m,fid);const r0=_kbm2.call(this,box,m,fid);try{const e=box.querySelector('[data-mk2="ated"]');if(e)e.onclick=ev=>{ev.stopPropagation();kAtEdit(monById(m.i)||m,fid)}}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.kAtEdB{float:right;font-size:.8em;padding:2px 8px;margin-left:6px}
.kAtE{border:1px solid var(--line,#444);border-radius:10px;padding:6px;margin:6px 0;display:flex;flex-direction:column;gap:4px}
.kAtR{display:flex;gap:6px;align-items:flex-end}.kAtR label{display:flex;flex-direction:column;font-size:.78em;min-width:0;flex:1}.kAtR input,.kAtR select{width:100%;min-width:0}
.kAtR>input{flex:1}.kAtDel{flex:0 0 auto;padding:4px 8px}.kAtChk{display:flex;gap:6px;align-items:center;font-size:.9em;margin:4px 0}`;(document.body||document.head).appendChild(st)})();

/* ---- chat/tiradas: se arrastra a donde quieras ---- */
const K_RL={p:(()=>{try{return JSON.parse(localStorage.getItem('rlPos')||'null')}catch(e){return null}})()};
function kRlApply(){const box=$('rollLog');if(!box||box.hidden)return;const P=box.offsetParent;if(!P)return;
  if(!K_RL.p){box.style.left=box.style.top=box.style.right=box.style.bottom=box.style.width='';box.classList.remove('kMoved');return}
  const pw=P.clientWidth,ph=P.clientHeight;if(K_RL.p.w)box.style.width=Math.min(K_RL.p.w,pw-8)+'px';box.style.right='auto';box.style.bottom='auto';box.classList.add('kMoved');
  const w=box.offsetWidth,h=box.offsetHeight;const x=Math.max(4,Math.min(pw-w-4,K_RL.p.x*pw)),y=Math.max(4,Math.min(ph-h-4,K_RL.p.y*ph));box.style.left=x+'px';box.style.top=y+'px'}
{const _krl=renderLog;renderLog=function(){const r=_krl.apply(this,arguments);try{kRlApply();kRlGrip()}catch(e){}return r}}
function kRlGrip(){const box=$('rollLog');const hd=box&&box.querySelector('.rlHead');if(!hd||hd.dataset.kdrag)return;hd.dataset.kdrag=1;
  hd.insertAdjacentHTML('afterbegin','<b class="kGrip" title="Arrastrá para mover · doble toque para volver a su lugar">⠿</b>');
  let st=null,moved=false;
  hd.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(e.pointerType==='mouse'&&e.button!==0)return;const P=box.offsetParent;if(!P)return;
    const br=box.getBoundingClientRect(),pr=P.getBoundingClientRect();st={sx:e.clientX,sy:e.clientY,x:br.left-pr.left,y:br.top-pr.top,w:br.width,pw:P.clientWidth,ph:P.clientHeight,id:e.pointerId};moved=false});
  addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.sx,dy=e.clientY-st.sy;if(!moved&&Math.hypot(dx,dy)<6)return;
    if(!moved){moved=true;try{hd.setPointerCapture(st.id)}catch(x){}box.classList.add('kDrag')}if(e.cancelable)e.preventDefault();
    K_RL.p={x:(st.x+dx)/st.pw,y:(st.y+dy)/st.ph,w:Math.round(st.w)};kRlApply()});
  const end=e=>{if(!st)return;st=null;box.classList.remove('kDrag');if(moved){try{localStorage.setItem('rlPos',JSON.stringify(K_RL.p))}catch(x){}}};
  addEventListener('pointerup',end);addEventListener('pointercancel',end);
  hd.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
  hd.addEventListener('dblclick',e=>{if(e.target.closest('button'))return;K_RL.p=null;try{localStorage.removeItem('rlPos')}catch(x){}kRlApply();toast('💬 Chat de vuelta a su lugar')})}
addEventListener('resize',()=>{try{kRlApply()}catch(e){}});
(function(){const st=document.createElement('style');st.textContent=`#rollLog .rlHead{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}#rollLog.kDrag{opacity:.9;box-shadow:0 10px 30px rgba(0,0,0,.55)}#rollLog.kDrag .rlHead{cursor:grabbing}
#rollLog .kGrip{flex:0 0 auto;opacity:.55;margin-right:6px;font-size:1.05em;letter-spacing:-1px}#rollLog.kMoved{max-height:60%;z-index:6}`;(document.body||document.head).appendChild(st)})();

/* ---- bonos en juego (bufos): suman a las tiradas sin tocar la hoja ---- */
const K_BF=[['ac','🛡️','CA'],['atk','🎯','Ataque'],['dmg','💥','Daño'],['sv','🧱','Salvaciones'],['chk','🎲','Pruebas y habilidades'],['ini','⚡','Iniciativa'],['spd','👟','Velocidad']];
function kBfAny(c){const b=c&&c.bf;return!!(b&&K_BF.some(([k])=>+b[k]))}
function kBfChips(c){const b=(c&&c.bf)||{};return K_BF.filter(([k])=>+b[k]).map(([k,em,l])=>`<span class="kBfC">${em} ${l} ${sg(+b[k])}</span>`).join('')+(b.n&&kBfAny(c)?`<span class="kBfN">${esc(b.n)}</span>`:'')}
function kBfOwn(e){return e&&e.mine?DB.chars.find(x=>x.id===e.char.id):null}
function kBfSet(own,bf){if(!own)return;if(bf&&K_BF.some(([k])=>+bf[k]))own.bf=bf;else delete own.bf;save();try{if(!VIEW&&S&&S.id===own.id){if(S!==own)S.bf=own.bf;buildAll()}}catch(e){}kBfBar()}
function kBfEdit(e){const own=kBfOwn(e);const relay=!own&&mapBoss();if(!own&&!relay)return;const b=(own||e.char).bf||{};
  const x=xModal('✨ Bonos en juego',`${relay?`<p style="margin:0 0 6px;font-size:.88em"><b>🎭 Master:</b> le cambiás los bonos a <b>${esc(e.char.name||'')}</b>. Le llegan cuando tenga la app abierta.</p>`:''}<p class="muted" style="margin:0 0 8px;font-size:.88em">Para bufos que te tiran en la partida (ej: un compañero te da +2 de CA). Se suman a tus tiradas y a tu CA en el mapa, pero <b>no cambian tu hoja</b>: cuando termina el efecto, tocá "Quitar todos". Usá números negativos para penalizaciones.</p>
    <div class="kBfG">${K_BF.map(([k,em,l])=>`<label>${em} ${l}<div class="kBfIn"><button type="button" data-d="-1">−</button><input type="number" data-k="${k}" value="${+b[k]||0}"><button type="button" data-d="1">+</button></div></label>`).join('')}</div>
    <label style="display:block;margin-top:8px;font-size:.85em">¿De dónde viene? <small>(opcional)</small><input id="kBfN" maxlength="60" placeholder="Ej: Bendición del clérigo, Escudo de la fe" value="${esc(b.n||'')}" style="width:100%"></label>
    <div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="ghost" id="kBfClr">🧹 Quitar todos</button><button type="button" class="go" id="kBfOk" style="flex:1">💾 Aplicar</button></div>`);
  x.querySelectorAll('.kBfIn button').forEach(bt=>bt.onclick=()=>{const i=bt.parentNode.querySelector('input');i.value=(+i.value||0)+(+bt.dataset.d)});
  const back=()=>{xClose();try{openMini(e.key,e.char.id)}catch(er){}};
  const setB=nb=>{if(own)kBfSet(own,nb);else kBfRelay(e,nb)};
  x.querySelector('#kBfClr').onclick=()=>{setB(null);toast('🧹 Bonos quitados');back()};
  x.querySelector('#kBfOk').onclick=()=>{const nb={};x.querySelectorAll('input[data-k]').forEach(i=>{const v=Math.round(+i.value||0);if(v)nb[i.dataset.k]=Math.max(-20,Math.min(20,v))});const n=x.querySelector('#kBfN').value.trim();if(n)nb.n=n.slice(0,60);
    setB(nb);toast(K_BF.some(([k])=>nb[k])?'✨ Bonos aplicados':'Sin bonos');back()}}
{const _kms=miniSheetHtml;miniSheetHtml=function(e){try{const own=kBfOwn(e);if(own&&e.char!==own){if(own.bf)e.char.bf=own.bf;else delete e.char.bf;if(own.saves)e.char.saves=own.saves;if(own.svx)e.char.svx=own.svx;else delete e.char.svx}}catch(er){}let h=_kms.apply(this,arguments);try{const c=e.char;const any=kBfAny(c);if(!e.mine&&!any&&!mapBoss())return h;
    const box=`<div class="kBfBox${any?' on':''}"><div class="msH">✨ Bonos en juego${e.mine||mapBoss()?' <button type="button" class="kAtEdB" data-kbf="ed">✏️ Editar</button>':''}</div>${any?`<div class="msChips">${kBfChips(c)}</div>`:`<div class="muted" style="font-size:.85em">${e.mine?'Ninguno. Si te tiran un bufo, tocá ✏️ y sumalo acá.':'Ninguno. Tocá ✏️ para darle un bufo o una penalización.'}</div>`}</div>`;
    const i=h.indexOf('<div class="msAttrs">');const j=i>=0?h.indexOf('</div>',h.indexOf('</button>',h.lastIndexOf('<button',h.indexOf('</div>',i)))):-1;
    const k=h.indexOf('<div class="msH">');h=k>=0?h.slice(0,k)+box+h.slice(k):h.replace('<div class="msRoll"',box+'<div class="msRoll"')}catch(er){}return h}}
{const _kom=openMini;openMini=function(key,id){const r0=_kom.apply(this,arguments);try{const b=$('mapMini').querySelector('[data-kbf="ed"]');if(b){const e=mapChars().find(x=>x.key===key&&x.char.id===id);b.onclick=ev=>{ev.stopPropagation();kBfEdit(e)}}}catch(er){}return r0}}
function kBfBar(){try{let bar=$('kBfBar');const c=!VIEW&&S;const any=c&&kBfAny(c);if(!any){if(bar)bar.remove();return}
  if(!bar){bar=document.createElement('div');bar.id='kBfBar';const j=$('kJump');const first=(typeof secCards==='function'&&secCards()[0])||null;if(j)j.after(bar);else if(first)first.parentElement.insertBefore(bar,first);else return}
  bar.innerHTML=`<b>✨ Bonos en juego</b>${kBfChips(c)}<button type="button" id="kBfX">🧹 Quitar</button><small>Ya están sumados en las tiradas. Tu hoja base no cambió.</small>`;
  bar.querySelector('#kBfX').onclick=()=>{const own=DB.chars.find(x=>x.id===S.id)||S;kBfSet(own,null);toast('🧹 Bonos quitados')}}catch(e){}}
{const _kba=buildAll;buildAll=function(){const r0=_kba.apply(this,arguments);setTimeout(kBfBar,60);return r0}}
setTimeout(kBfBar,1600);
(function(){const st=document.createElement('style');st.textContent=`.kBfBox{margin:6px 0;padding:4px 8px 6px;border-radius:10px;border:1px dashed var(--line)}.kBfBox.on{border:1px solid var(--good,#3a7);background:color-mix(in srgb,var(--good,#3a7) 12%,transparent)}
.kBfC{font-weight:700}.kBfN{font-style:italic;opacity:.8}.msStats .kBfOn b{color:var(--good,#3a7)}
.kBfG{display:grid;grid-template-columns:1fr 1fr;gap:8px}.kBfG label{font-size:.85em;display:flex;flex-direction:column;gap:3px}.kBfIn{display:flex;gap:4px}.kBfIn input{flex:1;min-width:0;text-align:center}.kBfIn button{flex:0 0 34px;padding:4px 0}
#kBfBar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;padding:8px 10px;border-radius:12px;border:1px solid var(--good,#3a7);background:color-mix(in srgb,var(--good,#3a7) 14%,var(--card))}
#kBfBar span{padding:2px 8px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:.88em}#kBfBar small{flex-basis:100%;color:var(--mut);font-size:.8em}#kBfBar button{margin-left:auto;font-size:.85em;padding:3px 10px}`;(document.body||document.head).appendChild(st)})();

/* ---- niebla: se destapa sola alrededor de los personajes cuando caminan ---- */
const K_FA={T:null,pend:{},lt:0};
function kFogAu(D){return D&&D.au!=null?+D.au:30}
function kFogReveal(D,mv,px,py,ft){const A=D.c/D.r>0?(mv===(MAP.view||'main')?visAspect()||D.c/D.r:D.c/D.r):1;
  let cell=A/30;try{if(mv===(MAP.view||'main'))cell=visCell();else{const m=MAP.metas[mv]||{};const gw=m.grid&&+m.grid.w;cell=A/(gw>0?gw:30)}}catch(e){}
  const R=ft/5*cell;let segs=null;try{if(mv===(MAP.view||'main')&&visWalls().length)segs=visSegs()}catch(e){}
  const ox=px*A,oy=py;const a=D.b.split('');let ch=false;
  const i0=Math.max(0,Math.floor((ox-R)/A*D.c)),i1=Math.min(D.c-1,Math.floor((ox+R)/A*D.c)),j0=Math.max(0,Math.floor((oy-R)*D.r)),j1=Math.min(D.r-1,Math.floor((oy+R)*D.r));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*D.c+i;if(a[k]!=='1')continue;
    /* cerca de la celda: el punto más cercano al personaje */
    const cx=Math.max(i/D.c*A,Math.min((i+1)/D.c*A,ox)),cy=Math.max(j/D.r,Math.min((j+1)/D.r,oy));if(Math.hypot(cx-ox,cy-oy)>R)continue;
    if(segs){const tx=(i+.5)/D.c*A,ty=(j+.5)/D.r;if(!visSees({x:ox,y:oy,r:0},tx,ty,segs)&&!visSees({x:ox,y:oy,r:0},cx+(tx-cx)*.2,cy+(ty-cy)*.2,segs))continue}
    a[k]='0';ch=true}
  if(ch)D.b=a.join('');return ch}
function kFogAuto(){try{if(!MESA.db)return;const boss=mapBoss();const touched=new Set();
  mapChars().forEach(e=>{if(!boss&&!e.mine)return;const p=posOf(e.key,e.char.id);if(!p||typeof p.x!=='number')return;const mv=mOf(p)||'main';const k='_mf_'+mv;const D=MAP.metas[k];
    if(!D||!D.on||!(+D.c>0)||!(+D.r>0)||typeof D.b!=='string')return;const ft=kFogAu(D);if(!(ft>0))return;
    if(kFogReveal(D,mv,p.x,p.y,ft)){MAP.metas[k]=D;touched.add(k)}});
  if(!touched.size)return;try{reFogDraw()}catch(e){}
  if(boss){touched.forEach(k=>K_FA.pend[k]=1);clearTimeout(K_FA.T);K_FA.T=setTimeout(()=>{const ks=Object.keys(K_FA.pend);K_FA.pend={};ks.forEach(k=>{const D=MAP.metas[k];if(D)MESA.db.doc('mapameta/'+k).set(D).catch(()=>{})})},700)}}catch(e){}}
{const _kfrt=renderTokens;renderTokens=function(){const r0=_kfrt.apply(this,arguments);if(!(typeof RE!=='undefined'&&RE.fog.edit)){const n=Date.now();if(n-K_FA.lt>120){K_FA.lt=n;kFogAuto()}else{clearTimeout(K_FA.rt);K_FA.rt=setTimeout(kFogAuto,140)}}return r0}}
/* el master elige cuánto destapa al caminar */
{const _krfb=reFogBar;reFogBar=function(){const r0=_krfb.apply(this,arguments);try{const b=$('reFogBar');if(!b||b.hidden)return r0;const D=reFogDoc();const cur=kFogAu(D);
  const w=document.createElement('span');w.className='kFogAu';w.innerHTML='👣 Al caminar destapa: '+[[0,'No'],[15,'15 pies'],[30,'30 pies'],[60,'60 pies']].map(([v,l])=>`<button type="button" data-fau="${v}" class="${cur===v?'on':''}">${l}</button>`).join('');
  const ok=b.querySelector('[data-rf="ok"]');b.insertBefore(w,ok);
  w.querySelectorAll('[data-fau]').forEach(x=>x.onclick=async()=>{const k=reFogKey();const D2=reFogDoc();if(!D2)return;D2.au=+x.dataset.fau;MAP.metas[k]=D2;RE.fog.dirty=true;await reFogSave();reFogBar();
    toast(+x.dataset.fau?'👣 La niebla se destapa sola alrededor de los personajes':'👣 Ya no se destapa sola')})}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`#reFogBar .kFogAu{display:flex;flex-wrap:wrap;align-items:center;gap:4px;flex-basis:100%;font-size:.88em}#reFogBar .kFogAu button{padding:3px 8px}`;(document.body||document.head).appendChild(st)})();

/* ---- bonos en juego para los bichos (los maneja el master) ---- */
function kFbfAny(fid){const f=fid&&MAP.fichas[fid];const b=f&&f.bf;return!!(b&&K_BF.some(([k])=>+b[k]))}
function kFbfEdit(fid){const f=MAP.fichas[fid];if(!f||!mapBoss())return;const b=f.bf||{};const m=monById(f.mon)||{};
  const same=Object.entries(MAP.fichas).filter(([id,x])=>id!==fid&&x&&f.mon&&x.mon===f.mon&&mOf(x)===mOf(f)).map(([id])=>id);
  const x=xModal('✨ Bonos de '+esc(f.name||m.n||'la ficha'),`<p class="muted" style="margin:0 0 8px;font-size:.88em">Subile o bajale lo que quieras a este bicho durante la partida (un hechizo, una poción, una maldición…). Se suma a sus tiradas y a su CA, sin cambiar el monstruo original. Números negativos para penalizar.</p>
    <div class="kBfG">${K_BF.map(([k,em,l])=>`<label>${em} ${l}<div class="kBfIn"><button type="button" data-d="-1">−</button><input type="number" data-k="${k}" value="${+b[k]||0}"><button type="button" data-d="1">+</button></div></label>`).join('')}</div>
    <label style="display:block;margin-top:8px;font-size:.85em">¿De dónde viene? <small>(opcional)</small><input id="kBfN" maxlength="60" placeholder="Ej: Bendición del chamán, Maldición" value="${esc(b.n||'')}" style="width:100%"></label>
    ${same.length?`<label class="kAtChk"><input type="checkbox" id="kBfAll"> Aplicar también a los otros ${same.length} «${esc(m.n||'')}» de este mapa</label>`:''}
    <div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="ghost" id="kBfClr">🧹 Quitar todos</button><button type="button" class="go" id="kBfOk" style="flex:1">💾 Aplicar</button></div>`);
  x.querySelectorAll('.kBfIn button').forEach(bt=>bt.onclick=()=>{const i=bt.parentNode.querySelector('input');i.value=(+i.value||0)+(+bt.dataset.d)});
  const ids=()=>{const a=x.querySelector('#kBfAll');return[fid].concat(a&&a.checked?same:[])};
  const put=nb=>{const full={n:nb.n||''};K_BF.forEach(([k])=>full[k]=+nb[k]||0);ids().forEach(id=>setFicha(id,{bf:full}));xClose();try{openMiniF(fid)}catch(e){}};
  x.querySelector('#kBfClr').onclick=()=>{put({});toast('🧹 Bonos quitados')};
  x.querySelector('#kBfOk').onclick=()=>{const nb={};x.querySelectorAll('input[data-k]').forEach(i=>{const v=Math.round(+i.value||0);if(v)nb[i.dataset.k]=Math.max(-20,Math.min(20,v))});nb.n=x.querySelector('#kBfN').value.trim().slice(0,60);put(nb);toast(K_BF.some(([k])=>nb[k])?'✨ Bonos aplicados':'Sin bonos')}}
{const _kmh3=monHtml;monHtml=function(m,fid){let h=_kmh3.apply(this,arguments);try{if(!fid||!mapBoss())return h;const f=MAP.fichas[fid]||{};const any=kFbfAny(fid);
    const box=`<div class="kBfBox${any?' on':''}"><div class="msH">✨ Bonos en juego <button type="button" class="kAtEdB" data-kfbf="ed">✏️ Editar</button></div>${any?`<div class="msChips">${kBfChips(f)}</div>`:'<div class="muted" style="font-size:.85em">Ninguno. Tocá ✏️ para subirle o bajarle CA, ataque, daño…</div>'}</div>`;
    const k=h.indexOf('<div class="msH">');h=k>=0?h.slice(0,k)+box+h.slice(k):h.replace('<div class="msRoll"',box+'<div class="msRoll"')}catch(e){}return h};
  const _kbm3=bindMon;bindMon=function(box,m,fid){const r0=_kbm3.apply(this,arguments);try{const e=box.querySelector('[data-kfbf="ed"]');if(e)e.onclick=ev=>{ev.stopPropagation();kFbfEdit(fid)}}catch(er){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.kBfP{color:var(--good,#3a7);font-size:.75em}`;(document.body||document.head).appendChild(st)})();

/* ---- el master decide si los jugadores ven la vida de los bichos ---- */
async function kHpVSet(m){MAP.metas._hpv={m};try{renderTokens()}catch(e){}try{renderSide()}catch(e){}
  if(MESA.db)try{await MESA.db.doc('mapameta/_hpv').set({m,at:Date.now()})}catch(e){toast('No se pudo guardar')}
  toast(m==='none'?'🚫 Los jugadores no ven la vida de los bichos':m==='bar'?'▬ Los jugadores ven solo la barra (Ileso, Herido…)':'❤️ Los jugadores ven la vida exacta')}
{const _kmh4=monHtml;monHtml=function(m,fid){let h=_kmh4.apply(this,arguments);try{if(!fid||!mapBoss())return h;const v=((MAP.metas._hpv||{}).m)||'num';
    const row=`<div class="kHpV"><span>👁️ Los jugadores ven la vida:</span>${[['num','❤️ Números'],['bar','▬ Solo barra'],['none','🚫 Nada']].map(([k,l])=>`<button type="button" data-khpv="${k}" class="${v===k?'on':''}">${l}</button>`).join('')}</div>`;
    const i=h.indexOf('<div class="msStats">');h=i>=0?h.slice(0,i)+row+h.slice(i):h}catch(e){}return h};
  const _kbm4=bindMon;bindMon=function(box,m,fid){const r0=_kbm4.apply(this,arguments);try{box.querySelectorAll('[data-khpv]').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();await kHpVSet(b.dataset.khpv);try{openMiniF(fid)}catch(e){}})}catch(er){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.kHpV{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:.8em;margin:4px 0 6px}.kHpV span{color:var(--mut);margin-right:2px}.kHpV button{padding:2px 8px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;cursor:pointer}.kHpV button.on{background:var(--acc);border-color:var(--acc);color:#fff}`;(document.body||document.head).appendChild(st)})();

/* ---- salvaciones reales de los bichos (con competencia) ---- */
const K_AB6=['str','dex','con','int','wis','cha'];
function kSvRaw(m,fid,ab){try{const f=fid&&MAP.fichas[fid];if(f&&f.sv&&f.sv[ab]!=null&&f.sv[ab]!=='')return +f.sv[ab];if(m&&m.sv&&m.sv[ab]!=null)return +m.sv[ab]}catch(e){}return null}
function kSvB(m,fid,ab,dflt){const v=kSvRaw(m,fid,ab);return v!=null&&isFinite(v)?v:dflt}
function kBfS(fid,k){const v=kFbf(fid,k);return v?`<small class="kBfP"> ${sg(v)}</small>`:''}
function kSvFrom(o,m){const sv={};const pb=rxPb(m.cr);const md=i=>Math.floor(((m.ab||[])[i]-10)/2);
  try{const A=o.system&&o.system.abilities;if(A)K_AB6.forEach((k,i)=>{if(A[k]&&+A[k].proficient)sv[k]=md(i)+pb*(+A[k].proficient)})}catch(e){}
  try{if(o.save&&typeof o.save==='object')Object.entries(o.save).forEach(([k,v])=>{const i=K_AB6.indexOf(String(k).slice(0,3).toLowerCase());const n=parseInt(String(v).replace(/[^\d-]/g,''),10);if(i>=0&&isFinite(n))sv[K_AB6[i]]=n})}catch(e){}
  try{['strength','dexterity','constitution','intelligence','wisdom','charisma'].forEach((k,i)=>{const v=o[k+'_save'];if(v!=null&&v!==''&&isFinite(+v))sv[K_AB6[i]]=+v})}catch(e){}
  try{(o.proficiencies||[]).forEach(p=>{const ix=String((p.proficiency||{}).index||'');const mm=ix.match(/^saving-throw-(\w{3})/);if(mm&&K_AB6.includes(mm[1]))sv[mm[1]]=+p.value})}catch(e){}
  return Object.keys(sv).length?sv:null}
{const _kmc=rxMonConv;rxMonConv=function(o){const m=_kmc.apply(this,arguments);try{if(m&&!m.sv){const sv=kSvFrom(o,m);if(sv)m.sv=sv}}catch(e){}return m}}
function kSvEdit(m,fid){const f=MAP.fichas[fid];if(!f||!mapBoss())return;const md=i=>Math.floor(((m.ab||[])[i]-10)/2);
  const same=Object.entries(MAP.fichas).filter(([id,x])=>id!==fid&&x&&f.mon&&x.mon===f.mon).map(([id])=>id);
  const x=xModal('🛡️ Salvaciones de '+esc(f.name||m.n),`<p class="muted" style="margin:0 0 8px;font-size:.88em">Poné el bonificador de salvación total que figura en la ficha del bicho (ej: Fue +12). Lo de "Bonos en juego" se suma aparte.</p>
    <div class="kBfG">${ATTRS.map(([k,n],i)=>`<label>${n}<div class="kBfIn"><button type="button" data-d="-1">−</button><input type="number" data-sv="${k}" value="${kSvB(m,fid,k,md(i))}"><button type="button" data-d="1">+</button></div></label>`).join('')}</div>
    ${same.length?`<label class="kAtChk"><input type="checkbox" id="kSvAll" checked> Cambiar también los otros ${same.length} «${esc(m.n)}» del mapa</label>`:''}
    ${m.cu?`<label class="kAtChk"><input type="checkbox" id="kSvMine" checked> Guardarlo también en ⭐ Mis monstruos</label>`:''}
    <div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="ghost" id="kSvRst">↩️ Solo característica</button><button type="button" class="go" id="kSvOk" style="flex:1">💾 Guardar</button></div>`);
  x.querySelectorAll('.kBfIn button').forEach(bt=>bt.onclick=()=>{const i=bt.parentNode.querySelector('input');i.value=(+i.value||0)+(+bt.dataset.d)});
  const ids=()=>{const a=x.querySelector('#kSvAll');return[fid].concat(a&&a.checked?same:[])};
  const fin=sv=>{const full={};K_AB6.forEach(k=>full[k]=sv&&sv[k]!=null?sv[k]:'');ids().forEach(id=>setFicha(id,{sv:full}));
    const mine=x.querySelector('#kSvMine');if(mine&&mine.checked){const id=String(m.i).slice(3);const base=Object.assign({},RX_MC[id]||m);if(sv)base.sv=sv;else delete base.sv;rxMonReg(id,base);rxMonSave(id)}
    xClose();try{openMiniF(fid)}catch(e){}};
  x.querySelector('#kSvRst').onclick=()=>{fin(null);toast('↩️ Salvaciones desde las características')};
  x.querySelector('#kSvOk').onclick=()=>{const sv={};x.querySelectorAll('input[data-sv]').forEach(i=>{const k=i.dataset.sv;const v=Math.round(+i.value||0);const ix=K_AB6.indexOf(k);if(v!==md(ix))sv[k]=v});fin(Object.keys(sv).length?sv:null);toast('💾 Salvaciones guardadas')}}
{const _kmh5=monHtml;monHtml=function(m,fid){let h=_kmh5.apply(this,arguments);try{if(fid&&mapBoss())h=h.replace('<div class="msH">🛡️ Salvaciones</div>','<div class="msH">🛡️ Salvaciones <button type="button" class="kAtEdB" data-ksv="ed">✏️ Editar</button></div>')}catch(e){}return h};
  const _kbm5=bindMon;bindMon=function(box,m,fid){const r0=_kbm5.apply(this,arguments);try{const e=box.querySelector('[data-ksv="ed"]');if(e)e.onclick=ev=>{ev.stopPropagation();kSvEdit(monById(m.i)||m,fid)}}catch(er){}return r0}}

/* ---- el master manda bonos a un personaje (se aplican en el celu del dueño) ---- */
function kBfRelay(e,nb){const txt=nb&&K_BF.some(([k])=>nb[k])?K_BF.filter(([k])=>nb[k]).map(([k,em,l])=>em+' '+l+' '+sg(nb[k])).join(', '):'sin bonos';
  try{xMsg('✨ El master le puso a '+(e.char.name||'')+': '+txt+(nb&&nb.n?' ('+nb.n+')':''),{bfx:{key:e.key,id:e.char.id,bf:nb&&K_BF.some(([k])=>nb[k])?nb:null}})}catch(er){}
  e.char.bf=nb&&K_BF.some(([k])=>nb[k])?nb:undefined;if(!e.char.bf)delete e.char.bf}
{const _kord=onRollDoc;onRollDoc=function(id,d,mine){try{const x=d&&d.bfx;if(x&&x.key===MESA.uid){const own=DB.chars.find(c=>c.id===x.id);const at=+d.at||0;
    if(own&&at>(+own.bfAt||0)&&Date.now()-at<12*3600e3){own.bfAt=at;kBfSet(own,x.bf||null);toast(x.bf?'✨ El master te puso bonos en juego':'🧹 El master te sacó los bonos');try{if(MAP.mini&&MAP.mini.id===own.id)openMini(MAP.mini.key,own.id)}catch(er){}}}}catch(er){}return _kord.apply(this,arguments)}}

/* ---- salvaciones en la miniatura del personaje, con ✏️ para editarlas ---- */
function kCharSv(c,k){return withChar(c,()=>mod(k)+(S.saves[k]?pb():0)+kSvx(k))}
{const _kms2=miniSheetHtml;miniSheetHtml=function(e){let h=_kms2.apply(this,arguments);try{const c=e.char;const can=e.mine||mapBoss();
    const box=`<div class="msH">🛡️ Salvaciones${e.mine?' <button type="button" class="kAtEdB" data-ksvc="ed">✏️ Editar</button>':''}</div><div class="msChips">${ATTRS.map(([k,n])=>{const b=kCharSv(c,k);const bo=kBf('sv',c);
      return can?`<button type="button" data-ksvr="${k}">${n.slice(0,3)} ${sg(b)}${bo?`<small class="kBfP"> ${sg(bo)}</small>`:''}${c.saves&&c.saves[k]?' ★':''}</button>`:`<span>${n.slice(0,3)} ${sg(b+bo)}</span>`}).join('')}</div>`;
    const i=h.indexOf('<div class="msH">⚔️');const j=i>=0?i:h.indexOf('<div class="msH">');h=j>=0?h.slice(0,j)+box+h.slice(j):h.replace('<div class="msRoll"',box+'<div class="msRoll"')}catch(er){}return h}}
function kCharSvEdit(e){const own=kBfOwn(e);if(!own)return;const sv=own.saves||{},sx=own.svx||{};
  const x=xModal('🛡️ Tus salvaciones',`<p class="muted" style="margin:0 0 8px;font-size:.88em">Marcá en cuáles sos competente y sumá un extra fijo si tenés algo que lo da siempre (anillo o capa de protección, aura de paladín…). Esto <b>sí cambia tu hoja</b>. Para algo de un rato usá "Bonos en juego".</p>
    <div class="kSvG">${ATTRS.map(([k,n])=>`<div class="kSvR"><b>${n}</b><label class="kAtChk"><input type="checkbox" data-svp="${k}"${sv[k]?' checked':''}> Competente</label><label style="font-size:.8em">Extra<div class="kBfIn"><button type="button" data-d="-1">−</button><input type="number" data-svx="${k}" value="${+sx[k]||0}"><button type="button" data-d="1">+</button></div></label><span class="kSvT" data-svt="${k}"></span></div>`).join('')}</div>
    <button type="button" class="go" id="kSvcOk" style="width:100%;margin-top:10px">💾 Guardar</button>`);
  const upd=()=>x.querySelectorAll('[data-svt]').forEach(s=>{const k=s.dataset.svt;const p=x.querySelector(`[data-svp="${k}"]`).checked;const v=+x.querySelector(`[data-svx="${k}"]`).value||0;s.textContent='= '+sg(withChar(own,()=>mod(k)+(p?pb():0))+v)});
  x.querySelectorAll('.kBfIn button').forEach(bt=>bt.onclick=()=>{const i=bt.parentNode.querySelector('input');i.value=(+i.value||0)+(+bt.dataset.d);upd()});x.querySelectorAll('input').forEach(i=>i.oninput=i.onchange=upd);upd();
  x.querySelector('#kSvcOk').onclick=()=>{own.saves=own.saves||{};const nx={};ATTRS.forEach(([k])=>{own.saves[k]=x.querySelector(`[data-svp="${k}"]`).checked;const v=Math.round(+x.querySelector(`[data-svx="${k}"]`).value||0);if(v)nx[k]=Math.max(-20,Math.min(20,v))});
    if(Object.keys(nx).length)own.svx=nx;else delete own.svx;save();try{if(!VIEW&&S&&S.id===own.id){if(S!==own){S.saves=own.saves;S.svx=own.svx}buildAll()}}catch(er){}
    try{e.char.saves=own.saves;e.char.svx=own.svx}catch(er){}xClose();toast('💾 Salvaciones guardadas');try{openMini(e.key,e.char.id)}catch(er){}}}
{const _kom2=openMini;openMini=function(key,id){const r0=_kom2.apply(this,arguments);try{const box=$('mapMini');const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!e)return r0;
    const ed=box.querySelector('[data-ksvc="ed"]');if(ed)ed.onclick=ev=>{ev.stopPropagation();kCharSvEdit(e)};
    box.querySelectorAll('[data-ksvr]').forEach(b=>b.onclick=()=>{const k=b.dataset.ksvr;const c=kBfOwn(e)||e.char;const base=kCharSv(c,k),bo=kBf('sv',c);const n=r(20);const nm=(ATTRS.find(a=>a[0]===k)||['',''])[1];const lab='Salvación de '+nm;
      const dt=`[${n}] ${sg(base)}${bo?' '+sg(bo)+' bono':''}`;const out=$('msRoll');if(out)out.innerHTML=`🛡️ ${esc(lab)}: <b style="color:${n===20?'var(--good)':n===1?'var(--bad)':'inherit'}">${n+base+bo}</b> <small>${esc(dt)}</small>`;
      try{postRoll({k:'roll',l:lab,t:n+base+bo,d:dt,g:[],dice:[[20,n]],c:c.name||''})}catch(er){}})}catch(er){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.kSvG{display:flex;flex-direction:column;gap:6px}.kSvR{display:grid;grid-template-columns:1fr auto 1.2fr auto;gap:6px;align-items:center;border-bottom:1px solid var(--line);padding-bottom:5px}.kSvR .kAtChk{margin:0;font-size:.8em}.kSvT{font-weight:700;min-width:34px;text-align:right}`;(document.body||document.head).appendChild(st)})();

/* ---- girar los tokens para que miren para otro lado ---- */
function kRotOf(t){const v=t?(t.t==='f'?t.f&&t.f.rot:t.p&&t.p.rot):0;return isFinite(+v)?+v||0:0}
function kRotSet(t,d){const nv=((kRotOf(t)+d)%360+360)%360;if(t.t==='f')setFicha(t.id,{rot:nv});else setPos(t.key,t.id,Object.assign({},t.p,{rot:nv}))}
{const _krt=renderTokens;renderTokens=function(){const r0=_krt.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;if(!t)return;const rot=kRotOf(t);const has=t.t==='f'?t.f&&t.f.rot!=null:t.p&&t.p.rot!=null;
    const im=el.querySelector('.tim');if(im)im.style.transform=rot?`rotate(${rot}deg)`:'';
    let d=el.querySelector(':scope>.kDir');if(!has){if(d)d.remove();return}if(!d){d=document.createElement('span');d.className='kDir';el.insertBefore(d,el.firstChild)}d.style.transform=`rotate(${rot}deg)`})}catch(e){}return r0}}
{const _krs=renderSel;renderSel=function(){const r0=_krs.apply(this,arguments);try{const box=$('mapSel');const t=curSelTok();if(!box||box.hidden||!t||!t.mv)return r0;if(box.querySelector('[data-krot]'))return r0;
    const html=`<button type="button" data-krot="-45" title="Girar a la izquierda">↺</button><button type="button" data-krot="45" title="Girar a la derecha">↻</button>`;
    const big=box.querySelector('[data-a="big"]');if(big)big.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('beforeend',html);
    box.querySelectorAll('[data-krot]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const c=curSelTok();if(c)kRotSet(c,+b.dataset.krot)})}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.tok .tim{transition:transform .2s ease}.tok>.kDir{position:absolute;left:0;top:0;width:100%;aspect-ratio:1/1;pointer-events:none;transition:transform .2s ease;z-index:2}
.tok>.kDir::before{content:'';position:absolute;left:50%;top:-9px;transform:translateX(-50%);border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:10px solid var(--acc,#c8902e);filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}
#mapSel [data-krot]{font-size:1.1em;min-width:34px}`;(document.body||document.head).appendChild(st)})();

/* ---- 📖 Grimorio: todos los hechizos, con "Agregar a hoja" ---- */
const KG={q:'',l:'',c:'',v:'all',n:60,open:'',sh:{},db:null,redraw:null};
const KG_CLS=['Bardo','Brujo','Clérigo','Druida','Explorador','Hechicero','Mago','Paladín'];
function kgMine(){return VIEW?null:S}
function kgGroup(){const m={},cu=[];let L=[];try{L=MESA.db?mapChars():[]}catch(e){}
  L.forEach(e=>{const c=e.char;if(!c||e.mine||(S&&c.id===S.id))return;(c.spells||[]).forEach(x=>{if(!x)return;if(x.custom){if(x.n&&!x.src)cu.push({x,who:c.name||'Jugador'})}else if(SPI[x.i])(m[x.i]=m[x.i]||[]).push(c.name||'Jugador')})});return{m,cu}}
function kgDice(s){const o=[];const lv=k=>LV[k]?LV[k].replace('Nivel ','nv '):'nv '+k;
  if(s.dc){let cur='';try{cur=cantripDice(s)}catch(e){}o.push(`💥 ${cur||Object.values(s.dc)[0]} ${s.dt||''}`.trim()+` <small>(sube con tu nivel: ${Object.entries(s.dc).map(([k,v])=>k+'º '+v).join(' · ')})</small>`)}
  if(s.ds){const e=Object.entries(s.ds);const b=s.ds[s.l]||e[0][1];o.push(`💥 ${b} ${s.dt||''}`.trim()+(e.length>1?` <small>(con espacio más alto: ${e.filter(([k])=>+k!==s.l).slice(0,3).map(([k,v])=>lv(k)+' '+v).join(' · ')}${e.length>4?'…':''})</small>`:''))}
  if(s.hs){const e=Object.entries(s.hs);const b=String(s.hs[s.l]||e[0][1]).replace('MOD','tu mod.');o.push(`💚 Cura ${b}`+(e.length>1?` <small>(más con espacio alto)</small>`:''))}
  (s.dx||[]).forEach(d=>o.push(`🎲 ${esc(d[0])}: ${esc(String(d[1]))}`));return o}
function kgSum(s){const p=[];if(s.at)p.push(`Hacés un <b>ataque de conjuro</b> (${esc(s.at)}).`);if(s.sv)p.push(`El objetivo tira <b>salvación de ${esc(s.sv)}</b>: ${esc(s.ss||'')}.`);
  if(s.dt&&!s.at&&!s.sv)p.push(`Hace daño de ${esc(s.dt)}.`);if(s.hs)p.push('Cura puntos de golpe.');if(s.co)p.push('Necesita <b>concentración</b>.');if(s.ri)p.push('Se puede lanzar como <b>ritual</b>.');return p.join(' ')}
function kgCard(s,has,who){const op=KG.open===s.i;const dice=kgDice(s);
  return `<div class="kgC${op?' op':''}" data-kgi="${esc(s.i)}"><div class="kgH" data-kgt="${esc(s.i)}"><div class="kgN"><b>${esc(s.n)}</b><small>${esc(s.e)} · ${LV[s.l]||''} · ${esc(s.sc)}</small>
    ${dice.length?`<span class="kgD">${dice[0].replace(/<small>.*<\/small>/,'')}</span>`:''}${who&&who.length?`<span class="kgW">👥 ${esc(who.join(', '))}</span>`:''}</div>
    <button type="button" class="kgA${has?' on':''}" data-kga="${esc(s.i)}">${has?'✓ En tu hoja':'➕ Agregar a hoja'}</button></div>
    ${op?`<div class="kgB"><div class="kgG"><div><span>Tiempo</span>${esc(s.t)}</div><div><span>Alcance</span>${esc(s.r)}</div><div><span>Duración</span>${s.co?'Conc., ':''}${esc(s.d)}</div><div><span>Componentes</span>${esc(s.c)}</div><div><span>Clases</span>${esc((s.cl||[]).join(', ')||'—')}</div></div>
      ${kgSum(s)?`<p>${kgSum(s)}</p>`:''}${dice.length?`<div class="kgDs">${dice.map(d=>`<div>${d}</div>`).join('')}</div>`:''}
      <div class="kgT"><b>Descripción</b> <small>(texto original del SRD, en inglés)</small>${(s.desc||[]).map(p=>'<p>'+esc(p).replace(/\*\*\*?(.+?)\*\*\*?/g,'<b>$1</b>')+'</p>').join('')}${s.hl&&s.hl.length?'<p><b>A niveles superiores.</b> '+s.hl.map(esc).join(' ')+'</p>':''}${s.m?'<p><b>Material:</b> '+esc(s.m)+'</p>':''}</div></div>`:''}</div>`}
function kgCuCard(c,i,has){const x=c.x;const op=KG.open==='cu'+i;
  return `<div class="kgC${op?' op':''}"><div class="kgH" data-kgt="cu${i}"><div class="kgN"><b>${esc(x.n)}</b><small>Personalizado de ${esc(c.who)} · ${LV[+x.l||0]||''}</small>${x.dmg?`<span class="kgD">🎲 ${esc(x.dmg)}</span>`:''}</div>
    <button type="button" class="kgA${has?' on':''}" data-kgu="${i}">${has?'✓ En tu hoja':'➕ Agregar a hoja'}</button></div>
    ${op?`<div class="kgB"><div class="kgG"><div><span>Tiempo</span>${esc(x.t||'—')}</div><div><span>Alcance</span>${esc(x.r||'—')}</div><div><span>Duración</span>${esc(x.d||'—')}</div></div>${x.desc?`<div class="kgT"><p>${esc(x.desc)}</p></div>`:''}</div>`:''}</div>`}
function kGrim(){const me=kgMine();if(!KG.c&&me){const c=KG_CLS.find(k=>norm(me.cls||'').includes(norm(k)));if(c)KG.c=c}
  const b=xModal('📖 Grimorio · todos los hechizos',`<div class="kg"><input id="kgQ" placeholder="Buscar hechizo (español o inglés)" value="${esc(KG.q)}">
    <div class="kgF"><select id="kgL"><option value="">Todos los niveles</option>${LV.map((n,i)=>`<option value="${i}"${KG.l===String(i)?' selected':''}>${n}</option>`).join('')}</select>
    <select id="kgCl"><option value="">Todas las clases</option>${KG_CLS.map(c=>`<option${KG.c===c?' selected':''}>${c}</option>`).join('')}</select></div>
    <div class="kgV">${[['all','Todos'],['mesa','✨ De la mesa'],['grp','👥 Del grupo'],['mine','✓ Los míos']].map(([k,t])=>`<button type="button" data-kgv="${k}" class="${KG.v===k?'on':''}">${t}</button>`).join('')}</div>
    <button type="button" class="kgNew" id="kgNew">✨ Crear hechizo para la mesa</button>
    <p class="kgI" id="kgI"></p><div id="kgList"></div></div>`,{wide:true,onClose:()=>{KG.redraw=null}});kgSub();
  const draw=()=>{const me=kgMine();const known=new Set(me?(me.spells||[]).map(x=>x.i):[]);const mineCu=new Set(me?(me.spells||[]).filter(x=>x.custom).map(x=>norm(x.n)):[]);
    const G=kgGroup();const q=norm(KG.q.trim());
    let L=SPELLS.filter(s=>(KG.l===''||s.l===+KG.l)&&(!KG.c||(s.cl||[]).includes(KG.c))&&(!q||norm(s.n).includes(q)||norm(s.e).includes(q)));
    if(KG.v==='grp')L=L.filter(s=>G.m[s.i]);if(KG.v==='mine')L=L.filter(s=>known.has(s.i));
    L.sort((a,b)=>a.l-b.l||a.n.localeCompare(b.n));
    const CU=KG.v==='mine'?[]:G.cu.map((c,i)=>({c,i})).filter(({c})=>(KG.l===''||(+c.x.l||0)===+KG.l)&&(!q||norm(c.x.n).includes(q)));
    const SH=KG.v==='mine'||KG.v==='grp'?[]:Object.entries(KG.sh).filter(([,o])=>o&&o.n&&(KG.l===''||(+o.l||0)===+KG.l)&&(!q||norm(o.n).includes(q))).sort((a,b)=>(+a[1].l||0)-(+b[1].l||0)||String(a[1].n).localeCompare(b[1].n));
    if(KG.v==='mesa'){L=[]}
    let h='';if(SH.length)h+=`<div class="kgLv">✨ Hechizos de la mesa</div>`+SH.map(([id,o])=>kgShCard(id,o,me)).join('');
    if(KG.v==='mesa'&&!SH.length)h+=`<p class="muted">${MESA.db?'Todavía nadie creó hechizos para la mesa. Tocá ✨ Crear hechizo.':'Entrá a una sala para ver y crear hechizos de la mesa.'}</p>`;
    if(CU.length)h+=`<div class="kgLv">👥 Personalizados del grupo</div>`+CU.map(({c,i})=>kgCuCard(c,i,mineCu.has(norm(c.x.n)))).join('');
    let cur=-1;L.slice(0,KG.n).forEach(s=>{if(s.l!==cur){cur=s.l;h+=`<div class="kgLv">${LV[s.l]}</div>`}h+=kgCard(s,known.has(s.i),G.m[s.i])});
    if(L.length>KG.n)h+=`<button type="button" class="ghost kgMore" id="kgMore">Mostrar más (${L.length-KG.n} más)</button>`;
    if(!h)h=`<p class="muted">${KG.v==='grp'?'Tus compañeros todavía no tienen hechizos que coincidan (o no están en la mesa).':KG.v==='mine'?'Todavía no agregaste hechizos de esta lista.':'No hay hechizos que coincidan.'}</p>`;
    b.querySelector('#kgList').innerHTML=h;b.querySelector('#kgI').textContent=`${L.length+CU.length+SH.length} hechizos${me?' · se agregan a la hoja de '+(me.name||'tu personaje'):' · abrí tu hoja para poder agregarlos'}`;
    const mo=b.querySelector('#kgMore');if(mo)mo.onclick=()=>{KG.n+=60;draw()};
    b.querySelectorAll('[data-kgt]').forEach(x=>x.onclick=ev=>{if(ev.target.closest('.kgA'))return;KG.open=KG.open===x.dataset.kgt?'':x.dataset.kgt;draw()});
    b.querySelectorAll('[data-kga]').forEach(x=>x.onclick=ev=>{ev.stopPropagation();kgAdd(x.dataset.kga);draw()});
    b.querySelectorAll('[data-kgs]').forEach(x=>x.onclick=ev=>{ev.stopPropagation();const id=x.dataset.kgs,o=KG.sh[id];if(!o)return;const a=x.dataset.op;
      if(a==='add')kgAddSh(id,o);else if(a==='ed'){kgShEdit(id);return}else if(a==='del'){if(confirm('¿Borrar «'+o.n+'» de la mesa? (A quien ya lo agregó le queda en su hoja)'))MESA.db.doc('grimorio/'+id).delete().catch(()=>toast('No se pudo borrar'));return}draw()});
    b.querySelectorAll('[data-kgu]').forEach(x=>x.onclick=ev=>{ev.stopPropagation();const c=G.cu[+x.dataset.kgu];if(c)kgAddCu(c.x);draw()})};
  KG.redraw=draw;b.querySelector('#kgNew').onclick=()=>kgShEdit('');
  b.querySelector('#kgQ').oninput=e=>{KG.q=e.target.value;KG.n=60;draw()};
  b.querySelector('#kgL').onchange=e=>{KG.l=e.target.value;KG.n=60;draw()};
  b.querySelector('#kgCl').onchange=e=>{KG.c=e.target.value;KG.n=60;draw()};
  b.querySelectorAll('[data-kgv]').forEach(x=>x.onclick=()=>{KG.v=x.dataset.kgv;KG.n=60;b.querySelectorAll('[data-kgv]').forEach(y=>y.classList.toggle('on',y===x));draw()});
  draw()}
function kgAfter(n){try{buildSpells()}catch(e){}try{buildPicker()}catch(e){}save();try{if(typeof renderTokens==='function'&&MAP.open)renderTokens()}catch(e){}toast('📖 '+n+' agregado a tu hoja')}
function kgAdd(i){const me=kgMine();if(!me){toast('Volvé a tu hoja para agregar hechizos');return}const s=SPI[i];if(!s)return;me.spells=me.spells||[];
  const k=me.spells.findIndex(x=>x.i===i);if(k>=0){toast('Ya está en tu hoja ('+s.n+'). Lo podés quitar desde Conjuros.');return}
  me.spells.push({i,prep:true,note:''});kgAfter(s.n)}
function kgAddCu(x){const me=kgMine();if(!me){toast('Volvé a tu hoja para agregar hechizos');return}me.spells=me.spells||[];
  if(me.spells.some(y=>y.custom&&norm(y.n)===norm(x.n))){toast('Ya tenés '+x.n);return}
  me.spells.push({i:'custom-'+Date.now().toString(36),custom:true,n:String(x.n||'Conjuro').slice(0,60),l:Math.max(0,Math.min(9,+x.l||0)),t:String(x.t||''),r:String(x.r||''),d:String(x.d||''),dmg:String(x.dmg||''),desc:String(x.desc||'').slice(0,3000),prep:true,note:''});kgAfter(x.n)}
(function(){try{
  const sc=$('spCustom');if(sc&&!$('kgBtn'))sc.insertAdjacentHTML('afterend','<button type="button" id="kgBtn" class="kgBtn">📖 Grimorio</button>');const kb=$('kgBtn');if(kb)kb.onclick=()=>kGrim();
  const dh=document.querySelector('#drawer [data-go="mapa"]');if(dh&&!$('kgDr')){dh.insertAdjacentHTML('beforebegin','<button type="button" id="kgDr">📖 Grimorio (hechizos)</button>');$('kgDr').onclick=e=>{e.stopPropagation();openDrawer(false);kGrim()}}
  const _xm=xMenu;xMenu=function(){_xm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(m&&!m.querySelector('[data-kgm]')){m.insertAdjacentHTML('afterbegin','<button type="button" data-kgm="1"><span>📖</span><b>Grimorio</b><small>Todos los hechizos; agregalos a tu hoja</small></button>');m.querySelector('[data-kgm]').onclick=()=>{xClose();kGrim()}}}catch(e){}};
  const mb=$('mapMore');if(mb)mb.onclick=xMenu;
  const st=document.createElement('style');st.textContent=`.kg #kgQ{width:100%;box-sizing:border-box;padding:8px 10px;margin-bottom:6px}.kgF{display:grid;grid-template-columns:1fr 1fr;gap:6px}.kgF select{padding:6px}
.kgV{display:flex;gap:6px;margin:8px 0 4px}.kgV button{flex:1;background:transparent;color:inherit;border:1.5px solid rgba(140,90,30,.45);box-shadow:none;padding:6px 4px}.kgV button.on{background:var(--acc,#c8902e);color:#fff;border-color:var(--acc,#c8902e)}
.kgI{font-size:.8em;opacity:.75;margin:2px 0 6px}.kgLv{font-weight:700;font-size:.82em;text-transform:uppercase;letter-spacing:.04em;opacity:.7;margin:10px 2px 4px}
.kgC{border:1px solid rgba(140,90,30,.3);border-radius:10px;margin:0 0 6px;overflow:hidden}.kgC.op{border-color:var(--acc,#c8902e)}
.kgH{display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer}.kgN{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.kgN small{opacity:.7;font-size:.76em}
.kgD{font-size:.8em;font-weight:600}.kgW{font-size:.75em;opacity:.8}.kgA{flex:none;padding:6px 9px;font-size:.82em;white-space:nowrap}.kgA.on{background:transparent;color:inherit;border:1.5px solid rgba(60,140,60,.6);box-shadow:none}
.kgB{padding:0 10px 10px;font-size:.9em}.kgG{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:4px 10px;margin-bottom:6px}.kgG span{display:block;font-size:.72em;opacity:.65;text-transform:uppercase}
.kgDs{display:flex;flex-direction:column;gap:3px;margin:6px 0;font-weight:600}.kgDs small{font-weight:400;opacity:.75}.kgT{border-top:1px dashed rgba(140,90,30,.35);margin-top:6px;padding-top:6px}.kgT small{opacity:.65}.kgT p{margin:.35em 0;line-height:1.35}
.kgMore{width:100%;margin-top:4px}.kgBtn{margin-left:4px}`;(document.body||document.head).appendChild(st)}catch(e){}})();

function kgSub(){if(!MESA.db||KG.db===MESA.db)return;KG.db=MESA.db;KG.sh={};try{MESA.db.collection('grimorio').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});KG.sh=o;if(KG.redraw&&!$('xModal').hidden)try{KG.redraw()}catch(e){}},()=>{})}catch(e){}}
setInterval(()=>{try{kgSub()}catch(e){}},4000);
const KG_HOW={'':'Ninguna (no hace falta tirar)',at:'Ataque de conjuro',sv:'Salvación del objetivo',heal:'Curación'};
function kgShTxt(o){const p=[];if(o.how==='at')p.push('Ataque de conjuro.');if(o.how==='sv')p.push('Salvación de '+(o.sv||'?')+(o.half?': mitad del daño si la supera.':': sin efecto si la supera.'));if(o.how==='heal')p.push('Cura '+(o.dmg||'')+'.');if(o.co)p.push('Concentración.');return p.join(' ')}
function kgShCard(id,o,me){const op=KG.open==='sh'+id;const cp=me&&(me.spells||[]).find(x=>x.src===id);const upd=cp&&+o.at>(+cp.srcAt||0);const ed=MESA.uid&&(o.by===MESA.uid||mapBoss());
  const dice=o.dmg?(o.how==='heal'?'💚 Cura ':'💥 ')+esc(o.dmg)+(o.how!=='heal'&&o.dt?' '+esc(o.dt):''):'';
  return `<div class="kgC kgSh${op?' op':''}"><div class="kgH" data-kgt="sh${esc(id)}"><div class="kgN"><b>${esc(o.n)}</b><small>✨ De ${esc(o.byN||'alguien')} · ${LV[+o.l||0]||''}${o.sc?' · '+esc(o.sc):''}</small>${dice?`<span class="kgD">${dice}</span>`:''}</div>
    <button type="button" class="kgA${cp&&!upd?' on':''}" data-kgs="${esc(id)}" data-op="add">${upd?'🔄 Actualizar':cp?'✓ En tu hoja':'➕ Agregar a hoja'}</button></div>
    ${op?`<div class="kgB"><div class="kgG"><div><span>Tiempo</span>${esc(o.t||'—')}</div><div><span>Alcance</span>${esc(o.r||'—')}</div><div><span>Duración</span>${o.co?'Conc., ':''}${esc(o.d||'—')}</div>${o.cl?`<div><span>Clases</span>${esc(o.cl)}</div>`:''}</div>
      ${kgShTxt(o)?`<p><b>${esc(kgShTxt(o))}</b></p>`:''}${o.desc?`<div class="kgT">${String(o.desc).split(/\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')}</div>`:''}
      ${ed?`<div class="kgEd"><button type="button" class="ghost" data-kgs="${esc(id)}" data-op="ed">✏️ Editar</button><button type="button" class="ghost" data-kgs="${esc(id)}" data-op="del">🗑️ Borrar de la mesa</button></div>`:`<p class="kgI">Lo puede editar ${esc(o.byN||'quien lo creó')} o el master.</p>`}</div>`:''}</div>`}
function kgShDesc(o){const t=kgShTxt(o);return (t?t+'\n':'')+String(o.desc||'')}
function kgAddSh(id,o){const me=kgMine();if(!me){toast('Volvé a tu hoja para agregar hechizos');return}me.spells=me.spells||[];
  const k=me.spells.findIndex(x=>x.src===id);const base={custom:true,n:String(o.n||'Conjuro').slice(0,60),l:Math.max(0,Math.min(9,+o.l||0)),t:String(o.t||''),r:String(o.r||''),d:(o.co?'Concentración, ':'')+String(o.d||''),dmg:String(o.dmg||''),desc:kgShDesc(o).slice(0,3000),src:id,srcAt:+o.at||Date.now(),at:o.how==='at',sv:o.how==='sv'?String(o.sv||''):'',heal:o.how==='heal',dt:o.how==='heal'?'':String(o.dt||'')};
  if(k>=0){const c=me.spells[k];if(+o.at>(+c.srcAt||0)){Object.assign(c,base);try{buildSpells()}catch(e){}save();toast('🔄 '+o.n+' actualizado en tu hoja')}else toast('Ya está en tu hoja');return}
  me.spells.push(Object.assign({i:'custom-'+Date.now().toString(36),prep:true,note:''},base));kgAfter(o.n)}
function kgShEdit(id){if(!MESA.db){toast('Entrá a una sala para crear hechizos para la mesa');return}const o=id?KG.sh[id]:null;if(id&&!o)return;
  if(o&&!(o.by===MESA.uid||mapBoss())){toast('Solo lo puede editar quien lo creó o el master');return}const v=o||{l:1,t:'1 acción',how:''};
  const AB=['Fuerza','Destreza','Constitución','Inteligencia','Sabiduría','Carisma'];
  const b=xModal(id?'✏️ Editar hechizo':'✨ Nuevo hechizo para la mesa',`<form class="kgFm">
    <label>Nombre<input name="n" maxlength="60" required value="${esc(v.n||'')}" placeholder="Ej: Rayo de sombras"></label>
    <div class="kgF3"><label>Nivel<select name="l">${LV.map((n,i)=>`<option value="${i}"${(+v.l||0)===i?' selected':''}>${n}</option>`).join('')}</select></label><label>Escuela<input name="sc" maxlength="30" value="${esc(v.sc||'')}" placeholder="Evocación"></label></div>
    <div class="kgF3"><label>Tiempo<input name="t" maxlength="40" value="${esc(v.t||'')}"></label><label>Alcance<input name="r" maxlength="40" value="${esc(v.r||'')}" placeholder="60 pies"></label><label>Duración<input name="d" maxlength="40" value="${esc(v.d||'')}" placeholder="Instantánea"></label></div>
    <label class="kgChk"><input type="checkbox" name="co"${v.co?' checked':''}> Necesita concentración</label>
    <div class="kgF3"><label>¿Cómo se resuelve?<select name="how">${Object.entries(KG_HOW).map(([k,t])=>`<option value="${k}"${(v.how||'')===k?' selected':''}>${t}</option>`).join('')}</select></label>
      <label class="kgSv">Salvación de<select name="sv">${AB.map(a=>`<option${v.sv===a?' selected':''}>${a}</option>`).join('')}</select></label></div>
    <label class="kgChk kgSv"><input type="checkbox" name="half"${v.half?' checked':''}> Si la supera recibe la mitad del daño</label>
    <div class="kgF3"><label>Dados (daño o curación)<input name="dmg" maxlength="30" value="${esc(v.dmg||'')}" placeholder="Ej: 3d8+2"></label><label class="kgDt">Tipo de daño<input name="dt" maxlength="20" value="${esc(v.dt||'')}" placeholder="necrótico"></label></div>
    <label>Clases que lo pueden usar <small>(opcional)</small><input name="cl" maxlength="80" value="${esc(v.cl||'')}" placeholder="Mago, Brujo"></label>
    <label>Descripción<textarea name="desc" rows="5" maxlength="3000" placeholder="Qué hace el hechizo">${esc(v.desc||'')}</textarea></label>
    <div class="kgEd"><button type="submit" class="go">💾 Guardar para toda la mesa</button><button type="button" class="ghost" id="kgBack">Volver</button></div></form>`,{wide:true});
  const f=b.querySelector('form');const sync=()=>{const h=f.how.value;b.querySelectorAll('.kgSv').forEach(e=>e.style.display=h==='sv'?'':'none');b.querySelector('.kgDt').style.display=h==='heal'?'none':''};f.how.onchange=sync;sync();
  b.querySelector('#kgBack').onclick=()=>kGrim();
  f.onsubmit=async ev=>{ev.preventDefault();const n=f.n.value.trim();if(!n){toast('Ponele un nombre');return}
    const dm=f.dmg.value.trim().replace(/\s+/g,'');if(dm&&!/^(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/i.test(dm)){toast('Los dados van así: 2d6, 3d8+2, 1d10+1d6');return}
    const d={n,l:+f.l.value||0,sc:f.sc.value.trim(),t:f.t.value.trim(),r:f.r.value.trim(),d:f.d.value.trim(),co:f.co.checked,how:f.how.value,sv:f.how.value==='sv'?f.sv.value:'',half:f.how.value==='sv'&&f.half.checked,dmg:dm,dt:f.how.value==='heal'?'':f.dt.value.trim(),cl:f.cl.value.trim(),desc:f.desc.value.trim(),at:Date.now()};
    if(!o){d.by=MESA.uid||'';d.byN=(S&&S.name?S.name+' · ':'')+myName()}
    const nid=id||('h'+Date.now().toString(36)+Math.random().toString(36).slice(2,5));
    try{await MESA.db.doc('grimorio/'+nid).set(d,{merge:true});KG.sh[nid]=Object.assign({},o||{},d);toast(id?'✏️ Hechizo actualizado para toda la mesa':'✨ Hechizo creado: ya lo ve toda la mesa');try{const me=kgMine();if(me&&!isBlankChar(me)&&(!id||(me.spells||[]).some(x=>x.src===nid)))kgAddSh(nid,KG.sh[nid])}catch(e){}KG.v='mesa';KG.q='';KG.l='';KG.open='sh'+nid;kGrim()}catch(e){toast('No se pudo guardar el hechizo')}}}
(function(){const st=document.createElement('style');st.textContent=`.kgNew{width:100%;margin:8px 0 2px}.kgSh{border-color:rgba(163,113,247,.5)}.kgEd{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.kgFm{display:flex;flex-direction:column;gap:8px}.kgFm label{display:flex;flex-direction:column;gap:3px;font-size:.88em}.kgFm input:not([type=checkbox]),.kgFm select,.kgFm textarea{padding:6px 8px;box-sizing:border-box;width:100%}
.kgF3{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}.kgFm .kgChk{flex-direction:row;align-items:center;gap:6px}`;(document.body||document.head).appendChild(st)})();
