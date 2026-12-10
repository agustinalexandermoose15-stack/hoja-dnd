/* ======= 🧑 PNJ: personajes del master con oficio, raza y tienda ======= */
const KN_RZ={'Humano':['Aldric','Mara','Tomás','Elena','Bram','Lucía','Gerardo','Isolda','Rurik','Sabina','Marcos','Inés','Osvaldo','Celia'],
  'Elfo':['Aelar','Liriel','Thamior','Sariel','Faelar','Naivara','Erevan','Ielenia','Galinndan','Shanairra'],
  'Enano':['Borin','Dagna','Harbek','Vistra','Eberk','Torbera','Baern','Kathra','Rangrim','Hlin'],
  'Mediano':['Pip','Lavinia','Cade','Merla','Milo','Serafina','Wellby','Andry','Rosco','Kithri'],
  'Gnomo':['Fonkin','Orryn','Carlin','Nissa','Zook','Ellywick','Roondar','Bimpnottin','Warryn','Tana'],
  'Semielfo':['Arannis','Kethra','Delmuth','Shava','Theren','Lyra','Corran','Elarra'],
  'Semiorco':['Dench','Baggi','Gell','Emen','Holg','Ovak','Volen','Sutha','Krusk','Engong'],
  'Tiefling':['Akmenos','Kallista','Damakos','Orianna','Mordai','Rieta','Skamos','Nemeia'],
  'Dracónido':['Arjhan','Sora','Balasar','Kava','Donaar','Harann','Medrash','Biri']};
const KN_LAST=['del Puente','Piedrafría','Hojaverde','Martillo','de la Colina','Barbaroja','Ríoclaro','Cuervonegro','Brasaviva','Vientoalto','del Molino','Hierroviejo','Luna Gris','Trigodorado'];
/* [clave, emoji, oficio, grupo, bicho para las stats, rol de tienda, descripción] */
const KN_NPC=[
 ['armero','⚒️','Herrero armero','Comerciantes','commoner','armas','Forja armas y armaduras; repara equipo.'],
 ['flechero','🏹','Flechero','Comerciantes','scout','arcos','Arcos, ballestas y munición.'],
 ['tabernero','🍺','Tabernero','Comerciantes','commoner','taberna','Comida, bebida y cama; siempre sabe algún rumor.'],
 ['alquimista','⚗️','Alquimista','Comerciantes','commoner','pociones','Pociones, ácidos y mezclas raras.'],
 ['magia','🔮','Vendedor de magia','Comerciantes','mage','magia','Pergaminos, focos y objetos mágicos.'],
 ['mercader','🎒','Mercader de víveres','Comerciantes','commoner','general','Todo lo que necesita un viajero.'],
 ['caballerizo','🐴','Caballerizo','Comerciantes','commoner','establo','Monturas, sillas y establo.'],
 ['joyero','💎','Joyero','Comerciantes','commoner','joyas','Gemas, joyas y componentes valiosos.'],
 ['herbolaria','🌿','Herbolaria','Comerciantes','commoner','hierbas','Hierbas, remedios y antídotos.'],
 ['sastre','🧵','Sastre','Comerciantes','commoner','ropa','Ropa común, fina y disfraces.'],
 ['librero','📚','Librero y cartógrafo','Comerciantes','commoner','libros','Libros, mapas y material de escritura.'],
 ['ambulante','🧺','Vendedor ambulante','Comerciantes','commoner','general','Un poco de todo, a veces de dudoso origen.'],
 ['contrabandista','📦','Contrabandista','Bajos fondos','spy','negro','Mercado negro: venenos y herramientas de ladrón.'],
 ['guardia','🛡️','Guardia','Ciudad','guard','','Vigila las calles y las puertas.'],
 ['capitan','🎖️','Capitán de la guardia','Ciudad','veteran','','Manda a la guardia de la ciudad.'],
 ['noble','👑','Noble','Ciudad','commoner','','De familia rica e influyente.'],
 ['alcalde','🏛️','Alcalde','Ciudad','commoner','','Gobierna el pueblo.'],
 ['campesino','🧑‍🌾','Campesino','Ciudad','commoner','','Trabaja la tierra.'],
 ['mendigo','🥣','Mendigo','Ciudad','commoner','','Ve todo lo que pasa en la calle.'],
 ['mensajero','📜','Mensajero','Ciudad','commoner','','Lleva cartas y noticias.'],
 ['marinero','⚓','Marinero','Ciudad','thug','','Conoce los puertos y las rutas.'],
 ['capitanbarco','🧭','Capitán de barco','Ciudad','veteran','','Lleva pasajeros… por un precio.'],
 ['cazador','🦌','Cazador','Ciudad','scout','','Conoce los bosques de la zona.'],
 ['pescador','🎣','Pescador','Ciudad','commoner','','Vive del río o del mar.'],
 ['sabio','📖','Sabio','Ciudad','commoner','','Sabe de historia, magia y leyendas.'],
 ['vidente','🃏','Vidente','Ciudad','commoner','','Lee el futuro en las cartas.'],
 ['juglar','🎻','Juglar','Ciudad','commoner','','Canta historias en las tabernas.'],
 ['ladron','🥷','Ladrón','Bajos fondos','spy','','Rápido de manos.'],
 ['maton','💪','Matón','Bajos fondos','thug','','Músculo a sueldo.'],
 ['bandido','🗡️','Bandido','Bajos fondos','bandit','','Asalta caminos.'],
 ['jefebandido','☠️','Jefe de bandidos','Bajos fondos','bandit-captain','','Manda a una banda de bandidos.'],
 ['pirata','🏴‍☠️','Pirata','Bajos fondos','bandit','','Saquea barcos y costas.'],
 ['asesino','🗡','Asesino a sueldo','Bajos fondos','assassin','','Trabajo limpio, precio alto.'],
 ['espia','🕵️','Espía','Bajos fondos','spy','','Vende secretos.'],
 ['sectario','🕯️','Sectario','Bajos fondos','cultist','','Adora a un poder oscuro.'],
 ['lidersecta','🔥','Líder de secta','Bajos fondos','cult-fanatic','','Guía a los fieles de la secta.'],
 ['sacerdote','⛪','Sacerdote','Religión','priest','templo','Cura y bendice a cambio de una ofrenda.'],
 ['acolito','🙏','Acólito','Religión','acolyte','','Ayuda en el templo.'],
 ['ermitano','🧓','Ermitaño','Religión','commoner','','Vive aislado; sabe cosas antiguas.'],
 ['guerrero','⚔️','Aventurero guerrero','Aventureros','veteran','','Espada a sueldo con experiencia.'],
 ['caballero','🐎','Caballero','Aventureros','knight','','Jura servir a una causa.'],
 ['mago','🧙','Aventurero mago','Aventureros','mage','','Estudia la magia arcana.'],
 ['archimago','🌌','Archimago','Aventureros','archmage','','Uno de los magos más poderosos de la región.'],
 ['picaro','🎭','Aventurero pícaro','Aventureros','spy','','Sigiloso y astuto.'],
 ['explorador','🌲','Aventurero explorador','Aventureros','scout','','Rastrea y guía por tierras salvajes.'],
 ['barbaro','🪓','Aventurero bárbaro','Aventureros','berserker','','Pelea con furia.'],
 ['clerigo','✨','Aventurero clérigo','Aventureros','priest','','Sirve a su dios con la espada y la fe.'],
 ['bardo','🎶','Aventurero bardo','Aventureros','spy','','Encanta con palabras y música.'],
 ['gladiador','🏟️','Gladiador','Aventureros','gladiator','','Famoso en la arena.'],
 ['mercenario','🪖','Mercenario','Aventureros','thug','','Pelea por el mejor pago.']];
const KN_ROLES={'':'Sin tienda',armas:'⚒️ Armas y armaduras',arcos:'🏹 Arcos y munición',taberna:'🍺 Taberna y posada',pociones:'⚗️ Pociones',magia:'🔮 Magia y pergaminos',general:'🎒 Víveres y equipo',
  establo:'🐴 Establo',joyas:'💎 Joyas y gemas',hierbas:'🌿 Hierbas y remedios',ropa:'🧵 Ropa',libros:'📚 Libros y mapas',negro:'📦 Mercado negro',templo:'⛪ Servicios del templo'};
