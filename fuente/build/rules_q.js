/* ===== 💬 Los PNJ hablan solos cuando un jugador se acerca (globito arriba de la ficha) ===== */
const KSY={near:{},cool:{},bub:{},view:null,t:null};
function ksyHash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h)}
function ksyPick(a,seed){return a[ksyHash(seed)%a.length]}
const KSY_KW=[[/capitan de (la )?guardia|sargento/,'capitan'],[/guard|centinela|soldad|vigia|patrulla/,'guardia'],[/capitan de barco|capitana de barco/,'capitanbarco'],[/barquer|balser|lancher/,'barquero'],[/marin|grumete/,'marinero'],[/pescad/,'pescador'],
 [/taberner|posader|mesoner|cantiner/,'tabernero'],[/camarer|moza|mozo|sirvient/,'camarera'],[/borrach/,'borracho'],[/parroquian|cliente|bebedor/,'parroquiano'],[/herrer|armer/,'armero'],[/flecher|arquer/,'flechero'],[/alquimist|boticari/,'alquimista'],
 [/hechicer|brujo|bruja|vendedor de magia/,'magia'],[/mercader|comerciante|tender|vendedor/,'mercader'],[/caballeriz|establ/,'caballerizo'],[/joyer|orfebre/,'joyero'],[/herbolari|curander/,'herbolaria'],[/sastre|costurer/,'sastre'],[/librer|cartograf|escriba/,'librero'],
 [/contrabandist/,'contrabandista'],[/campesin|granjer|pastor|labrador/,'campesino'],[/nino|nina|chico|chica|pibe|nene|nena/,'nino'],[/aldean|vecin|pueblerin|ciudadan/,'aldeano'],[/noble|lord|lady|conde|duque|baron/,'noble'],[/alcalde|burgomaestre|gobernador/,'alcalde'],
 [/mendig|pordiose/,'mendigo'],[/mensajer|cartero|heraldo/,'mensajero'],[/cazador/,'cazador'],[/sabio|erudit|bibliotecari/,'sabio'],[/vident|adivin|pitonis/,'vidente'],[/jugl|bardo|trovador|music/,'juglar'],[/ladron|carterist/,'ladron'],[/maton|patoter/,'maton'],
 [/jefe de bandid/,'jefebandido'],[/bandid|salteador/,'bandido'],[/pirat|corsari/,'pirata'],[/asesin/,'asesino'],[/espia/,'espia'],[/lider de (la )?secta/,'lidersecta'],[/sectari|cultist/,'sectario'],[/sacerdot|clerig|monj|sacerdotisa|obispo/,'sacerdote'],[/acolit|novici/,'acolito'],
 [/ermitan/,'ermitano'],[/caballer|paladin/,'caballero'],[/mercenari/,'mercenario'],[/gladiador/,'gladiador']];
function ksyKey(f){const o=kNorm(f.oc||'');const e=(typeof KN_NPC!=='undefined'?KN_NPC:[]).find(n=>kNorm(n[2])===o);if(e)return e[0];
  const t=kNorm([f.oc,f.name,f.nd].filter(Boolean).join(' '));const k=KSY_KW.find(([r])=>r.test(t));return k?k[1]:''}
function ksyHola(){let t='dia';try{t=todOf()}catch(e){}return t==='noche'?'Buenas noches':t==='tarde'?'Buenas tardes':'Buenos días'}
function ksyMapName(){try{const m=MAP.metas[MAP.view||'main'];return(m&&m.name)||''}catch(e){return''}}
function ksyBase(id,f,pj,seed){const P=pj||'viajero';const H=ksyHola();const k=ksyKey(f);const rol=f.rol||'';
  const lug=(f.lug||'').trim();const city=lug||ksyMapName()||'nuestra ciudad';
  const fill=s=>String(s).replace(/\{tienda\}/gi,lug||'la taberna').replace(/\{pj\}/gi,P).replace(/\{lugar\}/gi,lug||city).replace(/\{nombre\}/gi,f.name||'').replace(/\{hola\}/gi,H).replace(/\b([Aa]) el /g,'$1l ').replace(/\b([Dd]e) el /g,'$1l ');
  if((f.say||'').trim())return fill(f.say.trim());
  if(rol){const shop=lug||(rol==='taberna'?'la taberna':rol==='templo'?'el templo':'mi tienda');
    const cat=({establo:'monturas, sillas y lugar en el establo',templo:'curaciones y bendiciones'}[rol])||(KN_ROLES[rol]||'').replace(/^[^A-Za-zÁÉÍÓÚÑáéíóúñ]+/,'').toLowerCase();
    const it=(Array.isArray(f.tv)?f.tv:[]).filter(x=>x&&x.n&&+x.q!==-1).map(x=>x.n);const ex=it.length?[ksyPick(it,seed+'a'),ksyPick(it,seed+'b')].filter((v,i,a)=>a.indexOf(v)===i):[];
    const ven=cat?'Acá vendemos '+cat+(ex.length?', como '+ex.join(' y ').toLowerCase():'')+'.':'';
    if(rol==='taberna'){const nt=(()=>{try{return todOf()==='noche'}catch(e){return false}})();return fill(ksyPick((nt?KSY_L.taberneroN:[]).concat(KSY_L.tabernero),seed)).replace(/\{tienda\}/gi,shop)}
    if(rol==='templo')return fill(ksyPick(['Que la luz te guíe, {pj}. Bienvenido a '+shop+'. Si necesitás curación o una bendición, pedila.','Paz, viajero. Bienvenido a '+shop+'.'],seed));
    if(rol==='negro')return fill(ksyPick(['Psst… {pj}. Si buscás algo que no se consigue en el mercado, hablá conmigo.','No me viste. Pero si tenés oro, tengo cosas interesantes.'],seed));
    const own=(KSY_L[k]||[]).map(x=>x+(ven?' '+ven:''));
    return fill(ksyPick(own.concat(['¡'+H+', {pj}! Bienvenidos a '+shop+'. '+ven,'¡Bienvenidos a '+shop+'! '+ven+' Pasen a mirar.','¡'+H+'! '+ven+' Tocame si querés ver lo que tengo.']),seed))}
  const night=(()=>{try{return todOf()==='noche'}catch(e){return false}})();const bank=(night&&KSY_L[k+'N'])?KSY_L[k+'N'].concat(KSY_L[k]||[]):KSY_L[k];
  return fill(ksyPick(bank||['¡'+H+', {pj}! ¿Qué los trae por '+city+'?','Hola, forasteros. Bienvenidos a '+city+'.'],seed))}
