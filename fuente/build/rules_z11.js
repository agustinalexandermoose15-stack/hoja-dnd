/* ================= 🛡️ Resistencias e inmunidades en todos lados · 🎓 tutorial para nuevos ================= */

/* ---------- tipo de daño: si no viene, se averigua por el hechizo, el arma o las palabras ---------- */
const ZDT_RE=[[/fr[ií]o|hielo|escarcha|g[eé]lid|congel|nieve|cold|ice|frost/i,'frío'],[/fuego|\bllamas?\b(?!\s+sagrada)|llamarad|llamea|[ií]gne|ardient|incendi|abras|infiern|fire|flame|burn/i,'fuego'],[/rel[aá]mpago|el[eé]ctric|electr|chispa|lightning|shock/i,'relámpago'],
  [/trueno|atronad|tronante|estruend|onda de choque|thunder/i,'trueno'],[/[aá]cido|corrosiv|acid/i,'ácido'],[/veneno|venenos|t[oó]xic|ponzo|poison|venom/i,'veneno'],[/necr[oó]t|sombr[ií]|drenaje de vida|toque esp|marchit|necrotic|wither/i,'necrótico'],
  [/radiant|sagrad|divin|llama sagrada|radiance|holy/i,'radiante'],[/ps[ií]quic|mental|mente|psychic/i,'psíquico'],[/fuerza|arcano|misil m[aá]gico|proyectil m[aá]gico|force|eldritch|sobrenatural/i,'fuerza']];
function zDtNorm(s){s=String(s||'').toLowerCase().trim();if(RX_DT.includes(s))return s;const en={fire:'fuego',cold:'frío',lightning:'relámpago',thunder:'trueno',acid:'ácido',poison:'veneno',necrotic:'necrótico',radiant:'radiante',psychic:'psíquico',force:'fuerza',bludgeoning:'contundente',piercing:'perforante',slashing:'cortante',frio:'frío',relampago:'relámpago',acido:'ácido',necrotico:'necrótico',psiquico:'psíquico'};return en[s]||''}
function zDtGuess(name,txt){name=String(name||'').trim();try{let sp=SPELLS.find(s=>s.n===name)||SPELLS.find(s=>s.n&&name.startsWith(s.n));if(sp&&zDtNorm(sp.dt))return zDtNorm(sp.dt)}catch(e){}
  try{const L=[].concat(!VIEW&&S&&S.spells||[],...(DB.chars||[]).map(c=>c.spells||[]));const x=L.find(q=>q&&q.custom&&q.n&&name.startsWith(q.n));if(x&&zDtNorm(x.dt))return zDtNorm(x.dt)}catch(e){}
  try{const H=(typeof ZHB!=='undefined'&&ZHB.list)||[];const h=H.find(q=>q&&(q.n||q.name)&&name.startsWith(q.n||q.name));if(h&&zDtNorm(h.dt))return zDtNorm(h.dt)}catch(e){}
  const t=name+' '+String(txt||'');for(const[re,k]of ZDT_RE)if(re.test(t))return k;return''}
/* tiradas de daño directo */
{const _pr=postRoll;postRoll=function(o){try{if(o&&o.k==='dmg'&&!o.dt){const m=String(o.l||'').match(/\(daño ([^)]+)\)/);const w=m&&zDtNorm(m[1]);const n=rxLblName(o.l);let a=null;try{a=rxAtkOf(o)}catch(e){}
      if(w)o.dt=w;else if(!(a&&a.dt)&&!rxWdt(a?a.name:n)){const g=zDtGuess(n,(a&&a.extraTxt)||'');if(g)o.dt=g}}}catch(e){}return _pr.apply(this,arguments)}}
/* salvaciones de cualquier origen (hechizos, auras, monstruos, el master) */
{const _sv=xSvResolve;xSvResolve=function(S1){try{if(S1&&S1.dmg&&!zDtNorm(S1.dt)){const g=zDtNorm(S1.dt)||zDtGuess(S1.why,S1.dtx);if(g){S1.dt=g;if(S1.mg==null)S1.mg=true}}else if(S1&&S1.dt)S1.dt=zDtNorm(S1.dt)||S1.dt}catch(e){}return _sv.apply(this,arguments)}}
/* objetos del inventario con resistencia o inmunidad (los que da el master) */
{const _dc=rxDefC;rxDefC=function(c){const o=_dc.apply(this,arguments);try{(c&&c.inv||[]).forEach(i=>{const it=i&&i.it;if(!it||!(+i.qty>0||i.qty==null))return;if(typeof zeqOn==='function'&&!zeqOn(i))return;
    const add=(k,s)=>String(s||'').split(/,|;|\s+y\s+/).map(x=>zDtNorm(x)).filter(Boolean).forEach(x=>o[k].add(x));add('r',it.res);add('i',it.inm);add('v',it.vul)})}catch(e){}return o}}
