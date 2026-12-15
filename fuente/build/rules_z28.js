/* ================= 🔥🌳 Invocaciones del druida: elementales y seres del bosque (SRD) ================= */
/* Pedido de Leo (15/12): que el druida elija qué elemental o ser del bosque invoca.
   - Se suman al manual las criaturas del SRD que faltaban para estos conjuros (mefits, azer, magmin, xorn, salamandra,
     acechador invisible, dríade, sátiro, duendecillo, perro intermitente).
   - El invocador tiene filtros nuevos: 💨 Elementales menores (VD 2 o menos), 🔥 Conjurar elemental (VD hasta el nivel del espacio)
     y 🌳 Seres del bosque (feéricos de VD 2 o menos).
   - La cantidad se pone sola según el VD y el espacio (Conjurar animales también); la podés bajar, no pasar del máximo.
   - Lanzar uno de estos conjuros desde la mini hoja abre el invocador con el conjuro ya elegido. El espacio se gasta una sola vez, al invocar. */
const Z28_MON=[
["azer","Azer","Azer","Elemental","M","2",17,39,"6d8+12","30 pies",[17,12,15,12,13,10],[["Martillo de guerra",5,"1d8+3","contundente","+1d6 fuego"]],"Cuerpo ardiente (quien lo toca o golpea cuerpo a cuerpo a 5 pies recibe 1d10 fuego). Armas ardientes. Ilumina 10 pies."],
["dust-mephit","Mefit de polvo","Dust Mephit","Elemental","S","1/2",12,17,"5d6","30 pies, volar 30",[5,14,10,9,11,10],[["Garras",4,"1d4+2","cortante",""],["Aliento cegador",null,"","","cono de 15 pies, CD 10 Des o cegado 1 minuto (recarga 6)"]],"Estallido al morir (cegador, CD 10 Des). Apariencia falsa."],
["ice-mephit","Mefit de hielo","Ice Mephit","Elemental","S","1/2",11,21,"6d6","30 pies, volar 30",[7,13,10,9,11,12],[["Garras",3,"1d4+1","cortante","+1d4 frío"],["Aliento helado",null,"2d4","frío","cono de 15 pies, CD 10 Des mitad (recarga 6)"]],"Estallido al morir (1d8 cortante, CD 10 Des mitad). Apariencia falsa."],
["magma-mephit","Mefit de magma","Magma Mephit","Elemental","S","1/2",11,22,"5d6+5","30 pies, volar 30",[8,12,12,7,10,10],[["Garras",3,"1d4+1","cortante","+2d4 fuego"],["Aliento de fuego",null,"2d6","fuego","cono de 15 pies, CD 11 Des mitad (recarga 6)"]],"Estallido al morir (2d6 fuego, CD 11 Des mitad). Apariencia falsa."],
["mud-mephit","Mefit de barro","Mud Mephit","Elemental","S","1/4",11,27,"6d6+6","20 pies, volar 20, nadar 20",[8,12,12,9,11,7],[["Puños",3,"1d6+1","contundente",""],["Aliento de barro",null,"","","una criatura a 5 pies, CD 11 Des o apresada 1 minuto (recarga 6)"]],"Estallido al morir (barro, CD 11 Des o apresado). Apariencia falsa."],
["smoke-mephit","Mefit de humo","Smoke Mephit","Elemental","S","1/4",12,22,"5d6+5","30 pies, volar 30",[6,14,12,10,10,11],[["Garras",4,"1d4+2","cortante",""],["Aliento de ceniza",null,"","","cono de 15 pies, CD 10 Des o cegado hasta su próximo turno (recarga 6)"]],"Estallido al morir (nube de humo). Ilumina 10 pies."],
["steam-mephit","Mefit de vapor","Steam Mephit","Elemental","S","1/4",10,21,"6d6","30 pies, volar 30",[5,11,10,11,10,12],[["Garras",2,"1d4","cortante","+1d4 fuego"],["Aliento de vapor",null,"1d8","fuego","cono de 15 pies, CD 10 Des mitad (recarga 6)"]],"Estallido al morir (nube de vapor). Apariencia falsa."],
["magmin","Magmin","Magmin","Elemental","S","1/2",14,9,"2d6+2","30 pies",[7,15,12,8,11,10],[["Toque",4,"2d6","fuego","prende fuego a lo inflamable"]],"Estallido al morir (2d6 fuego a 10 pies, CD 11 Des mitad). Ilumina 10 pies."],
["xorn","Xorn","Xorn","Elemental","M","5",19,73,"7d8+42","20 pies, excavar 20",[17,10,22,11,10,11],[["Garras",6,"1d6+3","cortante","tres garras y un mordisco por turno"],["Mordisco",6,"3d6+3","perforante",""]],"Atraviesa la tierra. Camuflaje en la piedra. Huele el metal y las gemas."],
["salamander","Salamandra","Salamander","Elemental","L","5",15,90,"12d10+24","30 pies",[18,14,15,11,10,12],[["Lanza",7,"2d6+4","perforante","+1d6 fuego; ataca con la lanza y la cola"],["Cola",7,"2d6+4","contundente","+2d6 fuego; agarra (escapar CD 14)"]],"Cuerpo ardiente (quien la toca o golpea cuerpo a cuerpo a 5 pies recibe 2d6 fuego). Armas ardientes."],
["invisible-stalker","Acechador invisible","Invisible Stalker","Elemental","M","6",14,104,"16d8+32","50 pies, volar 50",[16,19,14,10,15,11],[["Golpe",6,"2d6+3","contundente","dos golpes por turno"]],"Invisible. Rastreador perfecto."],
["dryad","Dríade","Dryad","Feérico","M","1",11,22,"5d8","30 pies",[10,12,11,14,15,18],[["Garrote",2,"1d4","contundente","con Shillelagh: +6 y 1d8+4"]],"Resistencia mágica. Habla con bestias y plantas. Paso arbóreo. Encantamiento feérico."],
["satyr","Sátiro","Satyr","Feérico","M","1/2",14,31,"7d8","40 pies",[12,16,11,12,10,14],[["Embestida",3,"2d4+1","contundente",""],["Espada corta",5,"1d6+3","perforante",""],["Arco corto",5,"1d6+3","perforante","alcance 80/320"]],"Resistencia mágica."],
["sprite","Duendecillo","Sprite","Feérico","T","1/4",15,2,"1d4","10 pies, volar 40",[3,18,10,14,13,11],[["Espada larga",2,"1","cortante",""],["Arco corto",6,"1","perforante","alcance 40/160; CD 10 Con o envenenado 1 minuto (inconsciente si falla por 5 o más)"]],"Vista del corazón. Invisibilidad (concentración)."],
["blink-dog","Perro intermitente","Blink Dog","Feérico","M","1/4",13,22,"4d8+4","40 pies",[12,17,12,10,13,11],[["Mordisco",3,"1d6+1","perforante",""]],"Teletransporte (hasta 40 pies, recarga 4–6). Oído y olfato agudos."]
].map(a=>({i:a[0],n:a[1],e:a[2],t:a[3],sz:a[4],cr:a[5],ac:a[6],hp:a[7],hd:a[8],sp:a[9],ab:a[10],at:a[11],tr:a[12]}));
/* MONS se define más abajo en la página: los sumo apenas existe */
function z28AddMons(){try{Z28_MON.forEach(m=>{if(!MONS.some(x=>x.i===m.i))MONS.push(m)});return true}catch(e){return false}}
if(!z28AddMons()){setTimeout(z28AddMons,0);Promise.resolve().then(z28AddMons)}
try{Object.assign(MON_DEF,{
  azer:{i:['fuego','veneno']},'dust-mephit':{v:['fuego'],i:['veneno']},'ice-mephit':{v:['contundente','fuego'],i:['frío','veneno']},
  'magma-mephit':{v:['frío'],i:['fuego','veneno']},'mud-mephit':{i:['veneno']},'smoke-mephit':{i:['fuego','veneno']},'steam-mephit':{i:['fuego','veneno']},
  magmin:{r:['bps'],i:['fuego']},xorn:{r:['perforante','cortante']},salamander:{v:['frío'],r:['bps'],i:['fuego']},'invisible-stalker':{r:['bps'],i:['veneno']}})}catch(e){}

