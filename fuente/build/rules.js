/* ======= 📜 Reglas: tipos de daño, resistencias, PG temporales, cobertura, reacciones, acciones por clase, nivel, munición, inspiración, agotamiento, regla, legendarias, tienda, encuentros y calendario ======= */
const RX={ctx:'',insp:false,lastAtk:{},ruler:null,calShown:''};
const RX_DT=['contundente','perforante','cortante','fuego','frío','relámpago','trueno','ácido','veneno','necrótico','radiante','fuerza','psíquico'];
const RX_BPS=['contundente','perforante','cortante'];
const RX_DTEM={contundente:'🔨',perforante:'🏹',cortante:'🗡️',fuego:'🔥','frío':'❄️','relámpago':'⚡',trueno:'💥','ácido':'🧪',veneno:'☠️','necrótico':'💀',radiante:'✨',fuerza:'🌀','psíquico':'🧠'};
function rxWdt(n){n=String(n||'');if(/ps[ií]quic/i.test(n))return'psíquico';
  if(/espada corta|estoque|daga|lanza|pica|tridente|arco|ballesta|dardo|jabalina|flecha|virote|mordisco|aguij|cuerno|colmillo|cerbatana|picota|pico de guerra/i.test(n))return'perforante';
  if(/espada|hacha|cimitarra|alabarda|guada[ñn]a|l[aá]tigo|garra|sable|katana|cuchill|guja|hoz|filo/i.test(n))return'cortante';
  if(/martillo|maza|mazo|lucero|garrote|clava|bast[oó]n|honda|pu[ñn]o|sin arma|mangual|cachiporra|cola|golpe|tent[aá]culo|pisot/i.test(n))return'contundente';return''}
function rxRangedName(n){return/arco|ballesta|dardo|jabalina|honda|flecha|virote|cerbatana|roca|lanzar|arroj|red\b|disparo|descarga|rayo/i.test(String(n||''))}
/* ---- defensas de los monstruos ('bps' = contundente/perforante/cortante no mágico) ---- */
const MON_DEF={skeleton:{v:['contundente'],i:['veneno']},zombie:{i:['veneno']},lemure:{r:['frío'],i:['fuego','veneno']},
  shadow:{v:['radiante'],r:['ácido','frío','fuego','relámpago','trueno','bps'],i:['necrótico','veneno']},specter:{r:['ácido','frío','fuego','relámpago','trueno','bps'],i:['necrótico','veneno']},
  ghost:{r:['ácido','fuego','relámpago','trueno','bps'],i:['frío','necrótico','veneno']},banshee:{r:['ácido','fuego','relámpago','trueno','bps'],i:['frío','necrótico','veneno']},
  wraith:{r:['ácido','frío','fuego','relámpago','trueno','bps'],i:['necrótico','veneno']},wight:{r:['necrótico','bps'],i:['veneno']},mummy:{v:['fuego'],r:['bps'],i:['necrótico','veneno']},
  ghast:{r:['necrótico'],i:['veneno']},ghoul:{i:['veneno']},'vampire-spawn':{r:['necrótico','bps']},vampire:{r:['necrótico','bps']},
  imp:{r:['frío','bps'],i:['fuego','veneno']},quasit:{r:['frío','fuego','relámpago','bps'],i:['veneno']},gargoyle:{r:['bps'],i:['veneno']},werewolf:{i:['bps']},
  'bearded-devil':{r:['frío','bps'],i:['fuego','veneno']},succubus:{r:['frío','fuego','relámpago','veneno','bps']},'hell-hound':{i:['fuego']},
  'red-wyrmling':{i:['fuego']},'young-red':{i:['fuego']},'adult-red':{i:['fuego']},'blue-wyrmling':{i:['relámpago']},'young-blue':{i:['relámpago']},'adult-blue':{i:['relámpago']},
  'young-white':{i:['frío']},'young-black':{i:['ácido']},'young-green':{i:['veneno']},
  'fire-elemental':{r:['bps'],i:['fuego','veneno']},'earth-elemental':{v:['trueno'],r:['bps'],i:['veneno']},'air-elemental':{r:['relámpago','trueno','bps'],i:['veneno']},'water-elemental':{r:['ácido','bps'],i:['veneno']},
  'flesh-golem':{i:['relámpago','veneno','bps']},'clay-golem':{i:['ácido','veneno','psíquico','bps']},'stone-golem':{i:['veneno','psíquico','bps']},'iron-golem':{i:['fuego','veneno','psíquico','bps']},
  'animated-armor':{i:['veneno','psíquico']},vrock:{r:['frío','fuego','relámpago','bps'],i:['veneno']},balor:{r:['frío','relámpago','bps'],i:['fuego','veneno']},
  lich:{r:['frío','relámpago','necrótico'],i:['veneno','bps']},treant:{v:['fuego'],r:['contundente','perforante']},'black-pudding':{i:['ácido','frío','relámpago','cortante']},
  'will-o-wisp':{r:['ácido','frío','fuego','necrótico','trueno','bps'],i:['relámpago','veneno']},'swarm-rats':{r:RX_BPS},'swarm-bats':{r:RX_BPS},
  'night-hag':{r:['frío','fuego','bps']},rakshasa:{v:['perforante'],i:['bps']},tarrasque:{i:['fuego','veneno','bps']},'fire-giant':{i:['fuego']},'frost-giant':{i:['frío']},
  duergar:{r:['veneno']},mimic:{i:['ácido']},'hill-giant':{},oni:{}};