/* banco de frases por tipo de PNJ ({hola} = Buenos días/tardes/noches según la hora del mapa) */
[['barquero','🛶','Barquero','Ciudad','commoner','','Cruza gente y carga por el río o el canal por unas monedas.'],
 ['parroquiano','🍻','Parroquiano de taberna','Ciudad','commoner','','Cliente de la taberna: charla, chismes y alguna pelea.'],
 ['borracho','🥴','Borracho','Ciudad','commoner','','Ya tomó de más; dice cualquier cosa (a veces, la verdad).'],
 ['camarera','🍽️','Camarera de taberna','Ciudad','commoner','','Sirve las mesas y escucha todo lo que se dice.'],
 ['aldeano','🧑','Aldeano','Ciudad','commoner','','Vecino del pueblo; sabe los chismes del lugar.'],
 ['nino','🧒','Chico del pueblo','Ciudad','commoner','','Curioso, rápido y metido en todo.']].forEach(n=>{try{if(!KN_NPC.some(x=>x[0]===n[0]))KN_NPC.push(n)}catch(e){}});
const KSY_L={
 armero:['¡{hola}! Acero de buena forja, nada de chatarra.','Si se les melló la espada, se las dejo como nueva.','El martillo no para en todo el día. ¿Qué necesitan?'],
 flechero:['Flechas rectas como un rayo, plumas de ganso.','Un buen arco vale más que diez espadas, {pj}.'],
 alquimista:['¡No toquen ese frasco! …Ese tampoco.','Pociones frescas, preparadas hoy. Bueno, casi todas.','Si algo burbujea, es buena señal. Casi siempre.'],
 magia:['Bienvenidos. Cuidado con los pergaminos: algunos muerden.','Siento una gran energía mágica en vos, {pj}… o es el incienso.'],
 mercader:['¡Cuerdas, antorchas, raciones! Todo lo que un viajero necesita.','¿Se van de viaje? No se olviden las raciones, que el bosque no da de comer.'],
 caballerizo:['Caballos sanos y bien comidos. El gris muerde, pero es rápido.','¿Dejan la montura? Una de plata por noche, con heno incluido.'],
 joyero:['Gemas auténticas, {pj}. Bueno… la mayoría.','Si tienen algo para vender, lo tasamos justo.'],
 herbolaria:['Hierbas para curar, para dormir… y para otras cosas.','Ese corte se infecta si no le ponen algo. Tengo justo lo que necesitan.'],
 sastre:['¡Esa capa da vergüenza! Déjenme arreglársela.','Ropa fina para la ciudad o reforzada para el camino.'],
 librero:['Mapas, libros y rumores escritos. ¿Qué buscan?','Este mapa muestra un lugar que ya no existe… o que todavía no existe.'],
 ambulante:['¡Baratijas, amuletos, recuerdos! ¡Todo barato!','Esta piedra trae suerte. Me lo dijo el que me la vendió.'],
 contrabandista:['Psst… {pj}. Si buscás algo que no se consigue en el mercado, hablá conmigo.','No me viste. Pero si tenés oro, tengo cosas interesantes.'],
 guardia:['¡Alto, {pj}! Bienvenidos a {lugar}. Armas envainadas y nada de problemas.','{hola}, viajeros. Bienvenidos a {lugar}.','Bienvenidos a {lugar}. Si buscan lío, búsquenlo afuera de las murallas.',
  '¿Nombre y motivo de la visita? …Bueno, pasen. Bienvenidos a {lugar}.','Mantengan las manos lejos de las espadas y nos vamos a llevar bien.','La entrada es libre, pero el que roba, pasa la noche en el calabozo.',
  'Otra vez aventureros… Bienvenidos a {lugar}. No me hagan llenar papeles.','{hola}. Los caminos andan peligrosos; acá adentro están a salvo… mientras se porten bien.',
  'Si ven algo raro, avisen a la guardia. No hagan justicia por su cuenta.','Bienvenidos a {lugar}. La taberna está derecho, y el templo a la izquierda.','Un paso más con esa cara y te revisamos el equipaje, {pj}.'],
 guardiaN:['¿Quién anda ahí? …Ah, viajeros. Es tarde para andar por la calle.','Las puertas de {lugar} se cierran de noche. Tuvieron suerte.','Buenas noches. No hagan ruido, que el sargento duerme liviano.','De noche no se pasea por {lugar} con el arma en la mano. Guárdenla.'],
 capitan:['Soy el capitán de la guardia de {lugar}. Mientras estén acá, se respeta la ley.','{hola}, {pj}. Me dijeron que llegaron aventureros… espero no arrepentirme.','Si buscan trabajo honesto, la guardia siempre necesita espadas.','En {lugar} no toleramos duelos en la calle. Quedan avisados.'],
 campesino:['¡{hola}! No se ve mucha gente de afuera por acá.','Cuidado en el camino, que anda gente rara.','Este año la cosecha viene mal… algo se está comiendo los sembrados.','Si van al bosque, no se aparten del sendero.','¿Ustedes son aventureros? ¡Mi tía no va a creer que los vi!'],
 aldeano:['¡{hola}, {pj}! Bienvenidos a {lugar}.','¿Son nuevos en {lugar}? La taberna es el mejor lugar para enterarse de todo.','Dicen que de noche se escuchan ruidos en el viejo molino… yo no me acerco.',
  'Ojo con el herrero, que cobra caro pero trabaja bien.','Si buscan al alcalde, está siempre en la plaza, quejándose de los impuestos.','¡Qué lindo día! …bueno, para algunos.','No sé quiénes son, pero ojalá vengan a arreglar algo y no a romperlo.',
  'Mi vecino jura que vio un dragón la semana pasada. Seguro era una nube.','¿Vienen por la feria? Llegan tarde, terminó ayer.','En {lugar} todos nos conocemos. Por eso ustedes llaman la atención.'],
 nino:['¡Wow! ¿Esa espada es de verdad?','¿Me dejás tocar tu escudo, {pj}? ¡Porfa!','Mi mamá dice que no hable con extraños… ¿ustedes son extraños?','¡Yo sé dónde se esconde el gato del molinero! Te digo por una moneda.','¡Cuando sea grande voy a ser aventurero como ustedes!'],
 barquero:['¿Cruzan? Son dos de cobre por cabeza, y los animales pagan doble.','{hola}. El río está tranquilo hoy… por ahora.','Suban despacio, que el bote se mueve. Y no se asomen mucho al agua.',
  'Yo cruzo a cualquiera, menos de noche. De noche el río tiene sus cosas.','Si me pagan un poco más, no pregunto qué llevan en esas bolsas.','Llevo veinte años en este río y todavía no sé qué es lo que vive en el fondo.','Agárrense fuerte, que en la curva hay corriente.'],
 marinero:['¡Ahoy! Si buscan barco, el puerto está lleno de chismes.','Huele a tormenta. Yo no zarpaba hoy ni loco.','¿Escucharon de la nave que volvió sin tripulación? Yo no me subo más a esa.','Hay trabajo en los muelles, si no les molesta cargar cajones.'],
 capitanbarco:['¿Buscan pasaje? Mi barco zarpa con la marea.','En mi barco se obedece al capitán, y el capitán soy yo.','Por diez de oro los llevo hasta la costa. Comida aparte.','Si saben pelear, viajan gratis. Hay piratas en estas aguas.'],
 pescador:['Hoy no pica nada… mal presagio.','¿Quieren pescado fresco? Bueno, fresco de ayer.','Anoche saqué algo que no era un pez. Lo tiré de vuelta y no pienso hablar de eso.'],
 tabernero:['¡{hola}, {pj}! Bienvenidos a {tienda}. ¿Algo para comer o una cama para la noche?','¡Pasen, pasen! Hay guiso caliente, cerveza fría y camas limpias.','Siéntense donde quieran. Las peleas, afuera.',
  '¿Cerveza, vino o algo más fuerte? Lo fuerte lo hace mi abuela y no lo recomiendo.','Las habitaciones de arriba están libres. La del fondo no… no pregunten.','Si buscan trabajo, miren el tablón al lado de la chimenea.',
  'Acá se escucha de todo. Si me compran una ronda, capaz me acuerdo de algo.','¡Bienvenidos a {tienda}! El guiso de hoy es… guiso. No pregunten de qué.','Paguen por adelantado, que la última vez unos aventureros se fueron por la ventana.'],
 taberneroN:['Llegan justo, estaba por cerrar. Una ronda rápida y a dormir.','Buenas noches. Quedan dos camas y medio guiso.','A esta hora solo quedan los borrachos y los que no quieren ser vistos.'],
 camarera:['¿Qué les traigo? La cerveza de la casa es la más barata… y se nota.','¡Enseguida voy! Bueno, cuando pueda.','Si me dejan buena propina, les cuento quién está hablando de ustedes en el rincón.','Cuidado con el de la capa negra, lleva tres noches sin hablar con nadie.','Sírvanse pan, que es gratis. Lo demás no.'],
 parroquiano:['¡Eh, forasteros! ¿Pagan una ronda?','¿Escucharon? Dicen que en las ruinas del norte hay un tesoro… y un monstruo cuidándolo.','No se sienten ahí, que esa es la silla del herrero y se enoja.',
  'Yo de joven también fui aventurero. Duré dos días.','¿Juegan a los dados? Apuesta mínima, una de plata.','Acá todos tienen una historia. La mía es más larga después de la quinta cerveza.','Si buscan problemas, el de la barra los encuentra solos.','¡Brindemos por los héroes! …¿Ustedes son héroes, no?'],
 borracho:['¡Hip! Vos… vos tenés cara de héroe. ¡O de rata! No me acuerdo.','Te juro que vi un… hip… un dragón. Chiquito. Pero dragón.','¡Otra ronda! La paga mi amigo nuevo, {pj}.','No estoy borracho, el piso se mueve solo.','Yo sé un secreto… pero me lo olvidé.'],
 noble:['Bienvenidos a {lugar}. Espero que su visita sea… breve.','Mmm, aventureros. Qué pintoresco.','No se acerquen tanto, que me ensucian la capa.','Si son discretos, tal vez tenga un trabajo bien pago para ustedes.'],
 alcalde:['Bienvenidos a {lugar}. Como alcalde, les pido que respeten nuestras leyes.','¡Por fin llegan! Tenemos un problema y el consejo no sabe qué hacer.','Los impuestos se pagan en la entrada… es broma. O no.'],
 mendigo:['Una monedita para un pobre viejo, {pj}…','¿Tienen algo para compartir? Hace días que no como.','Por una moneda les cuento algo que nadie más sabe.','Los ricos nunca miran hacia abajo. Ustedes sí. Gracias.'],
 mensajero:['¡Noticias de la capital! Bueno… para quien pague.','¡Abran paso, carta urgente!','¿Ustedes son {pj} y compañía? Tengo algo para ustedes.'],
 cazador:['Hay huellas raras en el bosque. Yo no me metería solo.','Los lobos bajaron de la montaña. Algo los está echando.','Si necesitan un guía, cobro por día.'],
 sabio:['Ah, visitantes. ¿Buscan conocimiento o problemas?','Ese símbolo que llevan… ¿saben lo que significa?','Los libros no mienten. Los que los escriben, sí.'],
 vidente:['Te estaba esperando, {pj}. Las cartas hablaron de vos.','Veo un camino oscuro… y una moneda en mi mano. Así funciona.','Tu destino está escrito. Por tres de plata te leo el resto.'],
 juglar:['¡Bienvenidos, héroes! ¿Me cuentan una aventura para mi próxima canción?','¡Una moneda y les canto la balada del dragón! Dos, y no la canto.','Cada héroe necesita una canción. ¿Cómo se escribe {pj}?'],
 ladron:['Linda bolsa la tuya, {pj}…','¿Qué mirás? Seguí caminando.','Si necesitan entrar a algún lado sin llave, conozco a alguien.'],
 maton:['¿Qué mirás? Seguí caminando.','Este barrio tiene dueño, y no son ustedes.'],bandido:['¡La bolsa o la vida!','Linda armadura. Se vería mejor en mí.'],
 jefebandido:['Este camino tiene peaje, y lo cobro yo.','Pueden pasar… dejando la mitad de lo que llevan.'],pirata:['¡Arr! Este puerto es nuestro, marineritos.','¿Buscan barco? El mío no pregunta nada.'],
 asesino:['…','No me viste, {pj}.'],espia:['No me vieron. Nunca estuve acá.','Interesante… muy interesante.'],sectario:['La llama nos espera a todos…','¿Ya escucharon la palabra del Profundo?'],lidersecta:['Bienvenidos, hermanos. El fuego purifica.'],
 sacerdote:['Que la luz te guíe, {pj}.','Bienvenidos al templo. Si están heridos, podemos ayudar… con una donación.','Los dioses ven todo, viajero. Hasta lo que hacés de noche.'],
 acolito:['Bienvenidos al templo. Hablen bajo, por favor.','¿Vienen a rezar o a pedir curación?'],ermitano:['Hace años que nadie viene por acá… ¿Qué buscan?','El bosque habla, si sabés escucharlo.'],
 caballero:['Saludos, {pj}. Que tu espada sirva a una causa justa.','Por el honor y por la corona.'],mercenario:['¿Buscan espadas? Cobro por día, por adelantado.','Peleo por el que paga mejor. Hoy, nadie.'],
 gladiador:['¿Vienen a la arena? Apuesten por mí.','La multitud quiere sangre. Yo quiero oro.'],
 guerrero:['¿Ustedes también van a las ruinas? Ojo, que llegamos primero.'],mago:['No toquen nada. En serio, nada.'],archimago:['Siento magia en ustedes… poca, pero algo es algo.','El tiempo de un archimago es caro, {pj}. Sean breves.'],picaro:['Hola, amigos. ¿Hacemos un negocio?'],
 explorador:['Vengo del norte. No vayan por el paso de montaña.'],barbaro:['¡JA! ¡Ustedes son chiquitos!'],clerigo:['Que tu dios te proteja, {pj}.'],bardo:['¡Ah, público! ¿Quieren escuchar algo?']};