/* objetos extra (precio en piezas de cobre) */
const KN_X=[['Pociones',[['Poción de curación',5000,'Cura 2d4+2 PG'],['Poción de curación mayor',15000,'Cura 4d4+4 PG'],['Poción de curación superior',50000,'Cura 8d4+8 PG'],['Poción de curación suprema',150000,'Cura 10d4+20 PG'],
   ['Antitoxina',5000,'Ventaja en salvaciones contra veneno durante 1 hora'],['Poción de escalar',7500,'Velocidad de trepar igual a la de caminar, 1 hora'],['Poción de respirar bajo el agua',10000,'Respirás bajo el agua 1 hora'],
   ['Poción de resistencia',30000,'Resistencia a un tipo de daño, 1 hora'],['Poción de heroísmo',18000,'10 PG temporales y Bendición, 1 hora'],['Poción de crecimiento',27000,'Te agrandás como con Agrandar, 1d4 horas'],
   ['Poción de fuerza de gigante de la colina',30000,'FUE 21 durante 1 hora'],['Poción de invisibilidad',18000,'Invisible 1 hora o hasta que ataques'],['Poción de leer mentes',18000,'Detectar pensamientos 1 minuto'],
   ['Poción de vuelo',50000,'Velocidad de vuelo 60 pies, 1 hora'],['Poción de velocidad',40000,'Efecto de Acelerar, 1 minuto'],['Elixir de salud',12000,'Cura enfermedades y quita cegado, ensordecido, paralizado y envenenado'],
   ['Fuego de alquimista',5000,'Arrojadizo: 1d4 de fuego por turno'],['Ácido (vial)',2500,'Arrojadizo: 2d6 de ácido'],['Agua bendita',2500,'2d6 radiante a infernales y muertos vivientes']]],
 ['Pergaminos',[['Pergamino de conjuro (truco)',1500,'Un truco escrito; se gasta al leerlo'],['Pergamino de conjuro (nivel 1)',2500,'Conjuro de nivel 1; se gasta al leerlo'],['Pergamino de conjuro (nivel 2)',25000,'Conjuro de nivel 2'],
   ['Pergamino de conjuro (nivel 3)',50000,'Conjuro de nivel 3'],['Pergamino de conjuro (nivel 4)',250000,'Conjuro de nivel 4'],['Pergamino de conjuro (nivel 5)',500000,'Conjuro de nivel 5']]],
 ['Comida y bebida',[['Jarra de cerveza',4,''],['Hidromiel',5,''],['Copa de vino',10,''],['Botella de vino común',20,''],['Botella de vino fino',1000,''],['Aguardiente enano',50,'Fuerte de verdad'],
   ['Pan',2,''],['Queso',10,''],['Guiso del día',20,''],['Carne asada',30,''],['Comida modesta',30,''],['Comida cómoda',50,''],['Banquete',200,''],['Raciones (1 día)',50,''],
   ['Noche en posada (modesta)',50,''],['Noche en posada (cómoda)',80,''],['Noche en posada (rica)',200,''],['Noche en posada (aristocrática)',400,''],['Baño caliente',10,''],['Establo (1 noche)',50,'']]],
 ['Objetos mágicos',[['Bolsa de contención',50000,'Guarda hasta 500 libras; pesa 15'],['Capa élfica',50000,'Ventaja en Sigilo para esconderte'],['Botas élficas',50000,'Tus pasos no hacen ruido'],['Gafas de visión nocturna',15000,'Visión en la oscuridad 60 pies'],
   ['Cuerda de trepar',20000,'Se mueve y ata sola'],['Varita de proyectil mágico',50000,'7 cargas de Proyectil mágico'],['Espada larga +1',100000,'+1 a ataque y daño'],['Daga +1',50000,'+1 a ataque y daño'],
   ['Arco largo +1',100000,'+1 a ataque y daño'],['Escudo +1',150000,'+1 a la CA (además del escudo)'],['Armadura de cuero +1',150000,'+1 a la CA'],['Anillo de protección',350000,'+1 a la CA y a las salvaciones'],
   ['Amuleto de salud',800000,'CON 19'],['Piedra de la suerte',400000,'+1 a pruebas y salvaciones'],['Bolsa de trucos',30000,'Saca animalitos que ayudan'],['Capa de protección',350000,'+1 a la CA y a las salvaciones']]],
 ['Ropa',[['Ropa común',50,''],['Ropa de viajero',200,''],['Ropa fina',1500,''],['Ropa de abrigo',500,'Para el frío'],['Disfraz',500,''],['Capa',100,''],['Botas de cuero',100,''],['Sombrero',50,'']]],
 ['Gemas y joyas',[['Gema (10 po)',1000,''],['Gema (50 po)',5000,''],['Gema (100 po)',10000,''],['Perla (100 po)',10000,'Componente de Identificar'],['Diamante (300 po)',30000,'Componente de Revivir a los muertos'],
   ['Polvo de diamante (50 po)',5000,'Componente de Restauración mayor'],['Anillo de plata',2500,''],['Collar de oro',25000,'']]],
 ['Hierbas y venenos',[['Hierbas curativas',100,'Al curar a alguien, +1 PG'],['Kit de herboristería',500,''],['Kit de sanador',500,'10 usos: estabiliza sin tirar'],['Kit de envenenador',5000,''],['Veneno básico (vial)',10000,'Cubre un arma: 1d4 de veneno extra'],['Raíz de mandrágora',200,'']]],
 ['Libros y mapas',[['Libro',2500,''],['Libro de conjuros en blanco',5000,''],['Mapa de la región',1000,''],['Estuche para mapas',100,''],['Pergamino en blanco',10,''],['Tinta',1000,''],['Pluma',2,''],['Sello y lacre',200,'']]],
 ['Servicios del templo',[['Curación (Curar heridas)',1000,'El sacerdote te cura 1d8+3 PG'],['Restauración menor',4000,'Quita una enfermedad o estado'],['Quitar maldición',9000,''],['Restauración mayor',45000,''],['Revivir a los muertos',125000,'Hace falta un diamante de 500 po'],['Bendición del templo',500,'Bendición durante la próxima pelea']]]];
const KN_DEF={armas:['Daga','Espada corta','Espada larga','Hacha de batalla','Maza','Lanza','Mandoble','Martillo de guerra','Gran hacha','Escudo','Armadura de cuero','Cuero tachonado','Cota de mallas','Coraza'],
  arcos:['Arco corto','Arco largo','Ballesta ligera','Ballesta pesada','Ballesta de mano','Honda','Flechas','Virotes','Balas de honda','Dardo'],
  taberna:['Jarra de cerveza','Hidromiel','Copa de vino','Botella de vino común','Aguardiente enano','Pan','Guiso del día','Carne asada','Comida modesta','Comida cómoda','Noche en posada (modesta)','Noche en posada (cómoda)','Baño caliente','Establo (1 noche)'],
  pociones:['Poción de curación','Poción de curación mayor','Antitoxina','Poción de escalar','Poción de respirar bajo el agua','Poción de resistencia','Poción de heroísmo','Fuego de alquimista','Ácido (vial)','Elixir de salud'],
  magia:['Pergamino de conjuro (truco)','Pergamino de conjuro (nivel 1)','Pergamino de conjuro (nivel 2)','Pergamino de conjuro (nivel 3)','Foco arcano','Bolsa de componentes','Libro de conjuros en blanco','Varita de proyectil mágico','Gafas de visión nocturna','Cuerda de trepar','Bolsa de contención'],
  general:['Mochila','Saco de dormir','Cuerda de cáñamo (50 pies)','Antorcha','Raciones (1 día)','Odre','Yesquero','Farol','Aceite (frasco)','Palanca','Garfio','Tienda de campaña','Manta','Vela','Paquete de explorador','Paquete de mazmorreo'],
  establo:['Caballo de monta','Poni','Mula','Silla de montar','Establo (1 noche)'],joyas:['Gema (10 po)','Gema (50 po)','Gema (100 po)','Perla (100 po)','Diamante (300 po)','Anillo de plata','Collar de oro'],
  hierbas:['Hierbas curativas','Kit de herboristería','Kit de sanador','Antitoxina','Raíz de mandrágora','Poción de curación'],ropa:['Ropa común','Ropa de viajero','Ropa fina','Ropa de abrigo','Disfraz','Capa','Botas de cuero','Sombrero'],
  libros:['Libro','Libro de conjuros en blanco','Mapa de la región','Estuche para mapas','Pergamino en blanco','Tinta','Pluma','Sello y lacre'],negro:['Herramientas de ladrón','Veneno básico (vial)','Kit de envenenador','Disfraz','Abrojos (bolsa)','Esposas','Ácido (vial)'],
  templo:['Curación (Curar heridas)','Restauración menor','Quitar maldición','Bendición del templo','Agua bendita','Símbolo sagrado','Poción de curación']};
function knWDesc(n){const k=kNorm(n);const w=(typeof K_WPN!=='undefined'?K_WPN:[]).find(x=>k.startsWith(x[0]));return w?'Daño '+w[1]+(w[2]==='r'?' · a distancia':w[2]==='f'?' · sutil':''):''}
function knCat(){const out=[];RX_SHOP.forEach(([c,L])=>out.push([c==='Equipo'?'Equipo':c,L.map(i=>({n:i[0],p:i[1],d:c==='Armas'?knWDesc(i[0]):'',k:i[2]||0}))]));KN_X.forEach(([c,L])=>out.push([c,L.map(i=>({n:i[0],p:i[1],d:i[2]||''}))]));return out}
function knFind(n){const k=kNorm(n);for(const[c,L]of knCat()){const it=L.find(i=>kNorm(i.n)===k);if(it)return Object.assign({c},it)}return null}
function knStock(r){return(KN_DEF[r]||[]).map(knFind).filter(Boolean).map(i=>({n:i.n,p:i.p,c:i.c,d:i.d||'',q:0}))}
function knName(rz){const L=KN_RZ[rz]||KN_RZ.Humano;const n=L[Math.floor(Math.random()*L.length)];return Math.random()<.55?n+' '+KN_LAST[Math.floor(Math.random()*KN_LAST.length)]:n}
const KN={g:'Comerciantes',q:''};
function knPickDlg(){if(!MESA.db||!mapBoss())return toast('Los PNJ los pone el master');
  const grps=['Comerciantes','Ciudad','Bajos fondos','Religión','Aventureros'];const rzs=Object.keys(KN_RZ);
  const b=xModal('🧑 Poner un PNJ',`<div class="knP"><input id="knQ" placeholder="Buscar: herrero, guardia, mago…" value="${esc(KN.q)}"><div class="kgV knG">${grps.map(g=>`<button type="button" data-kng="${g}" class="${KN.g===g?'on':''}">${g}</button>`).join('')}</div><div id="knL"></div></div>`,{wide:true});
  const draw=()=>{const q=kNorm(KN.q);const L=KN_NPC.filter(n=>q?kNorm(n[2]+' '+n[6]).includes(q):n[3]===KN.g);
    b.querySelector('#knL').innerHTML=L.map(n=>{const m=monById(n[4]);return`<button type="button" class="knI" data-kni="${n[0]}"><span class="knE">${n[1]}</span><span><b>${esc(n[2])}</b><small>${esc(n[6])}${n[5]?' · vende: '+esc(KN_ROLES[n[5]].replace(/^\S+\s/,'')):''}${m?` · CA ${m.ac} · ${m.hp} PG`:''}</small></span></button>`}).join('')||'<p class="muted">No hay PNJ con eso.</p>';
    b.querySelectorAll('[data-kni]').forEach(x=>x.onclick=()=>knSetup(KN_NPC.find(n=>n[0]===x.dataset.kni)))};
  b.querySelector('#knQ').oninput=e=>{KN.q=e.target.value;draw()};b.querySelectorAll('[data-kng]').forEach(x=>x.onclick=()=>{KN.g=x.dataset.kng;KN.q='';b.querySelector('#knQ').value='';b.querySelectorAll('[data-kng]').forEach(y=>y.classList.toggle('on',y===x));draw()});draw()}