/* ---- acciones legendarias: [nombre, costo, ataque que dispara, descripción] ---- */
const RX_LEG={'adult-red':[['Detectar',1,'','Prueba de Sabiduría (Percepción)'],['Ataque de cola',1,'Cola',''],['Ataque de alas',2,'','Cada criatura a 10 pies: salvación de DES CD 22 o 2d6+8 contundente y derribada. Después vuela a la mitad de su velocidad']],
  'adult-blue':[['Detectar',1,'','Prueba de Sabiduría (Percepción)'],['Ataque de cola',1,'Cola',''],['Ataque de alas',2,'','Cada criatura a 10 pies: salvación de DES CD 20 o 2d6+7 contundente y derribada. Después vuela a la mitad de su velocidad']],
  lich:[['Truco',1,'','Lanza un truco'],['Toque paralizante',2,'Toque paralizante',''],['Mirada aterradora',2,'','Una criatura a 10 pies: salvación de SAB CD 18 o asustada 1 minuto'],['Interrumpir la vida',3,'','Cada criatura viva a 20 pies: salvación de CON CD 18, 6d6 necrótico (mitad si la supera)']],
  vampire:[['Moverse',1,'','Se mueve sin provocar ataques de oportunidad'],['Golpe sin arma',1,'Golpe sin arma',''],['Mordisco',2,'Mordisco','']],
  aboleth:[['Detectar',1,'','Prueba de Sabiduría (Percepción)'],['Golpe de cola',1,'Cola',''],['Drenaje psíquico',2,'','Una criatura esclavizada recibe 3d6 psíquico y el aboleth se cura lo mismo']],
  tarrasque:[['Ataque',1,'Garras','Ataque con garras o con cola'],['Moverse',1,'','Se mueve la mitad de su velocidad'],['Masticar',2,'Mordisco','Ataque de mordisco o tragar']]};