/* reacciones según quién pasa: raza, clase, si está herido, si vienen varios */
const KSY_RZ=[[/drow|elfo de penumbra/,['¿Un drow en la superficie? Te voy a estar vigilando.','Los de tu raza no suelen traer buenas noticias…','Ojos rojos… mejor no hago preguntas.','Un elfo oscuro a plena luz del día. Esto no se ve todos los días.']],
 [/goblin|rapaz menudo|soldado ceniciento/,['¿Un goblin? Las manos donde las pueda ver.','Un goblin que no muerde… qué novedad.','¿Ese goblin viene con ustedes? Que no toque nada.']],
 [/semiorco|orco|sangre de colmillo/,['Tranquilo, grandote, que acá somos gente pacífica.','Con esos brazos, ¿no buscás trabajo cargando bolsas?','Uh, qué colmillos… Bienvenido, igual.']],
 [/semielf/,['Ni de acá ni de allá, ¿eh? Pasá igual.']],[/(?!elfo ceniciento)(?!elfo de cuatro ciclos)elf/,['Un elfo… seguro tenés más años que mi abuelo.','Siempre es un honor ver a alguien del pueblo élfico.','Orejas largas, paciencia larga, dicen.']],
 [/(?!enano de hollin)enan/,['¡Un enano! Si buscás buena cerveza, acá vas a sufrir.','Linda barba, se nota que la cuidás.','Un enano lejos de la montaña. Algo grande pasó.']],[/mediano|halfling/,['¡Qué chiquito! Cuidado que no te pisen en el mercado.','Los medianos siempre saben dónde está la comida.']],
 [/gnom|pequenos de engranaje/,['Un gnomo. ¿Eso que llevás va a explotar?','Cuanto más chiquito, más inventos raros, dicen.']],[/tiefling/,['Esos cuernos asustan a los chicos, ¿sabés?','Un tiefling… no te ofendas, pero me persigno.','Lindos cuernos. ¿Se lustran?']],
 [/draconid|dragonborn/,['¡Qué escamas! No escupas fuego acá, por favor.','Un dracónido… ¿es cierto que tienen sangre de dragón?']],[/zarpa curiosa/,['¿Un gato que habla? Ya vi de todo.']],[/pico de eco/,['¿Un pájaro con capa? Raro, raro.']],
 [/hijo de la altura/,['Agachate al entrar, gigante, que el marco es bajo.']],[/coloso manso/,['Qué grandote y qué tranquilo.']],[/gente de caparazon/,['Despacito por la vida, ¿eh?']],[/portador del alba/,['Hay algo luminoso en vos… o es el sol.']],
 [/muchos rostros|garra dormida/,['¿Te conozco? Tenés cara de alguien… o de nadie.','Juraría que hace un rato eras otra persona.','Qué cara más… lisa. ¿Estás bien?']],[/soplo errante|corazon de cantera|brasa viva|hijo de la marea/,['Tenés el aire raro… literal.']],[/lagarto|escamado de cienaga/,['Un hombre lagarto en la ciudad. Que no se coma las gallinas.']],
 [/humano/,['Al fin una cara normal entre tanto bicho raro.']]];