/* filtros del invocador: 'cel' elementales menores, 'el' Conjurar elemental, 'sb' seres del bosque */
function z28SlotL(){const s=$('zSmL');return s&&+s.value||0}
function z28Filter(m,f){const cr=crNum(String(m.cr));
  if(f==='cel')return /Elemental/.test(m.t)&&cr<=2;
  if(f==='sb')return /Feérico/.test(m.t)&&cr<=2;
  if(f==='el'){const L=Math.max(5,z28SlotL());return /Elemental/.test(m.t)&&cr<=L}
  return undefined}
function z28Note(f){if(f==='cel')return 'Conjurar elementales menores: elementales de VD 2 o menos (1 de VD 2, 2 de VD 1, 4 de VD 1/2 u 8 de VD 1/4; con espacio de nivel 6 el doble y con 8 el triple). Te obedecen y duran hasta 1 hora con concentración.';
  if(f==='el'){const L=Math.max(5,z28SlotL());return 'Conjurar elemental: un elemental de VD '+L+' o menos (VD 5 con espacio de nivel 5, uno más por cada nivel arriba). Si perdés la concentración, se vuelve hostil.'}
  if(f==='sb')return 'Conjurar seres del bosque: feéricos de VD 2 o menos (1 de VD 2, 2 de VD 1, 4 de VD 1/2 u 8 de VD 1/4; con espacio de nivel 6 el doble y con 8 el triple).';
  return ''}