function knSetup(n){if(!n)return;const rzs=Object.keys(KN_RZ);let rz=rzs[Math.floor(Math.random()*rzs.length)];
  const b=xModal(n[1]+' '+n[2],`<form class="kgFm"><label>Raza<select name="rz">${rzs.map(r=>`<option${r===rz?' selected':''}>${r}</option>`).join('')}</select></label>
    <label>Nombre<span style="display:flex;gap:6px"><input name="nm" maxlength="40" value="${esc(knName(rz))}" style="flex:1"><button type="button" class="ghost" id="knRn" title="Otro nombre">🎲</button></span></label>
    <label>Qué vende<select name="rol">${Object.entries(KN_ROLES).map(([k,v])=>`<option value="${k}"${k===n[5]?' selected':''}>${v}</option>`).join('')}</select></label>
    <label>Nota para la historia <small>(la ven los jugadores al tocarlo)</small><textarea name="nd" rows="2" maxlength="400">${esc(n[6])}</textarea></label>
    <label>Cuántos<input name="k" type="number" min="1" max="10" value="1"></label>
    <div class="kgEd"><button type="submit" class="go">📍 Poner en el mapa</button><button type="button" class="ghost" id="knBk">Volver</button></div></form>`,{});
  const f=b.querySelector('form');b.querySelector('#knRn').onclick=()=>{f.nm.value=knName(f.rz.value)};f.rz.onchange=()=>{f.nm.value=knName(f.rz.value)};b.querySelector('#knBk').onclick=knPickDlg;
  f.onsubmit=ev=>{ev.preventDefault();const k=Math.max(1,Math.min(10,+f.k.value||1));const ids=[];for(let i=0;i<k;i++)ids.push(knPlace(n,f.rz.value,i?knName(f.rz.value):(f.nm.value.trim()||knName(f.rz.value)),f.rol.value,f.nd.value.trim(),i,k));
    xClose();if(ids[0]){MAP.sel={t:'f',id:ids[0]};renderTokens()}toast(`${n[1]} ${k>1?k+' PNJ':esc(f.nm.value.trim()||n[2])} en el mapa`)}}
function knPlace(n,rz,nm,rol,nd,i,k){const m=monById(n[4])||monById('commoner');const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();
  const cx=MAP.bg&&st.width?Math.min(.9,Math.max(.1,((sr.left+sr.width/2)-st.left)/st.width)):.5,cy=MAP.bg&&st.height?Math.min(.9,Math.max(.1,((sr.top+sr.height/2)-st.top)/st.height)):.5;
  const s=monSize(m?m.sz:'M');const ang=i*2.4,rad=i?s*.9*Math.sqrt(i):0;const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+i;
  setFicha(id,{img:'',em:n[1],mon:m?m.i:'commoner',name:String(nm).slice(0,40),ac:m?m.ac:10,hp:m?m.hp:4,hpMax:m?m.hp:4,x:Math.min(.97,Math.max(.03,cx+Math.cos(ang)*rad)),y:Math.min(.97,Math.max(.03,cy+Math.sin(ang)*rad)),s,m:MAP.view||'main',at:Date.now(),
    npc:1,oc:n[2],rz,rol:rol||'',nd:nd||'',tv:knStock(rol)});return id}
/* --- objetos hechos por el master para la tienda --- */
const KN_TY=[['obj','📦 Objeto común'],['arma','⚔️ Arma'],['arm','🛡️ Armadura o escudo'],['poc','🧪 Poción o consumible'],['mag','💎 Objeto mágico']];
const KN_TYC={arma:'Armas',arm:'Armaduras',poc:'Pociones',mag:'Objetos mágicos',obj:'Otros'};
const KN_RAR=['','Común','Poco común','Rara','Muy rara','Legendaria','Artefacto'];
function knTyOf(it){if(it.ty)return it.ty;if(it.w)return'arma';const c=it.c||'';return c==='Armas'?'arma':c==='Armaduras'?'arm':c==='Pociones'?'poc':c==='Objetos mágicos'?'mag':'obj'}
function knItemForm(it,C,ed){it=it||{};const ty=knTyOf(it);const w=it.w||(()=>{let k=null;try{k=it.n&&kWpnOf(it.n)}catch(e){}return k?{dmg:k[1],stat:k[2]==='r'?'dex':'str'}:{}})();const q=x=>esc(x==null?'':String(x));const cats=[...new Set([...C.map(x=>x[0]),'Objetos mágicos','Otros'])];
  return`<form class="kgFm knMan">${ed?`<p class="kgI">✏️ Editando <b>${esc(it.n)}</b></p>`:'<p class="kgI">Creá un objeto a tu gusto: lo que pongas acá es lo que le llega al que lo compre.</p>'}
  <div class="kgF3"><label>Tipo<select name="ty">${KN_TY.map(([k,t])=>`<option value="${k}"${ty===k?' selected':''}>${t}</option>`).join('')}</select></label><label>Categoría en la tienda<select name="c">${cats.map(x=>`<option${(it.c||KN_TYC[ty])===x?' selected':''}>${esc(x)}</option>`).join('')}</select></label></div>
  <label>Nombre<input name="n" maxlength="60" required value="${q(it.n)}" placeholder="Ej: Espada del rey caído"></label>
  <div class="knWf"><div class="kgF3"><label>Daño<input name="dmg" maxlength="20" value="${q(w.dmg||'1d8')}" placeholder="1d8"></label><label>Daño extra<input name="extra" maxlength="20" value="${q(w.extra)}" placeholder="ej: 1d6 fuego"></label></div>
    <div class="kgF3"><label>Bono mágico<select name="mg">${[0,1,2,3].map(n=>`<option value="${n}"${(+w.magic||0)===n?' selected':''}>${n?'+'+n:'Ninguno'}</option>`).join('')}</select></label><label>Usa<select name="st"><option value="str"${(w.stat||'str')==='str'?' selected':''}>Fuerza</option><option value="dex"${(w.stat||'str')==='dex'?' selected':''}>Destreza</option><option value="con"${(w.stat||'str')==='con'?' selected':''}>Constitución</option><option value="int"${(w.stat||'str')==='int'?' selected':''}>Inteligencia</option><option value="wis"${(w.stat||'str')==='wis'?' selected':''}>Sabiduría</option><option value="cha"${(w.stat||'str')==='cha'?' selected':''}>Carisma</option></select></label></div></div>
  <div class="knAf"><label>CA que da<input name="ac" maxlength="30" value="${q(it.ac)}" placeholder="ej: 14 + Des (máx 2), o +2 si es escudo"></label></div>
  <div class="knMf kgF3"><label>Rareza<select name="r">${KN_RAR.map(x=>`<option value="${esc(x)}"${(it.r||'')===x?' selected':''}>${x||'—'}</option>`).join('')}</select></label><label class="knChk"><input type="checkbox" name="at"${it.at?' checked':''}> Requiere sintonización</label></div>
  <div class="kgF3"><label>Precio (po)<input name="p" type="number" min="0" step="0.01" value="${it.p!=null?(+it.p||0)/100:10}"></label><label>Stock<input name="q" type="number" min="0" placeholder="∞" value="${+it.q>0?+it.q:''}"></label></div>
  <label>Descripción / efecto<textarea name="d" rows="3" maxlength="400" placeholder="Qué hace, cargas, propiedades… Ej: Cura 2d4+2 PG, o brilla cerca de orcos">${q(it.d)}</textarea></label>
  <div class="kgEd"><button type="submit" class="go">${ed?'💾 Guardar cambios':'➕ Agregar a la tienda'}</button>${ed?'<button type="button" class="ghost" data-knec="1">Cancelar</button>':''}</div></form>`}
function knItemBind(f){const up=()=>{const ty=f.ty.value;f.querySelector('.knWf').style.display=ty==='arma'?'':'none';f.querySelector('.knAf').style.display=ty==='arm'?'':'none';f.querySelector('.knMf').style.display=ty==='mag'||ty==='arma'||ty==='arm'?'':'none'};
  f.ty.onchange=()=>{const c=KN_TYC[f.ty.value];if(c&&[...f.c.options].some(o=>o.value===c))f.c.value=c;up()};up()}
