/* ===== Revisión de clases y subclases (dic 2026): que lo que la app hace coincida con lo que dice cada descripción.
   - Las subclases con nombre propio muestran sus rasgos de verdad (antes algunas mostraban los de la versión vieja).
   - Saeta Hechizada no lanza conjuros: no recibe espacios.
   - Estratega de Acero: Guardia Alta (suma el dado a la CA) en vez de la Parada vieja.
   - Golpe divino de Estandarte Ardiente y Farol de la Vigilia: radiante.
   - Resistencias de subclase que dicen las descripciones se aplican solas al recibir daño.
   - Yunque Consagrado: +1 CA con armadura pesada desde nivel 6.
   - Acero de Ensueño: las hojas usan el dado de ensueño del nivel (solo si la sala no tiene su propio texto para esa subclase). ===== */
function z20Lv(c,cls,re){let L=0;try{mcAll(c).forEach(x=>{if(x.cls===cls&&re.test(x.sub||''))L=Math.max(L,+x.level||1)})}catch(e){if(c&&c.cls===cls&&re.test(c.sub||''))L=Math.max(1,+c.level||1)}return L}
/* ¿la sala tiene su propio texto para esa subclase? (solo para mostrar) */
function z20PackTxt(key){try{const p=zPack();const e=p&&(p.sub||{})[key];return !!(e&&typeof e.t==='string'&&e.t)}catch(e){return false}}
/* seguro de que esta sala NO tiene archivo de nombres (para tocar datos guardados) */
function z20NoPack(){try{if(typeof zPackLegacy==='function'&&!zPackLegacy())return true;if(typeof MESA!=='undefined'&&MESA&&MESA.cfgLoaded)return !zPackOk(MESA.cfg&&MESA.cfg.extra);return false}catch(e){return false}}

