/* ================= rules_z35: ajustes para publicar =================
   - Al cambiar a mano la clase, la subclase o el nivel se recalculan los espacios de conjuro (también los del pacto del brujo y la multiclase).
     Si los espacios que había eran los automáticos de la clase anterior y la nueva no lanza conjuros, quedan en 0; si eran puestos a mano, no se tocan.
   - Acero de Ensueño: al cambiar el nivel se actualizan el dado psiónico (d6, d8, d10, d12) y la cantidad (2 × competencia).
     Ya no se agrega una segunda cuchilla repetida cuando el personaje ya tiene la de acción adicional.
   - Brujo: el descanso corto recupera solo los espacios del pacto (bien también en multiclase), Arcano místico (nv 6 a 9, 1 por descanso largo)
     e Invocaciones sobrenaturales del SRD 5.1 para elegir, con efecto en Descarga agonizante, Hoja sedienta, Influencia seductora y Armadura de sombras.
   - Textos de las 12 subclases del SRD 5.1 que no tenían descripción. ===== */
const Z34={last:null};
const z34Sig=c=>({cls:c.cls||'',sub:c.sub||'',level:+c.level||1,mc:JSON.parse(JSON.stringify(Array.isArray(c.mc)?c.mc:[]))});
const z34Max=c=>{const o={};for(let i=1;i<=9;i++)o[i]=+((c.slots||{})[i]||{}).max||0;return o};
const z34CL=(c,cls,re)=>{let L=0;try{mcAll(c).forEach(x=>{if(x.cls===cls&&(!re||re.test(x.sub||'')))L=Math.max(L,+x.level||1)})}catch(e){if(c&&c.cls===cls&&(!re||re.test(c.sub||'')))L=Math.max(1,+c.level||1)}return L};
const z34WL=c=>z34CL(c,'Brujo');

/* ---------- espacios al cambiar a mano ---------- */
function z34Slots(){if(VIEW||!S)return false;const prev=Z34.last;Z34.last=z34Sig(S);let ch=false;
  try{ch=mcApplySlots(S)}catch(x){console.warn('espacios',x)}
  if(!ch&&prev&&!mcSlots(S)){let auto=null;try{auto=mcSlots(Object.assign({},S,prev))}catch(x){}const cur=z34Max(S);
    if(auto&&[1,2,3,4,5,6,7,8,9].every(i=>(+auto[i]||0)===cur[i])&&[1,2,3,4,5,6,7,8,9].some(i=>cur[i])){for(let i=1;i<=9;i++)S.slots[i]={max:0,used:0};ch=true}}
  if(ch){try{buildSlots()}catch(x){}save()}return ch}

/* ---------- después de cambiar nivel o subclase: dado psiónico y arcano místico ---------- */
function z34After(){if(VIEW||!S)return false;let ch=false;S.res=Array.isArray(S.res)?S.res:[];
  const kL=z34CL(S,'Pícaro',/^Acero de Ensueño$/);
  if(kL>=3){const die=kL>=17?'d12':kL>=11?'d10':kL>=5?'d8':'d6';const n=2*pb();const r0=S.res.find(x=>x&&/psi[oó]nic|ensue[nñ]o/i.test(x.name||''));
    if(r0){const nm=String(r0.name).match(/d(4|6|8|10|12)\b/)?String(r0.name).replace(/d(4|6|8|10|12)\b/,die):r0.name+' ('+die+')';if(nm!==r0.name||+r0.max!==n){r0.name=nm;r0.max=n;r0.used=Math.min(+r0.used||0,n);ch=true}}}
  const wl=z34WL(S);[[11,6],[13,7],[15,8],[17,9]].forEach(([lv,sl])=>{if(wl<lv)return;const re=new RegExp('arcano m[ií]stico.*\\b'+sl+'\\b','i');
    if(!S.res.some(x=>x&&re.test(x.name||''))){S.res.push({name:'Arcano místico (nv '+sl+')',max:1,used:0,short:false});ch=true}});
  if(ch){try{buildRes()}catch(x){}save()}return ch}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||VIEW||!S)return;if(!t.matches('#clsSel,#subSel,input[data-f="level"]'))return;z34Slots();z34After()});
{const _ba=buildAll;buildAll=function(){const r=_ba.apply(this,arguments);try{if(S)Z34.last=z34Sig(S)}catch(e){}return r}}
try{if(S)Z34.last=z34Sig(S)}catch(e){}
{const _lu=rxLevelUp;rxLevelUp=async function(){const r=await _lu.apply(this,arguments);try{Z34.last=z34Sig(S);z34After()}catch(e){}return r}}