function knItemRead(f,old){const ty=f.ty.value;const n=f.n.value.trim().slice(0,60);if(!n)return null;
  const o={n,p:Math.max(0,Math.round((+f.p.value||0)*100)),c:f.c.value||KN_TYC[ty]||'Otros',d:f.d.value.trim().slice(0,400),q:Math.max(0,Math.round(+f.q.value||0)),ty,cu:1};
  if(old&&+old.q===-1&&!o.q)o.q=-1;
  if(ty==='arma')o.w={dmg:(f.dmg.value.trim()||'1d6').slice(0,20),extra:f.extra.value.trim().slice(0,20),magic:+f.mg.value||0,stat:(['str','dex','con','int','wis','cha'].includes(f.st.value)?f.st.value:'str')};
  if(ty==='arm'&&f.ac.value.trim())o.ac=f.ac.value.trim().slice(0,30);
  if(ty==='mag'||ty==='arma'||ty==='arm'){if(f.r.value)o.r=f.r.value;if(f.at.checked)o.at=1}
  return o}
function knItemInfo(it){const w=it.w;return[w?`${w.dmg}${w.extra?' + '+w.extra:''}${w.magic?' · +'+w.magic+' mágica':''}`:'',it.ac?'CA '+it.ac:'',it.r||'',it.at?'sintonización':'',it.d].filter(Boolean).join(' · ')}
/* --- tienda del PNJ --- */
function knShop(fid,mode){const f0=MAP.fichas[fid];if(!f0)return;const boss=mapBoss();let tab=mode||'buy',cat='',q='',addCat='✍️ Crear objeto propio',addQ='',editIx=-1;
  const b=xModal(`${f0.em||'🛒'} ${esc(f0.name||'Tienda')}`,`<div class="knS"></div>`,{wide:true,onClose:()=>{KN.shopOpen=null}});KN.shopOpen=fid;
  const me=()=>VIEW?null:S;const pct=()=>{const f=MAP.fichas[fid]||{};return(+f.pct>0?+f.pct:rxShopPct())*(typeof kfMult==='function'?kfMult(f.fac):1)};const pr=p=>Math.max(1,Math.round(p*pct()/100));
  const write=tv=>setFicha(fid,{tv});
  const render=()=>{const f=MAP.fichas[fid];const box=b.querySelector('.knS');if(!f||!box){if(box)box.innerHTML='<p class="muted">Este PNJ ya no está en el mapa.</p>';return}const tv=Array.isArray(f.tv)?f.tv:[];const c=me();
    const head=`<div class="knTop">${f.rz||f.oc?`<small>${esc([f.rz,f.oc].filter(Boolean).join(' · '))}</small>`:''}${f.nd?`<p class="knNd">${esc(f.nd)}</p>`:''}${c&&!boss?`<b>💰 Tenés ${rxPrice(rxPurse(c))}</b>`:''}${(()=>{try{const fc=f.fac&&kfList().find(x=>x.id===f.fac);if(!fc)return'';const g=kgMineG();const r=g?+((fc.rep||{})[g.id])||0:0;const k=kfMult(f.fac);return`<small style="display:block">${esc(fc.em||'⚜️')} De ${esc(fc.n)}${g&&!boss?` · a ${esc(g.n)} los ve como <b>${kfLab(r)}</b>${k!==1?` (precios ${k<1?'−':'+'}${Math.round(Math.abs(1-k)*100)}%)`:''}`:''}</small>`}catch(e){return''}})()}</div>`;
    const tabs=`<div class="kgV">${[['buy','🛒 Comprar'],['sell','💰 Vender'],...(boss?[['add','➕ Agregar objetos']]:[])].map(([k,t])=>`<button type="button" data-knt="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div>`;
    let body='';
    if(tab==='buy'){const cats=[...new Set(tv.map(i=>i.c||'Otros'))];if(cat&&!cats.includes(cat))cat='';
      body=(cats.length>1?`<div class="knCh">${['',...cats].map(x=>`<button type="button" data-knc="${esc(x)}" class="${cat===x?'on':''}">${x?esc(x):'Todo'}</button>`).join('')}</div>`:'');
      const L=tv.map((it,ix)=>({it,ix})).filter(({it})=>!cat||(it.c||'Otros')===cat);
      body+=L.length?cats.filter(x=>!cat||x===cat).map(cn=>{const R=L.filter(({it})=>(it.c||'Otros')===cn);if(!R.length)return'';return`<div class="kgLv">${esc(cn)}</div>`+R.map(({it,ix})=>{const out=+it.q<0;
        return`<div class="knR"><div class="knRn"><b>${esc(it.n)}</b>${(it.cu||it.w||it.ac||it.r)?`<small>${esc(knItemInfo(it))}</small>`:it.d?`<small>${esc(it.d)}</small>`:''}${+it.q>0?`<small>Quedan ${+it.q}</small>`:''}</div>
        ${boss?`<label class="knPr">po <input type="number" min="0" step="0.01" value="${(+it.p||0)/100}" data-knp="${ix}"></label><label class="knPr">stock <input type="number" min="0" step="1" value="${+it.q>0?+it.q:''}" placeholder="∞" data-knq="${ix}"></label><button type="button" class="ghost" data-kne="${ix}" title="Editar este objeto">✏️</button><button type="button" class="ghost" data-knd="${ix}" title="Sacar de la tienda">✕</button>`
          :`<span class="knPz">${rxPrice(pr(+it.p||0))}</span><button type="button" data-knb="${ix}"${out?' disabled':''}>${out?'Agotado':'Comprar'}</button>`}</div>`}).join('')}).join(''):
        `<p class="muted">${boss?'Esta tienda no vende nada todavía. Tocá ➕ Agregar objetos.':(f.nd?'':'No tiene nada para vender.')}</p>`}
    else if(tab==='sell'){const names=new Map(tv.map(i=>[kNorm(i.n),i]));const L=c?(c.inv||[]).map((it,ix)=>({it,ix,s:names.get(kNorm(it.name))})).filter(x=>x.s&&+x.it.qty>0):[];
      body=!c?'<p class="muted">Abrí tu personaje para vender.</p>':L.length?`<p class="kgI">Te compra a la mitad de lo que lo vende.</p>`+L.map(({it,ix,s})=>`<div class="knR"><div class="knRn"><b>${esc(it.name)}</b><small>Tenés ${+it.qty}</small></div><span class="knPz">${rxPrice(Math.max(1,Math.floor(pr(+s.p||0)/2)))}</span><button type="button" data-kns="${ix}">Vender 1</button></div>`).join('')
        :'<p class="muted">No tenés nada de lo que este PNJ compra (solo compra lo mismo que vende).</p>'}
    else if(tab==='add'){const C=knCat();const have=new Set(tv.map(i=>kNorm(i.n)));const qq=kNorm(addQ);
      let L;if(qq){L=C.flatMap(([cn,A])=>A.map(i=>Object.assign({c:cn},i))).filter(i=>kNorm(i.n).includes(qq))}else if(addCat==='📜 Pergamino de un conjuro'||addCat==='✍️ Crear objeto propio'||addCat==='🧪 Mis creaciones'){L=[]}else L=((C.find(x=>x[0]===addCat)||[0,[]])[1]).map(i=>Object.assign({c:addCat},i));
      body=`<input id="knAQ" placeholder="Buscar en todo el catálogo…" value="${esc(addQ)}"><div class="knCh">${['✍️ Crear objeto propio',...(jHbList().some(h=>h.k!=='conj')?['🧪 Mis creaciones']:[]),...C.map(x=>x[0]),'📜 Pergamino de un conjuro'].map(x=>`<button type="button" data-kna="${esc(x)}" class="${!qq&&addCat===x?'on':''}">${esc(x)}</button>`).join('')}</div>`;
      if(!qq&&addCat==='✍️ Crear objeto propio')body+=knItemForm(editIx>=0?tv[editIx]:null,C,editIx>=0);
      else if(!qq&&addCat==='🧪 Mis creaciones')body+=`<p class="kgI">Tus objetos caseros (🧪). Ponele precio y sumalo a la tienda.</p><div class="knAl">${jHbList().map((h,i)=>({h,i})).filter(x=>x.h.k!=='conj').map(({h,i})=>`<div class="knR"><div class="knRn"><b>${esc(h.name)}</b><small>${esc(jHbDesc(h))}</small></div><label class="knPr">po <input type="number" min="0" step="1" value="${h.k==='arma'?50:100}" data-knhp="${i}"></label><button type="button" data-knh="${i}"${have.has(kNorm(h.name))?' disabled':''}>${have.has(kNorm(h.name))?'✓ Ya vende':'➕'}</button></div>`).join('')}</div>`;
      else if(!qq&&addCat==='📜 Pergamino de un conjuro')body+=`<input id="knSp" placeholder="Nombre del conjuro (ej: bola de fuego)"><div id="knSpL"></div>`;
      else body+=`<div class="knAl">${L.map(i=>`<div class="knR"><div class="knRn"><b>${esc(i.n)}</b><small>${esc([i.c!==addCat||qq?i.c:'',i.d].filter(Boolean).join(' · '))}</small></div><span class="knPz">${rxPrice(i.p)}</span><button type="button" data-kny="${esc(i.c)}|${esc(i.n)}"${have.has(kNorm(i.n))?' disabled':''}>${have.has(kNorm(i.n))?'✓ Ya vende':'➕'}</button></div>`).join('')||'<p class="muted">Nada con ese nombre.</p>'}</div>`+
        (!qq?`<button type="button" class="ghost" data-knall="1" style="width:100%;margin-top:6px">➕ Agregar toda esta categoría</button>`:'')}
    const pctH=boss&&tab!=='add'?`<div class="knFoot"><label>Rol <select data-knrol="1">${Object.entries(KN_ROLES).map(([k,v])=>`<option value="${k}"${(f.rol||'')===k?' selected':''}>${v}</option>`).join('')}</select></label><label>Precios al <input type="number" min="10" max="500" step="10" value="${+f.pct||100}" data-knpct="1" style="width:64px">%</label>${tv.length?'<button type="button" class="ghost" data-knclr="1">🗑️ Vaciar tienda</button>':''}</div>`:'';
    box.innerHTML=head+tabs+body+pctH;
    box.querySelectorAll('[data-knt]').forEach(x=>x.onclick=()=>{tab=x.dataset.knt;editIx=-1;render()});box.querySelectorAll('[data-knc]').forEach(x=>x.onclick=()=>{cat=x.dataset.knc;render()});
    box.querySelectorAll('[data-kna]').forEach(x=>x.onclick=()=>{addCat=x.dataset.kna;addQ='';editIx=-1;render()});
    const aq=box.querySelector('#knAQ');if(aq)aq.oninput=()=>{addQ=aq.value;const p=aq.selectionStart;render();const n=box.querySelector('#knAQ');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}};
    const tvC=()=>(MAP.fichas[fid].tv||[]).map(i=>Object.assign({},i));
    box.querySelectorAll('[data-kny]').forEach(x=>x.onclick=()=>{const[cn,n]=x.dataset.kny.split('|');const it=knFind(n);if(!it)return;const T=tvC();T.push({n:it.n,p:it.p,c:cn||it.c,d:it.d||'',q:0});write(T);render()});
    const al=box.querySelector('[data-knall]');if(al)al.onclick=()=>{const C=knCat();const L=((C.find(x=>x[0]===addCat)||[0,[]])[1]);const T=tvC();const h=new Set(T.map(i=>kNorm(i.n)));L.forEach(i=>{if(!h.has(kNorm(i.n)))T.push({n:i.n,p:i.p,c:addCat,d:i.d||'',q:0})});write(T);toast('➕ Agregué '+addCat);render()};
    const mf=box.querySelector('.knMan');if(mf){knItemBind(mf);const ec=mf.querySelector('[data-knec]');if(ec)ec.onclick=()=>{editIx=-1;tab='buy';render()};
      mf.onsubmit=ev=>{ev.preventDefault();const T=tvC();const ed=editIx>=0&&T[editIx];const o=knItemRead(mf,ed);if(!o)return;if(ed){T[editIx]=o;editIx=-1;write(T);toast('💾 '+o.n+' guardado');tab='buy';render();return}
        T.push(o);write(T);toast('➕ '+o.n+' agregado a la tienda');render()}}
    box.querySelectorAll('[data-kne]').forEach(x=>x.onclick=()=>{editIx=+x.dataset.kne;tab='add';addCat='✍️ Crear objeto propio';addQ='';render();try{b.querySelector('.knMan').scrollIntoView({block:'start'})}catch(e){}});
    box.querySelectorAll('[data-knh]').forEach(x=>x.onclick=()=>{const h=jHbList()[+x.dataset.knh];if(!h)return;const pi=box.querySelector(`[data-knhp="${x.dataset.knh}"]`);const T=tvC();
      const o={n:h.name,p:Math.max(0,Math.round((+(pi&&pi.value)||0)*100)),c:h.k==='arma'?'Armas':'Objetos mágicos',d:h.txt||'',q:0,ty:h.k==='arma'?'arma':'mag',cu:1};if(h.k==='arma')o.w={dmg:h.dmg||'1d6',extra:h.extra||'',magic:+h.magic||0,stat:h.stat==='dex'?'dex':'str'};
      T.push(o);write(T);toast('➕ '+h.name+' agregado a la tienda');render()});
    const sp=box.querySelector('#knSp');if(sp){const PR=[1500,2500,25000,50000,250000,500000,1500000,2500000,5000000,25000000];const dr=()=>{const k=kNorm(sp.value);const L=k.length<2?[]:SPELLS.filter(s=>kNorm(s.n).includes(k)||kNorm(s.e).includes(k)).slice(0,25);
        box.querySelector('#knSpL').innerHTML=L.map(s=>`<div class="knR"><div class="knRn"><b>Pergamino de ${esc(s.n)}</b><small>${LV[s.l]}</small></div><span class="knPz">${rxPrice(PR[s.l])}</span><button type="button" data-knsp="${esc(s.i)}">➕</button></div>`).join('')||(k.length<2?'':'<p class="muted">No encontré ese conjuro.</p>');
        box.querySelectorAll('[data-knsp]').forEach(x=>x.onclick=()=>{const s=SPI[x.dataset.knsp];if(!s)return;const T=tvC();T.push({n:'Pergamino de '+s.n,p:PR[s.l],c:'Pergaminos',d:LV[s.l]+'; se gasta al leerlo',q:0});write(T);toast('📜 Pergamino de '+s.n+' agregado');x.disabled=true;x.textContent='✓'})};sp.oninput=dr}
    box.querySelectorAll('[data-knp]').forEach(x=>x.onchange=()=>{const T=tvC();const i=+x.dataset.knp;if(!T[i])return;T[i].p=Math.max(0,Math.round((+x.value||0)*100));write(T)});
    box.querySelectorAll('[data-knq]').forEach(x=>x.onchange=()=>{const T=tvC();const i=+x.dataset.knq;if(!T[i])return;T[i].q=Math.max(0,Math.round(+x.value||0));write(T)});
    box.querySelectorAll('[data-knd]').forEach(x=>x.onclick=()=>{const T=tvC();T.splice(+x.dataset.knd,1);write(T);render()});
    const rl=box.querySelector('[data-knrol]');if(rl)rl.onchange=()=>{const r=rl.value;const T=tvC();const h=new Set(T.map(i=>kNorm(i.n)));const add=knStock(r).filter(i=>!h.has(kNorm(i.n)));setFicha(fid,{rol:r,tv:T.length?T:add});if(T.length&&add.length&&confirm('¿Le agrego también lo típico de '+KN_ROLES[r]+'?'))setFicha(fid,{tv:T.concat(add)});render()};
    const pc=box.querySelector('[data-knpct]');if(pc)pc.onchange=()=>{setFicha(fid,{pct:Math.max(10,Math.min(500,+pc.value||100))});render()};
    const cl=box.querySelector('[data-knclr]');if(cl)cl.onclick=()=>{if(confirm('¿Sacar todo lo que vende?')){write([]);render()}};
    box.querySelectorAll('[data-knb]').forEach(x=>x.onclick=()=>{const c=me();if(!c)return toast('Abrí tu personaje para comprar');const T=tvC();const it=T[+x.dataset.knb];if(!it)return;if(+it.q<0)return toast('Está agotado');
      const cost=pr(+it.p||0);if(!rxPay(c,cost))return toast('💸 No te alcanza: cuesta '+rxPrice(cost));const pk=(knFind(it.n)||{}).k||1;
      const ex=(c.inv=c.inv||[]).find(y=>kNorm(y.name)===kNorm(it.n));const nt=(it.cu||it.w||it.ac||it.r)?knItemInfo(it):(it.d||'');if(ex)ex.qty=(+ex.qty||0)+pk;else c.inv.push({name:it.n,qty:pk,note:nt});
      if(it.w){c.attacks=c.attacks||[];if(!c.attacks.some(a=>kNorm(a.name)===kNorm(it.n)))c.attacks.push({name:it.n,stat:(['str','dex','con','int','wis','cha'].includes(it.w.stat)?it.w.stat:'str'),magic:+it.w.magic||0,dmg:it.w.dmg||'1d6',extra:it.w.extra||'',extraTxt:it.d||'',shop:1});}
      if(+it.q>0){it.q=+it.q-1;if(!it.q)it.q=-1;write(T)}save();try{buildInv();buildAtks()}catch(e){}toast('🛒 Compraste '+it.n+' por '+rxPrice(cost));try{xMsg('🛒 '+(c.name||'')+' le compra '+it.n+' a '+(f.name||'un PNJ'))}catch(e){}render()});
    box.querySelectorAll('[data-kns]').forEach(x=>x.onclick=()=>{const c=me();if(!c)return;const it=c.inv[+x.dataset.kns];const s=it&&tv.find(i=>kNorm(i.n)===kNorm(it.name));if(!s)return;const each=Math.max(1,Math.floor(pr(+s.p||0)/2));
      it.qty=Math.max(0,(+it.qty||0)-1);const k=c.coins=Object.assign({},c.coins||{});let v=(+k.pc||0)+10*(+k.pp||0)+100*(+k.po||0)+each;k.po=Math.floor(v/100);k.pp=Math.floor(v%100/10);k.pc=v%10;
      save();try{buildInv()}catch(e){}toast('💰 Vendiste '+it.name+' por '+rxPrice(each));render()})};
  KN.shopRender=render;render()}