const KSY_CL=[[/picaro|bribon/,['Ese andar tan silencioso no me gusta nada.','Cuidado con tu bolsa… o mejor dicho, con la mía.']],[/mago/,['Un mago. Por favor, no prendas fuego nada.','¿Eso es un libro de hechizos? No lo abras cerca mío.']],
 [/hechicer/,['Huele a magia salvaje… no toques nada.']],[/brujo/,['Hay algo oscuro en vos… mejor no pregunto con quién hiciste el trato.']],[/clerig/,['Bendiciones, hermano de fe.','Que tu dios ande cerca, que por acá hace falta.']],
 [/paladin/,['Un paladín. Por fin alguien que respeta la ley.','Esa armadura brilla más que el sol.']],[/guerrer/,['Linda espada. Se nota que la usaste.']],[/barbar/,['Tranquilo, grandote, que acá no hay nada para romper.']],
 [/bardo/,['¡Un bardo! ¿Vas a tocar algo esta noche?']],[/druid/,['Olés a bosque. Y un poco a barro.']],[/explorador|montaraz/,['Botas embarradas… venís de lejos.']],[/monje/,['Pocas palabras, mucha calma. Me gusta.']],
 [/artific/,['Linda máquina. ¿La hiciste vos?','¿Eso que hace tic-tac es seguro?','Con esas herramientas, ¿me arreglás la cerradura?']]];