/* ---- rasgos de cada subclase, como dice su descripción ---- */
const Z20_F={
 'Bardo':{'Colegio del Canto de Guerra':[[3,'p','Equipo de Gesta','Competencia con armadura media, escudos y armas marciales'],[3,'p','Coro de Batalla','Quien tiene tu Inspiración la suma al daño de un arma, o la gasta como reacción para reducir un daño en el dado + tu CAR'],[6,'p','Doble Golpe','Atacás dos veces con la acción de Atacar'],[14,'b','Estrofa y Acero','Después de lanzar un conjuro de bardo de nivel 1 o más con tu acción, un ataque con arma como adicional']],
  'Colegio del Filo Danzante':[[3,'p','Instrumento de Acero','Armadura media; tu arma cuerpo a cuerpo sirve de foco; estilo Duelo o Dos armas'],[3,'p','Floreo Escénico','Al Atacar, +10 pies de velocidad. Una vez por turno al pegar, gastás Inspiración: el dado suma al daño y elegís Corte en Abanico, Guardia (+CA) o Pirueta (empuje)'],[6,'p','Doble Tajo','Atacás dos veces con la acción de Atacar'],[14,'p','Maestría del Escenario','Para el Floreo podés tirar 1d8 en vez de gastar Inspiración']]},
 'Brujo':{'El Arma Hambrienta':[[1,'p','Pacto de Acero','Armadura media, escudos y armas marciales; tu arma elegida usa CAR para atacar y dañar'],[1,'b','Marca de Caza Oscura','Marcás a una criatura a 30 pies por 1 minuto: + competencia al daño y crítico con 19-20; si muere, PG temporales (1 por descanso)'],[6,'a','Sombra Ligada','Al matar a un humanoide levantás su sombra como espectro a tus órdenes (1 por descanso largo)'],[10,'r','Coraza de Maleficio','Si la criatura marcada te ataca, sumás tu CAR a la CA contra ese ataque'],[14,'p','Maldición Errante','Si la marcada muere, pasás la marca a otra a 30 pies sin gastar un uso']]},
 'Clérigo':{'Dominio del Alba Ardiente':[[1,'r','Destello Guardián','El que te ataca a 30 pies tiene desventaja (SAB veces por descanso largo)'],[2,'a','Amanecer Furioso (Canalizar divinidad)','Hostiles a 30 pies: salvación de CON o 2d8 + nivel radiante (mitad si salvan)'],[6,'r','Destello Compartido','Tu Destello Guardián también protege a otra criatura a 30 pies'],[8,'p','Conjuro Afilado','Sumás SAB al daño de tus trucos de clérigo'],[17,'a','Halo Solar','Luz de 60 pies por 1 minuto: desventaja contra tus conjuros de fuego o radiantes (1 por descanso largo)']],
  'Voz del Vendaval':[[1,'r','Chispazo de respuesta','Si te pegan a 5 pies: salvación de DES o 2d6 de rayo o trueno, mitad si salva (SAB veces por descanso largo)'],[2,'p','Pico de tormenta (Canalizar divinidad)','El daño de rayo o trueno que tirás hace el máximo'],[6,'p','Empuje del trueno','Al dañar con rayo empujás 10 pies a una criatura Grande o menor'],[8,'p','Golpe tronante','Una vez por turno al pegar con arma: +1d8 de trueno (2d8 desde nivel 14)'],[17,'p','Hijo del viento','Velocidad de vuelo igual a tu velocidad, al aire libre']],
  'Estandarte Ardiente':[[1,'b','Fervor de combate','Al Atacar, un ataque más con arma como adicional (SAB veces por descanso largo)'],[2,'p','Mano firme (Canalizar divinidad)','+10 a una tirada de ataque tuya, después de ver el dado'],[6,'r','Grito de avance (Canalizar divinidad)','+10 al ataque de una criatura a 30 pies'],[8,'p','Filo bendecido','Una vez por turno al pegar con arma: +1d8 radiante (2d8 desde nivel 14)'],[17,'p','Coraza del creyente','Resistencia a contundente, cortante y perforante no mágico']]},
 'Druida':{'Garra Salvaje':[[2,'b','Salto feroz','Forma salvaje como acción adicional; transformado, gastás un espacio para curarte 1d10 por nivel del espacio'],[2,'p','Formas del cazador','Bestias de VD 1 (desde nivel 6, tu nivel ÷ 3)'],[6,'p','Colmillo sagrado','Tus ataques en forma de bestia cuentan como mágicos'],[10,'a','Cuerpo de los elementos','Gastás dos usos de Forma salvaje para volverte un elemental'],[14,'p','Rostro del bosque','Alterar el propio aspecto cuando quieras, sin gastar espacio']]},
 'Guerrero':{'Estratega de Acero':[[3,'p','Ingenio Táctico','4 dados de táctica d8 (5 en nivel 7, 6 en nivel 15); vuelven con descanso corto o largo'],[3,'r','Guardia Alta (táctica)','Cuando te pegan: tirás un dado de táctica y lo sumás a tu CA contra ese ataque','guardia'],[3,'p','Tácticas','Embestida, Señal al Compañero, Finta, Paso Atrás y otras: cada una gasta un dado'],[7,'b','Medir al Rival','Sabés si una criatura a 30 pies te supera en PG, CA y ataque (1 por descanso largo)'],[10,'p','Táctica Afilada','Tus dados de táctica pasan a d10'],[15,'p','Siempre Listo','Si tirás iniciativa con menos de 2 dados, recuperás 1'],[18,'p','Táctica Maestra','Tus dados de táctica pasan a d12']],
  'Guardia de los Sellos':[[3,'b','Arma Atada','Traés a tu mano un arma atada como adicional'],[7,'b','Filo y Truco','Después de lanzar un truco con tu acción, un ataque con arma como adicional'],[10,'p','Golpe que Abre','Al pegar con arma: el objetivo resta 1d4 a su próxima salvación contra un conjuro tuyo'],[15,'p','Salto del Sello','Al usar Oleada de acción te teletransportás hasta 30 pies'],[18,'b','Acero y Conjuro','Después de lanzar un conjuro con tu acción, un ataque con arma como adicional']],
  'Saeta Hechizada':[[3,'p','Saber del Arco','Truco prestidigitación o druidismo, y competencia en Arcanos o Naturaleza'],[3,'p','Disparos Hechizados','Al pegar con arco: Cegadora, Raíz, Buscadora o Sombría, +2d6 (4d6 en nivel 18); 2 usos por descanso corto o largo'],[7,'b','Tiro Curvo','Tus flechas son mágicas; si fallás con arco, repetís contra otro objetivo a 60 pies como adicional'],[15,'p','Carcaj Inagotable','Si tirás iniciativa sin usos de Disparos Hechizados, recuperás uno']]},
 'Mago':{'Orden del Muro Arcano':[[2,'p','Erudito del Resguardo','Copiar conjuros de protección te cuesta la mitad'],[2,'p','Escudo Tejido','Al lanzar un conjuro de protección de nivel 1 o más: escudo de 3 × competencia + nivel PG que recibe el daño primero'],[6,'r','Escudo a Distancia','Tu Escudo Tejido absorbe el daño de una criatura a 30 pies'],[10,'p','Rompehechizos','Sumás competencia a las pruebas de disipar magia y contraconjuro'],[14,'p','Muro Interior','Ventaja en salvaciones contra conjuros y resistencia al daño de conjuros']],
  'Danzarines del Acero Arcano':[[2,'p','Formación Marcial','Armadura ligera, un arma de una mano e Interpretación'],[2,'b','Danza de Filo','1 minuto sin armadura media o pesada ni escudo: +INT a la CA y a la concentración, +10 pies, ventaja en Acrobacias'],[6,'p','Doble Tajo','Atacás dos veces; uno puede ser un truco'],[10,'r','Paso Esquivo','Durante la Danza: gastás un espacio y reducís el daño 1d10 por nivel del espacio'],[14,'p','Canto Cortante','Durante la Danza: +INT al daño cuerpo a cuerpo']]},
 'Pícaro':{'Puñal de Contrato':[[3,'p','Oficio Discreto','Útiles de disfraz y de envenenador'],[3,'p','Primer Golpe','En la primera ronda, ventaja contra quien no actuó; si está sorprendido, el furtivo hace el máximo'],[9,'p','Vida de Fachada','Identidad falsa, con ventaja en Engaño para sostenerla'],[13,'p','Voz Prestada','Imitás voz, letra y gestos; desventaja para descubrirte'],[17,'p','Golpe Final','Contra un sorprendido o que no actuó: salvación de CON o volvés a tirar el furtivo y lo sumás']],
  'Ladrón de Runas':[[3,'p','Magia de Ganzúa','Conjuros de mago con INT, como lanzador de un tercio'],[3,'b','Mano Ligera','Mano de mago invisible que controlás como adicional: abre cerraduras y roba bolsillos'],[9,'p','Hechizo desde la Sombra','Si estás escondido o no te ven: +2 a la CD de tu conjuro'],[13,'b','Distracción Mágica','Tu mano de mago molesta a una criatura: sin reacciones y ventaja en tu próximo ataque'],[17,'r','Robar Hechizo','Salvación de INT o el conjuro no te afecta y lo podés lanzar vos (1 por descanso largo)']],
  'Bailarín de Acero':[[3,'p','Pies de Baile','Después de atacar cuerpo a cuerpo: +10 pies y ese objetivo no te hace ataque de oportunidad'],[3,'p','Descaro','Ventaja en la iniciativa; furtivo contra quien te atacó desde tu último turno'],[9,'b','Labia de Duelo','Persuasión contra Perspicacia: desventaja contra otros y tiene que venir a atacarte'],[13,'b','Pirueta','Te movés 15 pies sin provocar ataques de oportunidad'],[17,'p','Duelista Consumado','Si fallás un ataque lo repetís con +1d10 (CAR veces por descanso largo)']],
  'Acero de Ensueño':[[3,'p','Reserva de Ensueño','Dados de ensueño (2 × competencia): sumás uno a una prueba con competencia'],[3,'a','Hilo Mental','Telepatía con hasta competencia criaturas por 1 hora'],[3,'a','Hojas de Ensueño','Al Atacar: hoja psíquica de dado de ensueño + DES o FUE, arrojadiza 30/90 pies'],[3,'b','Hoja secundaria','Después, otra hoja como adicional: mismo dado, sin modificador'],[9,'b','Filo Guiado','Gastás un dado: ventaja con la hoja, o te teletransportás tirándola'],[13,'a','Velo de Ensueño','Invisible 10 minutos (1 por descanso corto)'],[17,'p','Corte del Pensamiento','Con furtivo y hoja: salvación de SAB o aturdido']]}};