/* ficha del PNJ para los jugadores (sin stats) */
function knCard(fid){const f=MAP.fichas[fid];if(!f)return;if(Array.isArray(f.tv)&&f.tv.length)return knShop(fid);
  xModal(`${f.em||'🧑'} ${esc(f.name||'PNJ')}`,`<div class="knTop">${f.rz||f.oc?`<small>${esc([f.rz,f.oc].filter(Boolean).join(' · '))}</small>`:''}${f.nd?`<p class="knNd">${esc(f.nd)}</p>`:'<p class="muted">No tiene nada para vender.</p>'}</div>`,{})}
/* para el master: bloque del PNJ en su ficha de stats */
{const _knmh=monHtml;monHtml=function(m,fid){let h=_knmh.apply(this,arguments);try{const f=fid&&MAP.fichas[fid];if(f&&f.npc&&mapBoss()){h=h.replace(/(<span class="monEm">)[^<]*(<\/span>)/,'$1'+(f.em||'🧑')+'$2');
    const tv=Array.isArray(f.tv)?f.tv.length:0;const blk=`<div class="knBlk"><div><b>${esc([f.rz,f.oc].filter(Boolean).join(' · '))}</b>${f.nd?`<small>${esc(f.nd)}</small>`:''}</div>
      <div class="knBb"><button type="button" data-knm="shop">🛒 Tienda${tv?' ('+tv+')':''}</button><button type="button" class="ghost" data-knm="ed">✏️ Datos</button></div></div>`;
    h=h.replace(/(<button class="msX" data-mo="x">✕<\/button><\/div>)/,'$1'+blk)}}catch(e){}return h};
  const _knbm=bindMon;bindMon=function(box,m,fid){const r=_knbm.apply(this,arguments);try{box.querySelectorAll('[data-knm]').forEach(x=>x.onclick=ev=>{ev.stopPropagation();if(x.dataset.knm==='shop')knShop(fid,(MAP.fichas[fid].tv||[]).length?'buy':'add');else knEdit(fid)})}catch(e){}return r}}