const KSY_OPEN=['','','Hola, {pj}. ','¡Ey, {pj}! ','Buenas. ','{hola}. ','Mirá quién viene… ','¡Uy, visitas! '];
const KSY_FORM=[[/noble|elf/,['Mis respetos, señor. Bienvenido.','Un noble élfico… qué honor tenerlo por acá.','¿Necesita escolta, mi señor?'],'elfo'],
 [/comerciante|mercader/,['¿Colega? ¿De qué gremio sos?','Si venís a hacerme competencia, andá a otra plaza.'],'humano'],
 [/asesino/,['No me gusta tu pinta, encapuchado.','Esa capucha esconde algo… y yo no quiero saber qué.'],'humano'],
 [/mercenario/,['¿Buscás contrato? Hay trabajo para espadas que no hacen preguntas.','Mercenario… mientras pagues, no hay drama.'],'humano'],
 [/soldado|imperial/,['¡Soldado! Pase nomás, el Imperio siempre es bienvenido.','A sus órdenes, soldado.','Otro soldado del Imperio… ¿viene a cobrar impuestos?'],'humano'],
 [/mendig/,['Fuera de acá, pordiosero, que espantás a los clientes.','No tengo monedas para vos, viejo.','Tomá, un mendrugo de pan. Ahora andate.'],'humano']];
