/* ================= rules_z36: clase por clase y razas del SRD =================
   - Recursos de clase automáticos (Furia, Inspiración bárdica, Canalizar divinidad, Intervención divina, Forma salvaje, Tomar aliento,
     Oleada de acción, Indomable, Dados de táctica, Puntos de hechicería, Recuperación arcana, Puntos de ki, Imposición de manos,
     Sentido divino, Golpe de suerte, Destello de genio): se crean y se ajustan al cambiar clase, subclase o nivel, y con el botón
     «🔄 Recursos de clase». Si un recurso lo cambiaste a mano (otro máximo), no se toca.
   - Guardia Alta del Estratega de Acero gasta el dado de táctica.
   - Campeón: crítico con 19-20 (nivel 3) y 18-20 (nivel 15) en los ataques con arma.
   - Furia: el daño extra usa el nivel de bárbaro (también en multiclase).
   - Linaje Dracónico: +1 PG por nivel de hechicero (la CA 13 + DES ya estaba). Enano de las colinas y dracónico también suman al subir de nivel.
   - Semiorco, Ataques salvajes: un dado extra del arma en los críticos cuerpo a cuerpo.
   - Textos de las 9 razas del SRD 5.1 que no tenían descripción. ===== */
const Z36={last:null,sav:null};
const z36L=(c,cls,re)=>{try{return z34CL(c,cls,re)}catch(e){return c&&c.cls===cls?Math.max(1,+c.level||1):0}};
const z36M=(c,k)=>{try{return withChar(c,()=>mod(k))}catch(e){return Math.floor(((+((c.attrs||{})[k])||10)-10)/2)}};
/* recursos que da cada clase según su nivel */
function z36Defs(c){const o=[];const add=(k,re,name,max,short)=>{if(max>0)o.push({k,re,name,max,short})};
  let L=z36L(c,'Bárbaro');if(L)add('rage',/\bfuria\b/i,'Furia',L>=20?99:L>=17?6:L>=12?5:L>=6?4:L>=3?3:2,false);
  L=z36L(c,'Bardo');if(L){const d=L>=15?12:L>=10?10:L>=5?8:6;add('bard',/inspiraci[oó]n b[aá]rdica/i,'Inspiración bárdica (d'+d+')',Math.max(1,z36M(c,'cha')),L>=5)}
  const cl=z36L(c,'Clérigo'),pl=z36L(c,'Paladín');{const n=Math.max(cl>=18?3:cl>=6?2:cl>=2?1:0,pl>=3?1:0);add('cd',/canalizar divinidad/i,'Canalizar divinidad',n,true)}
  if(cl>=10)add('di',/intervenci[oó]n divina/i,'Intervención divina',1,false);
  L=z36L(c,'Druida');if(L>=2&&L<20)add('ws',/forma salvaje/i,'Forma salvaje',2,true);
  L=z36L(c,'Guerrero');if(L){add('sw',/tomar aliento|segundo aliento|second wind/i,'Tomar aliento',1,true);if(L>=2)add('as',/oleada de acci[oó]n|action surge/i,'Oleada de acción',L>=17?2:1,true);if(L>=9)add('ind',/indomable/i,'Indomable',L>=17?3:L>=13?2:1,false)}
  L=z36L(c,'Guerrero',/^Estratega de Acero$/);if(L>=3){const d=L>=18?12:L>=10?10:8;add('sup',/t[aá]ctica|superioridad/i,'Dados de táctica (d'+d+')',L>=15?6:L>=7?5:4,true)}
  L=z36L(c,'Hechicero');if(L>=2)add('sp',/puntos de hechicer[ií]a|sorcery/i,'Puntos de hechicería',L,false);
  L=z36L(c,'Mago');if(L)add('ar',/recuperaci[oó]n arcana/i,'Recuperación arcana',1,false);
  L=z36L(c,'Monje');if(L>=2)add('ki',/\bki\b/i,'Puntos de ki',L,true);
  if(pl){add('loh',/imposici[oó]n de manos/i,'Imposición de manos (PG)',5*pl,false);add('ds',/sentido divino/i,'Sentido divino',1+Math.max(0,z36M(c,'cha')),false)}
  L=z36L(c,'Pícaro');if(L>=20)add('luck',/golpe de suerte/i,'Golpe de suerte',1,true);
  L=z36L(c,'Mecanista Rúnico');if(L>=7)add('fog',/destello de genio/i,'Destello de genio',Math.max(1,z36M(c,'int')),false);
  return o}