function knEdit(fid){const f=MAP.fichas[fid];if(!f)return;const rzs=Object.keys(KN_RZ);
  const b=xModal('✏️ '+esc(f.name||'PNJ'),`<form class="kgFm"><label>Nombre<input name="nm" maxlength="40" value="${esc(f.name||'')}"></label><div class="kgF3"><label>Raza<select name="rz">${[...rzs,'Otra'].map(r=>`<option${r===f.rz?' selected':''}>${r}</option>`).join('')}</select></label><label>Oficio<input name="oc" maxlength="40" value="${esc(f.oc||'')}"></label><label>Ícono<input name="em" maxlength="4" value="${esc(f.em||'')}"></label></div>
    <label>Facción <small>(cambia sus precios según la reputación)</small><select name="fac"><option value="">— ninguna —</option>${(typeof kfList==='function'?kfList():[]).map(x=>`<option value="${x.id}"${f.fac===x.id?' selected':''}>${esc(x.em||'')} ${esc(x.n)}</option>`).join('')}</select></label><label>Nota para la historia<textarea name="nd" rows="3" maxlength="400">${esc(f.nd||'')}</textarea></label><div class="kgEd"><button type="submit" class="go">💾 Guardar</button></div></form>`,{});
  const fm=b.querySelector('form');fm.onsubmit=ev=>{ev.preventDefault();setFicha(fid,{name:fm.nm.value.trim().slice(0,40)||f.name,rz:fm.rz.value,oc:fm.oc.value.trim(),em:fm.em.value.trim()||f.em,nd:fm.nd.value.trim(),fac:fm.fac.value});xClose();try{openMiniF(fid)}catch(e){}}}
/* tocar un PNJ: los jugadores ven su tienda o su nota */
{const _knbt=bindTok;bindTok=function(el){_knbt.apply(this,arguments);el.addEventListener('pointerup',ev=>{const t=el._t;if(!t||t.t!=='f'||!t.f||!t.f.npc||mapBoss()||t.mv)return;setTimeout(()=>knCard(t.id),30)})}}
{const _knrt=renderTokens;renderTokens=function(){const r=_knrt.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;const f=t&&t.t==='f'&&t.f;const has=f&&f.npc&&Array.isArray(f.tv)&&f.tv.length;let b=el.querySelector(':scope>.knTag');
    if(!has){if(b)b.remove();return}if(!b){b=document.createElement('span');b.className='knTag';b.textContent='🛒';el.appendChild(b)}})}catch(e){}if(KN.shopOpen&&KN.shopRender&&!$('xModal').hidden){clearTimeout(KN.rt);KN.rt=setTimeout(()=>{try{KN.shopRender()}catch(e){}},250)}return r}}
(function(){try{const mb=$('mapMon');if(mb&&!$('mapNpc')){mb.insertAdjacentHTML('afterend','<button id="mapNpc" title="Poner PNJ: comerciantes, guardias, aventureros…">🧑 PNJ</button>');$('mapNpc').onclick=knPickDlg}}catch(e){}
  const st=document.createElement('style');st.textContent=`.knG{flex-wrap:wrap}.knG button{flex:1 1 30%}.knI{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin:0 0 6px;padding:8px 10px;background:transparent;color:inherit;border:1px solid rgba(140,90,30,.35);box-shadow:none}
.knI small{display:block;opacity:.75;font-size:.8em;font-weight:400}.knE{font-size:1.6em}.knTop{margin-bottom:6px}.knTop small{opacity:.75}.knNd{margin:4px 0;font-style:italic}
.knR{display:flex;align-items:center;gap:8px;padding:6px 2px;border-bottom:1px solid rgba(140,90,30,.18)}.knRn{flex:1;min-width:0;display:flex;flex-direction:column}.knRn small{opacity:.72;font-size:.78em}.knPz{white-space:nowrap;font-weight:600;font-size:.9em}
.knR button{flex:none;padding:5px 9px}.knR button:disabled{opacity:.4;filter:grayscale(1)}.knPr{display:flex;flex-direction:column;font-size:.7em;opacity:.9}.knPr input{width:70px;padding:3px}.knCh{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}.knCh button{padding:4px 8px;font-size:.82em;background:transparent;color:inherit;border:1.5px solid rgba(140,90,30,.4);box-shadow:none}
.knCh button.on{background:var(--acc,#c8902e);color:#fff;border-color:var(--acc,#c8902e)}#knAQ,#knSp{width:100%;box-sizing:border-box;padding:7px;margin-top:6px}.knFoot{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px;font-size:.85em}
.knBlk{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:6px 8px;margin:4px 0;border:1px dashed rgba(140,90,30,.5);border-radius:8px}.knBlk small{display:block;opacity:.75}.knBb{display:flex;gap:6px;flex:none}
.tok>.knTag{position:absolute;right:-4px;top:-4px;font-size:13px;line-height:1;background:#fff;border-radius:50%;padding:2px;box-shadow:0 1px 3px rgba(0,0,0,.5);pointer-events:none;z-index:3}`;(document.body||document.head).appendChild(st)})();
/* ======= 🪑 Objetos sobre cualquier mapa (también los subidos como imagen) ======= */
const KO={img:{}};
function knObjImg(k){if(KO.img[k])return KO.img[k];try{if(typeof mkObj!=='function')return'';const D=mkObj(k);const s=D[3]||1;const C=MK_C,W=Math.ceil(s*C*1.35),Z=2;const cv=document.createElement('canvas');cv.width=cv.height=W*Z;const cx=cv.getContext('2d');cx.scale(Z,Z);
  mkDrawObj(cx,{k,x:W/2/C,y:W/2/C,s,r:0});return KO.img[k]=cv.toDataURL('image/png')}catch(e){return''}}
function knObjDlg(){if(!MESA.db||!mapBoss())return toast('Los objetos los pone el master');
  const b=xModal('🪑 Poner un objeto',`<p class="kgI">Sirve en cualquier mapa, también en uno que subiste como imagen. Después lo movés, lo agrandás o lo rotás como cualquier ficha.</p><div class="koG">${MK_OBJS.map(o=>`<button type="button" data-ko="${o[0]}" title="${esc(o[1])}"><img alt="" src="${knObjImg(o[0])}"><small>${esc(o[1])}</small></button>`).join('')}</div>`,{wide:true});
  b.querySelectorAll('[data-ko]').forEach(x=>x.onclick=()=>{knObjPlace(x.dataset.ko);xClose()})}
function knObjPlace(k){const D=mkObj(k);const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();
  const x=MAP.bg&&st.width?Math.min(.95,Math.max(.05,((sr.left+sr.width/2)-st.left)/st.width)):.5,y=MAP.bg&&st.height?Math.min(.95,Math.max(.05,((sr.top+sr.height/2)-st.top)/st.height)):.5;
  const g=(typeof cmbGrid==='function'?cmbGrid():{gw:20})||{gw:20};const id='o'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  setFicha(id,{img:'',ob:k,em:D[2]||D[4]||'📦',name:D[1],x,y,s:Math.max(.03,(D[3]||1)*1.35/(g.gw||20)),m:MAP.view||'main',at:Date.now()});MAP.sel={t:'f',id};renderTokens();toast('🪑 '+D[1]+' en el mapa: arrastralo a donde quieras')}
{const _kort=renderTokens;renderTokens=function(){try{Object.values(MAP.fichas||{}).forEach(f=>{if(f&&f.ob&&!f.img){const u=knObjImg(f.ob);if(u)f.img=u}})}catch(e){}const r=_kort.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;const o=!!(t&&t.t==='f'&&t.f&&t.f.ob);el.classList.toggle('kob',o);if(o)el.style.zIndex='1'})}catch(e){}return r}}
(function(){try{const nb=$('mapNpc')||$('mapMon');if(nb&&!$('mapObj')){nb.insertAdjacentHTML('afterend','<button id="mapObj" title="Poner objetos: mesas, barriles, árboles… sobre cualquier mapa">🪑 Objeto</button>');$('mapObj').onclick=knObjDlg}}catch(e){}
  const st=document.createElement('style');st.textContent=`.koG{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px}.koG button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px;background:transparent;color:inherit;border:1px solid rgba(140,90,30,.35);box-shadow:none}.koG img{width:46px;height:46px;object-fit:contain}.koG small{font-size:.72em;line-height:1.1}.tok.kob .tn{display:none}.tok.kob:not(.sel) .hb{display:none}`;(document.body||document.head).appendChild(st)})();