function ksyForm(c){const f=kNorm((c&&c.forma)||'');if(!f||/original/.test(f))return null;return KSY_FORM.find(([r])=>r.test(f))||null}
function ksyReact(c,seed){if(!c)return'';const o=[];const rz=kNorm(c.race||''),cl=kNorm([c.cls].concat((typeof mcList==='function'?mcList(c):[]).map(m=>m.cls)).join(' '));
  const fm=ksyForm(c);if(fm)o.push(...fm[1]);else{const a=KSY_RZ.find(([r])=>r.test(rz));if(a)o.push(...a[1]);const b=KSY_CL.find(([r])=>r.test(cl));if(b)o.push(...b[1])}
  const hp=+c.hpCur,mx=+c.hpMax;if(mx>0&&hp>=0&&hp/mx<.4)o.push('¡Estás herido! Que te vea un sacerdote.','Esa herida tiene mala cara, {pj}.');
  return o.length?ksyPick(o,seed+'R'):''}

/* prejuicios: algunos PNJ no soportan a cierta raza (fantasía) */
const KSY_RK=[['drow','Drows',/drow|elfo de penumbra/],['goblin','Goblins',/goblin|rapaz menudo|soldado ceniciento/],['orco','Orcos',/orco|sangre de colmillo/],['tiefling','Tieflings',/tiefling/],['elfo','Elfos',/(?!elfo ceniciento)(?!elfo de cuatro ciclos)elf/],['enano','Enanos',/(?!enano de hollin)enan/],['mediano','Medianos',/mediano|halfling/],['gnomo','Gnomos',/gnom|pequenos de engranaje/],['draconido','Dracónidos',/draconid|dragonborn/],['humano','Humanos',/humano/]];
const KSY_HATE={drow:['¡Fuera de acá, rata de las profundidades!','No le hablo a la escoria de la Infraoscuridad.','Volvé a tu cueva, drow. Acá no te queremos.','Un drow… seguro viene a envenenar el pozo.'],
 goblin:['¡Un goblin! ¡Escondan las gallinas!','Fuera de acá, bicho verde, antes de que llame a la guardia.','Los goblins roban hasta los clavos de las puertas. Andate.'],
 orco:['Acá no entran bestias. Fuera, orco.','Con esa cara de jabalí, mejor quedate afuera.','Mi abuelo murió peleando contra los tuyos. No me hables.'],
 tiefling:['¡Engendro del infierno! Ni te me acerques.','Llevate tus cuernos a otro lado, demonio.','Huele a azufre desde que llegaste.'],
 elfo:['Otro orejudo creído. Lo que me faltaba.','Elfos… se creen mejores que todos. Pasá rápido.','No me mires desde arriba, orejas largas.'],
 enano:['Un enano. Huelo la cerveza rancia desde acá.','Los enanos solo piensan en oro. Cuidá tu bolsa de él.','Agachate, que… ah, no, ya estás agachado.'],
 mediano:['No toques nada, petiso, que los medianos roban hasta las migas.','¿Y este enanito sin barba quién es?'],
 gnomo:['Gnomos… todo lo que tocan explota. Andate.','Llevate tus inventos raros a otro pueblo.'],
 draconido:['No me gustan los lagartos con ínfulas de dragón.','Escamoso, no me ensucies el piso.'],
 humano:['Humanos… viven poco y molestan mucho.','Otro humano apurado. Siempre apurados.']};