function z36Apply(c,prev,force){if(!c)return 0;c.res=Array.isArray(c.res)?c.res:[];const now=z36Defs(c);let old=[];try{if(prev)old=z36Defs(Object.assign({},c,prev))}catch(e){}let n=0;
  now.forEach(d=>{const r=c.res.find(x=>x&&d.re.test(x.name||''));
    if(!r){c.res.push({name:d.name,max:d.max,used:0,short:d.short,auto:1});n++;return}
    const o=old.find(x=>x.k===d.k);const isAuto=r.auto||force||(o&&+r.max===o.max&&r.name===o.name)||(+r.max===d.max);
    if(!isAuto)return;let ch=false;if(+r.max!==d.max){r.max=d.max;r.used=Math.min(+r.used||0,d.max);ch=true}
    if(r.name!==d.name&&(r.auto||force||(o&&r.name===o.name)||/\(d\d+\)/.test(r.name||''))){r.name=d.name;ch=true}if(!!r.short!==d.short&&(r.auto||force)){r.short=d.short;ch=true}if(ch)n++});
  /* los automáticos de una clase que ya no tenés (sin usar) se van */
  if(prev){const keep=c.res.filter(r=>!(r&&r.auto&&!(+r.used>0)&&old.some(o=>o.re.test(r.name||''))&&!now.some(d=>d.re.test(r.name||''))));if(keep.length!==c.res.length){n+=c.res.length-keep.length;c.res=keep}}
  return n}
function z36Run(force){if(VIEW||!S)return 0;const prev=Z36.last;Z36.last=z34Sig(S);const n=z36Apply(S,prev,force);if(n){try{buildRes()}catch(e){}save()}return n}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||VIEW||!S)return;if(t.matches('#clsSel,#subSel,input[data-f="level"]'))z36Run(false)});
{const _ba=buildAll;buildAll=function(){const r=_ba.apply(this,arguments);try{if(S)Z36.last=z34Sig(S);z36Btn()}catch(e){}return r}}
try{if(S)Z36.last=z34Sig(S)}catch(e){}
{const _lu=rxLevelUp;rxLevelUp=async function(){const h0=S?+S.hpMax||0:0,L0=S?+S.level||1:1;const r=await _lu.apply(this,arguments);
  try{if(S&&(+S.level||1)>L0){let x=0;if(/enano de las colinas|hill dwarf/i.test(String(S.race||'')))x++;if(S.cls==='Hechicero'&&/^Linaje Dracónico$/.test(S.sub||''))x++;
    if(x&&(+S.hpMax||0)>h0){S.hpMax=(+S.hpMax||0)+x;S.hpCur=(+S.hpCur||0)+x;try{sync()}catch(e){}toast('➕ '+x+' PG más por '+(x>1?'raza y linaje':/enano/i.test(S.race||'')?'enano de las colinas':'resiliencia dracónica'))}
    Z36.last=z34Sig(S);z36Run(false)}}catch(e){}return r}}
/* botón en Recursos */
function z36Btn(){try{const add=$('addRes');if(!add||$('z36Res'))return;add.insertAdjacentHTML('afterend',' <button type="button" class="ghost" id="z36Res" title="Crea y ajusta los recursos de tu clase y nivel">🔄 Recursos de clase</button>');
  $('z36Res').onclick=()=>{if(VIEW||!S)return;const d=z36Defs(S);if(!d.length)return toast('Tu clase no tiene recursos con usos para agregar');const n=z36Apply(S,null,false);try{buildRes()}catch(e){}save();
    toast(n?'🔄 Recursos de clase al día ('+d.map(x=>x.name+' '+(x.max>=99?'∞':x.max)).join(' · ')+')':'Ya estaban al día. Si cambiaste alguno a mano, lo dejé como estaba.')}}catch(e){}}