(function(){try{
  const SK='Acero de Ensueño',skKey='Pícaro: '+SK;
  Object.keys(Z20_F).forEach(k=>{const L=RX_F[k]||(RX_F[k]=[]);Object.keys(Z20_F[k]).forEach(sb=>{
    L.forEach(f=>{if(!f[5]||typeof f[5]!=='string')return;const parts=f[5].split('|');if(!parts.includes(sb))return;
      if(sb===SK&&parts.length===1){/* Acero de Ensueño: los rasgos viejos quedan para la sala que muestra ese texto */
        Object.defineProperty(f,5,{get:()=>z20PackTxt(skKey)?SK:'(?!)',enumerable:true,configurable:true});return}
      const rest=parts.filter(x=>x!==sb);f[5]=rest.length?rest.join('|'):'(?!)'});
    Z20_F[k][sb].forEach(n=>{const f=[n[0],n[1],n[2],n[3],n[4]||''];
      if(sb===SK)Object.defineProperty(f,5,{get:()=>z20PackTxt(skKey)?'(?!)':'^'+SK+'$',enumerable:true,configurable:true});else f[5]='^'+sb+'$';
      L.push(f)})})})}catch(e){console.warn('z20 rasgos',e)}})();

/* ---- Saeta Hechizada no lanza conjuros ---- */
{const _f=rxSlotsFor;rxSlotsFor=function(c,L){if(c&&c.cls==='Guerrero'&&/^Saeta Hechizada$/.test(c.sub||''))return null;return _f.apply(this,arguments)}}
{const _f=mcCastPart;mcCastPart=function(k,s,L){if(k==='Guerrero'&&/^Saeta Hechizada$/.test(s||''))return 0;return _f.apply(this,arguments)}}