/* ======= 🌦️ Clima visible en el mapa ======= */
const KW_T={'':'☀️ Despejado',lluvia:'🌧️ Lluvia',tormenta:'⛈️ Tormenta',nieve:'❄️ Nieve',niebla:'🌫️ Niebla',viento:'🍂 Viento',ceniza:'🌋 Ceniza'};
const KW_SND={lluvia:'lluvia',tormenta:'tormenta',viento:'viento',nieve:'viento'};
const KW={cv:null,ps:[],raf:0,k:'',fl:0,last:0,off:false};try{KW.off=localStorage.getItem('kwOff')==='1'}catch(e){}
function kwOf(){const m=(MAP.metas||{})[MAP.view||'main']||{};return KW_T[m.wx]!=null?m.wx||'':''}
function kwApply(){const k=MAP.open&&!KW.off?kwOf():'';if(k===KW.k&&(k?KW.raf:!KW.raf))return;KW.k=k;KW.ps=[];if(!k){cancelAnimationFrame(KW.raf);KW.raf=0;if(KW.cv)KW.cv.hidden=true;return}
  if(!KW.cv){KW.cv=document.createElement('canvas');KW.cv.id='kWx';document.body.appendChild(KW.cv)}KW.cv.hidden=false;if(!KW.raf){KW.last=performance.now();KW.raf=requestAnimationFrame(kwTick)}}
function kwSpawn(k,W,H,init){const r=Math.random;const y=init?r()*H:-20;
  if(k==='lluvia'||k==='tormenta')return{x:r()*(W+200)-100,y,v:700+r()*400,l:10+r()*14,a:.25+r()*.35};
  if(k==='nieve')return{x:r()*W,y,v:30+r()*50,s:1.5+r()*3,ph:r()*6,a:.6+r()*.4};
  if(k==='ceniza')return{x:r()*W,y,v:20+r()*35,s:1+r()*2.2,ph:r()*6,a:.4+r()*.5,c:r()<.25};
  if(k==='viento')return{x:init?r()*W:-40,y:r()*H,v:260+r()*260,s:2+r()*3,ph:r()*6,a:.5+r()*.4,c:['#b5772f','#8a6a2a','#c9a15a','#6f8a3a'][Math.floor(r()*4)]};
  if(k==='niebla')return{x:r()*W,y:r()*H,v:8+r()*14,s:120+r()*180,a:.10+r()*.12};return null}
function kwTick(t){KW.raf=0;const k=KW.k;if(!k||!KW.cv)return;const sc=$('mapScroll');const vw=$('mapView');if(!sc||!vw||vw.hidden||document.hidden){KW.raf=requestAnimationFrame(kwTick);return}
  const R0=sc.getBoundingClientRect(),G=($('mapStage')||sc).getBoundingClientRect();const R={left:Math.max(R0.left,G.left),top:Math.max(R0.top,G.top)};R.width=Math.min(R0.right,G.right)-R.left;R.height=Math.min(R0.bottom,G.bottom)-R.top;const cv=KW.cv;if(R.width<4||R.height<4){cv.style.width='0px';KW.raf=requestAnimationFrame(kwTick);return}const W=Math.max(1,Math.round(R.width)),H=Math.max(1,Math.round(R.height));const st=cv.style;st.left=R.left+'px';st.top=R.top+'px';st.width=W+'px';st.height=H+'px';
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const dt=Math.min(.05,(t-KW.last)/1000||.016);KW.last=t;const cx=cv.getContext('2d');cx.clearRect(0,0,W,H);
  const N={lluvia:W*H/5200,tormenta:W*H/3600,nieve:W*H/7000,ceniza:W*H/9000,viento:W*H/26000,niebla:14}[k]||0;const P=KW.ps;while(P.length<Math.min(N,420))P.push(kwSpawn(k,W,H,P.length<N*.9&&!KW.init));KW.init=1;
  if(k==='lluvia'||k==='tormenta'){cx.lineCap='round';cx.strokeStyle='rgba(190,210,235,1)';const sl=k==='tormenta'?.35:.18;
    P.forEach((p,i)=>{p.y+=p.v*dt;p.x+=p.v*sl*dt;if(p.y>H+20||p.x>W+60)P[i]=kwSpawn(k,W,H,false);cx.globalAlpha=p.a;cx.lineWidth=1.2;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.l*sl,p.y-p.l);cx.stroke()});
    cx.globalAlpha=1;cx.fillStyle=k==='tormenta'?'rgba(20,30,50,.18)':'rgba(30,40,60,.08)';cx.fillRect(0,0,W,H);
    if(k==='tormenta'){if(KW.fl<=0&&Math.random()<dt*.18)KW.fl=.5;if(KW.fl>0){KW.fl-=dt;const a=KW.fl>.38||(KW.fl<.25&&KW.fl>.18)?.55:0;if(a){cx.fillStyle='rgba(235,240,255,'+a+')';cx.fillRect(0,0,W,H)}}}}
  else if(k==='nieve'||k==='ceniza'){P.forEach((p,i)=>{p.ph+=dt;p.y+=p.v*dt;p.x+=Math.sin(p.ph)*18*dt+(k==='ceniza'?8*dt:0);if(p.y>H+10)P[i]=kwSpawn(k,W,H,false);
      cx.globalAlpha=p.a;cx.fillStyle=k==='nieve'?'#fff':(p.c?'#ff8a3a':'#5d5650');cx.beginPath();cx.arc(p.x,p.y,p.s,0,7);cx.fill()});cx.globalAlpha=1;
    cx.fillStyle=k==='nieve'?'rgba(220,235,255,.10)':'rgba(70,45,30,.14)';cx.fillRect(0,0,W,H)}
  else if(k==='viento'){P.forEach((p,i)=>{p.ph+=dt*6;p.x+=p.v*dt;p.y+=Math.sin(p.ph)*30*dt;if(p.x>W+40)P[i]=kwSpawn(k,W,H,false);cx.globalAlpha=p.a;cx.fillStyle=p.c;cx.save();cx.translate(p.x,p.y);cx.rotate(p.ph);cx.beginPath();cx.ellipse(0,0,p.s*1.6,p.s*.8,0,0,7);cx.fill();cx.restore();
      cx.globalAlpha=.12;cx.strokeStyle='#fff';cx.lineWidth=1;cx.beginPath();cx.moveTo(p.x-60,p.y);cx.lineTo(p.x-14,p.y);cx.stroke()});cx.globalAlpha=1}
  else if(k==='niebla'){P.forEach(p=>{p.x+=p.v*dt;if(p.x-p.s>W)p.x=-p.s;const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s);g.addColorStop(0,'rgba(225,230,235,'+p.a+')');g.addColorStop(1,'rgba(225,230,235,0)');cx.fillStyle=g;cx.fillRect(p.x-p.s,p.y-p.s,p.s*2,p.s*2)});
    cx.fillStyle='rgba(215,220,228,.08)';cx.fillRect(0,0,W,H)}
  KW.raf=requestAnimationFrame(kwTick)}
async function kwSet(id,k,snd){if(!mapBoss()||!MESA.db)return;id=id||MAP.view||'main';try{await ensureMainMeta()}catch(e){}MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{wx:k});kwApply();
  try{await MESA.db.doc('mapameta/'+id).set({wx:k},{merge:true})}catch(e){return toast('No se pudo cambiar el clima')}
  if(snd&&KW_SND[k]!=null)try{await xSndSet(KW_SND[k])}catch(e){}else if(snd&&!k)try{const s=(MAP.metas._snd||{}).k;if(['lluvia','tormenta','viento'].includes(s))await xSndSet('')}catch(e){}
  postRoll({k:'msg',m:(k?KW_T[k]:'☀️ Se despejó')+' en '+mapName(id)})}