/* cuántas trae el conjuro según el VD y el espacio */
function z28Count(pv,cr,L){const base=cr<=.25?8:cr<=.5?4:cr<=1?2:cr<=2?1:0;if(!base)return 0;
  if(pv==='p2')return base*(L>=9?4:L>=7?3:L>=5?2:1);
  if(pv==='p5'||pv==='p8')return base*(L>=8?3:L>=6?2:1);return 0}
/* antes de invocar: pongo la cantidad que corresponde (si no la tocaste) y no dejo pasar del máximo */
document.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('#rdSmL [data-sm]');if(!b)return;const pp=$('zSmP'),q=$('zSmQ');if(!pp||!q)return;
  const m=monById(b.dataset.sm);if(!m)return;const pv=pp.value,L=z28SlotL();
  if(pv==='p7'){const cr=crNum(String(m.cr));if(!/Elemental/.test(m.t)||cr>Math.max(5,L)){ev.stopImmediatePropagation();ev.preventDefault();return toast('🔥 Conjurar elemental: tiene que ser un elemental de VD '+Math.max(5,L)+' o menos')}q.value=1;return}
  if(pv==='p5'&&!/Elemental/.test(m.t)){ev.stopImmediatePropagation();ev.preventDefault();return toast('💨 Conjurar elementales menores: elegí un elemental')}
  if(pv==='p8'&&!/Feérico/.test(m.t)){ev.stopImmediatePropagation();ev.preventDefault();return toast('🌳 Conjurar seres del bosque: elegí un feérico')}
  if(pv==='p2'&&!/Bestia/.test(m.t)){ev.stopImmediatePropagation();ev.preventDefault();return toast('🌿 Conjurar animales: elegí una bestia')}
  const mx=z28Count(pv,crNum(String(m.cr)),L);if(!(pv==='p2'||pv==='p5'||pv==='p8'))return;
  if(!mx){ev.stopImmediatePropagation();ev.preventDefault();return toast('Ese conjuro trae criaturas de VD 2 o menos')}
  const n=+q.value||1;if(!q.dataset.z28u)q.value=mx;else if(n>mx){q.value=mx;toast('Con ese espacio, de VD '+crTxt(m.cr)+' te vienen hasta '+mx)}}catch(e){}},true);
document.addEventListener('input',ev=>{try{if(ev.target&&ev.target.id==='zSmQ')ev.target.dataset.z28u='1'}catch(e){}},true);
document.addEventListener('change',ev=>{try{if(ev.target&&ev.target.id==='zSmP'){const q=$('zSmQ');if(q){delete q.dataset.z28u;q.value=1}}}catch(e){}},true);
/* ✨ Lanzar desde la mini hoja: estos conjuros abren el invocador con el conjuro elegido */
const Z28_SP={'conjure-animals':['p2','ca'],'conjure-minor-elementals':['p5','cel'],'conjure-elemental':['p7','el'],'conjure-woodland-beings':['p8','sb']};
function z28SpKey(s){if(!s)return null;if(Z28_SP[s.i])return s.i;const n=String(s.n||'')+' '+String(s.e||'');
  return /conjurar animales|conjure animals/i.test(n)?'conjure-animals':/elementales menores|minor elementals/i.test(n)?'conjure-minor-elementals':/conjurar elemental\b|conjure elemental\b/i.test(n)?'conjure-elemental':/seres del bosque|woodland beings/i.test(n)?'conjure-woodland-beings':null}
{const _c=zCastNoDice;zCastNoDice=async function(e,i){try{if(e&&MAP.open&&zCtl(e)){const own=zSpOwn(e.char),x=(own.spells||[])[i],s=x&&spData(x);const k=z28SpKey(s);
      if(k&&!VIEW&&S&&S.id===own.id){const pr=Z28_SP[k];ZWS_WHO={key:e.key,id:own.id,t:Date.now()};try{closeMini()}catch(er){}rdSummon();
        setTimeout(()=>{try{const pp=$('zSmP');if(pp){pp.value=pr[0];pp.dispatchEvent(new Event('change'))}const fb=document.querySelector('[data-zf="'+pr[1]+'"]');if(fb)fb.click()}catch(er){}},120);return}
      if(k&&S&&S.id!==own.id)toast('Abrí la hoja de '+(own.name||'ese personaje')+' para invocar con sus espacios')}}catch(er){}
  return _c.apply(this,arguments)}}
GD_N.unshift(['🔥','Invocar elementales y seres del bosque','En 🐾 Invocar hay filtros nuevos: 💨 Elementales menores, 🔥 Conjurar elemental y 🌳 Seres del bosque, con las criaturas del manual (mefits, azer, magmin, gárgola, elementales de fuego, tierra, aire y agua, xorn, salamandra, acechador invisible, dríade, sátiro, duendecillo, perro intermitente). Elegís el conjuro y el espacio, tocás la criatura que querés, y la cantidad se pone sola según su VD y el espacio (la podés bajar). Aparecen en el mapa para moverlas. Lanzar el conjuro desde la mini hoja abre el invocador con el conjuro ya elegido.']);