/* ---- Golpe divino (nivel 8): tipo de daño según la descripción ---- */
{const _f=rxDiv;rxDiv=function(c){const s=String(c&&c.sub||'');if(/^(Estandarte Ardiente|Farol de la Vigilia)$/.test(s))return[/./,'radiante'];return _f.apply(this,arguments)}}

/* ---- resistencias que da la subclase ---- */
const Z20_RES=[['Brujo',/^El Durmiente entre Estrellas$/,10,'r',['psíquico']],['Brujo',/^La Estrella Custodia$/,6,'r',['radiante']],['Brujo',/^La Sombra Imperecedera$/,10,'r',['necrótico']],
 ['Clérigo',/^Estandarte Ardiente$/,17,'r',['bps']],['Clérigo',/^Yunque Consagrado$/,6,'r',['fuego']],['Clérigo',/^Yunque Consagrado$/,17,'i',['fuego']],['Clérigo',/^Yunque Consagrado$/,17,'r',['bps'],'H'],
 ['Guerrero',/^Voluntad Templada$/,10,'r',['psíquico']],['Hechicero',/^Sangre de Trueno$/,6,'r',['relámpago','trueno']],['Mago',/^Custodios del Último Aliento$/,10,'r',['necrótico']]];
{const _dc=rxDefC;rxDefC=function(c){const o=_dc.apply(this,arguments);try{if(!c||!c.cls)return o;
  Z20_RES.forEach(([k,re,lv,set,dts,arm])=>{if(z20Lv(c,k,re)<lv)return;if(arm==='H'&&!((ARMORS[c.armor]||[])[1]==='H'))return;dts.forEach(x=>o[set].add(x))});
  if(o.i.size)[...o.i].forEach(x=>o.r.delete(x))}catch(e){}return o}}

/* ---- Yunque Consagrado: +1 CA con armadura pesada desde nivel 6 ---- */
{const _ca=calcAC;calcAC=function(){let[ac,txt]=_ca.apply(this,arguments);try{if(S&&z20Lv(S,'Clérigo',/^Yunque Consagrado$/)>=6&&(ARMORS[S.armor]||[])[1]==='H'){ac+=1;txt+=' +1 piel de hollín'}}catch(e){}return[ac,txt]}}