/* ---- rasgos por clase: [nivel, tipo a/b/r/p, nombre, descripción, clave, subclase(regex)] ---- */
const RX_F={
 'Pícaro':[[1,'p','Ataque furtivo','Una vez por turno, si tenés ventaja o un aliado al lado del objetivo: suma los d6 de furtivo (botón en la hoja)'],[2,'b','Acción astuta','Correr, Destrabarse o Esconderse como acción adicional'],[3,'b','Apuntar con cuidado','Si no te movés este turno: ventaja en tu próximo ataque'],
  [5,'r','Esquiva asombrosa','Cuando alguien que ves te pega con un ataque, recibís la mitad del daño','uncanny'],[7,'p','Evasión','Salvación de DES por la mitad: si la superás no recibís nada y si la fallás recibís la mitad','evasion'],
  [11,'p','Talento fiable','En habilidades con competencia, un 9 o menos en el d20 cuenta como 10'],[14,'p','Sentido ciego','Sabés dónde está lo escondido o invisible a 10 pies'],[15,'p','Mente escurridiza','Competencia en salvaciones de SAB'],[18,'p','Escurridizo','Nadie tiene ventaja para atacarte mientras no estés incapacitado'],[20,'p','Golpe de suerte','Un fallo se vuelve golpe, o una prueba se vuelve 20 (1 por descanso)'],
  [3,'a','Cuchillas psíquicas','Ataque de 1d6 psíquico, cuerpo a cuerpo o arrojada (60 pies)','','Acero de Ensueño'],[3,'b','Segunda cuchilla psíquica','Después de atacar con la primera: otra de 1d4 psíquico como adicional','','Acero de Ensueño'],[3,'p','Poder psiónico','Dados psiónicos: sumar a una prueba fallida o hablar por telepatía','','Acero de Ensueño'],[9,'p','Cuchillas del alma','Sumar un dado psiónico a un ataque fallido, o teletransportarte tirando la cuchilla','','Acero de Ensueño'],[13,'a','Velo psíquico','Te volvés invisible por 1 hora','','Acero de Ensueño'],[17,'p','Rasgar la mente','Con furtivo y cuchilla: salvación de SAB o aturdido','','Acero de Ensueño'],
  [3,'b','Mano de mago','Mano invisible; con Acción astuta la controlás como adicional para robar o manipular','','arcano|Ladrón de Runas'],[9,'p','Emboscada mágica','Si estás escondido, el objetivo tiene desventaja en la salvación de tu conjuro','','arcano|Ladrón de Runas'],[13,'b','Escamoteo versátil','Controlar la Mano de mago como adicional','','arcano|Ladrón de Runas'],[17,'r','Ladrón de conjuros','Cuando te lanzan un conjuro, podés robárselo','','arcano|Ladrón de Runas'],
  [3,'p','Asesinar','Ventaja contra quien todavía no actuó; si está sorprendido, el golpe es crítico','','asesino|Puñal de Contrato'],[3,'p','Juego de pies elegante','Si atacás cuerpo a cuerpo a alguien, ese turno no puede hacerte ataque de oportunidad','','espadach|Bailarín de Acero'],[9,'a','Encanto audaz','Persuasión contra Perspicacia para provocar o encantar','','espadach|Bailarín de Acero']],
 'Monje':[[1,'b','Artes marciales','Después de atacar, un golpe sin armas como adicional'],[2,'b','Ráfaga de golpes (1 ki)','Dos golpes sin armas como adicional'],[2,'b','Defensa paciente (1 ki)','Esquivar como adicional'],[2,'b','Paso del viento (1 ki)','Correr o Destrabarse como adicional, con salto doble'],
  [3,'r','Desviar proyectiles','Reduce el daño de un ataque a distancia en 1d10 + DES + nivel','deflect'],[4,'r','Caída lenta','Reduce el daño de una caída en 5 × tu nivel'],[5,'p','Golpe aturdidor (1 ki)','Al pegar: salvación de CON o queda aturdido'],[7,'p','Evasión','Salvación de DES por la mitad: si la superás nada, si la fallás la mitad','evasion'],[14,'p','Alma diamantina','Competencia en todas las salvaciones; 1 ki para repetir una fallida']],
 'Guerrero':[[1,'b','Tomar aliento','Recuperás 1d10 + nivel PG (1 por descanso)'],[2,'p','Oleada de acción','Una acción extra en tu turno (1 por descanso)'],[9,'p','Indomable','Repetir una salvación fallida'],
  [3,'p','Crítico mejorado','Crítico con 19 o 20','','campe'],[3,'r','Parada (maniobra)','Reduce el daño cuerpo a cuerpo: dado de superioridad + DES','parry','batalla|Estratega de Acero'],[3,'r','Riposte (maniobra)','Si te fallan cuerpo a cuerpo, contraatacás y sumás el dado','','batalla|Estratega de Acero'],
  [3,'b','Vínculo con el arma','Llamar a tu arma a la mano como adicional','','arcano|Guardia de los Sellos|Saeta Hechizada'],[7,'b','Magia de guerra','Después de lanzar un truco, un ataque con arma como adicional','','arcano|Guardia de los Sellos|Saeta Hechizada']],
 'Bárbaro':[[1,'b','Furia','Ventaja en FUE, resistencia a contundente/perforante/cortante y + daño con FUE','rage'],[2,'p','Ataque temerario','Ventaja en tus ataques de FUE; los ataques contra vos también tienen ventaja'],[2,'p','Sentido del peligro','Ventaja en salvaciones de DES contra lo que ves'],[7,'p','Instinto salvaje','Ventaja en la iniciativa'],[9,'p','Crítico brutal','+1 dado de daño en los críticos'],[11,'p','Furia implacable','Si caés a 0 en furia: salvación de CON CD 10 para quedar en 1'],
  [3,'b','Frenesí','En furia, un ataque cuerpo a cuerpo como adicional','','berserker'],[14,'r','Represalia','Si alguien a 5 pies te daña, lo atacás como reacción','','berserker']],
 'Paladín':[[1,'a','Imposición de manos','Curás de tu reserva de 5 × nivel PG'],[1,'a','Sentido divino','Detectás celestiales, infernales y no muertos'],[2,'p','Golpe divino','Al pegar cuerpo a cuerpo, gastás un espacio: +2d8 radiante (+1d8 por nivel del espacio)'],[3,'a','Canalizar divinidad','El poder de tu juramento'],[6,'p','Aura de protección','Vos y tus aliados a 10 pies suman tu CAR a las salvaciones'],[10,'p','Aura de valor','No pueden asustarte ni a tus aliados cerca'],[11,'p','Golpe divino mejorado','+1d8 radiante en cada golpe cuerpo a cuerpo']],
 'Explorador':[[1,'p','Enemigo predilecto','Ventaja para rastrearlo y recordar datos'],[3,'p','Presa del cazador','Por ejemplo Asesino de colosos: +1d8 una vez por turno a uno herido','','(?!Cazador de Abominaciones)(?!Cazador sin Sombra)cazador'],[7,'r','Tácticas defensivas','Según lo que elegiste (por ejemplo Defensa contra multiataque)','','(?!Cazador de Abominaciones)(?!Cazador sin Sombra)cazador']],
 'Clérigo':[[2,'a','Canalizar divinidad','Expulsar muertos vivientes y el poder de tu dominio'],[5,'p','Destruir muertos vivientes','Los no muertos débiles que expulsás se destruyen'],[10,'a','Intervención divina','Pedís ayuda a tu dios'],
  [1,'b','Sacerdote de guerra','Un ataque con arma como adicional (SAB veces por descanso largo)','','guerra|Estandarte Ardiente'],[1,'p','Discípulo de la vida','Al curar sumás 2 + nivel del conjuro','','vida'],[1,'r','Destello protector','El que te ataca tiene desventaja','','luz|Dominio del Alba Ardiente'],[1,'r','Ira de la tormenta','Si te pegan cuerpo a cuerpo: 2d8 de rayo o trueno al atacante','','tempestad|Voz del Vendaval']],
 'Druida':[[2,'a','Forma salvaje','Te transformás en una bestia (2 por descanso corto)'],[2,'b','Forma salvaje de combate','Forma salvaje como acción adicional','','luna|Garra Salvaje']],
 'Bardo':[[1,'b','Inspiración bárdica','Le das un dado a un aliado para sumar a una tirada'],[2,'p','Canción de descanso','Más curación en el descanso corto'],[5,'p','Fuente de inspiración','La inspiración vuelve con descanso corto'],[6,'a','Contraencanto','Ventaja contra asustado y encantado'],
  [3,'p','Inspiración de combate','Tu aliado puede sumar tu dado al daño o a la CA','','valor|Colegio del Canto de Guerra'],[3,'r','Palabras cortantes','Restás tu dado de inspiración a la tirada de un enemigo','','conocimiento'],[3,'p','Florituras con la espada','Sumás el dado de inspiración al daño','','espadas|Colegio del Filo Danzante']],
 'Hechicero':[[2,'b','Fuente de magia','Convertís puntos de hechicería y espacios como adicional'],[3,'p','Metamagia','Por ejemplo Conjuro rápido: un conjuro como acción adicional']],
 'Mago':[[1,'p','Recuperación arcana','En un descanso corto recuperás espacios'],[2,'p','Custodia arcana','Un escudo de PG que absorbe el daño','','abjur|Orden del Muro Arcano'],[6,'r','Custodia proyectada','Tu custodia absorbe el daño de un aliado','','abjur|Orden del Muro Arcano'],[2,'b','Canto de la hoja','Activás el canto: sumás INT a la CA','','hoja|Danzarines del Acero Arcano'],[10,'r','Canto de defensa','Gastás un espacio para reducir el daño 5 × nivel del espacio','','hoja|Danzarines del Acero Arcano']],
 'Brujo':[[2,'p','Invocaciones sobrenaturales','Tus invocaciones elegidas'],[3,'p','Don del pacto','Hoja, cadena, tomo o talismán'],[1,'b','Maldición del filo','Maldecís a un objetivo: + competencia al daño y crítico con 19-20','','El Arma Hambrienta']],
 'Mecanista Rúnico':[[2,'p','Infundir objetos','Tus infusiones'],[7,'r','Destello de genio','Sumás tu INT a una prueba o salvación tuya o de un aliado']]};