function kwDlg(){const boss=mapBoss();const cur=kwOf();
  const b=xModal('🌦️ Clima en el mapa',`${boss?`<div class="koG kwG">${Object.entries(KW_T).map(([k,v])=>`<button type="button" data-kw="${k}" class="${cur===k?'on':''}"><span style="font-size:1.8em">${v.split(' ')[0]}</span><small>${v.replace(/^\S+\s/,'')}</small></button>`).join('')}</div>
    <label style="display:flex;gap:6px;align-items:center;margin:8px 0"><input type="checkbox" id="kwSnd" checked> Poner también el sonido que va</label><p class="kgI">Lo ven todos en este mapa (${esc(mapName(MAP.view||'main'))}).</p>`:`<p>Ahora: <b>${KW_T[cur]}</b></p>`}
    <label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="kwOff"${KW.off?' checked':''}> No mostrar el clima en este aparato (si anda lento)</label>`,{});
  b.querySelectorAll('[data-kw]').forEach(x=>x.onclick=()=>{kwSet(null,x.dataset.kw,b.querySelector('#kwSnd').checked);xClose()});
  b.querySelector('#kwOff').onchange=e=>{KW.off=e.target.checked;try{localStorage.setItem('kwOff',KW.off?'1':'0')}catch(er){}KW.k='~';kwApply()}}
{const _kwta=todApply;todApply=function(){const r=_kwta.apply(this,arguments);try{kwApply()}catch(e){}return r}}
{const _kwrm=renderMap;renderMap=function(){const r=_kwrm.apply(this,arguments);try{kwApply()}catch(e){}return r}}
setInterval(()=>{try{kwApply()}catch(e){}},1500);
/* ======= 🎬 Escenas preparadas ======= */
function ksList(){return Object.entries(MAP.metas||{}).filter(([k,v])=>k.startsWith('_sc_')&&v&&!v.gone&&v.n).map(([k,v])=>Object.assign({},v,{id:k.slice(4)})).sort((a,b)=>(+a.o||0)-(+b.o||0))}
async function ksPut(o){const k='_sc_'+o.id;MAP.metas[k]=o;try{await MESA.db.doc('mapameta/'+k).set(o)}catch(e){toast('No se pudo guardar la escena (¿imagen muy pesada?)')}}
async function ksDel(id){const k='_sc_'+id;MAP.metas[k]={gone:1};try{await MESA.db.doc('mapameta/'+k).set({gone:1})}catch(e){}}
function ksDlg(){if(!mapBoss())return;const L=ksList();
  const b=xModal('🎬 Escenas preparadas',`<p class="kgI">Armá antes de jugar cada momento de la historia: con un toque cambia el mapa, lleva al grupo, pone la hora, el clima, el sonido y les muestra a todos un texto o una imagen.</p>
    <div id="ksL">${L.length?L.map((s,i)=>`<div class="knR"><div class="knRn"><b>🎬 ${esc(s.n)}</b><small>${esc([s.v?mapName(s.v):'',s.tod?TOD[s.tod][0]+' '+TOD[s.tod][1]:'',s.wx?KW_T[s.wx]:'',s.snd?XSND[s.snd]:'',s.img?'🖼️ imagen':''].filter(Boolean).join(' · '))}</small></div>
      <button type="button" class="go" data-ksg="${i}">▶️ Lanzar</button><button type="button" class="ghost" data-kse="${i}">✏️</button><button type="button" class="ghost" data-ksd="${i}">🗑️</button></div>`).join(''):'<p class="muted">Todavía no armaste ninguna escena.</p>'}</div>
    <button type="button" class="go" id="ksNew" style="width:100%;margin-top:8px">➕ Nueva escena</button>`,{wide:true});
  b.querySelector('#ksNew').onclick=()=>ksEdit(-1);b.querySelectorAll('[data-kse]').forEach(x=>x.onclick=()=>ksEdit(+x.dataset.kse));b.querySelectorAll('[data-ksg]').forEach(x=>x.onclick=()=>ksGo(L[+x.dataset.ksg]));
  b.querySelectorAll('[data-ksd]').forEach(x=>x.onclick=async()=>{if(!confirm('¿Borrar la escena '+L[+x.dataset.ksd].n+'?'))return;await ksDel(L[+x.dataset.ksd].id);ksDlg()})}
function ksEdit(i){const L=ksList();const s=i>=0?Object.assign({},L[i]):{n:'',v:MAP.view||'main',go:1,tod:'',wx:'',snd:'-',txt:'',img:''};const maps=mapList();
  const opt=(o,v)=>Object.entries(o).map(([k,t])=>`<option value="${k}"${(v||'')===k?' selected':''}>${t}</option>`).join('');
  const b=xModal(i>=0?'✏️ Editar escena':'➕ Nueva escena',`<form class="kgFm"><label>Nombre<input name="n" maxlength="50" required value="${esc(s.n)}" placeholder="Ej: Llegada a la taberna del Pony"></label>
    <label>Mapa<select name="v"><option value="">— no cambiar —</option>${maps.map(m=>`<option value="${esc(m.id)}"${s.v===m.id?' selected':''}>${esc(m.name)}</option>`).join('')}</select></label>
    <label style="flex-direction:row;display:flex;gap:6px;align-items:center"><input type="checkbox" name="go"${s.go?' checked':''}> 🚶 Llevar al grupo a ese mapa</label>
    <div class="kgF3"><label>Hora<select name="tod"><option value="">— no cambiar —</option>${opt(Object.fromEntries(Object.entries(TOD).map(([k,v])=>[k,v[0]+' '+v[1]])),s.tod)}</select></label>
    <label>Clima<select name="wx"><option value="-"${s.wx==null||s.wx==='-'?' selected':''}>— no cambiar —</option>${opt(KW_T,s.wx==='-'?'~':s.wx)}</select></label>
    <label>Sonido<select name="snd"><option value="-"${s.snd==null||s.snd==='-'?' selected':''}>— no cambiar —</option>${opt(XSND,s.snd==='-'?'~':s.snd)}</select></label></div>
    <label>Texto para leerles <small>(les aparece en pantalla)</small><textarea name="txt" rows="4" maxlength="1500" placeholder="Ej: La lluvia golpea los vidrios de la taberna. Adentro huele a guiso y a madera mojada…">${esc(s.txt||'')}</textarea></label>
    <div class="xbtns"><button type="button" id="ksImg">🖼️ ${s.img?'Cambiar imagen':'Agregar imagen'}</button>${s.img?'<button type="button" class="ghost" id="ksImgX">Sacar imagen</button>':''}<span id="ksImgOk" class="muted">${s.img?'✔ tiene imagen':''}</span></div>
    <div class="kgEd"><button type="submit" class="go">💾 Guardar</button><button type="button" class="ghost" id="ksBk">Volver</button></div></form>`,{wide:true});
  const f=b.querySelector('form');b.querySelector('#ksBk').onclick=ksDlg;
  b.querySelector('#ksImg').onclick=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=async()=>{const fl=inp.files&&inp.files[0];if(!fl)return;try{s.img=await rcImg(fl);b.querySelector('#ksImgOk').textContent='✔ imagen lista'}catch(e){toast('No pude leer esa imagen')}};inp.click()};
  const ix=b.querySelector('#ksImgX');if(ix)ix.onclick=()=>{s.img='';b.querySelector('#ksImgOk').textContent='sin imagen'};
  f.onsubmit=async ev=>{ev.preventDefault();const o={id:s.id||Date.now().toString(36)+Math.random().toString(36).slice(2,5),o:s.o||Date.now(),n:f.n.value.trim().slice(0,50)||'Escena',v:f.v.value,go:f.go.checked?1:0,tod:f.tod.value,wx:f.wx.value,snd:f.snd.value,txt:f.txt.value.trim().slice(0,1500),img:s.img||''};
    await ksPut(o);toast('🎬 Escena guardada');ksDlg()}}
async function ksGo(s){if(!s||!mapBoss())return;xClose();try{
  if(s.v&&MAP.metas[s.v]&&MAP.view!==s.v)setView(s.v);
  if(s.v&&s.go)try{await $('mapGo').onclick()}catch(e){}
  if(s.tod&&TOD[s.tod]){const sel=$('mapTodSel');if(sel.value!==s.tod||todOf()!==s.tod){sel.value=s.tod;try{await sel.onchange()}catch(e){}}}
  if(s.wx!=null&&s.wx!=='-'&&s.wx!==kwOf())await kwSet(MAP.view,s.wx,false);
  if(s.snd!=null&&s.snd!=='-'&&XSND[s.snd]!=null&&((MAP.metas._snd||{}).k||'')!==s.snd)await xSndSet(s.snd);
  if(s.txt||s.img){const N={n:s.n,t:s.txt||'',img:s.img||''};xMsg('🎬 '+s.n,{ev:'scn',N});ksShow(N)}else postRoll({k:'msg',m:'🎬 '+s.n})}catch(e){toast('Algo de la escena no se pudo aplicar')}}
function ksShow(N){if(!N)return;xModal('🎬 '+esc(N.n||'Escena'),`${N.img&&okImg(N.img)?`<img src="${N.img}" alt="" style="width:100%;max-height:55vh;object-fit:contain;border-radius:8px;margin-bottom:8px">`:''}${N.t?`<p class="ksT">${esc(N.t).replace(/\n/g,'<br>')}</p>`:''}`,{wide:true})}
{const _ksom=cmbOnMsg;cmbOnMsg=function(d){try{if(d&&d.ev==='scn'&&d.N){if(d.u!==MESA.uid&&!(d.at&&Date.now()-d.at>120000)){ksShow(d.N);try{xChime()}catch(e){}}return}}catch(e){}return _ksom.apply(this,arguments)}}
{const _ksxm=xMenu;xMenu=function(){_ksxm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m||m.querySelector('[data-ksm]'))return;const boss=mapBoss();
  const it=(x,ic,t,sub)=>`<button type="button" data-ksm="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;
  m.insertAdjacentHTML('afterbegin',(boss?it('sc','🎬','Escenas preparadas','Un toque: mapa, hora, clima, sonido y texto para todos')+it('np','🧑','Poner PNJ','Comerciantes, guardias, aventureros…'):'')+it('wx','🌦️','Clima'+(kwOf()?': '+KW_T[kwOf()]:''),boss?'Lluvia, tormenta, nieve, niebla en el mapa':'Ver u ocultar el clima en este aparato'));
  m.querySelectorAll('[data-ksm]').forEach(x=>x.onclick=()=>{const a=x.dataset.ksm;xClose();if(a==='sc')ksDlg();else if(a==='np')knPickDlg();else kwDlg()})}catch(e){}}}
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}
(function(){const st=document.createElement('style');st.textContent=`#kWx{position:fixed;pointer-events:none;z-index:5}#kWx[hidden]{display:none}.kwG button.on{border-color:var(--acc,#c8902e);background:rgba(200,144,46,.18)}.ksT{font-size:1.05em;line-height:1.5;font-style:italic;white-space:normal}`;(document.body||document.head).appendChild(st)})();