setTimeout(z36Btn,600);

/* Guardia Alta gasta el dado de táctica */
{const _ra=rxReactAsk;rxReactAsk=function(c,tk,v,d){return _ra.apply(this,arguments).then(rr=>{try{if(rr&&rr.o&&rr.o.k==='guardia'&&c){const rs=(c.res||[]).find(x=>/t[aá]ctica|superioridad/i.test(x.name||''));if(rs){rs.used=Math.min(+rs.max||0,(+rs.used||0)+1);try{if(c===S)buildRes()}catch(e){}save()}}}catch(e){}return rr})}}

/* Campeón: crítico con 19 o 18 en ataques con arma */
const z36CritMin=c=>{const L=z36L(c,'Guerrero',/^Campeón$/);return L>=15?18:L>=3?19:20};
const z36Wpn=l=>/\(ataque\)$|^Ataque: /.test(String(l||''));
const z36Who=o=>{try{const nm=o&&o.c;if(S&&(!nm||nm===S.name))return S;return(DB.chars||[]).find(x=>x.name===nm)||null}catch(e){return null}};
{const _xv=xVerdict;xVerdict=function(o){const h=_xv.apply(this,arguments);try{if(!o||o.k!=='atk'||!z36Wpn(o.l))return h;const c=z36Who(o);if(!c)return h;const cm=z36CritMin(c);const nat=xNat(o);
  if(cm<20&&nat>=cm&&nat<20)h.forEach(x=>{if(x.cv!=='t'){x.r='crit';x.champ=1}})}catch(e){}return h}}
{const _sh=show;show=function(label,total,detail,nat){const r=_sh.apply(this,arguments);try{if(S&&/ \(ataque\)$/.test(String(label||''))){const cm=z36CritMin(S);if(cm<20&&+nat>=cm&&+nat<20){const t=$('resultTxt');if(t)t.textContent+=' · 💥 ¡Crítico! (Campeón: '+cm+'-20)';const rs=$('result');if(rs)rs.style.color='var(--good)'}}}catch(e){}return r}}

/* Furia con el nivel de bárbaro */
{const _rb=rxRageB;rxRageB=function(c){try{const L=z36L(c,'Bárbaro');if(L)return L>=16?4:L>=9?3:2}catch(e){}return _rb.apply(this,arguments)}}

/* Linaje Dracónico: CA y PG */
{const _av=avgHp;avgHp=function(){const a=_av.apply(this,arguments);try{const L=S?z36L(S,'Hechicero',/^Linaje Dracónico$/):0;if(a!=null&&L)return a+L}catch(e){}return a}}

/* Semiorco: Ataques salvajes */
const z36Rng=a=>/arco|ballesta|honda|dardo|cerbatana|\bred\b|bow|crossbow|sling/i.test(String(a&&a.name||''))||/distancia|a distancia/i.test(String(a&&a.extraTxt||''));
const z36Orc=c=>/semiorco|half-?orc/i.test(String(c&&c.race||''));
document.addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('[data-crit],[data-dmgroll],#mapMini [data-ms="dmg"]');if(!b)return;
  let c=null,a=null;if(b.closest('#mapMini')){const hd=(($('mapMini').querySelector('.msHead')||{}).textContent)||'';const own=S&&b.dataset.i!=null&&S.name&&hd.includes(S.name)?S:null;c=own;a=own&&(own.attacks||[])[+b.dataset.i]}else{c=S;a=S&&(S.attacks||[])[+(b.dataset.crit??b.dataset.dmgroll)]}
  Z36.sav=c&&a&&z36Orc(c)&&!z36Rng(a)?{at:Date.now(),f:String(a.dmg||'')}:null}catch(x){}},true);
{const _rf=rollFormula;rollFormula=function(s,cr){const sv=Z36.sav;if(sv&&(cr||(typeof XS!=='undefined'&&XS.crit))&&Date.now()-sv.at<2000&&String(s).trim()===sv.f.trim()){Z36.sav=null;const m=String(s).match(/(\d*)d(\d+)/i);
    if(m){const o=_rf.call(this,s,cr);let x;const k0=typeof XS!=='undefined'?XS.crit:null;try{if(k0!==null)XS.crit=false;x=_rf.call(this,'1d'+m[2],false)}finally{if(k0!==null)XS.crit=k0}return Object.assign({},o,{t:o.t+x.t,txt:o.txt+' + '+x.txt+' (ataques salvajes)'})}}return _rf.apply(this,arguments)}}