const RX_GEN_A='Atacar · Lanzar un conjuro · Correr · Destrabarse · Esquivar · Ayudar · Esconderse · Preparar · Buscar · Usar un objeto';
const RX_EXH=['Sin agotamiento','1: desventaja en las pruebas','2: velocidad a la mitad','3: desventaja en ataques y salvaciones','4: PG máximos a la mitad','5: velocidad 0','6: muerte'];
function rxRe(s){try{return new RegExp(s,'i')}catch(e){return/^$/}}
function rxFeats(c){if(!c)return[];const L=Math.max(1,+c.level||1);return(RX_F[c.cls]||[]).filter(f=>f[0]<=L&&(!f[5]||rxRe(f[5]).test(c.sub||'')))}
function rxHas(c,k){return rxFeats(c).some(f=>f[4]===k)}
function rxAttacksN(c){const L=+c.level||1,k=c.cls,s=c.sub||'';if(k==='Guerrero')return L>=20?4:L>=11?3:L>=5?2:1;
  if(['Bárbaro','Paladín','Explorador','Monje'].includes(k))return L>=5?2:1;if(k==='Bardo'&&/valor|espadas|Colegio del Canto de Guerra|Colegio del Filo Danzante/i.test(s))return L>=6?2:1;if(k==='Mecanista Rúnico'&&/batalla|armero|Piloto de Caparazón|Domador de Autómatas/i.test(s))return L>=5?2:1;if(k==='Mago'&&/hoja|Danzarines del Acero Arcano/i.test(s))return L>=6?2:1;return 1}
function rxSpellsT(c,re){return(c.spells||[]).map(x=>SPI[x.i]).filter(s=>s&&re.test(String(s.t||'')))}
function rxRageB(c){const L=+c.level||1;return L>=16?4:L>=9?3:2}
/* ---- defensas efectivas ---- */
function rxDefC(c){const o={r:new Set(),v:new Set(),i:new Set()};if(!c)return o;const d=c.dres||{};['r','v','i'].forEach(k=>(d[k]||[]).forEach(x=>o[k].add(x)));
  const rc=String(c.race||'');if(/tiefling/i.test(rc))o.r.add('fuego');if(/enano|duergar/i.test(rc))o.r.add('veneno');if(/Portador del Alba/i.test(rc)){o.r.add('necrótico');o.r.add('radiante')}if(/Sangre de Áspid/i.test(rc))o.i.add('veneno');
  if(c.rage)RX_BPS.forEach(x=>o.r.add(x));return o}
function rxDefF(f){const o={r:new Set(),v:new Set(),i:new Set()};if(!f)return o;const d=f.dres||(f.mon&&MON_DEF[f.mon])||(f.mon&&(monById(f.mon)||{}).def)||{};['r','v','i'].forEach(k=>(d[k]||[]).forEach(x=>o[k].add(x)));return o}
function rxIn(set,dt,mg){return set.has(dt)||(!mg&&set.has('bps')&&RX_BPS.includes(dt))}
function rxAdj(v,dt,mg,def){v=+v||0;if(!dt||!v)return{v,n:''};if(rxIn(def.i,dt,mg))return{v:0,n:'inmune a '+dt};let n='';
  if(rxIn(def.r,dt,mg)){v=Math.floor(v/2);n='resiste '+dt+' (mitad)'}if(def.v.has(dt)){v=v*2;n=n?'resiste y es vulnerable':'vulnerable a '+dt+' (doble)'}return{v,n}}
function rxAdjD(v0,d,def){if(!Array.isArray(d.px)||!d.px.length)return rxAdj(v0,d.dt,d.mg,def);let rest=+v0||0,tot=0;const ns=[];d.px.forEach(p=>{const pv=Math.max(0,Math.min(rest,+p[0]||0));rest-=pv;const a=rxAdj(pv,p[1],d.mg,def);tot+=a.v;if(a.n)ns.push(a.n)});const a=rxAdj(rest,d.dt,d.mg,def);tot+=a.v;if(a.n)ns.unshift(a.n);return{v:tot,n:ns.join(', ')}}
function rxDefTxt(d){const f=a=>[...a].map(x=>x==='bps'?'contundente/perforante/cortante no mágico':x).join(', ');const p=[];if(d.r.size)p.push('Resiste: '+f(d.r));if(d.i.size)p.push('Inmune: '+f(d.i));if(d.v.size)p.push('Vulnerable: '+f(d.v));return p.join(' · ')}
/* ---- de qué ataque viene una tirada ---- */
function rxLblName(l){return String(l||'').replace(/^Ataque: /,'').replace(/ \((ataque|daño[^)]*|crítico|curación)\)$/,'').trim()}
function rxAtkOf(o){if(VIEW||!S)return null;if(o.c&&o.c!==S.name)return null;const n=rxLblName(o.l);return(S.attacks||[]).find(a=>a&&a.name===n)||null}
function rxMonAt(n){for(const m of MONS)for(const a of m.at)if(a[0]===n)return a;return null}
/* tipo de daño, mágico, a distancia y munición al publicar la tirada */
const _rxPost=postRoll;
postRoll=function(o){try{if(o&&(o.k==='dmg'||o.k==='atk')){const a=rxAtkOf(o);const n=rxLblName(o.l);
    if(o.k==='dmg'){if(!o.dt){const m=String(o.l||'').match(/\(daño ([^)]+)\)/);const w=m&&m[1].trim().toLowerCase();o.dt=RX_DT.includes(w)?w:((a&&a.dt)||rxWdt(a?a.name:n)||'')}
      const sp=SPELLS.find(s=>s.n===n);if(o.mg==null)o.mg=!!((a&&+a.magic>0)||sp||/m[aá]gic/i.test(n));
      if(o.rg==null){const ma=!a&&!sp&&rxMonAt(n);o.rg=!!(a?(rxRangedName(a.name)||/pies/.test(a.extraTxt||'')):ma?/pies/.test(ma[4]||'')||rxRangedName(n):sp?/pies/.test(sp.r||''):rxRangedName(n))}
      if(a&&a.stat==='str'&&S.rage){const b=rxRageB(S);const old=+o.t||0;o.t=old+b;o.d=String(o.d||'')+' +'+b+' furia';try{const R=$('result');if(R&&R.textContent===String(old))R.textContent=String(o.t)}catch(e){}}if(a&&!o.nx)try{rxHitExtras(o,a)}catch(e){}}
    if(o.k==='atk'&&a&&!o.c||o.k==='atk'&&a&&o.c===S.name)RX.myAtk={at:Date.now(),d:String(o.d||'')};
    if(o.k==='atk'&&a&&a.ammo){const c=DB.chars.find(x=>x.id===S.id);if(c){const it=(c.inv||[]).find(i=>i&&String(i.name).toLowerCase()===String(a.ammo).toLowerCase());
      if(it){if(+it.qty>0){it.qty=+it.qty-1;c.ammoUsed=Object.assign({},c.ammoUsed||{});c.ammoUsed[it.name]=(+c.ammoUsed[it.name]||0)+1;if(+it.qty===0)toast('🏹 Se te terminaron: '+it.name);else if(+it.qty<=3)toast('🏹 Te quedan '+it.qty+' '+it.name)}else toast('⚠️ No te quedan '+it.name)}
      setTimeout(()=>{try{if(!VIEW&&S&&S.id===c.id){buildInv();buildAtks()}save()}catch(e){}},0)}}}}catch(e){console.warn(e)}
  const res=_rxPost(o);try{if(o&&o.k==='dmg'&&!o.nx&&!/^Golpe divino/.test(o.l||'')){const a=rxAtkOf(o);if(a)rxSmiteAsk(o,a)}}catch(e){}return res};