/* fichas: si el monstruo del manual trae defensas y la ficha no, se usan las del manual */
{const _df=rxDefF;rxDefF=function(f){const o=_df.apply(this,arguments);try{if(f&&!o.r.size&&!o.i.size&&!o.v.size&&f.mon){const m=monById(f.mon);const D=m&&(m.def||m.dres);if(D)['r','v','i'].forEach(k=>(D[k]||[]).forEach(x=>{const n=zDtNorm(x)||x;o[k].add(n)}))}}catch(e){}return o}}

/* ---------- 🎓 tutorial ---------- */
const ZTOUR={i:0,steps:[],el:null};
function ztSteps(boss){const P=[
  ['#mapSide','👥 Tu personaje','Acá están los personajes y fichas de la mesa. Tocá el tuyo y después tocá el mapa donde querés que aparezca.'],
  ['#mapStage','🗺️ El mapa','Arrastrá tu ficha para moverla (en combate te marca hasta dónde llegás caminando). Con dos dedos o la ruedita del mouse acercás y alejás.'],
  ['#mapSel','🎯 La barra de tu ficha','Cuando elegís tu ficha aparece abajo: vida, 📜 Hoja y ⋯ Más (tamaño, imagen, altura, estados, ✋ de dónde salen tus hechizos).'],
  ['#mapBack','⚔️ Atacar y lanzar hechizos','Desde ← Hoja vas a tu hoja: en Ataques y Hechizos tocás la tirada y la app te pregunta a quién apuntás (podés tocar a los enemigos en el mapa). Solo calcula si pega y el daño.'],
  ['#mapLogBtn','💬 Tiradas y chat','Acá ves todas las tiradas de la mesa y podés escribir al grupo.'],
  ['#mapDice','🎲 Dados a mano','Para cualquier tirada suelta: elegís el dado y listo.'],
  ['#z3Btn','🧊 Vista 3D','Mirá la mesa en 3D: girás con ⟲ ⟳, con 🎚️ cambiás la calidad si tu celular se traba.'],
  ['#hamb','☰ Menú','Salas, copias de seguridad, 🐞 reportar un error y la ayuda completa. Este tutorial también está ahí: 🎓 Tutorial.']];
  const M=[
  ['#mapMon','📖 Monstruos','Elegí monstruos del manual y tocá el mapa para ponerlos. Vienen con vida, CA, ataques, resistencias e inmunidades.'],
  ['#mapAdd','🖼️ Fichas y PNJ','Fichas con tu imagen, PNJ al azar y carpetas para guardarlos.'],
  ['#mapUp','🖼️ Imagen del mapa','Subí el mapa. Podés tener varios en pestañas.'],
  ['#mapGo','🚶 Llevar al grupo acá','Manda a todos al mapa que estás viendo (y cambia el 🎵 sonido si le pusiste uno al mapa).'],
  ['#mapWalls','🧱 Paredes y visión','Paredes, puertas, niebla, edificios y 🪄 casa automática.'],
  ['#mapInit','🎲 Iniciativa','Tira la iniciativa de todos y arranca el combate con turnos.'],
  ['#mapStage','👹 Tus fichas','Tocá un monstruo: abajo tenés su vida, 📖 Stats para atacar, y en ⋯ Más la altura (vuela o está en un pozo), estados, control para un jugador y su figura 3D.'],
  ['#mapMore','✨ Más herramientas','Áreas, salvaciones para varios, crónicas, sonido ambiente, clima y más.'],
  ['#hamb','☰ Menú','Salas, 🗄️ copias de seguridad de la campaña, 🐞 reportes de los jugadores y la ayuda. El tutorial está en 🎓 Tutorial.']];
  return boss?M:P}
function ztOpen(force){const boss=mapBoss();const key='zTour_'+(boss?'m':'p');try{if(!force&&localStorage.getItem(key))return}catch(e){}
  ZTOUR.steps=ztSteps(boss);ZTOUR.i=0;ZTOUR.key=key;ztDraw()}