function ksyRaceKey(c){const r=kNorm((c&&c.race)||'');const e=KSY_RK.find(x=>x[2].test(r));return e?e[0]:''}
function ksyHates(id,f){if(f.odia==='-')return'';if(f.odia)return f.odia;const h=ksyHash(id+'odio');return h%100<22?KSY_RK[ksyHash(id+'cual')%KSY_RK.length][0]:''}
function ksyLine(id,f,pj,seed,c,n){if((f.say||'').trim())return ksyBase(id,f,pj,seed);
  {const hr=ksyHates(id,f),fm0=ksyForm(c),rk=fm0?fm0[2]:ksyRaceKey(c);if(hr&&rk===hr&&ksyHash(seed+'H')%100<85&&KSY_HATE[hr]){const P0=pj||'viajero';return ksyPick(KSY_HATE[hr],seed+'H').replace(/\{pj\}/g,P0)}}
  KSY.last=KSY.last||{};let t='';for(let i=0;i<6;i++){t=ksyBase(id,f,pj,seed+(i?'#'+i:''));if(t!==KSY.last[id])break}KSY.last[id]=t;
  const k=ksyKey(f);const h=ksyHash(seed+'x')%100;const P=pj||'viajero';const H=ksyHola();const fill=x=>x.replace(/\{pj\}/g,P).replace(/\{hola\}/g,H);
  if(n>1&&h<45)return fill(ksyPick(['¡Cuántos que vienen! ','Bienvenidos, todos. ','Qué grupo más variado… '],seed+'G'))+t;
  const r=ksyReact(c,seed);if(r&&h<70&&!/^(asesino|espia)$/.test(k))return t+' '+fill(r);
  if(!/^[¡¿]?(hola|buen|bienven|ey|psst|alto|¡)/i.test(t)&&h>=70){const op=fill(ksyPick(KSY_OPEN,seed+'O'));if(op)return op+(/… $/.test(op)?t.charAt(0).toLowerCase()+t.slice(1):t)}
  return t}
/* globito */
function ksyBox(){let b=$('ksyLayer');if(!b){b=document.createElement('div');b.id='ksyLayer';document.body.appendChild(b)}return b}
function ksyShow(id,txt,ms){const f=MAP.fichas&&MAP.fichas[id];if(!f||!txt)return;const L=ksyBox();Object.entries(KSY.bub).forEach(([k,b])=>{if(k!==id)b.until=Math.min(b.until,Date.now()+900)});let o=KSY.bub[id];
  if(!o){const el=document.createElement('div');el.className='ksyB';L.appendChild(el);o=KSY.bub[id]={el}}
  o.el.innerHTML=`<b>${esc(f.name||'PNJ')}</b>${esc(txt)}`;o.until=Date.now()+(ms||Math.min(11000,3500+txt.length*55));o.el.classList.remove('out');ksyPos();
  if(!KSY.t)KSY.t=setInterval(ksyPos,120)}
function ksyPos(){const now=Date.now();let any=false;Object.entries(KSY.bub).forEach(([id,o])=>{const tok=document.querySelector(`#mapTokens [data-tk="${CSS.escape('f::'+id)}"]`)||[...document.querySelectorAll('#mapTokens .tok')].find(e=>e._t&&e._t.t==='f'&&e._t.id===id);
    if(!MAP.open||now>o.until||!tok||tok.offsetParent===null){if(now>o.until||!MAP.open){o.el.remove();delete KSY.bub[id]}else o.el.style.display='none';return}
    any=true;const r=tok.getBoundingClientRect();const sc=$('mapScroll');const sr=sc?sc.getBoundingClientRect():{top:0,bottom:innerHeight,left:0,right:innerWidth};
    if(r.bottom<sr.top||r.top>sr.bottom||r.right<sr.left||r.left>sr.right){o.el.style.display='none';return}
    o.el.style.display='';const w=o.el.offsetWidth,h=o.el.offsetHeight;let x=r.left+r.width/2-w/2,y=r.top-h-8;x=Math.max(6,Math.min(innerWidth-w-6,x));if(y<6)y=r.bottom+8;
    o.el.style.left=x+'px';o.el.style.top=y+'px';o.el.classList.toggle('below',y>r.top);if(o.until-now<500)o.el.classList.add('out')});
  if(!any&&!Object.keys(KSY.bub).length){clearInterval(KSY.t);KSY.t=null}}
/* cercanía: cada cliente lo calcula igual con las posiciones compartidas */
function ksyTick(){try{if(!MAP.open||!MAP.fichas)return;const view=MAP.view||'main';const first=KSY.view!==view;KSY.view=view;
  const g=cmbGrid();const L=tokList();const pcs=L.filter(t=>t.t==='c'&&t.p&&mOf(t.p)===view);
  const npcs=Object.entries(MAP.fichas).filter(([id,f])=>f&&f.npc&&!f.ob&&!f.mute&&mOf(f)===view&&typeof f.x==='number');
  npcs.forEach(([id,f])=>{const reach=Math.max(1.6,(+f.s||0)*g.gw*.5+1.4);let who=null;
    pcs.forEach(t=>{const k=id+'|'+tkey(t);const d=Math.hypot((t.p.x-f.x)*g.gw,(t.p.y-f.y)*g.gh);const n=d<=reach;const was=KSY.near[k];KSY.near[k]=n;if(n&&!was&&!first&&!who)who=t});
    if(!who)return;const now=Date.now();if(KSY.cool[id]&&now-KSY.cool[id]<40000)return;KSY.cool[id]=now;
    const pj=(who.c&&who.c.name)||'';const nn=pcs.filter(t=>KSY.near[id+'|'+tkey(t)]).length;const txt=ksyLine(id,f,pj.split(' ')[0],id+'|'+tkey(who)+'|'+Math.floor(now/40000),who.c,nn);ksyShow(id,txt)})}catch(e){}}