/* recordar el último ataque contra cada objetivo (para Escudo y las reacciones) */
const _rxOnDoc=onRollDoc;
onRollDoc=function(id,d,mine){try{if(d&&d.k==='atk'&&Array.isArray(d.g)){const nat=xNat(d);d.g.forEach(t=>{RX.lastAtk[xTk(t)]={t:+d.t||0,nat,at:+d.at||Date.now(),c:d.c||d.p||'',l:d.l||''}})}}catch(e){}return _rxOnDoc(id,d,mine)};
/* ---- reacciones al recibir daño ---- */
function rxReactOpts(c,tk,v,d){const out=[];const la=RX.lastAtk[tk];const isAtk=la&&Date.now()-la.at<45000;if(!isAtk||/Ajuste/.test(d.l||''))return out;
  withChar(normalize(Object.assign({},c)),()=>{
    if(rxHas(c,'uncanny'))out.push({k:'uncanny',t:'🌀 Esquiva asombrosa',s:'Recibís la mitad: '+Math.floor(v/2),f:x=>Math.floor(x/2)});
    const sh=(c.spells||[]).some(x=>x&&x.i==='shield');if(sh){let L=0;for(let i=1;i<=9;i++){const s=c.slots&&c.slots[i];if(s&&+s.max>(+s.used||0)){L=i;break}}
      const ac=+c.ac||10;if(L&&la.nat!==20&&la.t<ac+5)out.push({k:'shield',t:'🛡️ Escudo (conjuro)',s:`+5 a la CA (${ac}→${ac+5}): el ${la.t} no te pega · gasta un espacio de nivel ${L}`,f:()=>0,L})}
    if(rxHas(c,'deflect')&&d.rg)out.push({k:'deflect',t:'✋ Desviar proyectiles',s:'Reducís 1d10 + '+(mod('dex')+(+c.level||1)),roll:()=>{const n=r(10);return{n,red:n+mod('dex')+(+c.level||1),txt:`[${n}] + ${mod('dex')+(+c.level||1)}`}}});
    if(rxHas(c,'parry')&&!d.rg){const L=+c.level||1;const dz=L>=18?12:L>=10?10:8;out.push({k:'parry',t:'⚔️ Parada',s:`Reducís 1d${dz} + DES (gasta un dado de superioridad)`,roll:()=>{const n=r(dz);return{n,red:n+mod('dex'),txt:`[${n}] ${sg(mod('dex'))}`,dz}}})}
    rxSpellsT(c,/reacci/i).filter(s=>s.i!=='shield').forEach(s=>out.push({k:'sp',t:'✨ '+s.n,s:'Conjuro de reacción (se avisa en el registro)',f:x=>x}));
    (c.acts||[]).filter(a=>a.t==='r').forEach(a=>out.push({k:'cu',t:'⚡ '+a.n,s:a.d||'Reacción propia',f:x=>x}))});
  return out}
function rxReactAsk(c,tk,v,d){const ops=rxReactOpts(c,tk,v,d);if(!ops.length)return Promise.resolve(null);let used=false;try{used=cmbReactUsed(tk)}catch(e){}if(used)return Promise.resolve(null);
  const la=RX.lastAtk[tk]||{};
  return new Promise(res=>{let left=25,done=false;const fin=x=>{if(done)return;done=true;clearInterval(T);const m=$('xModal');if(m){m.hidden=true;m.innerHTML='';m._close=null}res(x)};
    const b=xModal('⚡ ¿Usás tu reacción?',`<p><b>${esc(la.c||d.c||'Alguien')}</b> le pegó a <b>${esc(c.name||'')}</b>${la.t?' con un '+la.t:''}: <b>${v}</b> de daño${d.dt?' '+esc(d.dt):''}.</p>
      <div class="xbtns">${ops.map((o,i)=>`<button data-rxr="${i}"><b>${esc(o.t)}</b><br><small>${esc(o.s)}</small></button>`).join('')}
      <button data-rxr="n"><b>No usar reacción</b><br><small>Recibís ${v} (<span id="rxLeft">25</span> s)</small></button></div>
      <label style="display:block;margin-top:6px;font-size:.9em">Otra reacción que reduce el daño: <input id="rxRed" type="number" min="0" style="width:70px" placeholder="0"> <button data-rxr="m">Usar</button></label>`,{onClose:()=>fin(null)});
    const T=setInterval(()=>{left--;const el=$('rxLeft');if(el)el.textContent=left;if(left<=0)fin(null)},1000);
    b.querySelectorAll('[data-rxr]').forEach(x=>x.onclick=()=>{const k=x.dataset.rxr;if(k==='n')return fin(null);
      if(k==='m'){const red=Math.max(0,+($('rxRed')||{}).value||0);return fin({v:Math.max(0,v-red),why:'reduce '+red})}
      const o=ops[+k];if(o.roll){const q=withChar(normalize(Object.assign({},c)),o.roll);try{postRoll({k:'roll',l:o.t.replace(/^\S+ /,''),t:q.red,d:q.txt,g:[],dice:[[q.dz||10,q.n]],c:c.name||''})}catch(e){}return fin({v:Math.max(0,v-q.red),why:o.t.replace(/^\S+ /,'')+' (−'+q.red+')',o})}
      fin({v:o.f(v),why:o.t.replace(/^\S+ /,''),o})})})}