function ztEnd(done){try{if(done!==false)localStorage.setItem(ZTOUR.key,'1')}catch(e){}const o=$('ztO');if(o)o.remove();if(ZTOUR.el){ZTOUR.el.classList.remove('ztHl');ZTOUR.el=null}}
function ztDraw(){let o=$('ztO');if(!o){o=document.createElement('div');o.id='ztO';o.innerHTML='<div class="ztB"><small></small><b></b><p></p><div class="ztN"><button type="button" class="ghost" data-z="skip">Saltar</button><span></span><button type="button" class="ghost" data-z="back">◀</button><button type="button" class="go" data-z="next">Siguiente ▶</button></div></div>';document.body.appendChild(o);
    o.onclick=e=>{const b=e.target.closest('[data-z]');if(!b)return;const a=b.dataset.z;if(a==='skip')return ztEnd(true);if(a==='back'){ZTOUR.i=Math.max(0,ZTOUR.i-1);return ztDraw()}if(ZTOUR.i>=ZTOUR.steps.length-1){ztEnd(true);toast('🎓 ¡Listo! Si te olvidás de algo: ☰ → 🎓 Tutorial');return}ZTOUR.i++;ztDraw()}}
  let st=ZTOUR.steps[ZTOUR.i];let el=null;for(let k=ZTOUR.i;k<ZTOUR.steps.length;k++){const e=document.querySelector(ZTOUR.steps[k][0]);if(e&&e.offsetParent!==null&&!e.hidden){el=e;st=ZTOUR.steps[k];ZTOUR.i=k;break}}
  if(!el){el=null}if(ZTOUR.el)ZTOUR.el.classList.remove('ztHl');ZTOUR.el=el;if(el){el.classList.add('ztHl');try{el.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}}
  const B=o.querySelector('.ztB');B.querySelector('small').textContent='🎓 Tutorial · '+(ZTOUR.i+1)+' de '+ZTOUR.steps.length;B.querySelector('b').textContent=st[1];B.querySelector('p').textContent=st[2];B.querySelector('[data-z="back"]').hidden=ZTOUR.i===0;B.querySelector('[data-z="next"]').textContent=ZTOUR.i>=ZTOUR.steps.length-1?'✅ Terminar':'Siguiente ▶';
  const r=el?el.getBoundingClientRect():null;const H=window.innerHeight,W=window.innerWidth;B.style.left='';B.style.top='';B.style.bottom='';
  const bw=Math.min(340,W-20);B.style.width=bw+'px';let left=r?Math.min(W-bw-10,Math.max(10,r.left+r.width/2-bw/2)):(W-bw)/2;B.style.left=left+'px';
  if(!r)B.style.top=(H/2-80)+'px';else if(r.bottom+200<H)B.style.top=(r.bottom+12)+'px';else if(r.top>220)B.style.bottom=(H-r.top+12)+'px';else B.style.top=(H/2-80)+'px'}