/* ---------- cuchillas psíquicas: no repetir la segunda ---------- */
const z34Sec=n=>/cuchilla ps[ií]quica.*(adicional|secundaria)|segunda cuchilla ps[ií]quica/i.test(n||'');
{const _ka=kAutoAtk;kAutoAtk=function(){const before=new Set((S&&S.attacks||[]));const ch=_ka.apply(this,arguments);try{if(ch&&S&&Array.isArray(S.attacks)){const nw=S.attacks.filter(a=>!before.has(a));
  const dup=nw.filter(a=>z34Sec(a.name)&&S.attacks.some(b=>b!==a&&before.has(b)&&z34Sec(b.name)));if(dup.length){S.attacks=S.attacks.filter(a=>!dup.includes(a));return S.attacks.length!==before.size}}}catch(e){}return ch}}

/* ---------- brujo: el descanso corto recupera solo los espacios del pacto ---------- */
function z34Pact(c){const wl=z34WL(c);if(!wl)return null;const p=rxSlotsFor({cls:'Brujo'},wl);if(!p)return null;for(let i=1;i<=9;i++)if(+p[i])return{L:i,n:+p[i]};return null}
function z34PactRest(c,snap){const p=z34Pact(c);if(!p)return false;c.slots=c.slots||{};if(snap)Object.keys(snap).forEach(k=>{c.slots[k]=Object.assign({},snap[k])});
  const s=c.slots[p.L]||(c.slots[p.L]={max:0,used:0});s.used=Math.max(0,(+s.used||0)-p.n);return true}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('#shortRest');if(!b||VIEW||!S||!z34WL(S))return;const c=S,snap=JSON.parse(JSON.stringify(S.slots||{}));
  setTimeout(()=>{try{if(S!==c)return;z34PactRest(c,snap);buildSlots();save()}catch(x){}},60)},true);
{const _ro=rcRestOn;rcRestOn=function(c,k){if(k==='long'||!c||!z34WL(c))return _ro.apply(this,arguments);const snap=JSON.parse(JSON.stringify(c.slots||{}));const r=_ro.apply(this,arguments);try{z34PactRest(c,snap)}catch(e){}return r}}

/* ---------- brujo: arcano místico al lanzar un conjuro de nivel 6 a 9 ---------- */
{const _za=zfrAsk;zfrAsk=function(c,i,cb){let s=null;try{s=spData((c.spells||[])[i])}catch(e){}
  if(!s||!(s.l>=6)||z34WL(c)<11)return _za.apply(this,arguments);
  const re=new RegExp('arcano m[ií]stico.*\\b'+s.l+'\\b','i');const rs=(c.res||[]).find(x=>x&&re.test(x.name||''));const left=rs?Math.max(0,(+rs.max||0)-(+rs.used||0)):0;const args=arguments;
  const b=xModal('✨ '+s.n,`<p>Es un conjuro de nivel ${s.l}: el brujo lo lanza con su <b>Arcano místico</b>, una vez por descanso largo y sin gastar espacio.</p>
    <div class="zfrB" style="margin-top:10px"><button type="button" data-z34a ${rs&&left?'':'disabled'}>🔮 Usar Arcano místico${rs?` · ${left?'te queda 1':'ya lo usaste'}`:' (no lo tenés en Recursos)'}</button><button type="button" class="ghost" data-z34f>🆓 Gratis</button></div>
    <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="ghost" data-z34o>Otras opciones</button><button type="button" class="ghost" data-z34x>✖ Cancelar</button></div>`);
  if(!b)return _za.apply(this,args);
  b.querySelector('[data-z34a]').onclick=()=>{xClose();if(rs){rs.used=(+rs.used||0)+1;try{if(c===S)buildRes()}catch(e){}save()}cb({L:s.l,free:true})};
  b.querySelector('[data-z34f]').onclick=()=>{xClose();cb({L:s.l,free:true})};b.querySelector('[data-z34o]').onclick=()=>{xClose();setTimeout(()=>_za.apply(this,args),60)};b.querySelector('[data-z34x]').onclick=()=>{xClose();cb(null)}}}