/* textos de las razas del SRD 5.1 */
const Z36_RACE={
'Humano':`Los humanos son la gente más joven y variada de los mundos comunes: ambiciosos, adaptables y de vida corta.

• Mejora de características: +1 a todas tus características.
• Edad: llegan a adultos al final de la adolescencia y viven menos de un siglo.
• Tamaño: Mediano. Velocidad: 30 pies.
• Idiomas: común y uno más a elección.`,
'Elfo alto':`Los elfos son gente mágica de gracia sobrenatural, que vive en el mundo sin ser del todo parte de él. Los altos elfos tienen una mente aguda y conocen lo básico de la magia.

• Mejora de características: +2 Destreza, +1 Inteligencia.
• Tamaño: Mediano. Velocidad: 30 pies.
• Visión en la oscuridad: 60 pies.
• Sentidos agudos: competencia en Percepción.
• Linaje feérico: ventaja en salvaciones contra quedar hechizado, y la magia no te puede dormir.
• Trance: en vez de dormir, meditás 4 horas y quedás descansado como con 8 horas de sueño.
• Entrenamiento élfico con armas: competencia con espada larga, espada corta, arco corto y arco largo.
• Truco: sabés un truco de mago (usa Inteligencia).
• Idioma adicional: común, élfico y uno más.`,
'Enano de las colinas':`Fuertes y tenaces, los enanos son conocidos como guerreros, mineros y artesanos de la piedra y el metal. Los de las colinas tienen sentidos agudos e intuición profunda.

• Mejora de características: +2 Constitución, +1 Sabiduría.
• Tamaño: Mediano. Velocidad: 25 pies; la armadura pesada no te frena.
• Visión en la oscuridad: 60 pies.
• Resistencia enana: ventaja en salvaciones contra veneno y resistencia al daño de veneno.
• Entrenamiento enano con armas: hacha de batalla, hacha de mano, martillo ligero y martillo de guerra.
• Competencia con herramientas: una de herrero, cervecero o albañil.
• Afinidad con la piedra: en pruebas de Historia sobre trabajos de piedra sumás el doble de tu competencia.
• Dureza enana: +1 punto de golpe máximo por nivel.
• Idiomas: común y enano.`,
'Mediano piesligeros':`Los medianos son gente pequeña y práctica que busca las comodidades de un hogar tranquilo. Los piesligeros se esconden con facilidad, incluso detrás de otros.

• Mejora de características: +2 Destreza, +1 Carisma.
• Tamaño: Pequeño. Velocidad: 25 pies.
• Afortunado: cuando sacás un 1 en el d20 de un ataque, una prueba o una salvación, lo volvés a tirar y usás el nuevo resultado.
• Valiente: ventaja en salvaciones contra quedar asustado.
• Agilidad mediana: podés pasar por el espacio de cualquier criatura más grande que vos.
• Sigiloso por naturaleza: podés intentar esconderte detrás de una criatura al menos un tamaño más grande que vos.
• Idiomas: común y mediano.`,
'Gnomo de las rocas':`Los gnomos son inventores curiosos y entusiastas. Los de las rocas son buenos para fabricar y arreglar cosas.

• Mejora de características: +2 Inteligencia, +1 Constitución.
• Tamaño: Pequeño. Velocidad: 25 pies.
• Visión en la oscuridad: 60 pies.
• Astucia gnoma: ventaja en salvaciones de Inteligencia, Sabiduría y Carisma contra magia.
• Saber del artífice: en pruebas de Historia sobre objetos mágicos, alquímicos o tecnológicos sumás el doble de tu competencia.
• Hojalatero: con herramientas de hojalatero armás pequeños aparatos mecánicos (un juguete, un encendedor o una caja de música).
• Idiomas: común y gnomo.`,
'Semielfo':`Los semielfos caminan entre dos mundos: tienen la curiosidad humana y la gracia élfica.

• Mejora de características: +2 Carisma y +1 a otras dos a elección.
• Tamaño: Mediano. Velocidad: 30 pies.
• Visión en la oscuridad: 60 pies.
• Linaje feérico: ventaja en salvaciones contra quedar hechizado, y la magia no te puede dormir.
• Versatilidad en habilidades: competencia en dos habilidades a elección.
• Idiomas: común, élfico y uno más.`,
'Semiorco':`Los semiorcos tienen la fuerza y la ferocidad de sus antepasados orcos, y muchas veces deben ganarse un lugar entre los demás.

• Mejora de características: +2 Fuerza, +1 Constitución.
• Tamaño: Mediano. Velocidad: 30 pies.
• Visión en la oscuridad: 60 pies.
• Amenazador: competencia en Intimidación.
• Resistencia implacable: cuando quedás a 0 puntos de golpe sin morir en el acto, quedás a 1. Una vez por descanso largo.
• Ataques salvajes: en un crítico con un arma cuerpo a cuerpo, tirás un dado de daño del arma más y lo sumás.
• Idiomas: común y orco.`,
'Tiefling':`Los tieflings llevan en la sangre la marca de un antiguo pacto infernal: cuernos, cola y ojos sin pupila.

• Mejora de características: +2 Carisma, +1 Inteligencia.
• Tamaño: Mediano. Velocidad: 30 pies.
• Visión en la oscuridad: 60 pies.
• Resistencia infernal: resistencia al daño de fuego.
• Legado infernal: sabés el truco taumaturgia; en el nivel 3 lanzás reprensión infernal como conjuro de nivel 2 y en el nivel 5 oscuridad, cada uno una vez por descanso largo (usa Carisma).
• Idiomas: común e infernal.`,
'Dracónido':`Los dracónidos parecen dragones con forma humana. Llevan con orgullo la sangre de sus antepasados dragones.

• Mejora de características: +2 Fuerza, +1 Carisma.
• Tamaño: Mediano. Velocidad: 30 pies.
• Ancestro dracónico: elegís el tipo de dragón; define el daño de tu aliento y tu resistencia (fuego, frío, rayo, ácido o veneno).
• Arma de aliento: con una acción exhalás energía (línea de 5×30 pies o cono de 15 pies, según el dragón). Salvación de Destreza o Constitución (CD 8 + Constitución + competencia): 2d6 de daño, la mitad si la supera; 3d6 en nivel 6, 4d6 en nivel 11 y 5d6 en nivel 16. Una vez por descanso corto o largo.
• Resistencia al daño: resistencia al tipo de daño de tu ancestro.
• Idiomas: común y dracónico.`};
try{Object.keys(Z36_RACE).forEach(k=>{if(!TRAITS.race[k])TRAITS.race[k]=Z36_RACE[k]})}catch(e){}
GD_N.unshift(['🔄','Recursos de clase automáticos','Al cambiar la clase, la subclase o el nivel, la hoja crea y ajusta los usos de tu clase: Furia, Inspiración bárdica, Canalizar divinidad, Forma salvaje, Oleada de acción, Puntos de hechicería, Ki, Imposición de manos y más. Si cambiaste uno a mano, lo deja. También está el botón 🔄 Recursos de clase en Recursos.']);

/* visión en la oscuridad según el texto de cada raza (antes algunas la tenían sin que su texto lo diga, y Vigías Emplumados ve 90 pies) */
function z36DvTxt(race){const t=(TRAITS.race||{})[race];if(!t)return null;const m=t.match(/visi[oó]n en la oscuridad[^.\n]*?(\d+)\s*pies/i)||t.match(/ves hasta (\d+) pies en la oscuridad/i);if(m)return +m[1];return /visi[oó]n en la oscuridad|en la oscuridad como en penumbra/i.test(t)?60:0}
{const _dv=xDarkv;xDarkv=function(c){const v=_dv.apply(this,arguments);try{const r=String(c&&c.race||'');if(r&&RACES[r]!=null){const t=z36DvTxt(r);if(t!=null)return t}}catch(e){}return v}}