window.addEventListener('resize',()=>{if($('ztO'))ztDraw()});
/* la primera vez que se abre el mapa dentro de una mesa */
{const _om=openMap;openMap=function(){const r=_om.apply(this,arguments);try{if(MESA.db)setTimeout(()=>{try{if(MAP.open&&!$('ztO')&&!(document.querySelector('#xModal')&&!$('xModal').hidden))ztOpen(false)}catch(e){}},3500)}catch(e){}return r}}
{const dp=document.querySelector('#drawer .dpanel');if(dp&&!$('ztDr')){const l=dp.querySelector('.dlic');const b=document.createElement('button');b.type='button';b.id='ztDr';b.textContent='🎓 Tutorial (cómo se usa la mesa)';b.onclick=e=>{e.stopPropagation();try{openDrawer(false)}catch(x){}if(!MAP.open){try{openMap()}catch(x){}setTimeout(()=>ztOpen(true),900)}else ztOpen(true)};if(l)l.before(b);else dp.appendChild(b)}}
{const st=document.createElement('style');st.textContent=`#ztO{position:fixed;inset:0;z-index:10050;pointer-events:none}#ztO .ztB{position:fixed;pointer-events:auto;background:var(--card,#1d1a24);color:inherit;border:2px solid var(--acc,#c8902e);border-radius:14px;padding:12px 14px;box-shadow:0 10px 40px rgba(0,0,0,.6);box-sizing:border-box}
#ztO small{opacity:.7;font-size:.75em;display:block}#ztO b{display:block;font-size:1.05em;margin:2px 0 4px}#ztO p{margin:0 0 10px;font-size:.9em;line-height:1.35}.ztN{display:flex;gap:6px;align-items:center}.ztN span{flex:1}
.ztHl{position:relative;z-index:10040!important;outline:3px solid #ffe14a!important;outline-offset:3px;border-radius:8px;box-shadow:0 0 0 9999px rgba(0,0,0,.55)!important;transition:outline-color .2s}`;document.head.appendChild(st)}
/* ---------- ✥ la ficha chica del mapa se mueve a donde quieras (arrastrando el encabezado) ---------- */
const ZMV={k:'zMiniPos'};
function zmvGet(){try{return JSON.parse(localStorage.getItem(ZMV.k+(ZPHONE&&ZPHONE()?'_m':''))||'null')}catch(e){return null}}
function zmvSet(v){try{const k=ZMV.k+(ZPHONE&&ZPHONE()?'_m':'');if(v)localStorage.setItem(k,JSON.stringify(v));else localStorage.removeItem(k)}catch(e){}}
function zmvApply(){const m=$('mapMini');if(!m||m.hidden)return;let P=zmvGet();const st=m.style;
  if(P&&P.b==null){zmvSet(null);P=null}/* posición vieja (anclada arriba): vuelve a su lugar */
  if(!P){if(m.dataset.zmv){delete m.dataset.zmv;['left','top','right','bottom','max-height','width'].forEach(k=>st.removeProperty(k))}return}
  const par=m.offsetParent||m.parentNode;const W=par.clientWidth,H=par.clientHeight;const w=Math.min(m.offsetWidth||320,W-8);
  const x=Math.max(4,Math.min(W-w-4,P.x*W)),bt=Math.max(4,Math.min(H-80,P.b*H));m.dataset.zmv=1;
  /* anclada abajo: al desplegarse crece para arriba, como antes */
  st.setProperty('left',x+'px','important');st.setProperty('bottom',bt+'px','important');st.setProperty('top','auto','important');st.setProperty('right','auto','important');st.setProperty('width',w+'px','important');st.setProperty('max-height',Math.max(140,H-bt-8)+'px','important')}
{const m=$('mapMini');if(m){new MutationObserver(()=>{if(!m.hidden){zmvApply();const h=m.querySelector('.msHead');if(h&&!h.querySelector('.zmvG')){const g=document.createElement('span');g.className='zmvG';g.title='Arrastrá para mover (doble toque: volver a su lugar)';g.textContent='✥';h.prepend(g)}}}).observe(m,{attributes:true,attributeFilter:['hidden'],childList:true});
  let d=null;m.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.msHead');if(!h||e.target.closest('button,input,select,a,textarea,[data-ms],[data-mo]'))return;if(e.button>0)return;const r=m.getBoundingClientRect(),pr=(m.offsetParent||m.parentNode).getBoundingClientRect();d={sx:e.clientX,sy:e.clientY,x:r.left-pr.left,y:r.top-pr.top,pr,w:r.width,h:r.height,mv:false,id:e.pointerId};try{m.setPointerCapture(e.pointerId)}catch(x){}});
  m.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy;if(!d.mv&&Math.hypot(dx,dy)<6)return;d.mv=true;e.preventDefault();const W=d.pr.width,H=d.pr.height;const x=Math.max(4,Math.min(W-d.w-4,d.x+dx)),y=Math.max(4,Math.min(H-60,d.y+dy));
    m.dataset.zmv=1;const st=m.style;const bt=Math.max(4,H-(y+d.h));st.setProperty('left',x+'px','important');st.setProperty('bottom',bt+'px','important');st.setProperty('top','auto','important');st.setProperty('right','auto','important');st.setProperty('width',d.w+'px','important');st.setProperty('max-height',Math.max(140,H-bt-8)+'px','important');m.classList.add('zmvOn')});
  const up=e=>{if(!d)return;if(d.mv){const r=m.getBoundingClientRect();zmvSet({x:(r.left-d.pr.left)/d.pr.width,b:Math.max(0,(d.pr.bottom-r.bottom)/d.pr.height)})}m.classList.remove('zmvOn');try{m.releasePointerCapture(d.id)}catch(x){}d=null};
  m.addEventListener('pointerup',up);m.addEventListener('pointercancel',up);
  m.addEventListener('dblclick',e=>{if(!(e.target.closest&&e.target.closest('.msHead'))||e.target.closest('button,input'))return;zmvSet(null);zmvApply();toast('✥ La ficha volvió a su lugar')});
  window.addEventListener('resize',()=>{try{zmvApply()}catch(e){}})}}
{const st=document.createElement('style');st.textContent=`#mapMini .msHead{cursor:grab;touch-action:none;user-select:none}#mapMini.zmvOn{opacity:.92;cursor:grabbing;box-shadow:0 14px 50px rgba(0,0,0,.65)}#mapMini .zmvG{opacity:.55;font-size:1.05em;margin-right:-2px;align-self:center}`;document.head.appendChild(st)}

GD_N.unshift(['🎓','Tutorial y defensas en todos lados','La primera vez que alguien entra a la mesa le aparece un 🎓 recorrido corto (uno para jugadores y otro para el master); se repite desde ☰ → 🎓 Tutorial. La ficha chica del mapa (la que se despliega con todo tu personaje) se mueve arrastrándola desde su encabezado ✥ y queda donde la dejes; doble toque en el encabezado la vuelve a su lugar. Resistencias, inmunidades y vulnerabilidades ahora se aplican a todo daño aunque la tirada no diga el tipo: hechizos propios, auras, salvaciones de monstruos y habilidades (lo averigua por el nombre: «Aliento de fuego» es fuego). Los objetos que da el master con «resistencia» o «inmunidad» ya protegen de verdad a quien los tiene.']);