function rxUseReact(tk,c,why){try{if(cmbT()){cmbUseReact(tk,why);return}}catch(e){}xMsg('⚡ '+(c.name||'')+' usa su reacción: '+why)}
/* ---- aplicar daño y curación (reemplaza a la versión anterior) ---- */
applyRoll=async function(id,d){if(!MESA.db||!MESA.uid||!(d.k==='heal'||d.k==='dmg')||!(+d.t>0))return;if(Date.now()-(+d.at||0)>(d.man?48:8)*3600e3)return;
  const v0=+d.t,heal=d.k==='heal',sgn=heal?1:-1;
  const fT=mapBoss()?(d.g||[]).filter(t=>t.t==='f'&&MAP.fichas[t.id]):[];
  if(fT.length){const go=()=>{const notes=[];fT.forEach(t=>{const f=MAP.fichas[t.id];if(!f)return;const ap=Array.isArray(f.ap)?f.ap:[];if(ap.includes(id))return;const o={ap:ap.concat(id).slice(-20)};let v=v0;if(!heal||true){const fx0=fHpFix(f);if(fx0){Object.assign(o,fx0);Object.assign(f,fx0)}}
      if(!heal){const a=rxAdjD(v0,d,rxDefF(f));v=a.v;if(a.n)notes.push((f.name||'Ficha')+' '+a.n+': '+v);else if(v>0&&!(f.hd&&!f.hd.rv)&&!(typeof VIS!=='undefined'&&VIS.hid&&VIS.hid.has(t.id)))notes.push((f.name||'Ficha')+' recibe '+v+(typeof zDtNote==='function'?zDtNote(d):''));if(+f.tmp>0){const u=Math.min(+f.tmp,v);o.tmp=+f.tmp-u;v-=u}}
      if(!heal&&f.ws&&v>(+f.hp||0))o.wsOv=v-(+f.hp||0);if(+f.hpMax>0)o.hp=Math.max(0,Math.min(+f.hpMax,(+f.hp||0)+sgn*v));else{o.dt=Math.max(0,(+f.dt||0)-sgn*v);if(!heal&&v)toast('💥 '+(f.name||'Ficha')+' recibió '+v+' (no tiene PG cargados: tocála y poné sus PG)')}
      setFicha(t.id,o)});if(notes.length)xMsg((notes.some(x=>/ resiste | inmune | vulnerable |resiste y/.test(' '+x+' '))?'🛡️ ':'💥 ')+notes.join(' · '))};
    let prim=true;try{prim=cmbPrimary()}catch(e){}if(prim)go();else setTimeout(go,6000)}
  const mineT=(d.g||[]).filter(t=>t.t==='c'&&t.key===MESA.uid&&DB.chars.some(c=>c.id===t.id));if(!mineT.length)return;
  const mk='tiradasap/'+MESA.uid+'_'+id;try{const s=await MESA.db.doc(mk).get();if(s&&s.exists)return;await MESA.db.doc(mk).set({at:Date.now()})}catch(e){return}
  const fresh=Date.now()-(+d.at||0)<60000;
  for(const t of mineT){const c=DB.chars.find(x=>x.id===t.id);if(!c)continue;const mx=+c.hpMax||0;const tk='c:'+t.key+':'+t.id;let v=v0,extra=[];
    if(heal){const prev=+c.hpCur||0;c.hpCur=Math.max(0,Math.min(mx||9999,prev+v));try{xHurt(t,c,v,d,prev)}catch(e){}toast(`💚 ${d.c||d.p} curó a ${c.name}: +${v} PG (${c.hpCur}/${mx})`);continue}
    const a=d.man?{v:v0}:rxAdjD(v0,d,rxDefC(c));v=a.v;if(a.n)extra.push(a.n);
    if(fresh&&v>0&&!d.man){const rr=await rxReactAsk(c,tk,v,d);if(rr){v=rr.v;extra.push(rr.why);rxUseReact(tk,c,rr.why);
      if(rr.o&&rr.o.k==='shield'&&rr.o.L){const s=c.slots[rr.o.L];if(s)s.used=(+s.used||0)+1}
      if(rr.o&&rr.o.k==='parry'){const rs=(c.res||[]).find(x=>/superioridad/i.test(x.name||''));if(rs)rs.used=Math.min(+rs.max||0,(+rs.used||0)+1)}}}
    if(+c.hpTmp>0&&v>0){const u=Math.min(+c.hpTmp,v);c.hpTmp=+c.hpTmp-u;v-=u;extra.push(u+' a PG temporales')}
    const prev=+c.hpCur||0;c.hpCur=Math.max(0,prev-v);try{xHurt(t,c,-v,d,prev)}catch(e){}
    toast(`💥 ${d.c||d.p} le pegó a ${c.name}: −${v} PG (${c.hpCur}/${mx})`+(extra.length?' · '+extra.join(', '):''));
    if(extra.length)xMsg('🛡️ '+c.name+' recibe '+v+' de '+v0+' ('+extra.join(', ')+')')}
  if(!VIEW&&mineT.some(t=>t.id===S.id))buildAll();save()};
/* daño a mano en la hoja: primero los PG temporales */
hpChange=function(sign){const n=+$('hpAmt').value||0;if(!n)return;let v=n,ab=0;if(sign<0&&+S.hpTmp>0){ab=Math.min(+S.hpTmp,n);S.hpTmp=+S.hpTmp-ab;v-=ab}
  S.hpCur=Math.max(0,Math.min(+S.hpMax,(+S.hpCur||0)+sign*v));$('hpAmt').value='';sync();save();toast(sign<0?`−${n} PV`+(ab?` (${ab} a temporales)`:''):`+${n} PV`)};