setInterval(ksyTick,600);
/* master: hacer hablar al PNJ ahora, y configurar lugar / frase */
function ksySayNow(fid){const f=MAP.fichas[fid];if(!f)return;
  cmbForm('💬 Que diga '+esc(f.name||'el PNJ'),`<label>¿Qué dice?<textarea name="t" rows="3" maxlength="240" placeholder="${esc(ksyLine(fid,f,'Chippy','x'))}"></textarea></label><p class="muted" style="font-size:.85em;margin:4px 0 0">Vacío = frase automática. Lo ven todos arriba del PNJ.</p>`,'💬 Decir').then(v=>{if(!v)return;
    const t=(v.t||'').trim()||ksyLine(fid,f,'',fid+'|'+Date.now());ksyShow(fid,t);try{xMsg('💬 '+(f.name||'PNJ')+': '+t,{ev:'ksay',id:fid,t,at:Date.now()})}catch(e){}})}
{const _o=cmbOnMsg;cmbOnMsg=function(d){try{if(d&&d.ev==='ksay'){if(d.u!==MESA.uid&&!(d.at&&Date.now()-d.at>60000))ksyShow(d.id,d.t);return}}catch(e){}return _o.apply(this,arguments)}}
{const _mh=monHtml;monHtml=function(m,fid){let h=_mh.apply(this,arguments);try{const f=fid&&MAP.fichas[fid];if(f&&f.npc&&mapBoss())h=h.replace('<button type="button" class="ghost" data-knm="ed">','<button type="button" class="ghost" data-knm="say">💬 Hablar</button><button type="button" class="ghost" data-knm="ed">')}catch(e){}return h};
  const _bm=bindMon;bindMon=function(box,m,fid){const r=_bm.apply(this,arguments);try{const b=box.querySelector('[data-knm="say"]');if(b)b.onclick=ev=>{ev.stopPropagation();ksySayNow(fid)}}catch(e){}return r}}
{const _ke=knEdit;knEdit=function(fid){const r=_ke.apply(this,arguments);try{const f=MAP.fichas[fid];const fm=document.querySelector('#xModal form.kgFm');if(!f||!fm)return r;
  const ed=fm.querySelector('.kgEd');const d=document.createElement('div');
  d.innerHTML=`<label>Nombre del lugar <small>(tienda, taberna o ciudad: "La Forja de Brom", "Puerto Gris")</small><input name="lug" maxlength="50" value="${esc(f.lug||'')}" placeholder="${esc(f.rol?'mi tienda':ksyMapName()||'nombre del lugar')}"></label>
   <label>Qué dice cuando se acerca alguien <small>(vacío = automático · podés usar {pj} y {lugar})</small><textarea name="say" rows="2" maxlength="240" placeholder="${esc(ksyLine(fid,f,'Chippy','x'))}">${esc(f.say||'')}</textarea></label>
   <label>No soporta a <small>(le tira un insulto al pasar)</small><select name="odia"><option value="">Automático (algunos sí, otros no)</option><option value="-"${f.odia==='-'?' selected':''}>A nadie</option>${KSY_RK.map(([k,n])=>`<option value="${k}"${f.odia===k?' selected':''}>${n}</option>`).join('')}</select></label>
   <label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" name="mute"${f.mute?' checked':''}> No habla solo</label>`;
  fm.insertBefore(d,ed);const o=fm.onsubmit;fm.onsubmit=ev=>{ev.preventDefault();setFicha(fid,{lug:fm.lug.value.trim().slice(0,50),say:fm.say.value.trim().slice(0,240),mute:fm.mute.checked?1:0,odia:fm.odia.value});return o&&o(ev)}}catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`
#ksyLayer{position:fixed;inset:0;pointer-events:none;z-index:60}
.ksyB{position:fixed;max-width:min(260px,70vw);background:#fffdf6;color:#2a1c0c;border:2px solid #7a5426;border-radius:14px;padding:7px 10px;font-size:13.5px;line-height:1.3;box-shadow:0 4px 14px rgba(0,0,0,.45);animation:ksyIn .25s ease-out;transition:opacity .4s}
.ksyB b{display:block;font-size:11px;color:#8a5a1c;margin-bottom:1px}
.ksyB::after{content:'';position:absolute;left:50%;bottom:-9px;margin-left:-8px;border:8px solid transparent;border-bottom:0;border-top-color:#7a5426}
.ksyB.below::after{bottom:auto;top:-9px;border-top:0;border-bottom:8px solid #7a5426}
.ksyB.out{opacity:0}@keyframes ksyIn{from{opacity:0;transform:translateY(6px) scale(.9)}to{opacity:1;transform:none}}`;document.head.appendChild(st)})();