/* ---------- brujo: invocaciones sobrenaturales (SRD 5.1) ---------- */
const Z34_INV=[
 ['agon','Descarga agonizante',0,'eb','Sumás tu modificador de Carisma al daño de cada rayo de Descarga sobrenatural.'],
 ['arm','Armadura de sombras',0,'','Podés lanzar armadura de mago sobre vos a voluntad, sin gastar espacio (CA 13 + DES sin armadura).'],
 ['asc','Paso ascendente',9,'','Podés lanzar levitar sobre vos a voluntad, sin gastar espacio.'],
 ['beast','Habla de las bestias',0,'','Podés lanzar hablar con los animales a voluntad, sin gastar espacio.'],
 ['begu','Influencia seductora',0,'','Ganás competencia en Engaño y Persuasión.'],
 ['bewi','Susurros hechizantes',7,'','Podés lanzar compulsión una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['book','Libro de secretos antiguos',0,'tomo','Podés anotar rituales en tu Libro de las Sombras y lanzarlos como rituales.'],
 ['chain','Cadenas de Carceri',15,'cadena','Podés lanzar inmovilizar monstruo a voluntad sobre celestiales, infernales o elementales, sin gastar espacio (no sobre la misma criatura hasta un descanso largo).'],
 ['devil','Vista del diablo',0,'','Ves normalmente en la oscuridad, mágica o no, hasta 120 pies.'],
 ['dread','Palabra terrible',7,'','Podés lanzar confusión una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['esight','Vista sobrenatural',0,'','Podés lanzar detectar magia a voluntad, sin gastar espacio.'],
 ['spear','Lanza sobrenatural',0,'eb','El alcance de Descarga sobrenatural pasa a 300 pies.'],
 ['rune','Ojos del guardián de runas',0,'','Podés leer cualquier escritura.'],
 ['vigor','Vigor infernal',0,'','Podés lanzar falsa vida sobre vos a voluntad como conjuro de nivel 1, sin gastar espacio.'],
 ['gaze','Mirada de dos mentes',0,'','Con una acción tocás a un humanoide que acepte y percibís con sus sentidos hasta el final de tu próximo turno.'],
 ['life','Bebedor de vida',12,'hoja','Cuando pegás con tu arma de pacto hacés daño necrótico extra igual a tu modificador de Carisma (mínimo 1).'],
 ['mask','Máscara de muchos rostros',0,'','Podés lanzar disfrazarse a voluntad, sin gastar espacio.'],
 ['myriad','Maestro de mil formas',15,'','Podés lanzar alterar el propio aspecto a voluntad, sin gastar espacio.'],
 ['minion','Sirvientes del caos',9,'','Podés lanzar conjurar elemental una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['mire','Enlodar la mente',5,'','Podés lanzar ralentizar una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['misty','Visiones brumosas',0,'','Podés lanzar imagen silenciosa a voluntad, sin gastar espacio.'],
 ['shadow','Uno con las sombras',5,'','Con luz tenue o en la oscuridad, podés usar tu acción para volverte invisible hasta que te muevas o hagas una acción o reacción.'],
 ['leap','Salto de otro mundo',9,'','Podés lanzar salto sobre vos a voluntad, sin gastar espacio.'],
 ['repel','Descarga repulsiva',0,'eb','Cuando un rayo de Descarga sobrenatural pega, podés empujar a la criatura 10 pies alejándola de vos.'],
 ['flesh','Escultor de carne',7,'','Podés lanzar polimorfar una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['omen','Señal de mal agüero',5,'','Podés lanzar imponer maldición una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['fates','Ladrón de cinco destinos',0,'','Podés lanzar perdición una vez con un espacio de pacto. Se recupera con un descanso largo.'],
 ['thirst','Hoja sedienta',5,'hoja','Atacás dos veces, en vez de una, cuando hacés la acción Atacar en tu turno con tu arma de pacto.'],
 ['vision','Visiones de reinos lejanos',15,'','Podés lanzar ojo arcano a voluntad, sin gastar espacio.'],
 ['voice','Voz del amo de la cadena',0,'cadena','Te comunicás por telepatía con tu familiar y percibís con sus sentidos a cualquier distancia en el mismo plano; podés hablar con su voz.'],
 ['grave','Susurros de la tumba',9,'','Podés lanzar hablar con los muertos a voluntad, sin gastar espacio.'],
 ['witch','Vista de bruja',15,'','Ves la forma verdadera de cambiaformas y criaturas ocultas por ilusiones o transmutaciones a 30 pies o menos.']];
const Z34_PRE={eb:'necesita el truco Descarga sobrenatural',hoja:'necesita el Pacto de la hoja',cadena:'necesita el Pacto de la cadena',tomo:'necesita el Pacto del tomo'};
const z34InvN=L=>L>=18?8:L>=15?7:L>=12?6:L>=9?5:L>=7?4:L>=5?3:L>=2?2:0;
const z34Inv=(c,id)=>Array.isArray(c&&c.invoc)&&c.invoc.includes(id);
function z34InvBox(){try{const after=$('mcBox')||$('classInfo');if(!after||!S)return;let box=$('z34Inv');const wl=z34WL(S);
  if(!wl){if(box)box.remove();return}if(!box){after.insertAdjacentHTML('afterend','<div id="z34Inv"></div>');box=$('z34Inv')}
  const sel=(Array.isArray(S.invoc)?S.invoc:[]).map(id=>Z34_INV.find(x=>x[0]===id)).filter(Boolean);const n=z34InvN(wl);
  const h=`<div class="z34H">🔮 <b>Invocaciones sobrenaturales</b> <small>${sel.length} de ${n}</small>${VIEW?'':` <button type="button" class="ghost mini" data-z34inv>${sel.length?'Cambiar':'Elegir'}</button>`}</div>`+
    (sel.length?`<div class="z34C">${sel.map(x=>`<button type="button" class="ghost mini" data-z34i="${x[0]}" title="${esc(x[4])}">${esc(x[1])}</button>`).join('')}</div>`:(n?`<div class="muted" style="font-size:.85em">Elegí ${n} en ${VIEW?'la hoja':'el botón'}.</div>`:`<div class="muted" style="font-size:.85em">Las primeras invocaciones llegan en el nivel 2 de brujo.</div>`));
  if(box._h!==h){box._h=h;box.innerHTML=h}}catch(e){}}
{const _bi=buildIdentity;buildIdentity=function(){const r=_bi.apply(this,arguments);z34InvBox();return r}}
document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-z34inv],[data-z34i]');if(!t||!S)return;
  if(t.dataset.z34i){const x=Z34_INV.find(q=>q[0]===t.dataset.z34i);if(x)xModal('🔮 '+x[1],`<p>${esc(x[4])}</p>${x[2]||x[3]?`<p class="muted" style="font-size:.85em">${[x[2]?'Desde el nivel '+x[2]+' de brujo':'',x[3]?Z34_PRE[x[3]]:''].filter(Boolean).join(' · ')}</p>`:''}`);return}
  if(VIEW)return;z34InvPick()});
function z34InvPick(){const wl=z34WL(S),n=z34InvN(wl);const cur=new Set(Array.isArray(S.invoc)?S.invoc:[]);
  const hasEB=(S.spells||[]).some(x=>{try{return mslKey(x)==='eldritch-blast'}catch(e){return false}});
  const rows=Z34_INV.map(x=>{const lock=x[2]>wl;const warn=x[3]==='eb'&&!hasEB?' · no tenés Descarga sobrenatural en tus conjuros':'';
    return `<label class="z34R${lock?' z34L':''}"><input type="checkbox" value="${x[0]}" ${cur.has(x[0])?'checked':''} ${lock&&!cur.has(x[0])?'disabled':''}><span><b>${esc(x[1])}</b><small>${esc(x[4])}${x[2]?' · nivel '+x[2]:''}${x[3]&&x[3]!=='eb'?' · '+Z34_PRE[x[3]]:''}${warn}</small></span></label>`}).join('');
  const b=xModal('🔮 Invocaciones sobrenaturales',`<p class="muted" style="margin-top:0">Brujo nivel ${wl}: podés tener <b>${n}</b>. Elegidas: <b id="z34Cnt">${cur.size}</b></p><div class="z34List">${rows}</div><div style="margin-top:10px;display:flex;gap:6px"><button type="button" data-z34ok>Guardar</button><button type="button" class="ghost" data-z34x>Cancelar</button></div>`);
  if(!b)return;const cnt=()=>{const k=b.querySelectorAll('.z34List input:checked').length;const el=b.querySelector('#z34Cnt');if(el){el.textContent=k;el.style.color=k>n?'var(--bad)':''}};
  b.querySelectorAll('.z34List input').forEach(i=>i.onchange=cnt);b.querySelector('[data-z34x]').onclick=()=>xClose();
  b.querySelector('[data-z34ok]').onclick=()=>{const ids=[...b.querySelectorAll('.z34List input:checked')].map(i=>i.value);if(ids.length>n&&!confirm('Elegiste '+ids.length+' y a nivel '+wl+' te tocan '+n+'. ¿Guardar igual?'))return;
    const had=new Set(Array.isArray(S.invoc)?S.invoc:[]);S.invoc=ids;
    if(ids.includes('begu')&&!had.has('begu')){S.prof=S.prof||{};S.prof.dec=true;S.prof.pers=true;try{buildSkills()}catch(e){}toast('🔮 Influencia seductora: competencia en Engaño y Persuasión')}
    xClose();try{buildIdentity();recalc()}catch(e){}save()}}
/* efectos */
{const _mr=mslRun;mslRun=async function(o){let M=null,f0=null;try{if(mslKey(o.c.spells[o.idx])==='eldritch-blast'&&z34Inv(o.c,'agon')){const m=auW(o.c,()=>mod('cha'));if(m){M=MSL['eldritch-blast'];f0=M.f;M.f='1d10'+(m>0?'+':'')+m}}}catch(e){}
  try{return await _mr.apply(this,arguments)}finally{if(M)M.f=f0}}}
{const _an=rxAttacksN;rxAttacksN=function(c){let n=_an.apply(this,arguments);try{if(c&&z34Inv(c,'thirst')&&z34WL(c)>=5)n=Math.max(n,2)}catch(e){}return n}}
{const _ca=calcAC;calcAC=function(){let[ac,txt]=_ca.apply(this,arguments);try{if(S&&z34Inv(S,'arm')&&!S.armor){const v=13+mod('dex')+(S.shield?2:0);if(v>ac){ac=v;txt='13 armadura de sombras, '+(mod('dex')>=0?'+':'')+mod('dex')+' DES'+(S.shield?', +2 escudo':'')}}}catch(e){}return[ac,txt]}}
{const st=document.createElement('style');st.textContent=`#z34Inv{margin:8px 0 0;display:flex;flex-direction:column;gap:6px}#z34Inv .z34H{font-size:.92em}#z34Inv .z34C{display:flex;flex-wrap:wrap;gap:5px}
.z34List{display:flex;flex-direction:column;gap:4px;max-height:52vh;overflow:auto;padding-right:4px}.z34R{display:flex!important;flex-direction:row!important;gap:8px;align-items:flex-start;padding:5px 2px;border-bottom:1px solid var(--line)}
.z34R input{margin-top:3px;flex:0 0 auto}.z34R span{display:flex;flex-direction:column}.z34R small{opacity:.8;font-size:.82em}.z34L{opacity:.5}`;document.head.appendChild(st)}

/* ---------- subclases del SRD 5.1 sin texto ---------- */
const Z34_SUB={
'Bárbaro: Senda del Berserker':`Para algunos bárbaros la furia es un fin en sí mismo: se entregan al caos de la batalla sin pensar en lo que les cuesta.

• Nivel 3 – Frenesí: al entrar en furia podés hacerlo en frenesí. Mientras dure, en cada uno de tus turnos podés hacer un ataque cuerpo a cuerpo con arma como acción adicional. Cuando termina la furia sufrís un nivel de cansancio.
• Nivel 6 – Furia ciega: mientras estás en furia no podés quedar hechizado ni asustado; si ya lo estabas, el efecto se suspende mientras dure la furia.
• Nivel 10 – Presencia intimidante: con una acción asustás a una criatura que veas a 30 pies o menos. Hace una salvación de Sabiduría (CD 8 + competencia + modificador de Carisma); si falla, queda asustada hasta el final de tu próximo turno y podés mantenerlo con tu acción en turnos siguientes.
• Nivel 14 – Represalia: cuando una criatura a 5 pies o menos te hace daño, podés usar tu reacción para hacerle un ataque cuerpo a cuerpo con arma.`,
'Bardo: Colegio del Conocimiento':`Los bardos de este colegio juntan saberes de todas partes: libros, canciones, rumores y secretos.

• Nivel 3 – Competencias adicionales: ganás competencia en tres habilidades a elección.
• Nivel 3 – Palabras cortantes: cuando una criatura que ves a 60 pies o menos hace una tirada de ataque, una prueba de característica o una tirada de daño, podés usar tu reacción y gastar una Inspiración bárdica para restarle el resultado del dado. Lo decidís después de la tirada y antes de saber el resultado. No afecta a quien no puede oírte o es inmune a quedar hechizado.
• Nivel 6 – Secretos mágicos adicionales: aprendés dos conjuros de cualquier clase; cuentan como conjuros de bardo.
• Nivel 14 – Habilidad sin par: cuando hacés una prueba de característica, podés gastar una Inspiración bárdica y sumar el dado a tu propia tirada.`,
'Brujo: El Infernal':`Hiciste un pacto con un ser de los planos inferiores, un diablo o demonio poderoso que espera que cumplas sus planes.

• Conjuros ampliados: manos ardientes, orden imperiosa (nivel 1); ceguera/sordera, rayo abrasador (nivel 2); bola de fuego, nube apestosa (nivel 3); escudo de fuego, muro de fuego (nivel 4); golpe flamígero, consagrar (nivel 5).
• Nivel 1 – Bendición del Oscuro: cuando dejás a 0 puntos de golpe a una criatura hostil, ganás puntos de golpe temporales iguales a tu modificador de Carisma + tu nivel de brujo (mínimo 1).
• Nivel 6 – Suerte del Oscuro: cuando hacés una prueba de característica o una tirada de salvación, podés sumarle 1d10. Lo decidís después de tirar y antes de saber el resultado. Una vez por descanso corto o largo.
• Nivel 10 – Resiliencia infernal: al terminar un descanso corto o largo elegís un tipo de daño y tenés resistencia a él hasta que elijas otro. No sirve contra armas mágicas ni de plata.
• Nivel 14 – Arrojar a través del infierno: cuando pegás con un ataque, podés mandar a la criatura a los planos inferiores hasta el final de tu próximo turno. Al volver, si no es un infernal, recibe 10d10 de daño psíquico. Una vez por descanso largo.`,
'Clérigo: Dominio de la Vida':`El dominio de la Vida se ocupa de la energía positiva que sostiene a todos los seres vivos.

• Conjuros de dominio: bendición, curar heridas (nivel 1); restablecimiento menor, arma espiritual (nivel 3); faro de esperanza, revivir (nivel 5); custodia contra la muerte, guardián de la fe (nivel 7); curar heridas en masa, alzar a los muertos (nivel 9).
• Nivel 1 – Competencia adicional: armadura pesada.
• Nivel 1 – Discípulo de la vida: tus conjuros de nivel 1 o más que curan suman 2 + el nivel del conjuro a lo que curan.
• Nivel 2 – Canalizar divinidad, Preservar la vida: con una acción repartís tantos puntos de golpe como 5 veces tu nivel de clérigo entre criaturas a 30 pies o menos, sin pasar a ninguna de la mitad de sus puntos de golpe máximos. No sirve con muertos vivientes ni constructos.
• Nivel 6 – Sanador bendecido: cuando curás a otra criatura con un conjuro de nivel 1 o más, vos recuperás 2 + el nivel del conjuro.
• Nivel 8 – Golpe divino: una vez por turno, cuando pegás con un arma, hacés 1d8 de daño radiante extra (2d8 desde el nivel 14).
• Nivel 17 – Curación suprema: cuando tirarías dados para curar con un conjuro, usás el máximo de cada dado.`,
'Druida: Círculo de la Tierra':`Druidas guardianes de saberes y ritos antiguos, ligados a un tipo de tierra.

• Nivel 2 – Truco adicional: aprendés un truco de druida más.
• Nivel 2 – Recuperación natural: en un descanso corto recuperás espacios de conjuro que sumen hasta la mitad de tu nivel de druida (redondeando para arriba), ninguno de nivel 6 o más. Una vez por descanso largo.
• Nivel 3 – Conjuros del círculo: según la tierra que elegís (ártico, costa, desierto, bosque, pradera, montaña o pantano) tenés conjuros siempre preparados en los niveles 3, 5, 7 y 9; no cuentan para tu límite.
• Nivel 6 – Zancada de la tierra: el terreno difícil no mágico no te cuesta movimiento extra y las plantas no mágicas no te dañan ni te frenan. Tenés ventaja en salvaciones contra plantas creadas o manipuladas con magia.
• Nivel 10 – Protección natural: no podés quedar hechizado ni asustado por elementales o feéricos, y sos inmune al veneno y a las enfermedades.
• Nivel 14 – Santuario natural: cuando una bestia o una planta te ataca, tiene que hacer una salvación de Sabiduría contra tu CD de conjuros; si falla, elige otro objetivo o el ataque falla.`,
'Explorador: Cazador':`Ser cazador es aceptar el lugar de defensa entre la civilización y los horrores de la naturaleza.

• Nivel 3 – Presa del cazador (elegís una): Asesino de colosos (una vez por turno, 1d8 extra a una criatura que ya no tiene todos sus puntos de golpe), Asesino de gigantes (cuando una criatura Grande o más a 5 pies te ataca, podés atacarla con tu reacción después) o Rompehordas (una vez por turno, un ataque extra contra otra criatura a 5 pies del objetivo original).
• Nivel 7 – Tácticas defensivas (elegís una): Escapar de la horda (los ataques de oportunidad contra vos tienen desventaja), Defensa contra varios ataques (cuando una criatura te pega, tenés +4 a la CA contra sus siguientes ataques de ese turno) o Voluntad de acero (ventaja contra quedar asustado).
• Nivel 11 – Ataque múltiple (elegís una): Ráfaga (ataque a distancia contra cualquier cantidad de criaturas a 10 pies de un punto) o Torbellino (ataque cuerpo a cuerpo contra cualquier cantidad de criaturas a 5 pies).
• Nivel 15 – Defensa superior del cazador (elegís una): Evasión, Firme ante la marea (cuando una criatura te falla un ataque cuerpo a cuerpo, podés hacer que repita el ataque contra otra) o Esquiva asombrosa (reducís a la mitad el daño de un ataque que te pega).`,
'Guerrero: Campeón':`El campeón se concentra en la fuerza bruta y en perfeccionarla hasta lo letal.

• Nivel 3 – Crítico mejorado: tus ataques con arma son críticos con 19 o 20.
• Nivel 7 – Atleta notable: sumás la mitad de tu competencia (redondeando para arriba) a las pruebas de Fuerza, Destreza o Constitución en las que no tenés competencia, y el salto largo con carrera crece tantos pies como tu modificador de Fuerza.
• Nivel 10 – Estilo de combate adicional: elegís otro estilo de combate.
• Nivel 15 – Crítico superior: tus ataques con arma son críticos con 18, 19 o 20.
• Nivel 18 – Superviviente: al empezar tu turno, si tenés la mitad o menos de tus puntos de golpe (y más de 0), recuperás 5 + tu modificador de Constitución.`,
'Hechicero: Linaje Dracónico':`Tu magia viene de un dragón entre tus antepasados.

• Nivel 1 – Ancestro dragón: elegís el tipo de dragón, que define tu tipo de daño (fuego, frío, rayo, ácido o veneno). Hablás dracónico y tu competencia se duplica en pruebas de Carisma con dragones.
• Nivel 1 – Resiliencia dracónica: tus puntos de golpe máximos suben 1 por nivel de hechicero, y sin armadura tu CA es 13 + tu modificador de Destreza.
• Nivel 6 – Afinidad elemental: cuando lanzás un conjuro que hace el daño de tu ancestro, sumás tu modificador de Carisma a una tirada de daño. Podés gastar 1 punto de hechicería para tener resistencia a ese daño durante 1 hora.
• Nivel 14 – Alas de dragón: como acción adicional te salen alas y ganás velocidad de vuelo igual a tu velocidad. No funciona con armadura que no las deje salir.
• Nivel 18 – Presencia dracónica: con una acción y 5 puntos de hechicería, durante 1 minuto (concentración) cada criatura hostil que empieza su turno a 60 pies o menos hace una salvación de Sabiduría o queda hechizada o asustada (a tu elección).`,
'Mago: Escuela de Evocación':`Estudiás la magia que crea efectos elementales poderosos: frío intenso, llamas, truenos, rayos y ácido.

• Nivel 2 – Experto en evocación: copiar un conjuro de evocación en tu libro te cuesta la mitad de oro y de tiempo.
• Nivel 2 – Esculpir conjuros: cuando lanzás un conjuro de evocación que afecta a criaturas que ves, elegís hasta 1 + el nivel del conjuro: superan la salvación sin tirar y no reciben daño si normalmente recibirían la mitad.
• Nivel 6 – Truco potente: tus trucos de daño le hacen la mitad del daño a quien supera la salvación (sin otros efectos).
• Nivel 10 – Evocación potenciada: sumás tu modificador de Inteligencia a una tirada de daño de cualquier conjuro de evocación de mago.
• Nivel 14 – Sobrecanalizar: cuando lanzás un conjuro de mago de nivel 1 a 5 que hace daño, hacés el máximo. Si lo volvés a usar antes de un descanso largo, recibís 2d12 de daño necrótico por nivel del conjuro (y más cada vez).`,
'Monje: Camino de la Mano Abierta':`Los maestros de la mano abierta son los mejores en artes marciales, con o sin armas.

• Nivel 3 – Técnica de la mano abierta: cuando pegás con un ataque de Ráfaga de golpes podés imponer uno de estos efectos: salvación de Destreza o queda derribada; salvación de Fuerza o la empujás hasta 15 pies; o no puede hacer reacciones hasta el final de tu próximo turno.
• Nivel 6 – Plenitud del cuerpo: con una acción recuperás puntos de golpe iguales a 3 veces tu nivel de monje. Una vez por descanso largo.
• Nivel 11 – Tranquilidad: al terminar un descanso largo quedás bajo un efecto como el de santuario hasta el siguiente descanso largo, o hasta que ataques o lances un conjuro a otra criatura (CD 8 + modificador de Sabiduría + competencia).
• Nivel 17 – Palma temblorosa: cuando pegás un golpe sin armas, podés gastar 3 puntos de ki para dejar vibraciones durante tu nivel de monje en días. Con una acción terminás el efecto: la criatura hace una salvación de Constitución; si falla queda a 0 puntos de golpe, y si la supera recibe 10d10 de daño necrótico.`,
'Paladín: Juramento de Devoción':`El juramento de devoción une al paladín con los ideales más altos de justicia, virtud y orden.

• Principios: honestidad, coraje, compasión, honor y deber.
• Conjuros del juramento: protección contra el bien y el mal, santuario (nivel 3); restablecimiento menor, zona de verdad (nivel 5); faro de esperanza, disipar magia (nivel 9); libertad de movimiento, guardián de la fe (nivel 13); comunión, golpe flamígero (nivel 17).
• Nivel 3 – Canalizar divinidad: Arma sagrada (durante 1 minuto sumás tu modificador de Carisma a las tiradas de ataque con un arma, que da luz) o Expulsar a los impíos (los infernales y muertos vivientes a 30 pies que te oyen hacen una salvación de Sabiduría o quedan expulsados durante 1 minuto).
• Nivel 7 – Aura de devoción: vos y los aliados a 10 pies o menos no pueden quedar hechizados mientras estés consciente (30 pies desde el nivel 18).
• Nivel 15 – Pureza de espíritu: estás siempre bajo el efecto de protección contra el bien y el mal.
• Nivel 20 – Halo sagrado: con una acción, durante 1 minuto das luz brillante a 30 pies; los enemigos que empiezan su turno en esa luz reciben 10 de daño radiante, y tenés ventaja en salvaciones contra conjuros de infernales y muertos vivientes. Una vez por descanso largo.`,
'Pícaro: Ladrón':`Ladrones de guante blanco, saqueadores de tumbas y buscadores de tesoros: todo lo que se pueda abrir o escalar es tuyo.

• Nivel 3 – Manos rápidas: con la acción adicional de Acción astuta también podés hacer una prueba de Juego de Manos, usar herramientas de ladrón para desarmar una trampa o abrir una cerradura, o usar un objeto.
• Nivel 3 – Trepador: trepar no te cuesta movimiento extra, y el salto largo con carrera crece tantos pies como tu modificador de Destreza.
• Nivel 9 – Sigilo supremo: tenés ventaja en Sigilo si no te movés más de la mitad de tu velocidad en ese turno.
• Nivel 13 – Usar objetos mágicos: ignorás los requisitos de clase, raza y nivel para usar objetos mágicos.
• Nivel 17 – Reflejos de ladrón: en la primera ronda de cada combate tenés dos turnos: el normal y otro con tu iniciativa menos 10. No sirve si estás sorprendido.`};
try{Object.keys(Z34_SUB).forEach(k=>{if(!TRAITS.sub[k])TRAITS.sub[k]=Z34_SUB[k]})}catch(e){}
GD_N.unshift(['🔮','Brujo: pacto, arcano místico e invocaciones','El descanso corto recupera los espacios del pacto (en multiclase, solo esos). Desde el nivel 11 tenés Arcano místico en Recursos: al lanzar un conjuro de nivel 6 a 9 te ofrece usarlo. En la hoja, debajo de la clase, elegís tus Invocaciones sobrenaturales; Descarga agonizante suma tu Carisma a cada rayo, Hoja sedienta da dos ataques, Armadura de sombras pone CA 13 + DES e Influencia seductora da Engaño y Persuasión.']);