/* ---- salvaciones grupales con tipo de daño, Evasión, resistencias y resistencia legendaria ---- */
xGroupSave=async function(tg,P){if(!tg){tg=await pickTargets('dmg','🛡️ ¿Quiénes tiran la salvación?',false);if(!tg)return}if(!tg.length){toast('No elegiste a nadie');return}
  const sp=P&&P.ds;const ab=(P&&P.ab)||sp&&xSvMap[sp.sv]||'dex';const lvl=sp&&sp.ds?Object.keys(sp.ds)[0]:'';const dmg=sp&&sp.ds?sp.ds[lvl]:'';const half=!sp||/mitad/.test(sp.ss||'')||!sp.ss;const dt0=sp&&sp.dt||'';
  const v=await cmbForm('🛡️ Salvación para '+tg.length,`<p class="muted" style="margin:0 0 6px;font-size:.9em">${tg.map(t=>esc(t.n)).join(', ')}</p>
    <label>Salvación de<select name="ab">${Object.entries(xAbName).map(([k,n])=>`<option value="${k}"${k===ab?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>CD<input name="dc" type="number" min="1" max="40" value="${(P&&+P.dc)||xMySpellDC()}"></label>
    <label>Daño (opcional)<input name="dmg" value="${esc(dmg||'')}" placeholder="ej: 8d6"></label>
    <label>Tipo de daño<select name="dt"><option value="">— sin tipo —</option>${RX_DT.map(x=>`<option value="${x}"${x===dt0?' selected':''}>${RX_DTEM[x]} ${x}</option>`).join('')}</select></label>
    <label>Si la supera<select name="half"><option value="1"${half?' selected':''}>Recibe la mitad</option><option value="0"${half?'':' selected'}>No recibe nada</option></select></label>
    <label>Motivo<input name="why" maxlength="40" value="${esc(P&&P.sp||'')}" placeholder="ej: Bola de fuego, trampa…"></label>`,'Pedir salvación');
  if(!v)return;const dc=Math.max(1,Math.round(+v.dc||13));let total=0,txt='';if(String(v.dmg||'').trim()){const o=rollFormula(String(v.dmg).replace(/\s+/g,''));total=o.t;txt=o.txt}
  const id='sv'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  const S1={id,ab:v.ab,dc,dmg:total,dtx:txt,half:v.half==='1',dt:v.dt||'',mg:true,why:String(v.why||'').slice(0,40),tg,by:myName()};
  xMsg(`🛡️ Salvación de ${xAbName[v.ab]} CD ${dc}${S1.why?' ('+S1.why+')':''} para ${tg.map(t=>t.n).join(', ')}${total?' · daño '+total+(S1.dt?' '+S1.dt:''):''}`,{ev:'sv',S:S1});xSvResolve(S1,true)};
xSvResolve=function(S1,mine){if(!S1||!Array.isArray(S1.tg))return;
  const fT=S1.tg.filter(t=>t.t==='f'&&MAP.fichas[t.id]);if(fT.length&&mapBoss()){const go=()=>{const res=[];fT.forEach(t=>{const f=MAP.fichas[t.id];if(!f)return;const ap=Array.isArray(f.ap)?f.ap:[];if(ap.includes(S1.id))return;
      const m=f.mon&&monById(f.mon);const sc=m&&Array.isArray(m.ab)?m.ab[xAbIdx[S1.ab]]:10;const b=kSvB(m,t.id,S1.ab,xMod(sc))+kFbf(t.id,'sv');const n=r(20),tot=n+b;let ok=n!==1&&(n===20||tot>=S1.dc);const o={ap:ap.concat(S1.id).slice(-20)};let lr='';const fx0=S1.dmg?fHpFix(f):null;if(fx0){Object.assign(o,fx0);Object.assign(f,fx0)}
      const lrMax=rxLrMax(m);if(!ok&&lrMax&&(+f.lru||0)<lrMax){ok=true;o.lru=(+f.lru||0)+1;lr=' 👑 usa Resistencia legendaria ('+(lrMax-o.lru)+' quedan)'}
      let dmg=S1.dmg?(ok?(S1.half?Math.floor(S1.dmg/2):0):S1.dmg):0;let note='';if(dmg){const a=rxAdj(dmg,S1.dt,S1.mg!==false,rxDefF(f));dmg=a.v;note=a.n?' '+a.n:''}
      if(dmg){if(+f.hpMax>0)o.hp=Math.max(0,(+f.hp||0)-dmg);else o.dt=(+f.dt||0)+dmg}setFicha(t.id,o);
      res.push(`${f.name||'Ficha'} ${ok?'✅':'❌'} ${tot}${lr}${dmg?' (−'+dmg+note+')':note?' ('+note.trim()+')':''}`)});if(res.length)xMsg('🛡️ '+xAbName[S1.ab]+' CD '+S1.dc+': '+res.join(' · '))};
    let prim=true;try{prim=cmbPrimary()}catch(e){}if(prim)go();else setTimeout(go,6000)}
  S1.tg.filter(t=>t.t==='c'&&t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(S1.id+'_'+t.id)))return;
    const ev=S1.ab==='dex'&&S1.half&&rxHas(c,'evasion');
    await xAsk1('🛡️ Salvación de '+xAbName[S1.ab],`${esc(S1.by||'')} te pide a <b>${esc(c.name||'')}</b> una salvación de ${xAbName[S1.ab]} CD ${S1.dc}${S1.why?' por '+esc(S1.why):''}.${S1.dmg?` Daño: <b>${S1.dmg}</b>${S1.dt?' '+esc(S1.dt):''}${S1.half?' (mitad si la superás)':' (nada si la superás)'}.`:''}${ev?'<br>🌀 <b>Evasión</b>: si la superás no recibís nada, y si la fallás solo la mitad.':''}`,'🎲 Tirar salvación');
    const b=withChar(normalize(Object.assign({},c)),()=>mod(S1.ab)+(S.saves[S1.ab]?pb():0)+kSvx(S1.ab)+kBf('sv'));RX.ctx='sv';const ex=+c.exh||0;let n=r(20),txtD=`[${n}]`;if(ex>=3){const n2=r(20);txtD=`[${n}, ${n2}] desventaja (agotamiento)`;n=Math.min(n,n2)}RX.ctx='';const tot=n+b;const ok=n!==1&&(n===20||tot>=S1.dc);
    try{postRoll({k:'roll',l:'Salvación de '+xAbName[S1.ab]+(S1.why?' ('+S1.why+')':''),t:tot,d:`${txtD} ${sg(b)} vs CD ${S1.dc} · ${ok?'la supera':'falla'}`,g:[],dice:[[20,n]],c:c.name||''})}catch(e){}
    let dmg=S1.dmg?(ok?(S1.half?Math.floor(S1.dmg/2):0):S1.dmg):0;const ex2=[];if(ev&&S1.dmg){dmg=ok?0:Math.floor(S1.dmg/2);ex2.push('Evasión')}
    if(dmg){const a=rxAdj(dmg,S1.dt,true,rxDefC(c));dmg=a.v;if(a.n)ex2.push(a.n)}if(dmg&&+c.hpTmp>0){const u=Math.min(+c.hpTmp,dmg);c.hpTmp=+c.hpTmp-u;dmg-=u;ex2.push(u+' a PG temporales')}
    if(dmg){const prev=+c.hpCur||0;c.hpCur=Math.max(0,prev-dmg);xSave();xRefreshMine(c);try{xHurt(t,c,-dmg,{},prev)}catch(e){}
      xMsg(`${ok?'✅':'❌'} ${c.name} ${ok?'supera':'falla'} la salvación y recibe ${dmg} (${c.hpCur}/${+c.hpMax||0})`+(ex2.length?' · '+ex2.join(', '):''))}else{if(ex2.length){xSave();xRefreshMine(c)}xMsg(`${ok?'✅':'❌'} ${c.name} ${ok?'supera':'falla'} la salvación de ${xAbName[S1.ab]}`+(S1.dmg?' y no recibe daño':'')+(ex2.length?' ('+ex2.join(', ')+')':''))}
    toast(ok?'✅ ¡La superaste!':'❌ Fallaste')})};
function rxLrMax(m){const x=m&&String(m.tr||'').match(/Resistencia legendaria (\d)/i);return x?+x[1]:0}
/* ---- cobertura por paredes ---- */
function rxSegX(a,b,c,d){const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);const d1=o(c,d,a),d2=o(c,d,b),d3=o(a,b,c),d4=o(a,b,d);return((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0))}
function rxTokName(t){return t.t==='f'?(t.f&&t.f.name)||'':(t.c&&t.c.name)||''}
function rxSrcTok(o){let L=[];try{L=tokList()}catch(e){return null}const nm=o.c||(S&&S.name)||'';const sel=curSelTok();if(sel&&(!nm||rxTokName(sel)===nm))return sel;
  return L.find(t=>rxTokName(t)===nm&&(t.t==='f'?mapBoss():t.key===(o.u||MESA.uid)))||null}
function rxCover(sp,tp){if(!sp||!tp)return 0;let W=[];try{W=visWalls().filter(mvBlocks)}catch(e){return 0}if(!W.length)return 0;const g=cmbGrid();const cw=1/g.gw,ch=1/g.gh;
  const a=[sp.x,sp.y];const pts=[[0,0],[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].map(([dx,dy])=>[tp.x+dx*cw,tp.y+dy*ch]);
  let n=0;pts.forEach(p=>{if(W.some(w=>rxSegX(a,p,[+w[0],+w[1]],[+w[2],+w[3]])))n++});return n>=5?'t':n>=3?5:n>=1?2:0}
const _rxVer=xVerdict;
xVerdict=function(o){const h=_rxVer(o);try{if(!MAP||!o||!Array.isArray(o.g))return h;const s=rxSrcTok(o);if(!s)return h;const nat=xNat(o);
    h.forEach((x,i)=>{const t=o.g[i];if(!t)return;const p=cmbP(xTk(t));if(!p||mOf(p)!==mOf(s.p))return;const cv=rxCover(s.p,p);if(!cv)return;x.cv=cv;
      if(cv==='t'){x.r='miss';return}if(nat===20||nat===1||!(x.ac>0))return;x.r=(+o.t||0)>=x.ac+cv?'hit':'miss'})}catch(e){}return h};
xVerdictHtml=function(d){if(!Array.isArray(d.h)||!d.h.length)return'';return'<br><small>'+d.h.map(h=>(h.r==='crit'?'💥 ¡CRÍTICO a ':h.r==='hit'?'✅ Le pega a ':h.r==='miss'?'❌ Falla a ':'❔ ')+esc(h.n)+(h.ac&&!d.sec?' (CA '+h.ac+(h.cv?(h.cv==='t'?', cobertura total':' +'+h.cv+' por cobertura'):'')+')':(h.cv==='t'?' (cobertura total)':''))).join(' · ')+'</small>'};
/* ---- inspiración y agotamiento en el d20 ---- */
const _rxD20=d20;
d20=function(mode){let m=mode||'';if(RX.insp){RX.insp=false;m=m==='dis'?'':'adv';toast('✨ Usaste inspiración: tirada con ventaja')}
  const ex=(!VIEW&&S)?+S.exh||0:0;const c=RX.ctx;RX.ctx='';if(ex&&((c==='chk'&&ex>=1)||((c==='atk'||c==='sv')&&ex>=3)))m=m==='adv'?'':'dis';return _rxD20(m)};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-roll],[data-atkroll],[data-spatk]');if(!t)return;const d=t.dataset;
  RX.ctx=d.atkroll!=null||d.spatk!=null?'atk':String(d.roll||'').startsWith('sv')?'sv':/^(chk|sk|init)/.test(d.roll||'')?'chk':''},true);