/* ---- Estratega de Acero: Guardia Alta (reacción: dado de táctica a la CA) ---- */
{const _ro=rxReactOpts;rxReactOpts=function(c,tk,v,d){const out=_ro.apply(this,arguments);try{if(!rxHas(c,'guardia'))return out;const la=RX.lastAtk[tk];if(!la||Date.now()-la.at>=45000||/Ajuste/.test(d.l||''))return out;
  const L=z20Lv(c,'Guerrero',/^Estratega de Acero$/)||(+c.level||1);const dz=L>=18?12:L>=10?10:8;const ac=+c.ac||10;
  if(la.nat!==20&&+la.t<ac+dz)out.push({k:'guardia',t:'🛡️ Guardia Alta',s:`Tirás 1d${dz} y lo sumás a tu CA (${ac}): si el ${la.t} no llega, no te pega · gasta un dado de táctica`,
    roll:()=>{const n=r(dz),miss=+la.t<ac+n;return{n,dz,red:miss?v:0,txt:`[${n}] → CA ${ac+n}: ${miss?'no te pega':'igual te pega'}`}}})}catch(e){}return out}}

/* ---- Acero de Ensueño: hojas con el dado de ensueño (d6, d8, d10, d12) ---- */
function z20SkFix(){try{if(!S||VIEW||!z20NoPack()||z20PackTxt('Pícaro: Acero de Ensueño'))return false;const L=z20Lv(S,'Pícaro',/^Acero de Ensueño$/);if(L<3)return false;
  const die='1'+(L>=17?'d12':L>=11?'d10':L>=5?'d8':'d6');const DEF=/^1d(4|6|8|10|12)$/;let ch=false;S.atkNo=S.atkNo||[];
  const set=(a,k,v)=>{if(a[k]!==v){a[k]=v;ch=true}};
  (S.attacks||[]).forEach(a=>{const n=kNorm(a.name);
    if(n==='cuchilla psiquica'){if(DEF.test(a.dmg))set(a,'dmg',die);set(a,'extraTxt','Daño psíquico · sutil · arrojadiza 30/90 pies · desaparece al pegar o fallar')}
    else if(n==='segunda cuchilla psiquica'||n==='cuchilla psiquica (accion adicional)'||n==='cuchilla psiquica secundaria (accion adicional)'){
      set(a,'name','Cuchilla psíquica secundaria (acción adicional)');if(DEF.test(a.dmg))set(a,'dmg',die);set(a,'extraTxt','Acción adicional, después de la primera · daño psíquico · mismo dado, sin sumar modificador');
      ['segunda cuchilla psiquica'].forEach(x=>{if(!S.atkNo.includes(x)){S.atkNo.push(x);ch=true}})}});
  if(ch){try{buildAtks();recalc()}catch(e){}try{save()}catch(e){}}return ch}catch(e){return false}}
{const _sk=soulknife;soulknife=function(){const r0=_sk.apply(this,arguments);z20SkFix();return r0}}
{const _ba=buildAll;buildAll=function(){const r0=_ba.apply(this,arguments);setTimeout(z20SkFix,200);return r0}}

/* ---- CA de razas que la descripción da y la hoja no calculaba ---- */
const Z20_RAC=[[/^Gigantes Mansos$/,()=>12+mod('con'),'12 cuero grueso','CON'],[/^Mantis Errantes$/,()=>13+mod('dex'),'13 caparazón','DES'],[/^Pequeños de Engranaje$/,()=>13+mod('dex'),'13 carcasa remachada','DES']];
{const _ca=calcAC;calcAC=function(){let[ac,txt]=_ca.apply(this,arguments);try{if(!S||!zRpOn(S))return[ac,txt];const rc=String(S.race||'');
  if(!ARMORS[S.armor]){const nat=Z20_RAC.find(x=>x[0].test(rc));if(nat){const d=mod('dex');
    const was=isCls(/b[aá]rbaro/i)?10+d+mod('con'):(isCls(/monje/i)&&!S.shield)?10+d+mod('wis'):(isCls(/hechicero/i)&&/drac[oó]nic/i.test(S.sub||''))?13+d:10+d;
    const v=nat[1]();if(v>was){ac+=v-was;const pre='10 '+sg(d)+' DES',lab=nat[2]+' '+sg(nat[3]==='CON'?mod('con'):d)+' '+nat[3];txt=txt.startsWith(pre)?lab+txt.slice(pre.length):txt+' · '+lab+' (mejor que la defensa sin armadura)'}}}
  if(/^Armazón Despierto$/.test(rc)){ac+=1;txt+=' +1 coraza soldada'}}catch(e){}return[ac,txt]}}
