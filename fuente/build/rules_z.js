/* ===== 📘 Guía completa (manual de jugador y máster) ===== */
const GD_J=[
['🚪','Empezar por primera vez',`<ol><li>Abrí la app y tocá <b>Entrá con Google</b> (cartel de abajo). Así tus personajes quedan guardados y los ves igual en el celu y en la PC.</li><li>En <b>Información básica</b> poné nombre, raza, clase y nivel. La hoja calcula sola la competencia, la CA y las salvaciones.</li><li>Con la <b>barrita de arriba</b> saltás a Atributos, Ataques, Conjuros o Inventario.</li><li>Cualquier <b>número en color</b> se toca para tirar el dado.</li></ol><p>💾 <b>Todo se guarda solo.</b> No hay botón de guardar.</p><p>🔄 Si te dicen que hay una novedad: <b>cerrá la app del todo y volvela a abrir</b>.</p>`],
['🎨','Fondo y ambientación según tu personaje',`<p>La hoja se decora sola según tu <b>clase, subclase y raza</b>: Asesino/Pícaro → cuchillos; Muchos Rostros → máscaras; Druida y Explorador → árboles; Clérigo → cruces; Monje → montañas y bastones; Mago → bibliotecas; Tiefling, Hechicero → lava; Bárbaro → hachas; Guerrero → espadas. Las razas también suman: Elfo de Penumbra → arañas, Portador del Alba → alas, Guardián de Arrecife/Gente de Caparazón → olas, Armazón Despierto/Gnomo → engranajes, Corazón de Cantera → cristales, Zarpa Curiosa/Rugientes del Llano → garras, Pico de Eco/Vigías Emplumados → plumas, Doble Alma/Errante del Vacío → hojas psíquicas, Hijo de la Altura/Enano → montañas. <b>Todo se combina</b>: un Pícaro Acero de Ensueño de Muchos Rostros tiene cuchillos, hojas psíquicas brillantes y máscaras.</p><p>Si te molesta o va lento el celu: <b>✨ Efectos: sí</b> (arriba, en la hoja) lo apaga.</p>`],
['🏰','Entrar a la sala de tu grupo',`<ol><li>Tocá <b>☰</b> (las tres líneas de arriba a la izquierda).</li><li>Elegí <b>🏰 Salas y voz</b>.</li><li>Tocá <b>🔑 Entrar con código</b> y escribí el código que te pasó el master.</li></ol><p>Desde ahí también hablás por voz con el grupo. Si no ves a tus compañeros, revisá que hayas puesto bien el código.</p>`],
['🎭','Tu imagen, tus identidades y tu nombre',`<p>Tocá tu <b>retrato</b> (o el botón <b>🎭 Formas</b>) para elegir quién sos.</p><ul><li><b>Tocar una tarjeta</b> = ponerte esa imagen. Si tiene nombre, <b>ese nombre es el que se ve en el mapa</b>.</li><li><b>📖</b> (arriba a la derecha de la tarjeta) = leer el trasfondo de esa identidad, para saber qué contestar cuando te pregunten “¿quién sos?”.</li><li><b>✏️</b> (arriba a la izquierda) = cambiar el nombre, el trasfondo y la frase de esa identidad.</li><li><b>➕ Nueva identidad</b> = crear una propia: elegís imagen, nombre de la forma, nombre para el mapa, trasfondo y frase. Podés tener hasta 12. Sirve para cualquier personaje (un cambiaformas, un espía con disfraces, etc.).</li><li><b>📷 Subir otra imagen</b> pone una foto suelta sin identidad; <b>Quitar imagen</b> la saca.</li><li>Si borrás una identidad propia (🗑️ dentro de ✏️), se pierde. Las del catálogo no se borran.</li></ul>`],
['🗺️','Moverte por el mapa',`<ol><li>☰ → <b>🗺️ Mapa</b>.</li><li>Tocá tu personaje en la lista de la izquierda y después el lugar del mapa al que va. O <b>arrastralo</b> con el dedo.</li><li><b>Dos dedos</b> (o la ruedita del mouse) = acercar y alejar. En la PC se mueve arrastrando con el mouse.</li><li><b>◀</b> esconde la lista. <b>⛶</b> pone el mapa a pantalla completa. <b>+</b> y <b>−</b> también hacen zoom.</li><li>Tocá tu ficha para abrir tu <b>mini hoja</b>: ahí tenés tus ataques, tus conjuros y tu vida sin volver a la hoja.</li></ol><p>En combate solo podés caminar lo que te deja tu velocidad (se muestra en pies).</p>`],
['⚔️','Atacar y hacer daño',`<ol><li>En tu mini hoja o en la hoja, tocá el ataque (<b>🎲</b>).</li><li>Aparece <b>¿A quién?</b>: marcá el objetivo y tocá <b>🎲 Tirar</b>. (<b>Sin objetivo</b> tira igual, pero sin comparar con la CA.)</li><li>Si pegás, tocá el botón de daño <b>💥</b>. Si querés que el daño salga solo cuando pegás, activá <b>✨ → ⚔️ Tirar el daño solo</b>.</li><li>Los críticos y las pifias se marcan solos.</li></ol><p><b>Vida:</b> los botones <b>−1 −5 +1 +5</b> suben y bajan los PG rápido; <b>💥</b> es recibir daño y <b>💚</b> es curarte.</p>`],
['⏭️','Turnos e iniciativa',`<ul><li>Cuando el master tira iniciativa aparece la <b>barra de turnos</b> arriba.</li><li>Si activás <b>✨ → 🔔 Avisarme con sonido cuando me toca</b>, suena en tu turno.</li><li>En tu turno ves cuántos pies te quedan. <b>🚶 Caminar</b> / <b>🏃 Correr</b> cambia el modo de movimiento.</li><li>Cuando terminás, tocá <b>⏭️ Terminar turno</b>.</li></ul>`],
['✨','Conjuros y espacios',`<ul><li>Tocá el conjuro. Si se puede lanzar a un nivel mayor, te pregunta <b>con qué espacio</b> (si te arrepentís: <b>✖ Cancelar</b>). Se descuenta el espacio solo.</li><li><b>Misil mágico, Rayo abrasador y Estallido sobrenatural</b> (también si los importaste): elegís los objetivos y <b>repartís vos los proyectiles</b>. Ej.: 3 dardos → 1 al goblin y 2 al orco. Con más nivel hay más dardos o rayos.</li><li><b>Conjuros de área</b> (Ola atronadora, Bola de fuego, Manos ardientes, Relámpago…): al lanzarlos, <b>primero marcás el área en el mapa</b> (tocás el centro, o arrastrás si es cono o línea). Los que quedan adentro ya salen tildados en la ventana <b>¿A quiénes agarra?</b>; ahí podés <b>quitar o sumar</b> a quien quieras y tocás 🎲 Tirar. Con <b>📋 Elegir a mano</b> saltás el mapa; con <b>✖ Cancelar</b> no se gasta el espacio.</li><li><b>¿De qué es la salvación?</b> En esa misma ventana hay un selector <b>🛡️ Salvación de</b> (Fuerza, Destreza, Constitución…). Viene el del conjuro, pero lo podés cambiar.</li><li>Si el conjuro obliga a tirar salvación, a cada objetivo le sale su pedido y recibe daño completo, la mitad o ninguno según el resultado.</li></ul>`],
['🌀','Auras y conjuros que quedan puestos',`<p>Espíritus guardianes, Aura de vitalidad, Glifo custodio, etc. dejan un <b>círculo</b> en el mapa.</p><ul><li>El círculo <b>sigue a tu personaje</b>: si te movés, se mueve con vos.</li><li>Si volvés a tocar ese conjuro mientras está activo, <b>aplica el efecto sin pedirte el nivel</b> otra vez.</li><li>Para apagarlo: en tu mini hoja, <b>🛑 Desactivar</b>.</li><li>Cuando alguien <b>entra al área en su turno</b> (o empieza ahí su turno), te sale el aviso “X entró en el área de…” y se pide la salvación que corresponda.</li></ul>`],
['🛡️','Salvaciones (cuando te atacan con aliento, hechizos, etc.)',`<ol><li>Cuando un bicho o el master pide una salvación, <b>te aparece un cartel</b> con el atributo y la CD.</li><li>Tocá para tirarla. El resultado decide: <b>daño completo, la mitad o nada</b> (según el ataque).</li><li>Ya no te pegan el daño directo: <b>siempre tirás vos</b> primero.</li></ol>`],
['🎲','Dados a mano',`<p>El botón <b>🎲</b> de la barra del mapa: elegís el dado y a quién se lo tirás. Sirve para pruebas, iniciativa, lo que se te ocurra. La pestaña <b>Salvación</b> es para pedirla a otros (la usa el master).</p>`],
['🎒','Inventario, XP, botín, tienda y descansos',`<ul><li><b>XP:</b> cuando el master reparte, te llega solo. Si alcanzás el nivel te avisa que ya podés subir.</li><li><b>Botín:</b> monedas y objetos que da el master van directo a tu inventario.</li><li><b>✨ → 🛒 Tienda:</b> comprás y vendés con precios del manual.</li><li><b>✨ → 📦 Cofre del grupo:</b> cosas en común.</li><li><b>✨ → ⚒️ Fabricar y alquimia:</b> pociones, munición, pergaminos…</li><li><b>Descanso corto/largo:</b> en la hoja, o el master lo da a todos. Recupera vida y espacios.</li></ul>`],
['🐾','Compañeros, invocaciones y fichas que te presta el master',`<ul><li><b>✨ → 🐾 Invocación o compañero:</b> familiar, bestia invocada, compañero animal… lo movés vos.</li><li>Si el master te <b>da control</b> de un bicho (🎮), podés <b>moverlo, atacar con él, ver sus Stats y editarlo</b>. No podés borrarlo.</li></ul>`],
['💬','Chat, tiradas y sonido',`<ul><li><b>💬</b> = todas las tiradas y el chat del grupo. Escribís abajo y mandás con ➤.</li><li><b>✨ → 🎵</b> sonido ambiente: tildá <b>Escuchar en este aparato</b> y ajustá el volumen.</li><li><b>✨ → 📊 Estadísticas de dados:</b> quién sacó más 20 y quién es el más yeta.</li><li><b>✨ → 📏 Regla</b> mide distancias; <b>📍 Marcar un lugar</b>: mantené apretado el mapa para que todos lo vean.</li></ul>`],
['📖','Crónicas y misiones',`<p>☰ → <b>📖 Crónicas y misiones</b>: resumen de sesiones, misiones, PNJ y lugares. Podés anotar lo tuyo.</p>`],
['⏸️','Cuando el master pausa la partida',`<p>Te aparece un cartel con el <b>resumen de lo que pasó</b> hasta ahora. Se cierra solo cuando el master toca ▶️ y seguimos.</p>`],
['🆘','Si algo no anda',`<ul><li><b>Cerrá la app del todo</b> y abrila de nuevo (en el APK, deslizá la app para cerrarla). Resuelve el 90 % de los problemas.</li><li>Si no ves la sala: revisá el código y tu conexión.</li><li>Si tu ficha no aparece en el mapa: pedile al master que te ponga (o tocá tu nombre en la lista de la izquierda).</li><li>Si el dado no sale: tocá otra vez; si sigue, recargá.</li></ul>`]];
const GD_M=[
['🥷','Sigilo de jugadores vs. tus monstruos',`<ul><li>Cuando empieza el turno de un monstruo tuyo, la app tira sola su Percepción contra el Sigilo de cada jugador escondido que el monstruo pueda ver (sin pared de por medio). Sale en el chat.</li><li>Los monstruos con vista absoluta (balor, lich, dragones, cubo gelatinoso, etc.) ven al jugador sin tirar si está dentro de su alcance.</li><li>Un monstruo custom puede tener vista absoluta si en sus notas escribís «visión verdadera» o «vista ciega».</li></ul>`],
['🏰','Crear la sala y juntar al grupo',`<ol><li>☰ → <b>🏰 Salas y voz</b> y creá la sala.</li><li>Pasales el <b>código</b> a los jugadores (ellos lo ponen en <b>🔑 Entrar con código</b>).</li><li>El que crea la sala es el <b>máster</b>: es el único que ve las herramientas de master.</li></ol>`],
['🗺️','Mapas',`<ul><li><b>🖼️ Imagen:</b> subís la imagen del mapa. Podés tener varios mapas (pestañas arriba).</li><li><b>🚶 Llevar al grupo acá:</b> manda a todos al mapa que estás viendo.</li><li><b>Momento del día:</b> mañana, día, tarde o noche.</li><li><b>🧱 Paredes y visión:</b> dibujás paredes y puertas; los jugadores solo ven lo que su personaje puede ver. También hay niebla.</li><li><b>☰ → 🛠️ Creador de mapas:</b> armás un mapa desde cero (también en 3D) y lo mandás con <b>📤 Mandar a Mapas</b>.</li><li><b>🗑️ Borrar</b> saca el mapa.</li></ul>`],
['🛠️','Poner monstruos y fichas',`<ol><li><b>📖 Monstruos:</b> buscá en el manual (SRD) por nombre, VD o tipo y tocá <b>➕ Poner en el mapa</b>.</li><li><b>🖼️ Ficha:</b> una ficha con tu propia imagen (un PNJ, un objeto, lo que quieras).</li><li><b>🧰 Cofre:</b> un cofre con cerradura.</li><li><b>✨ → 🧑 Poner PNJ</b> (comerciantes, guardias, aventureros) y <b>🐾 Invocaciones</b>.</li></ol><p>Tocá una ficha para abrir su panel: <b>PG, CA, Atacar, Stats</b>, y abajo <b>🎮 Dar control</b> y <b>🗑️ Borrar</b>. Los monstruos que no tienen vida cargada la toman de su ficha técnica antes del daño.</p>`],
['📥','Monstruos importados y propios',`<ul><li>Los monstruos que importaste o creaste quedan guardados (ids que empiezan con <b>cx_</b>).</li><li>Para editar sus ataques: abrí <b>Stats</b> del monstruo → editar ataques. Cada ataque tiene:<br>• tirada de ataque y daño;<br>• la casilla <b>“Los objetivos pueden tirar salvación”</b> con <b>CD, atributo y si hacen mitad o nada</b>.</li><li>Eso es lo que hace que un <b>aliento de dragón</b> no pegue directo: cada objetivo tira su salvación.</li></ul>`],
['🎮','Dar el control de una ficha a un jugador',`<ol><li>Tocá la ficha (un monstruo, un compañero, un PNJ).</li><li>Tocá <b>🎮 Dar control</b>.</li><li>Elegí al jugador. Ese jugador la <b>mueve, ataca con ella, mira sus Stats y la edita</b>, pero <b>no la puede borrar</b>.</li></ol><p>Sirve para el compañero animal o el aliado de un jugador (ej.: la mascota de uno movida por otro). Para sacarle el control, repetí y elegí a otro o a nadie.</p>`],
['🎲','Iniciativa y turnos',`<ol><li><b>🎲 Iniciativa</b>: tira la de todos los que están en el mapa.</li><li>Sale la <b>barra de turnos</b>. Tocá <b>⏭️ Siguiente</b> para pasar.</li><li>Cada jugador ve cuánto puede caminar en su turno y toca <b>Terminar turno</b>; vos podés pasar de turno cuando quieras.</li><li>Las auras se aplican al <b>empezar el turno</b> de quien está adentro y también cuando <b>entra</b> en su turno.</li></ol>`],
['🛡️','Pedir salvaciones',`<p>Dos maneras:</p><ul><li><b>✨ → 🛡️ Pedir salvación:</b> elegís atributo, CD y daño; varios tiran a la vez; daño completo o mitad.</li><li><b>🎲 Dados a mano → Salvación:</b> elegís <b>quiénes</b> tienen que tirar (tildás los personajes) y tocás <b>Pedir la salvación</b>.</li></ul><p>Los jugadores reciben el cartel y tiran. Vos ves el resultado de cada uno.</p>`],
['⚔️','Atacar con monstruos',`<ol><li>Tocá el monstruo → <b>Atacar</b>.</li><li>Elegí el ataque y los objetivos (primero salen los personajes).</li><li>Si el ataque tiene salvación (aliento, hechizo), a cada objetivo le sale la tirada y se aplica completo, mitad o nada. Si <b>no</b> tiene tirada de ataque ni CD, te pregunta una sola vez qué querés hacer.</li><li>Si un monstruo no tiene PG cargados, los toma de su ficha técnica.</li></ol>`],
['🌀','Auras, áreas y plantillas',`<ul><li><b>✨ → 🌀 Auras, áreas e invocaciones:</b> espíritus guardianes, rayo de luna, guardianes con vida… a mano o desde un hechizo de un jugador.</li><li>Las auras de hechizos <b>siguen al que las lanza</b>. Si querés una fija (una trampa), marcala como fija.</li><li>Desde la mini hoja de cada jugador hay <b>🛑 Desactivar</b>; vos también podés apagarlas desde el hub.</li><li><b>✨ → 📐 Plantilla de área:</b> esfera, cono, línea o cubo; marca a quién agarra.</li></ul>`],
['🏆','XP, botín, inspiración y descansos',`<ul><li><b>✨ → 🏆 Dar XP:</b> a todos o a algunos; avisa si suben de nivel.</li><li><b>💰 Botín:</b> monedas y objetos directo al inventario.</li><li><b>✨ Dar inspiración:</b> a uno o a todos.</li><li><b>😴 Descanso del grupo:</b> corto o largo para todos de una.</li><li><b>📦 Cofre del grupo</b> y <b>🛒 Tienda</b> para repartir y comprar.</li><li><b>⚖️ Dificultad del encuentro:</b> fácil, media, difícil o mortal. <b>🎲 Encuentro aleatorio:</b> según terreno, nivel y dificultad.</li></ul>`],
['🥷','Esconderte (Sigilo)',`<ul><li>En tu hoja chica del mapa tocá <b>🥷 Esconderte (Sigilo)</b>: tirás Sigilo y quedás escondido.</li><li>En el <b>turno de cada monstruo</b> tira Percepción para verte. Si le sale igual o más que tu Sigilo, te ve y dejás de estar escondido; si no, seguís escondido.</li><li><b>Vista absoluta</b> (visión verdadera o vista ciega, como balor, lich, dragones adultos): te ve igual si está a su alcance. Si son los únicos enemigos, la app no te deja gastar la tirada.</li><li>Al atacar escondido tenés ventaja y te descubrís.</li></ul>`],
['🪤','Trampas, luces y terreno',`<ul><li><b>🪤 Trampa u objeto escondido:</b> se descubre con Percepción o Investigación.</li><li><b>🔥 Fuente de luz:</b> antorcha, farol, fogata para las noches.</li><li><b>🪨 Terreno difícil:</b> casillas que cuestan el doble de movimiento.</li></ul>`],
['🎬','Ambientar la escena',`<ul><li><b>🎬 Escenas preparadas:</b> un toque y cambia mapa, hora, clima, sonido y texto para todos.</li><li><b>🖼️ Mostrar imagen a todos:</b> una carta, un mapa del tesoro, la cara de un PNJ.</li><li><b>🎵 Sonido ambiente:</b> lo elegís vos; cada uno decide si lo escucha.</li><li><b>✉️ Mensaje privado:</b> texto o imagen para un solo jugador.</li><li><b>🎲 Generadores:</b> nombres de PNJ, tabernas y clima. <b>⚜️ Facciones y reputación.</b></li></ul>`],
['🧙','Tus herramientas de máster',`<ul><li><b>🧙 Pantalla del master:</b> reglas rápidas, el grupo de un vistazo y notas secretas.</li><li><b>🤫 Tiradas secretas:</b> tus pruebas y ataques los ves solo vos (se prende y apaga).</li><li><b>📖 Crónicas y misiones:</b> el diario de la campaña.</li><li><b>📝 Resumen de la sesión:</b> qué pasó y quién pegó más; se guarda en Crónicas.</li><li><b>💾 Copia de seguridad:</b> descargar o restaurar todo. Hacela de vez en cuando.</li></ul>`],
['⏸️','Pausar la partida',`<ol><li>Tocá el botón flotante <b>⏸️</b> (abajo a la izquierda, solo lo ves vos) o <b>✨ → ⏸️ Pausar la partida</b>.</li><li>A todos les aparece el <b>resumen de la sesión</b> hasta ese momento.</li><li>Para seguir, tocá <b>▶️</b>.</li></ol><p>Ideal para el corte de cena o para recordar lo que pasó.</p>`],
['🆘','Si algo no anda',`<ul><li>Pedí a todos que <b>cierren la app del todo</b> y la abran de nuevo.</li><li>Si un jugador no aparece en el mapa: que toque <b>guardar</b> cambiando cualquier dato, o ponelo vos.</li><li>Si un monstruo importado desaparece: revisá <b>Stats</b>, y volvé a importarlo si hace falta.</li></ul>`]];
const GD_N=[
['🐾','Invocaciones y compañeros editables','Al invocar (✨ → 🐾) te abre un editor: cambiás nombre, CA, vida, velocidad, ataques (bono, dados de daño, tipo) y rasgos. Queda en la mini hoja de tu personaje en el mapa, con vida, CA y botones 🎲 y 💥, y también en tu hoja (sección ⚙️ Compañeros). Podés volver a editarlo con ✏️ en cualquiera de los dos lados.'],
['🗡️','Ataque furtivo automático','El pícaro suma solo los d6 de furtivo al pegar si está escondido o invisible, si el monstruo no lo ve (pared), si tiene ventaja o si hay un aliado pegado al monstruo. Una vez por turno; se apaga con el botón 🗡️ de la hoja.'],
['🎨','Dibujos laterales para todas las razas y clases','Ahora todas las razas y clases tienen su decoración: notas del bardo, ojos del brujo, serpientes de los Sangre de Áspid, colmillos de los Gigantes Mansos, escudos de humano, tréboles de mediano, etc.'],
['🥷','Sigilo contra monstruos','En su turno los monstruos tiran Percepción contra tu Sigilo; los de vista absoluta te ven igual y la app no te deja tirar Sigilo en vano.'],
['🎭','Identidades con nombre y trasfondo','Cada identidad (ej.: las 7 de Vultus) tiene su nombre para el mapa, su trasfondo y su frase. Se editan y se pueden crear propias.'],
['🎮','Dar control de fichas','El master presta cualquier ficha a un jugador.'],
['🛡️','Salvaciones en todos los ataques','Aliento de dragón y demás: cada objetivo tira. Hay casilla de salvación en el editor de ataques de monstruos y de personajes.'],
['🎲','Dados a mano → Salvación','Elegís a quién le pedís la tirada.'],
['🌀','Auras que siguen al personaje','Con 🛑 Desactivar y avisos de entrada al área.'],
['📐','Conjuros de área con salvación','Al lanzar Ola atronadora, Bola de fuego, etc. marcás el área en el mapa, quedan tildados los que agarra (jugadores y bichos), elegís de qué atributo es la salvación y cada uno tira.'],
['🎨','Ambientación por clase y raza','Cuchillos y máscaras, árboles, cruces, bibliotecas, lava… en los costados de la hoja.'],
['🔄','Aviso de versión nueva','Si hay una actualización, te sale un cartel con el botón Actualizar.'],
['🗡️','Proyectiles repartidos','Misil mágico, Rayo abrasador y Estallido sobrenatural: el que lanza elige cuántos van a cada uno, también si el hechizo está importado.'],
['⏸️','Pausa con resumen','Botón flotante para el master.'],
['📘','Guía completa','Esta guía, en ☰ → 📘 Guía completa.']];
function gdOpen(){try{xClose()}catch(e){}
  const b=xModal('📘 Guía completa','',{wide:true});let tab='j';
  const sec=(a)=>`<details class="gdS"><summary><span>${a[0]}</span> ${a[1]}</summary><div class="gdB">${a[2]}</div></details>`;
  const draw=(q)=>{q=(q||'').toLowerCase().trim();const L=tab==='j'?GD_J:tab==='m'?GD_M:null;
    let h;if(tab==='n')h='<p class="gdI">Lo último que se agregó a la app:</p>'+GD_N.map(n=>`<div class="gdN"><b>${n[0]} ${n[1]}</b><div>${n[2]}</div></div>`).join('');
    else{const F=L.filter(a=>!q||(a[1]+' '+a[2].replace(/<[^>]+>/g,' ')).toLowerCase().includes(q));h=F.length?F.map(sec).join(''):'<p class="gdI">No encontré nada con eso. Probá otra palabra (ej.: “salvación”, “mapa”, “turno”).</p>'}
    b.querySelector('.gdC').innerHTML=h;if(q)b.querySelectorAll('details').forEach(d=>d.open=true)};
  b.innerHTML=`<div class="gdW"><div class="gdT"><button data-t="j" class="on">🧑 Jugador</button><button data-t="m">🧙 Máster</button><button data-t="n">🆕 Novedades</button></div><input class="gdQ" type="search" placeholder="🔎 Buscar (ej.: salvación, mapa, turno…)"><div class="gdC"></div></div>`;
  const qi=b.querySelector('.gdQ');
  b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{tab=x.dataset.t;b.querySelectorAll('[data-t]').forEach(y=>y.classList.toggle('on',y===x));qi.hidden=tab==='n';qi.value='';draw('')});
  qi.oninput=()=>draw(qi.value);draw('')}
(function(){const st=document.createElement('style');st.textContent=`
.gdW{display:block;width:100%}.gdT{display:flex;gap:6px;margin-bottom:8px}.gdT button{flex:1;padding:9px 6px;border-radius:10px;font-weight:700}.gdT button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.gdQ{width:100%;box-sizing:border-box;margin-bottom:8px}.gdS{border:1px solid var(--line);border-radius:12px;margin:6px 0;background:rgba(255,255,255,.03)}
.gdS summary{cursor:pointer;padding:11px 12px;font-weight:700;list-style:none}.gdS summary::-webkit-details-marker{display:none}.gdS summary span{font-size:1.15em;margin-right:4px}.gdS[open] summary{color:var(--acc);border-bottom:1px solid var(--line)}
.gdB{padding:8px 12px 12px;line-height:1.5;font-size:.95em}.gdB ol,.gdB ul{margin:6px 0;padding-left:20px}.gdB li{margin:5px 0}.gdB p{margin:6px 0}
.gdI{opacity:.8;margin:6px 0}.gdN{border-left:3px solid var(--acc);padding:6px 10px;margin:8px 0;line-height:1.4}.gdN div{opacity:.9;font-size:.93em}`;document.head.appendChild(st);
  const pr=[...document.querySelectorAll('#drawer .dpanel button')].find(b=>b.textContent.includes('Cómo se usa'))||[...document.querySelectorAll('#drawer .dpanel button')].find(b=>b.textContent.includes('Privacidad'));
  if(pr&&!$('gdBtn')){const b=document.createElement('button');b.type='button';b.id='gdBtn';b.textContent='📘 Guía completa';b.onclick=()=>{openDrawer(false);gdOpen()};pr.before(b)}})();
{const _gdm=xMenu;xMenu=function(){_gdm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m||m.querySelector('[data-gdm]'))return;
  m.insertAdjacentHTML('beforeend','<button type="button" data-gdm="1"><span>📘</span><b>Guía completa</b><small>Cómo se usa todo, para jugador y máster</small></button>');m.querySelector('[data-gdm]').onclick=()=>gdOpen()}catch(e){}}}
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}

/* ===== Conjuros de área (Ola atronadora, Bola de fuego…): primero marcás el área y quedan elegidos los que agarra ===== */
function zPlace(s,A0,tk){return new Promise(res=>{const pad=$('xPad');if(!pad){res(null);return}
  if(A0.sh==='cono'||A0.sh==='linea'){const t=tokList().find(q=>xTk(q)===tk);if(t)MAP.sel={t:t.t,key:t.key,id:t.id}}
  const bar=document.createElement('div');bar.id='zAreaBar';
  const how=A0.sh==='cono'||A0.sh==='linea'?'Arrastrá en el mapa hacia donde apunta':'Tocá el mapa donde va el centro';
  bar.innerHTML=`<div><b>📐 ${esc(s.n)}</b> · ${A0.ft} pies<small>${how}</small></div><button type="button" data-z="man">📋 Elegir a mano</button><button type="button" data-z="no">✖ Cancelar</button>`;
  document.body.appendChild(bar);
  const end=v=>{bar.remove();XS.placing=null;pad.hidden=true;res(v)};
  XS.placing={sh:A0.sh,ft:A0.ft,sp:s.n,sv:s.sv||'',ds:s,cb:(A,toks)=>{bar.remove();res(toks)}};
  pad.hidden=false;pad.dataset.m='area';
  bar.querySelector('[data-z=man]').onclick=()=>end(null);bar.querySelector('[data-z=no]').onclick=()=>end(false)})}
{const _zSv=spSvOf;spSvOf=function(x){return window.ZSV_OVR||_zSv(x)}}
const ZAB=[['str','Fuerza'],['dex','Destreza'],['con','Constitución'],['int','Inteligencia'],['wis','Sabiduría'],['cha','Carisma']];
{const _zPick=pickTargets;pickTargets=async function(kind,title,pcFirst){const ctx=window.SPCTX;window.SPCTX=null;window.ZSV_OVR=null;let sel=null;
  if(ctx&&ctx.x&&kind==='dmg'&&!VIEW){const x=ctx.x,s=x.custom?null:SPI[x.i];const A0=s&&xAreaFromSpell(s);const def=spSvOf(x);
    if(A0&&MAP.open&&(s.sv||s.ds)){const toks=await zPlace(s,A0,ctx.tk);if(toks===false)return null;
      if(toks){let L=toks;if(/^personal/i.test(String(s.r||'')))L=L.filter(t=>xTk(t)!==ctx.tk);XS.pre={at:Date.now(),tks:L.map(xTk)};
        toast(L.length?'🎯 El área agarra a '+L.length+(L.length===1?' criatura':' criaturas')+'. Quitá o sumá a quien quieras y tocá 🎲 Tirar':'El área no agarra a nadie. Podés sumar a mano.');
        title=title||'📐 '+s.n+': ¿a quiénes agarra?'}}
    if(def||A0)sel={def:def||'dex',n:(s&&s.n)||x.n||'Conjuro'}}
  const pr=_zPick.call(this,kind,title,pcFirst);
  if(sel){try{const list=$('tpList');const d=document.createElement('div');d.className='zsv';d.style.cssText='padding:8px 4px;font-weight:600';
    d.innerHTML='🛡️ Salvación de <select id="zSvAb">'+ZAB.map(([k,n])=>`<option value="${k}"${k===sel.def?' selected':''}>${n}${k===sel.def?' (la del conjuro)':''}</option>`).join('')+'</select>';list.prepend(d)}catch(e){}}
  const g=await pr;
  if(sel&&g&&g.length){const el=$('zSvAb');const v=el?el.value:'';if(v&&v!==sel.def){window.ZSV_OVR=v;setTimeout(()=>{window.ZSV_OVR=null},3000)}}
  return g}}
(function(){const st=document.createElement('style');st.textContent=`#zAreaBar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:99999;display:flex;gap:8px;align-items:center;background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:14px;padding:8px 10px;box-shadow:0 8px 30px rgba(0,0,0,.5);max-width:96vw}#tpList .zsv select{margin-left:6px}#zAreaBar small{display:block;opacity:.8;font-size:.8em}#zAreaBar button{padding:8px 10px;border-radius:10px;white-space:nowrap}`;document.head.appendChild(st)})();

/* ===== 🎨 Ambientación por clase y raza: dibujos grandes en los costados de la hoja (cuchillos, máscaras, árboles, cruces, libros, lava…) ===== */
const ART_CLASS={assassin:[['dagger',6]],rogue:[['dagger',5]],arcaneRogue:[['dagger',3]],psionic:[['psiblade',4]],druid:[['tree',5]],moon:[['tree',3]],ranger:[['tree',5]],cleric:[['cross',5]],paladin:[['cross',3],['sword',2]],fighter:[['sword',5]],barbarian:[['axe',5]],monk:[['mountain',1],['staff',4]],wizard:[['shelf',2]],sorcerer:[['lava',1]],fire:[['lava',1]],storm:[['mountain',1]],artificer:[['gear',4]],bard:[['note',6]],warlock:[['eye',4],['star',2]],death:[['skull',4]],spores:[['mushroom',4]],phantom:[['skull',3],['dagger',3]]};
const ART_RACE=[[/Muchos Rostros/i,[['mask',6]]],[/tiefling|dracónido|Brasa Viva/i,[['lava',1]]],[/enano|duergar|Hijo de la Altura|Corazón de Cantera|Astado Bravo/i,[['mountain',1]]],
 [/Errante del Vacío|Mente Quieta|Doble Alma/i,[['psiblade',3]]],[/drow|Elfo de Penumbra/i,[['spider',3]]],[/Elfo Ceniciento/i,[['dagger',2]]],[/Portador del Alba/i,[['wing',4]]],[/marino|Elfo de Marea|Guardián de Arrecife|Gente de Caparazón|Hijo de la Marea/i,[['wave',1]]],
 [/gnomo|Armazón Despierto|Pensadores Serenos|Pequeños de Engranaje/i,[['gear',3]]],[/bosques|Elfo de Ramaje|Elfo Ceniciento|Gnomo de Musgo|Coloso Manso|Corredor de Estepa|Ala de Rocío/i,[['tree',3]]],[/Pico de Eco|Soplo Errante|Pezuña Festiva|Brincapastos|Vigías Emplumados/i,[['feather',5]]],
 [/Escamado de Ciénaga|Zarpa Curiosa|Zancudo Hirsuto|Garra Dormida|Rugientes del Llano|Mantis Errantes|Planeadores de Copa/i,[['claw',3]]],[/orco|semiorco|Sangre de Colmillo/i,[['axe',3]]],[/goblin|hobgoblin|Rapaz Menudo|Soldado Ceniciento/i,[['dagger',2]]],[/Corazón de Cantera/i,[['crystal',3]]],
 [/Sangre de Áspid/i,[['snake',3]]],[/Limo Pensante/i,[['blob',4]]],[/Hijos del Injerto/i,[['helix',2]]],[/Moles del Río/i,[['cannon',2]]],[/Gigantes Mansos/i,[['tusk',3]]],[/kobold|drac[oó]nido|Cavador Escamoso/i,[['scale',3]]],[/elfo alto|Elfo de Cuatro Ciclos/i,[['star',4]]],[/humano/i,[['shield',2]]],[/mediano|halfling/i,[['clover',4]]],[/semielfo|half-elf/i,[['crescent',2]]]];
const ART=(()=>{const cv=document.createElement('canvas');cv.id='fxArt';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
  const fx=$('fx');if(fx)fx.before(cv);else document.body.prepend(cv);const ctx=cv.getContext('2d');let W=0,H=0,dpr=1,items=[],col='#999',key='',raf=null,shelfC=null,mL=0,mR=0;
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seed=n=>{let s=n*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}};
  function margins(){const w=document.querySelector('.wrap');const r=w?w.getBoundingClientRect():{left:W*.1,right:W*.9};mL=Math.max(0,r.left);mR=Math.max(0,W-r.right)}
  function size(){dpr=Math.min(zDecoPhone()?1:2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);margins()}
  const fl=(x)=>{x();};
  const DRAW={
   dagger(c,s){c.beginPath();c.moveTo(0,-s*1.7);c.lineTo(s*.24,-s*.25);c.lineTo(s*.24,s*.12);c.lineTo(-s*.24,s*.12);c.lineTo(-s*.24,-s*.25);c.closePath();
     c.rect(-s*.6,s*.12,s*1.2,s*.15);c.rect(-s*.1,s*.27,s*.2,s*.62);c.moveTo(s*.15,s*.97);c.arc(0,s*.97,s*.15,0,6.283);c.fill()},
   sword(c,s){c.beginPath();c.moveTo(0,-s*2.1);c.lineTo(s*.2,-s*1.7);c.lineTo(s*.2,s*.1);c.lineTo(-s*.2,s*.1);c.lineTo(-s*.2,-s*1.7);c.closePath();
     c.rect(-s*.7,s*.1,s*1.4,s*.16);c.rect(-s*.09,s*.26,s*.18,s*.6);c.moveTo(s*.15,s*.95);c.arc(0,s*.95,s*.15,0,6.283);c.fill()},
   axe(c,s){c.beginPath();c.rect(-s*.07,-s*1.3,s*.14,s*2.4);c.moveTo(s*.07,-s*1.2);c.quadraticCurveTo(s*1.1,-s*1.35,s*.95,-s*.35);c.quadraticCurveTo(s*.45,-s*.7,s*.07,-s*.45);c.closePath();
     c.moveTo(-s*.07,-s*1.2);c.quadraticCurveTo(-s*1.1,-s*1.35,-s*.95,-s*.35);c.quadraticCurveTo(-s*.45,-s*.7,-s*.07,-s*.45);c.closePath();c.fill()},
   mask(c,s){c.beginPath();c.moveTo(-s*.85,-s*.7);c.quadraticCurveTo(0,-s*1.15,s*.85,-s*.7);c.quadraticCurveTo(s*.95,s*.35,0,s*1.05);c.quadraticCurveTo(-s*.95,s*.35,-s*.85,-s*.7);c.closePath();
     c.moveTo(-s*.62,-s*.3);c.quadraticCurveTo(-s*.4,-s*.55,-s*.12,-s*.28);c.quadraticCurveTo(-s*.4,-s*.12,-s*.62,-s*.3);
     c.moveTo(s*.62,-s*.3);c.quadraticCurveTo(s*.4,-s*.55,s*.12,-s*.28);c.quadraticCurveTo(s*.4,-s*.12,s*.62,-s*.3);
     c.moveTo(-s*.4,s*.3);c.quadraticCurveTo(0,s*.75,s*.4,s*.3);c.quadraticCurveTo(0,s*.5,-s*.4,s*.3);c.fill('evenodd')},
   cross(c,s){const g=c.createRadialGradient(0,0,0,0,0,s*2.2);g.addColorStop(0,'rgba(255,230,150,.35)');g.addColorStop(1,'rgba(255,230,150,0)');const a=c.globalAlpha;c.fillStyle=g;c.beginPath();c.arc(0,0,s*2.2,0,6.283);c.fill();c.globalAlpha=a;c.fillStyle=col;
     c.beginPath();c.moveTo(-s*.13,-s*1.1);c.lineTo(s*.13,-s*1.1);c.lineTo(s*.13,-s*.6);c.lineTo(s*.55,-s*.6);c.lineTo(s*.55,-s*.34);c.lineTo(s*.13,-s*.34);c.lineTo(s*.13,s*1.2);c.lineTo(-s*.13,s*1.2);c.lineTo(-s*.13,-s*.34);c.lineTo(-s*.55,-s*.34);c.lineTo(-s*.55,-s*.6);c.lineTo(-s*.13,-s*.6);c.closePath();c.fill()},
   psiblade(c,s){const g=c.createLinearGradient(0,-s*2.2,0,s*.9);g.addColorStop(0,'#36e0ff');g.addColorStop(1,'#b56cff');c.fillStyle=g;c.shadowColor='#36e0ff';c.shadowBlur=s*.6;c.beginPath();c.moveTo(0,-s*2.2);c.lineTo(s*.2,-s*.6);c.lineTo(s*.14,s*.9);c.lineTo(-s*.14,s*.9);c.lineTo(-s*.2,-s*.6);c.closePath();c.fill();c.shadowBlur=0},
   gear(c,s){const n=10,R=s*1.1,r2=R*.78;c.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n,rr=k%2?r2:R;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.moveTo(R*.3,0);c.arc(0,0,R*.3,0,6.283,true);c.fill('evenodd')},
   wing(c,s){c.beginPath();const n=7;for(let i=0;i<n;i++){const a=-Math.PI/2-.9+i*(1.5/(n-1)),L=s*(1.5+.35*Math.sin(i/(n-1)*Math.PI)),tx=Math.cos(a)*L,ty=Math.sin(a)*L,px=-Math.sin(a)*s*.16,py=Math.cos(a)*s*.16;
      c.moveTo(0,0);c.quadraticCurveTo(tx*.5+px,ty*.5+py,tx,ty);c.quadraticCurveTo(tx*.5-px,ty*.5-py,0,0)}c.fill()},
   claw(c,s){c.lineCap='round';c.lineWidth=s*.13;for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(k*s*.55-s*.25,-s*1.1);c.quadraticCurveTo(k*s*.55+s*.2,0,k*s*.55-s*.1,s*1.1);c.stroke()}},
   spider(c,s){c.lineWidth=s*.07;c.lineCap='round';c.beginPath();c.moveTo(0,-4000);c.lineTo(0,-s*.2);c.stroke();for(const d of[-1,1])for(let i=0;i<4;i++){const y=-s*.15+i*s*.17;c.beginPath();c.moveTo(d*s*.12,y);c.lineTo(d*s*.75,y-s*.45+i*s*.05);c.lineTo(d*s*1.15,y+s*.35+i*s*.12);c.stroke()}
     c.beginPath();c.ellipse(0,s*.2,s*.3,s*.42,0,0,6.283);c.moveTo(s*.2,-s*.12);c.arc(0,-s*.12,s*.2,0,6.283);c.fill()},
   crystal(c,s){c.beginPath();[[-.55,.35,-.35,.8],[0,0,0,1],[.6,.4,.4,.75]].forEach(([x,y,r,k])=>{c.save();c.translate(x*s,y*s);c.rotate(r);c.moveTo(0,-s*1.6*k);c.lineTo(s*.34*k,-s*.9*k);c.lineTo(s*.34*k,s*.8);c.lineTo(-s*.34*k,s*.8);c.lineTo(-s*.34*k,-s*.9*k);c.closePath();c.restore()});c.fill()},
   feather(c,s){c.beginPath();c.moveTo(0,-s*1.8);c.quadraticCurveTo(s*.75,-s*.6,s*.12,s*1.4);c.lineTo(-s*.1,s*1.4);c.quadraticCurveTo(-s*.75,-s*.6,0,-s*1.8);c.fill();c.lineWidth=s*.05;c.beginPath();c.moveTo(0,s*1.9);c.lineTo(0,-s*1.5);c.stroke()},
   staff(c,s){c.beginPath();c.rect(-s*.07,-s*1.8,s*.14,s*3.6);for(let k=-3;k<=3;k++)c.rect(-s*.11,k*s*.5-s*.03,s*.22,s*.07);c.moveTo(s*.17,-s*1.85);c.arc(0,-s*1.85,s*.17,0,6.283);c.fill()},
   note(c,s){c.beginPath();c.ellipse(-s*.25,s*.8,s*.4,s*.28,-.4,0,6.283);c.rect(s*.1,-s*1.3,s*.15,s*2.1);c.moveTo(s*.25,-s*1.3);c.quadraticCurveTo(s*.95,-s*.9,s*.75,-s*.1);c.quadraticCurveTo(s*.75,-s*.7,s*.25,-s*.85);c.fill()},
   eye(c,s){c.beginPath();c.moveTo(-s*1.2,0);c.quadraticCurveTo(0,-s*1.2,s*1.2,0);c.quadraticCurveTo(0,s*1.2,-s*1.2,0);c.moveTo(s*.42,0);c.arc(0,0,s*.42,0,6.283);c.moveTo(s*.16,0);c.arc(0,0,s*.16,0,6.283);c.fill('evenodd')},
   snake(c,s){c.lineCap='round';c.lineWidth=s*.28;c.beginPath();c.moveTo(-s*.6,s*1.2);c.bezierCurveTo(s*1.1,s*.9,-s*1.1,s*.1,s*.5,-s*.5);c.stroke();c.beginPath();c.ellipse(s*.6,-s*.75,s*.3,s*.22,-.6,0,6.283);c.fill()},
   blob(c,s){c.beginPath();c.moveTo(0,-s*1.3);c.bezierCurveTo(s*.9,-s*.2,s*.9,s*.9,0,s*1.0);c.bezierCurveTo(-s*.9,s*.9,-s*.9,-s*.2,0,-s*1.3);c.moveTo(s*1.2,s*.7);c.arc(s*.95,s*.7,s*.25,0,6.283);c.fill()},
   helix(c,s){c.lineWidth=s*.12;c.lineCap='round';for(const ph of[0,Math.PI]){c.beginPath();for(let i=0;i<=20;i++){const y=-s*1.4+i*s*.14,x=Math.sin(i*.45+ph)*s*.5;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}for(let i=0;i<=20;i+=2){const y=-s*1.4+i*s*.14,x=Math.sin(i*.45)*s*.5;c.beginPath();c.moveTo(-x,y);c.lineTo(x,y);c.stroke()}},
   star(c,s){c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4-Math.PI/2,rr=k%2?s*.3:s*1.2;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill()},
   tusk(c,s){for(const d of[-1,1]){c.beginPath();c.moveTo(d*s*.15,-s*1.2);c.quadraticCurveTo(d*s*1.0,-s*.2,d*s*.5,s*1.1);c.quadraticCurveTo(d*s*.55,-s*.1,d*s*.15,-s*1.2);c.fill()}},
   scale(c,s){c.beginPath();for(let r=0;r<3;r++)for(let k=0;k<3;k++){const x=(k-1)*s*.7+(r%2?s*.35:0),y=(r-1)*s*.45;c.moveTo(x+s*.38,y);c.arc(x,y,s*.38,0,Math.PI)}c.fill()},
   cannon(c,s){c.beginPath();c.rect(-s*1.0,-s*.35,s*1.6,s*.5);c.rect(s*.6,-s*.45,s*.25,s*.7);c.moveTo(s*.3,s*.55);c.arc(-s*.25,s*.55,s*.55,0,6.283);c.fill()},
   shield(c,s){c.beginPath();c.moveTo(-s*.85,-s*1.0);c.lineTo(s*.85,-s*1.0);c.lineTo(s*.85,s*.1);c.quadraticCurveTo(s*.85,s*.95,0,s*1.4);c.quadraticCurveTo(-s*.85,s*.95,-s*.85,s*.1);c.closePath();c.moveTo(-s*.62,-s*.78);c.lineTo(-s*.62,s*.05);c.quadraticCurveTo(-s*.62,s*.78,0,s*1.12);c.quadraticCurveTo(s*.62,s*.78,s*.62,s*.05);c.lineTo(s*.62,-s*.78);c.closePath();c.fill('evenodd')},
   clover(c,s){c.beginPath();for(const[x,y]of[[-1,0],[1,0],[0,-1],[0,1]]){c.moveTo(x*s*.42+s*.45,y*s*.42);c.arc(x*s*.42,y*s*.42,s*.45,0,6.283)}c.rect(-s*.05,s*.3,s*.1,s*1.0);c.fill()},
   crescent(c,s){c.save();c.beginPath();c.arc(0,0,s,0,6.283);c.clip();c.beginPath();c.rect(-s*2,-s*2,s*4,s*4);c.moveTo(s*1.25,-s*.1);c.arc(s*.4,-s*.1,s*.85,0,6.283);c.fill('evenodd');c.restore()},
   skull(c,s){c.beginPath();c.arc(0,-s*.25,s*.85,Math.PI,0);c.lineTo(s*.85,s*.25);c.lineTo(s*.5,s*.4);c.lineTo(s*.5,s*.95);c.lineTo(-s*.5,s*.95);c.lineTo(-s*.5,s*.4);c.lineTo(-s*.85,s*.25);c.closePath();c.moveTo(-s*.07,-s*.1);c.arc(-s*.32,-s*.1,s*.25,0,6.283);c.moveTo(s*.57,-s*.1);c.arc(s*.32,-s*.1,s*.25,0,6.283);c.moveTo(0,s*.2);c.lineTo(s*.14,s*.5);c.lineTo(-s*.14,s*.5);c.fill('evenodd')},
   mushroom(c,s){c.beginPath();c.moveTo(-s*.95,0);c.arc(0,0,s*.95,Math.PI,0);c.closePath();c.rect(-s*.28,0,s*.56,s*.95);c.fill()}};
  function tree(c,s){c.beginPath();c.rect(-s*.1,-s*1.0,s*.2,s*1.0);[[0,-1.45,.6],[-.45,-1.1,.45],[.45,-1.1,.45],[0,-1.9,.42],[-.3,-1.6,.42],[.3,-1.6,.42]].forEach(([x,y,r])=>{c.moveTo((x+r)*s,y*s);c.arc(x*s,y*s,r*s,0,6.283)});c.fill()}
  function mountain(c){const sd=seed(7);[[.12,.55,.5],[.07,.4,.3]].forEach(([a,hh,al],li)=>{c.globalAlpha=a;c.beginPath();c.moveTo(0,H);let x=0;const step=W/7;let y=H-H*hh*(.5+sd()*.3);c.lineTo(0,y);
     for(let i=1;i<=8;i++){x=i*step-step*.35*sd();const peak=H-H*(hh*(.55+sd()*.6));c.lineTo(x-step*.5,H-H*hh*.25);c.lineTo(x,peak)}c.lineTo(W,H-H*hh*.3);c.lineTo(W,H);c.closePath();c.fill()})}
  function shelfCache(){const w=Math.max(70,Math.min(230,Math.max(mL,mR)||90)),h=H;const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');const sd=seed(11);const rowH=96;
    for(let y=rowH;y<=h+rowH;y+=rowH){let x=4;while(x<w-8){const bw=8+sd()*14,bh=48+sd()*36;c.globalAlpha=.4+sd()*.5;c.fillStyle=col;c.fillRect(x,y-bh,bw,bh);c.globalAlpha=.25;c.fillStyle='#000';c.fillRect(x+bw*.2,y-bh+6,bw*.14,bh-12);x+=bw+1.5}
      c.globalAlpha=.9;c.fillStyle=col;c.fillRect(0,y,w,5)}return o}
  function wave(c,t){const hh=H*.2;[[.55,'rgba(80,170,255,.18)',90,1100],[.8,'rgba(60,140,230,.22)',60,800]].forEach(([k,colr,w,sp],i)=>{c.fillStyle=colr;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=16)c.lineTo(x,H-hh*k-Math.sin(x/w+t/sp+i)*hh*.14);c.lineTo(W,H);c.closePath();c.fill()});
    items.filter(o=>o.k==='bub2').forEach(o=>{o.y-=o.vy;if(o.y<H-hh*1.4)o.y=H+5;c.globalAlpha=.4;c.strokeStyle='rgba(180,225,255,.8)';c.lineWidth=1;c.beginPath();c.arc(o.x+Math.sin(t/500+o.ph)*3,o.y,o.r,0,6.283);c.stroke()})}
  function lava(c,t){const hh=H*.26;const g=c.createLinearGradient(0,H-hh,0,H);g.addColorStop(0,'rgba(255,90,20,0)');g.addColorStop(.6,'rgba(255,110,30,.30)');g.addColorStop(1,'rgba(255,170,40,.5)');c.globalAlpha=1;c.fillStyle=g;c.beginPath();c.moveTo(0,H);
    for(let x=0;x<=W;x+=20)c.lineTo(x,H-hh*.55-Math.sin(x/90+t/1100)*hh*.18-Math.sin(x/37+t/700)*hh*.06);c.lineTo(W,H);c.closePath();c.fill();
    c.strokeStyle='rgba(255,200,80,.35)';c.lineWidth=1.4;for(let i=0;i<7;i++){const x0=(i+.5)*W/7;c.beginPath();c.moveTo(x0,H);c.lineTo(x0+Math.sin(i*2.1)*40,H-hh*.5);c.lineTo(x0+Math.sin(i*3.3)*70,H-hh*.9);c.stroke()}
    items.filter(o=>o.k==='bub').forEach(o=>{o.y-=o.vy;if(o.y<H-hh)o.y=H+5;c.globalAlpha=.5;c.fillStyle='rgba(255,170,60,.7)';c.beginPath();c.arc(o.x+Math.sin(t/400+o.ph)*3,o.y,o.r,0,6.283);c.fill()})}
  function build(list){items=[];const sd=seed(3);const narrow=Math.max(mL,mR)<130;
    list.forEach(([k,n])=>{if(k==='mountain'||k==='shelf'||k==='lava'||k==='wave'){items.push({k});if(k==='wave')for(let i=0;i<12;i++)items.push({k:'bub2',x:Math.random()*W,y:H-Math.random()*H*.25,vy:.2+Math.random()*.4,r:2+Math.random()*4,ph:Math.random()*6.28});if(k==='lava')for(let i=0;i<14;i++)items.push({k:'bub',x:Math.random()*W,y:H-Math.random()*H*.2,vy:.2+Math.random()*.5,r:1.5+Math.random()*3,ph:Math.random()*6.28});return}
      for(let i=0;i<n;i++){const left=i%2===0;let x;const mw=left?mL:mR;
        if(!narrow)x=left?mw*(.14+sd()*.72):W-mw*(.14+sd()*.72);else x=left?W*(.01+sd()*.1):W*(.89+sd()*.1);
        const cap=narrow?46:Math.max(30,Math.min(78,mw*.3));const s=k==='tree'?(narrow?60:Math.min(120,mw*.3)+sd()*40):cap*(.7+sd()*.5);
        const y=k==='tree'?H:k==='spider'?H*(.12+sd()*.3):H*((Math.floor(i/2)+.5+(sd()-.5)*.5)/Math.ceil(n/2));
        items.push({k,x,y,s,rot:k==='tree'?0:(sd()-.5)*1.1+(sd()<.3?Math.PI:0),ph:sd()*6.28,sp:.5+sd()})}})}
  function draw(t){ctx.clearRect(0,0,W,H);const narrow=Math.max(mL,mR)<130;const base=narrow?.085:.17;ctx.fillStyle=col;ctx.strokeStyle=col;
    for(const o of items){if(o.k==='bub'||o.k==='bub2')continue;
      if(o.k==='wave'){wave(ctx,t);continue}
      if(o.k==='lava'){lava(ctx,t);continue}
      if(o.k==='mountain'){ctx.fillStyle=col;mountain(ctx);continue}
      if(o.k==='shelf'){if(!shelfC)shelfC=shelfCache();ctx.globalAlpha=narrow?.07:.2;if(mL>20)ctx.drawImage(shelfC,0,0,Math.min(shelfC.width,Math.max(mL,60)),H);if(mR>20||narrow){ctx.save();ctx.translate(W,0);ctx.scale(-1,1);ctx.drawImage(shelfC,0,0,Math.min(shelfC.width,Math.max(mR,60)),H);ctx.restore()}continue}
      ctx.save();ctx.globalAlpha=base;ctx.fillStyle=o.k==='tree'?'#3f7d2c':col;
      if(o.k==='tree'){ctx.translate(o.x,o.y);ctx.rotate(Math.sin(t/2600+o.ph)*.018);tree(ctx,o.s)}
      else{ctx.translate(o.x,o.y+Math.sin(t/(1500*o.sp)+o.ph)*10);ctx.rotate(o.rot+Math.sin(t/2200+o.ph)*.07);if(o.k==='cross')ctx.globalAlpha=base*1.3;if(o.k==='psiblade')ctx.globalAlpha=base*1.7;DRAW[o.k](ctx,o.s)}
      ctx.restore()}
    ctx.globalAlpha=1}
  function loop(t){if(!document.hidden&&zDecoOk(t,'art'))draw(t||0);raf=zDecoRaf(loop,'art')}
  function sync(){let r;try{r=themeFor(S)}catch(e){return}const list=[];const add=(a)=>a.forEach(([k,n])=>{const f=list.find(x=>x[0]===k);if(f)f[1]=Math.max(f[1],n);else list.push([k,n])});
    if(r.tk&&ART_CLASS[r.tk])add(ART_CLASS[r.tk]);const ck=CLASS_THEME[S.cls];if(ck&&ck!==r.tk&&ART_CLASS[ck])add(ART_CLASS[ck]);const rc=(typeof S!=='undefined'&&S.race)||'';ART_RACE.forEach(([re,a])=>{if(re.test(rc))add(a)});
    {const fl=list.filter(x=>!['mountain','shelf','lava','wave'].includes(x[0]));const tot=fl.reduce((a,x)=>a+x[1],0);if(tot>14)fl.forEach(x=>{x[1]=Math.max(1,Math.round(x[1]*14/tot))})}
    const on=typeof FX_ON==='undefined'||FX_ON;const c=r.th?(r.th.p.acc):'#999';const kk=JSON.stringify(list)+'|'+c+'|'+on;if(kk===key)return;key=kk;col=c;shelfC=null;
    if(raf){cancelAnimationFrame(raf);raf=null}ctx.clearRect(0,0,W||1,H||1);size();if(!on||!list.length){items=[];return}build(list);if(reduce)draw(0);else loop()}
  addEventListener('resize',()=>{if(items.length){size();shelfC=null;build(JSON.parse(key.split('|')[0]));if(reduce)draw(0)}});
  return{sync}})();
{const _at=applyTheme;applyTheme=function(){const r=_at.apply(this,arguments);try{ART.sync()}catch(e){}return r}}
try{ART.sync()}catch(e){}

/* ===== 🔄 Aviso de versión nueva (para que la web y la app no se queden con lo viejo) ===== */
(function(){const tag=document.querySelector('script[src*="host.min.js?v="]');const m=tag&&tag.getAttribute('src').match(/\?v=([0-9a-f]{6,})/);if(!m||location.protocol==='file:')return;const cur=m[1];let shown=false,busy=false;
  async function chk(){if(shown||busy||document.hidden)return;busy=true;try{const r=await fetch('sw.js?_='+Date.now(),{cache:'no-store'});if(!r.ok)return;const t=await r.text();const n=t.match(/hoja-([0-9a-f]{6,})/);if(document.getElementById('zNewV'))return;
    if(n&&n[1]!==cur){shown=true;const b=document.createElement('div');b.id='zNewVer';b.style.cssText='position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:100000;background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:14px;padding:10px 14px;box-shadow:0 8px 30px rgba(0,0,0,.5);display:flex;gap:10px;align-items:center;max-width:94vw';
      b.innerHTML='<span>🔄 Hay una versión nueva de Mesa 5e</span><button type="button" style="padding:7px 12px;border-radius:10px">Actualizar</button><button type="button" class="ghost" style="padding:7px 10px;border-radius:10px">Después</button>';
      document.body.appendChild(b);const bs=b.querySelectorAll('button');bs[0].onclick=async()=>{try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(e){}try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(x=>x.update()))}catch(e){}location.reload()};bs[1].onclick=()=>{b.remove();setTimeout(()=>{shown=false},600000)}}}catch(e){}finally{busy=false}}
  setTimeout(chk,15000);setInterval(chk,300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(chk,1500)})})();

/* ================= 🥷 Sigilo vs. Percepción de monstruos + vista absoluta ================= */
const ZSENS={balor:{ts:120},lich:{ts:120},'gelatinous-cube':{bs:60},'black-pudding':{bs:60},'swarm-bats':{bs:60},'giant-scorpion':{bs:60},'giant-centipede':{bs:30},'giant-spider':{bs:10},pseudodragon:{bs:10},'blue-wyrmling':{bs:10},'red-wyrmling':{bs:10},'young-white':{bs:30},'young-black':{bs:30},'young-green':{bs:30},'young-blue':{bs:30},'young-red':{bs:30},'adult-blue':{bs:60},'adult-red':{bs:60},'purple-worm':{bs:30},tarrasque:{bs:120}};
const ZST={done:{}};
/* anotar la vista absoluta en los rasgos de cada monstruo que la tiene */
function zTagMons(){if(zTagMons.d)return;try{MONS.length}catch(e){return}zTagMons.d=1;MONS.forEach(m=>{const q=ZSENS[m.i];if(!q)return;const t=[];if(q.ts)t.push('Visión verdadera '+q.ts+' pies');if(q.bs)t.push('Vista ciega '+q.bs+' pies');if(!/vista ciega|visi[oó]n verdadera/i.test(m.tr||''))m.tr=t.join('. ')+'.'+(m.tr?' '+m.tr:'')})}
setTimeout(zTagMons,0);setTimeout(zTagMons,1500);
function zAbs(f){zTagMons();const m=f.mon?monById(f.mon):null;const s=(f.mon&&ZSENS[f.mon])||{};let ft=Math.max(+s.ts||0,+s.bs||0);
  const tx=String((m&&m.tr)||'')+' '+String(f.notes||f.nd||'');{const n1=tx.match(/(?:visi[oó]n|vista) verdadera\s*(\d+)/i);if(n1)ft=Math.max(ft,+n1[1]);else if(/visi[oó]n verdadera|vista verdadera|truesight|vista absoluta/i.test(tx))ft=Math.max(ft,120)}{const n2=tx.match(/(?:vista|visi[oó]n|percepci[oó]n) ciega\s*(\d+)/i);if(n2)ft=Math.max(ft,+n2[1]);else if(/vista ciega|visi[oó]n ciega|percepci[oó]n ciega|blindsight/i.test(tx))ft=Math.max(ft,60)}return ft}
function zDist(a,b){const g=cmbGrid();return Math.round(Math.max(Math.abs(a.x-b.x)*g.gw,Math.abs(a.y-b.y)*g.gh))*5}
function zSeesLos(fs,h){try{const A=visAspect();return visSees({x:fs.p.x*A,y:fs.p.y,r:0},h.p.x*A,h.p.y,visSegs())}catch(e){return true}}
function zAbsNear(t){return rfEnemies(t).filter(o=>{const a=zAbs(o.f);return a>0&&a>=zDist(o.p,t.p)})}
{const _h=rfHide;rfHide=async function(key,id){try{const t=tokList().find(x=>x.t==='c'&&x.key===key&&x.id===id);
    if(t&&(t.mine||mapBoss())){const ab=zAbsNear(t);if(ab.length){const all=rfEnemies(t);const nm=ab.map(o=>esc(o.f.name||'Ficha')).join(', ');
      if(ab.length>=all.length){toast('👁️ '+ab.map(o=>o.f.name||'Ficha').join(', ')+' ve a través del sigilo (vista absoluta): esconderte no sirve');xMsg('👁️ '+(t.c.name||'')+' intenta esconderse, pero '+ab.map(o=>o.f.name||'Ficha').join(', ')+' tiene vista absoluta y lo ve igual');return}
      const ok=await cmbAsk('👁️ Vista absoluta',`<b>${nm}</b> tiene vista absoluta (visión verdadera o ciega) y te ve igual aunque te escondas. Los otros sí podrían perderte.`,'Esconderme igual','Cancelar');if(!ok)return}}}catch(e){}
  return _h.apply(this,arguments)}}
async function zStealthTurn(){const T=cmbT();if(!T||!T.on||!mapBoss()||!cmbPrimary())return;const e=cmbCurE(T);if(!e||!e.f)return;const key=T.cid+':'+cmbTN(T);if(ZST.done[key])return;ZST.done[key]=1;
  const all=tokList();const fs=all.find(x=>x.t==='f'&&xTk(x)===e.tk);if(!fs||fs.f.own||(+fs.f.hpMax>0&&+fs.f.hp<=0))return;
  const hid=all.filter(x=>x.t==='c'&&('escondido' in rfConds(x))&&+x.p.sg>0);if(!hid.length)return;
  const nmF=VIS.hid.has(fs.id)?'Algo':(fs.f.name||'Monstruo');const bon=rfPP(fs.f)-10;
  for(const h of hid){if(!zSeesLos(fs,h))continue;const nmH=h.c.name||'Jugador',sg=+h.p.sg;const ab=zAbs(fs.f),d=zDist(fs.p,h.p);
    if(ab>0&&ab>=d){rfReveal(h,'(vista absoluta)');xMsg('👁️ '+nmF+' tiene vista absoluta y ve a '+nmH+' aunque esté escondido');continue}
    const n=r(20),tot=n+bon;const ok=tot>=sg;
    postRoll({k:'roll',l:'👁️ Percepción de '+nmF+' vs Sigilo '+sg+(ok?' ✔ lo ve':' ✘ no lo ve'),t:tot,d:`[${n}] ${bon>=0?'+':''}${bon}`,dice:[[20,n]],c:nmF,g:[]});
    if(ok){rfReveal(h,'(lo vio '+nmF+')');xMsg('👁️ '+nmF+' vio a '+nmH+' (Percepción '+tot+' ≥ Sigilo '+sg+'): ya no está escondido')}
    else xMsg('🥷 '+nmF+' no notó a '+nmH+' (Percepción '+tot+' < Sigilo '+sg+')')}}
{const _om=cmbOnMeta;cmbOnMeta=function(){const r0=_om.apply(this,arguments);try{setTimeout(()=>{zStealthTurn().catch(()=>{})},700)}catch(e){}return r0}}

/* ================= 🗡️ Ataque furtivo automático: escondido / invisible / sin línea de visión / aliado al lado ================= */
function zSneakWhy(tg,c){try{const me=tokList().find(t=>t.t==='c'&&t.id===c.id&&t.key===MESA.uid);if(me){const cn=rfConds(me);if('escondido' in cn||'invisible' in cn)return 'escondido';
    const tt=tokList().find(t=>xTk(t)===xTk(tg));if(tt&&tt.t==='f'&&!zSeesLos(tt,me))return 'sin línea de visión'}}catch(e){}
  if(rxAllyNear(tg,c.id))return 'aliado al lado';
  try{const p=cmbP(xTk(tg));if(!p)return '';const g=cmbGrid();if(tokList().some(t=>t.t==='f'&&t.f.own&&xTk(t)!==xTk(tg)&&Math.max(Math.abs(t.p.x-p.x)*g.gw,Math.abs(t.p.y-p.y)*g.gh)<=1.25&&!(+t.f.hpMax>0&&+t.f.hp<=0)))return 'aliado al lado'}catch(e){}return ''}
{const _xv=xVerdict;xVerdict=function(o){let hid=false;try{if(o&&o.k==='atk'&&!(o.u&&o.u!==MESA.uid)){const s=rxSrcTok(o);const sc=s?rfConds(s):{};hid=('escondido' in sc)||('invisible' in sc)}}catch(e){}
  const res=_xv.apply(this,arguments);try{if(o&&o.k==='atk'&&!(o.u&&o.u!==MESA.uid)){const d=String(o.d||'');RX.zAtk={at:Date.now(),adv:/ventaja/.test(d)&&!/desventaja/.test(d),dis:/desventaja/.test(d),hid,hit:Array.isArray(res)&&res.length?res.some(h=>h&&(h.r==='hit'||h.r==='crit')):null}}}catch(e){}return res}}

/* ================= 🐾 Invocaciones y compañeros editables + en la mini hoja del mapa ================= */
function zMonEff(f){if(!f)return null;const b=f.mon?monById(f.mon):null;if(!b&&!f.cat)return null;
  const ab=Array.isArray(f.cab)&&f.cab.length===6?f.cab.map(x=>+x||10):((b&&b.ab)||[10,10,10,10,10,10]);
  return Object.assign({i:'',t:'Constructo',sz:'M',cr:'0',e:'',hd:'—',sp:'30 pies',tr:'',at:[]},b||{},{n:f.name||(b&&b.n)||'Compañero',ac:(+f.ac||(b&&+b.ac)||10),hp:(+f.hpMax||(b&&+b.hp)||1),ab,
    at:Array.isArray(f.cat)?f.cat:((b&&b.at)||[]),sp:f.csp!=null?f.csp:((b&&b.sp)||'30 pies'),tr:f.ctr!=null?f.ctr:((b&&b.tr)||'')})}
function zCompPatch(c){const A=c.attrs||{};return{cat:(c.atk||[]).map(a=>[String(a.n||'Ataque'),(a.b===''||a.b==null)?null:(+a.b||0),String(a.d||''),String(a.t||''),'']),
  cab:['str','dex','con','int','wis','cha'].map(k=>+A[k]||10),csp:String(c.spd||'30 pies'),
  ctr:[(c.pw||[]).map(p=>(p.n||'')+(p.r?' ('+p.r+')':'')+(p.d?': '+p.d:'')).filter(Boolean).join(' · '),c.notes||''].filter(Boolean).join(' · ')}}
function zPatchFrom(v,withHp){const at=[];const n=Math.max(6,+v._rows||6);for(let k=0;k<n;k++){const nm=String(v['a'+k+'n']||'').trim();if(!nm)continue;const b=String(v['a'+k+'b']??'').trim();
    at.push([nm.slice(0,40),b===''?null:(Math.round(+b)||0),String(v['a'+k+'d']||'').trim().slice(0,40),String(v['a'+k+'t']||'').trim().slice(0,30),String(v['a'+k+'x']||'').trim().slice(0,80)])}
  const o={name:String(v.n||'').trim().slice(0,40)||'Compañero',ac:Math.max(0,Math.min(40,Math.round(+v.ac||0))),hpMax:Math.max(1,Math.min(999,Math.round(+v.hpMax||1))),csp:String(v.sp||'').slice(0,40),ctr:String(v.tr||'').slice(0,500),cat:at};
  o.hp=withHp?Math.max(0,Math.min(o.hpMax,Math.round(+v.hp||0))):o.hpMax;return o}
function zEditForm(title,init,yes,existing){const at=(init.at||[]).slice(0,12);const rows=Math.max(6,at.length+1);const inp=(n,ph,val,ex)=>`<input name="${n}" placeholder="${ph}" value="${esc(val==null?'':val)}" ${ex||''}>`;
  let h=`<style>.zEf label{display:flex;flex-direction:column;font-size:12px;gap:2px}.zEf .zr{display:flex;gap:6px;margin:4px 0}.zEf .zr>*{flex:1;min-width:0}.zEf .za{border-top:1px dashed var(--line);padding:5px 0}.zEf h5{margin:8px 0 2px;color:var(--acc)}</style><div class="zEf">
    <label>Nombre${inp('n','Nombre',init.n,'maxlength="40"')}</label>
    <div class="zr"><label>CA${inp('ac','CA',init.ac,'type="number" min="0" max="40"')}</label>${existing?`<label>PG actuales${inp('hp','PG',init.hp,'type="number" min="0"')}</label>`:''}<label>PG máximos${inp('hpMax','PG',init.hpMax,'type="number" min="1" max="999"')}</label></div>
    <label>Velocidad${inp('sp','ej: 40 pies, volar 60',init.sp)}</label>
    <h5>⚔️ Ataques <small style="font-weight:400;opacity:.7">(dejá en blanco los que no uses)</small></h5>`;
  for(let k=0;k<rows;k++){const a=at[k]||[];h+=`<div class="za"><div class="zr">${inp('a'+k+'n','Ataque (ej: Mordisco)',a[0])}${inp('a'+k+'b','Bono (+4)',a[1]==null?'':a[1],'type="number"')}</div><div class="zr">${inp('a'+k+'d','Daño (1d6+2)',a[2])}${inp('a'+k+'t','Tipo (cortante)',a[3])}${inp('a'+k+'x','Extra (+2d6 fuego)',a[4])}</div></div>`}
  h+=`<input type="hidden" name="_rows" value="${rows}"><label>Rasgos y notas<textarea name="tr" rows="3" placeholder="Visión en la oscuridad, resistencias, qué hace…">${esc(init.tr||'')}</textarea></label></div>`;
  return cmbForm(title,h,yes)}
async function zSumEdit(m,nm,p,me){const init={n:nm,ac:m.ac,hpMax:m.hp,sp:m.sp,at:(m.at||[]).map(a=>a.slice()),tr:m.tr||''};
  const v=await zEditForm('🐾 Invocar: '+esc(m.n)+' <small style="font-weight:400">· podés cambiarle CA, vida y ataques</small>',init,'Poner en el mapa',false);if(!v){zPendSp=null;return}zSpellPay(me);
  const ex=zPatchFrom(v,false);const _sf=setFicha;let done=false;setFicha=function(id,o){if(o&&!done&&o.own!==undefined){done=true;o=Object.assign({},o,ex)}return _sf.call(this,id,o)};
  try{rdSummonPlace(m,String(v.n||nm).slice(0,30),p,me)}finally{setFicha=_sf}
  try{const id=MAP.sel&&MAP.sel.id;if(id&&S&&!VIEW&&!mapBoss()&&me){const c=cpTpl('',S,{n:ex.name,ty:(m.t||'')+' '+(MON_SZ[m.sz]||''),ac:ex.ac,hpMax:ex.hpMax,hpCur:ex.hp,spd:ex.csp,attrs:Object.fromEntries(['str','dex','con','int','wis','cha'].map((k,i)=>[k,+(m.ab||[])[i]||10])),
      atk:ex.cat.map(a=>({n:a[0],b:a[1]==null?0:a[1],d:a[2],t:a[3]})),pw:ex.ctr?[{n:'Rasgos',d:ex.ctr}]:[],notes:'Invocada desde el mapa.'});c.fid=id;c.fhp=ex.hp;cpL().push(c);save();cpBuild()}}catch(e){}}
async function zEditFicha(fid){const f=MAP.fichas[fid];if(!f)return;const m=zMonEff(f);if(!m)return;
  const v=await zEditForm('✏️ '+esc(f.name||m.n),{n:f.name||m.n,ac:m.ac,hp:+f.hp||0,hpMax:m.hp,sp:m.sp,at:(m.at||[]).map(a=>a.slice()),tr:m.tr||''},'Guardar',true);if(!v)return;
  const o=zPatchFrom(v,true);setFicha(fid,o);
  try{if(S&&!VIEW){const c=cpL().find(x=>x.fid===fid);if(c){c.n=o.name;c.ac=o.ac;c.hpMax=o.hpMax;c.hpCur=o.hp;c.fhp=o.hp;c.spd=o.csp;c.atk=o.cat.map(a=>({n:a[0],b:a[1]==null?0:a[1],d:a[2],t:a[3]}));save();cpBuild()}}}catch(e){}
  toast('✅ '+o.name+' actualizado');setTimeout(()=>{try{if(MAP.miniF===fid)openMiniF(fid);else if(MAP.mini)openMini(MAP.mini.key,MAP.mini.id)}catch(e){}},150)}
/* botón ✏️ en la ficha del mapa */
{const _om=openMiniF;openMiniF=function(fid){const r0=_om.apply(this,arguments);try{const f=MAP.fichas[fid];const box=$('mapMini');if(!f||!box||box.querySelector('[data-zed]'))return r0;
    if(!(mapBoss()||f.own===MESA.uid||f.ow===MESA.uid))return r0;const hd=box.querySelector('.msHead');if(!hd)return r0;
    hd.insertAdjacentHTML('afterend',`<div class="msHpCtl"><button type="button" data-zed style="flex:1">✏️ Editar CA, vida y ataques</button></div>`);box.querySelector('[data-zed]').onclick=ev=>{ev.stopPropagation();zEditFicha(fid)}}catch(e){}return r0}}
/* tirar un ataque de una invocación sin abrir su ficha */
function zCompDo(fid,a,j){const f=MAP.fichas[fid];const m=zMonEff(f);if(!m||!m.at[+j])return;const box=document.createElement('div');box.innerHTML=`<div id="moRoll"></div><button data-mo="${a}" data-j="${j}"></button>`;
  bindMon(box,m,fid);const out=box.querySelector('#moRoll');try{new MutationObserver(()=>{const t=(out.textContent||'').trim();if(t)toast(t.slice(0,110))}).observe(out,{childList:true,subtree:true,characterData:true})}catch(e){}box.querySelector('button').click()}
function zCmpList(key){return Object.entries(MAP.fichas||{}).filter(([id,f])=>f&&(f.own===key||f.ow===key)&&zMonEff(f))}
{const _om=openMini;openMini=function(key,id){const r0=_om.apply(this,arguments);try{const box=$('mapMini');if(!box)return r0;box.querySelectorAll('.zCmp').forEach(x=>x.remove());
    const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!e)return r0;const can=key===MESA.uid||mapBoss();const L=zCmpList(key);
    const sheetOnly=(key===MESA.uid&&S&&S.id===id&&!VIEW)?cpL().filter(c=>!(c.fid&&MAP.fichas[c.fid])):[];if(!L.length&&!sheetOnly.length)return r0;
    let h=`<div class="zCmp"><div class="msH">🐾 Compañeros e invocaciones</div>`;
    L.forEach(([fid,f])=>{const m=zMonEff(f);const hp=+f.hp||0,mx=+f.hpMax||0,pct=mx?Math.max(0,Math.min(100,Math.round(100*hp/mx))):0;
      h+=`<div class="zCr"><div class="zCh"><b>${esc(f.name||m.n)}</b><span>🛡️ CA ${m.ac}</span><span>❤️ ${hp}/${mx}</span><i style="--p:${pct}%"></i></div>`;
      if(can){h+=`<div class="msHpCtl"><button data-zh="${fid}:-5">−5</button><button data-zh="${fid}:-1">−1</button><button data-zh="${fid}:1">+1</button><button data-zh="${fid}:5">+5</button></div>`;
        h+=(m.at||[]).slice(0,8).map((a,j)=>`<div class="moAt"><span>${esc(a[0])}</span>${a[1]!=null?`<button data-za="${fid}:${j}:atk">🎲 ${sg(+a[1])}</button>`:'<span></span>'}${a[2]?`<button data-za="${fid}:${j}:dmg">💥 ${esc(a[2])}</button>`:'<span></span>'}</div>`).join('')}
      h+=`<div class="msHpCtl"><button data-zo="${fid}">📖 Abrir</button><button data-zp="${fid}">👆 Elegir</button>${can?`<button data-ze="${fid}">✏️ Editar</button>`:''}</div></div>`});
    sheetOnly.forEach(c=>{h+=`<div class="zCr"><div class="zCh"><b>${esc(c.n||'Compañero')}</b><span>🛡️ CA ${+c.ac||0}</span><span>❤️ ${+c.hpCur||0}/${+c.hpMax||0}</span></div><div class="msHpCtl"><button data-zm="${esc(c.id)}">🗺️ Llevar al mapa</button></div></div>`});
    h+=`</div>`;box.insertAdjacentHTML('beforeend',h);const z=box.querySelector('.zCmp');
    z.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();const d=b.dataset;
      if(d.zh){const[fid,v]=d.zh.split(':');const f=MAP.fichas[fid];if(!f)return;setFicha(fid,{hp:Math.max(0,Math.min(+f.hpMax||0,(+f.hp||0)+(+v)))});setTimeout(()=>openMini(key,id),80)}
      else if(d.za){const[fid,j,a]=d.za.split(':');zCompDo(fid,a,j)}
      else if(d.zo)openMiniF(d.zo);else if(d.ze)zEditFicha(d.ze);
      else if(d.zp){const t=tokList().find(q=>q.t==='f'&&q.id===d.zp);if(t)try{selectTok(t)}catch(x){}else toast('Está en otro mapa')}
      else if(d.zm){const c=cpL().find(q=>q.id===d.zm);if(c){cpPlace(c);setTimeout(()=>openMini(key,id),900)}}}}catch(e){}return r0}}
{const st=document.createElement('style');st.textContent='#mapMini .zCmp{margin-top:8px;border-top:1px solid var(--line);padding-top:4px}#mapMini .zCr{border:1px solid var(--line);border-radius:10px;padding:6px;margin:6px 0}#mapMini .zCh{display:flex;gap:8px;align-items:center;flex-wrap:wrap}#mapMini .zCh b{flex:1;min-width:90px}#mapMini .zCh i{flex:1 0 100%;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--good,#3a8) var(--p),rgba(128,128,128,.25) var(--p))}';document.head.appendChild(st)}

/* ================= 🐺 Bestias del druida + invocar desde la mini hoja ================= */
function zDruLvl(c){c=c||S;let L=0,moon=false;try{if(c&&/druida/i.test(c.cls||'')){L+=Math.max(1,+c.level||1);if(/luna|Garra Salvaje/i.test(c.sub||''))moon=true}
  mcList(c).forEach(m=>{if(/druida/i.test(m.cls)){L+=+m.level||0;if(/luna|Garra Salvaje/i.test(m.sub||''))moon=true}})}catch(e){}return{L,moon}}
function zWildCap(c){const d=zDruLvl(c);if(!d.L)return null;let cr,fly,swim;
  if(d.moon){cr=d.L>=6?Math.floor(d.L/3):1;fly=d.L>=8;swim=true}else{cr=d.L>=8?1:d.L>=4?.5:.25;fly=d.L>=8;swim=d.L>=4}
  return{cr,fly,swim,L:d.L,moon:d.moon}}
function zSmFilter(m,f,cap){if(typeof z28Filter==='function'){const z=z28Filter(m,f);if(z!==undefined)return z}if(!/Bestia/.test(m.t))return false;const cr=crNum(m.cr),sp=(m.sp||'').toLowerCase();
  if(f==='fam')return /Familiar posible/i.test(m.tr||'');
  if(f==='ws'){if(!cap)return cr<=1;return cr<=cap.cr&&(cap.fly||!/volar/.test(sp))&&(cap.swim||!/nadar/.test(sp))}
  if(f==='ca')return cr<=2;return true}
let zPendSp=null;
const ZSP_PRE=[['Encontrar familiar (nv 1)',1],['Invocar bestia (nv 2)',2],['Conjurar animales (nv 3)',3],['Invocar feérico (nv 3)',3],['Invocar elemental (nv 4)',4],['Conjurar elemental menor (nv 4)',4],['Invocar celestial (nv 5)',5],['Conjurar elemental (nv 5)',5],['Conjurar seres del bosque (nv 4)',4]];
function zSpellPay(me){const sp=zPendSp;zPendSp=null;if(!sp||!sp.L||!me||VIEW)return;const sl=(S.slots||{})[sp.L];if(!sl||!(+sl.max)||(+sl.used||0)>=+sl.max){toast('No te quedan espacios de nivel '+sp.L);return}
  sl.used=(+sl.used||0)+1;try{buildSlots()}catch(e){}try{save()}catch(e){}try{xMsg('✨ '+me.name+' lanza '+(sp.n||'un conjuro de invocación')+' (nv '+sp.L+')')}catch(e){}toast('✨ '+(sp.n||'Conjuro')+': gastaste un espacio de nivel '+sp.L+' (quedan '+(sl.max-sl.used)+')')}
/* 🐺 ¿qué druida usa la Forma salvaje? el de la mini hoja desde donde se abrió, el seleccionado en el mapa, o tu hoja */
let ZWS_WHO=null;
function zWsList(){const out=[];try{mapChars().forEach(e=>{if(!e||!e.char||!e.char.id)return;if(!(e.key===MESA.uid||mapBoss()))return;if(!zDruLvl(e.char).L)return;const own=e.key===MESA.uid&&(DB.chars||[]).find(c=>c.id===e.char.id);out.push({key:e.key,id:e.char.id,char:own||e.char,p:posOf(e.key,e.char.id)})})}catch(er){}
  try{if(!out.length&&!VIEW&&S&&!isBlankChar(S)&&zDruLvl(S).L)out.push({key:MESA.uid,id:S.id,char:S,p:posOf(MESA.uid,S.id)})}catch(er){}return out}
function zWsPick(L){let w=null;try{const h=ZWS_WHO&&Date.now()-ZWS_WHO.t<60000?ZWS_WHO:null;if(h)w=L.find(x=>x.key===h.key&&x.id===h.id);
    if(!w){const s=MAP.sel;if(s&&s.t==='c')w=L.find(x=>x.key===s.key&&x.id===s.id)}
    if(!w&&!VIEW&&S)w=L.find(x=>x.key===MESA.uid&&x.id===S.id);if(!w)w=L.find(x=>x.p)||L[0]||null}catch(er){}return w}
const _zSm=rdSummon;rdSummon=function(){const r=_zSm.apply(this,arguments);try{const q=$('rdSmQ'),box=$('rdSmL');if(!q||!box)return r;
  const me=!VIEW&&S&&!isBlankChar(S)?S:null;const p=me?posOf(MESA.uid,me.id):null;const WL=zWsList();let dw=zWsPick(WL);ZWS_WHO=null;let cap=zWildCap(dw?dw.char:null);let f='all';
  const bar=document.createElement('div');bar.className='zSmF';bar.innerHTML=`<div class="msChips"><button type="button" data-zf="fam">🐱 Familiares</button><button type="button" data-zf="ws">🐺 Forma salvaje</button><button type="button" data-zf="ca">🌿 Conjurar animales</button><button type="button" data-zf="cel">💨 Elementales menores</button><button type="button" data-zf="el">🔥 Conjurar elemental</button><button type="button" data-zf="sb">🌳 Seres del bosque</button><button type="button" data-zf="all" class="on">🐾 Todas las bestias</button></div>${WL.length>1?`<label id="zSmDw" style="display:flex;gap:6px;align-items:center;margin:4px 0">🐺 Druida <select id="zSmD" style="flex:1">${WL.map((w,i)=>`<option value="${i}"${w===dw?' selected':''}>${esc(w.char.name||'Druida')} · nv ${zDruLvl(w.char).L}${w.p?'':' (no está en el mapa)'}</option>`).join('')}</select></label>`:''}<div class="muted" id="zSmN" style="font-size:.82em;margin:4px 0"></div><label style="display:flex;gap:6px;align-items:center;margin:4px 0">Cantidad <input id="zSmQ" type="number" min="1" max="32" value="1" style="width:64px"> <small class="muted">(Conjurar animales, elementales menores y seres del bosque: 1 de VD 2, 2 de VD 1, 4 de VD 1/2, 8 de VD 1/4; con espacio más alto, más)</small></label>${me&&typeof slotsOn==='function'&&slotsOn(me)?`<label style="display:flex;gap:6px;align-items:center;margin:4px 0;flex-wrap:wrap">✨ Es un hechizo <select id="zSmP" style="flex:1;min-width:150px"><option value="">No (forma salvaje, compañero…)</option>${ZSP_PRE.map((z,i)=>`<option value="p${i}">${z[0]}</option>`).join('')}<option value="x">Otro: elijo el nivel</option></select> <select id="zSmL" style="width:auto">${[1,2,3,4,5,6,7,8,9].filter(L=>+((S.slots||{})[L]||{}).max).map(L=>`<option value="${L}">espacio nv ${L} · quedan ${slotLeft(L,S)}</option>`).join('')}</select></label>`:''}`;
  q.parentNode.insertBefore(bar,q);
  const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const note=()=>{$('zSmN').textContent=f==='fam'?'Familiar (Encontrar familiar): bestia diminuta, vida y ataques de la ficha.':f==='ws'?(cap?`Forma salvaje de ${dw&&dw.key!==MESA.uid?esc(dw.char.name||'el druida'):dw&&me&&dw.id!==me.id?esc(dw.char.name||'tu druida'):'tu druida'} nv ${cap.L}${cap.moon?' (Círculo de la Luna)':''}: VD máx ${crTxt(cap.cr)}${cap.fly?'':', sin volar'}${cap.swim?'':', sin nadar'}.`:(mapBoss()?'No encontré un druida en la mesa: tocá su ficha en el mapa y abrí 🐾 Invocar desde su mini hoja. Te muestro hasta VD 1.':'Tu personaje no figura como druida: te muestro hasta VD 1.')):f==='ca'?'Conjurar animales: bestias de VD 2 o menos.':(typeof z28Note==='function'&&z28Note(f))?z28Note(f):'Todas las bestias del manual (más abajo podés buscar por nombre).'};
  const draw=()=>{const t=norm(q.value);const L=MONS.filter(m=>t?norm(m.n+' '+m.t+' '+(m.e||'')).includes(t):zSmFilter(m,f,cap)).sort((a,b)=>crNum(a.cr)-crNum(b.cr)||a.n.localeCompare(b.n)).slice(0,120);note();
    box.innerHTML=L.map(m=>`<button type="button" data-sm="${esc(m.i)}"><span>${MON_EM[m.t]||'👹'}</span><span>${esc(m.n)}<small>${esc(m.t)} · VD ${crTxt(m.cr)} · CA ${m.ac} · ${m.hp} PG${m.sp?' · '+esc(m.sp):''}</small></span></button>`).join('')||'<p class="muted">No encontré ninguna.</p>';
    box.querySelectorAll('[data-sm]').forEach(x=>x.onclick=async()=>{const m=monById(x.dataset.sm);if(!m)return;const nm=($('rdSmN').value||'').trim().slice(0,30)||m.n;const n=Math.max(1,Math.min(32,+($('zSmQ').value)||1));
      const ps=$('zSmP');zPendSp=null;if(ps&&ps.value){const pr=ps.value[0]==='p'?ZSP_PRE[+ps.value.slice(1)]:null;const sel=$('zSmL');const L=pr&&sel&&[...sel.options].some(o=>+o.value>=pr[1])?(+sel.value>=pr[1]?+sel.value:+[...sel.options].find(o=>+o.value>=pr[1]).value):(sel?+sel.value:0);
        if(!L||(pr&&L<pr[1]))return toast('No te quedan espacios para ese hechizo');if(slotLeft(L,S)<=0)return toast('No te quedan espacios de nivel '+L);zPendSp={L,n:pr?pr[0].replace(/ \(nv \d\)/,''):'un conjuro de invocación'}}
      xClose();
      if(f==='ws'&&n<=1&&!zPendSp&&dw){if(!dw.p)return toast('Poné primero a '+(dw.char.name||'el druida')+' en el mapa');return zWildShape(m,dw.char,dw.p,dw.key)}
      if(n<=1)return zSumEdit(m,nm,p,me);zSpellPay(me);
      for(let i=0;i<n;i++){rdSummonPlace(m,nm+' '+(i+1),p,me);await new Promise(r=>setTimeout(r,60))}})};
  bar.querySelectorAll('[data-zf]').forEach(b=>b.onclick=()=>{f=b.dataset.zf;q.value='';bar.querySelectorAll('[data-zf]').forEach(x=>x.classList.toggle('on',x===b));draw()});
  const pp=$('zSmP');if(pp)pp.onchange=()=>{const sel=$('zSmL');if(!sel||pp.value[0]!=='p')return;const min=ZSP_PRE[+pp.value.slice(1)][1];const o=[...sel.options].find(o=>+o.value>=min);if(o)sel.value=o.value;const fl=pp.value==='p0'?'fam':pp.value==='p2'?'ca':pp.value==='p5'?'cel':pp.value==='p7'?'el':pp.value==='p8'?'sb':null;if(fl){const bt=bar.querySelector('[data-zf="'+fl+'"]');if(bt)bt.click()}};
  {const sl=$('zSmL');if(sl)sl.addEventListener('change',()=>{if(f==='el')draw()})}{const ds=$('zSmD');if(ds)ds.onchange=()=>{dw=WL[+ds.value]||dw;cap=zWildCap(dw?dw.char:null);draw()}}q.oninput=draw;f=cap&&cap.L?'ws':'all';bar.querySelectorAll('[data-zf]').forEach(x=>x.classList.toggle('on',x.dataset.zf===f));draw()}catch(e){}return r};
{const st=document.createElement('style');st.textContent='.zSmF .msChips button.on{background:var(--acc,#6a5acd);color:#fff}';document.head.appendChild(st)}
/* la mini hoja: Invocar abre el diálogo de bestias, con acceso a compañeros */
function zMiniSum(key,id,tk){const b=xModal('🐾 Invocar o sumar',`<div class="xbtns" style="flex-direction:column;align-items:stretch;gap:6px"><button data-zs="b">🐺 Bestia del manual (druida, familiar, conjurar animales)</button><button data-zs="c">⚙️ Compañero de mi hoja (llevarlo al mapa)</button><button data-zs="n">➕ Crear compañero nuevo</button><button data-zs="g">🛡️ Guardián o arma espiritual</button></div>`,{});
  b.querySelectorAll('[data-zs]').forEach(x=>x.onclick=()=>{const k=x.dataset.zs;xClose();setTimeout(()=>{
    if(k==='b'){ZWS_WHO={key,id,t:Date.now()};rdSummon()}else if(k==='g')auSummon(tk);
    else{const c=cpL();if(k==='c'){if(!c.length)return toast('Todavía no tenés compañeros en la hoja: creá uno con ➕');
      const b2=xModal('⚙️ Tus compañeros',c.map((q,i)=>`<button type="button" data-zc="${i}" style="display:block;width:100%;margin:4px 0">${esc(q.n||'Compañero')} · CA ${+q.ac||0} · ${+q.hpCur||0}/${+q.hpMax||0} PG</button>`).join(''),{});
      b2.querySelectorAll('[data-zc]').forEach(y=>y.onclick=()=>{xClose();cpPlace(c[+y.dataset.zc]);setTimeout(()=>{try{openMini(key,id)}catch(e){}},900)})}
      else{try{if(typeof closeMap==='function'&&0)closeMap();const bt=$('cpAdd');if(bt)bt.click();else toast('Abrí tu hoja y tocá ➕ Compañero')}catch(e){}}}},60)})}
{const _am=auMini;auMini=function(key,id){const r=_am.apply(this,arguments);try{const box=$('mapMini');const b=box&&box.querySelector('[data-aum="sum"]');if(!b)return r;const nb=b.cloneNode(true);nb.textContent='🐾 Invocar / compañeros';b.replaceWith(nb);nb.onclick=ev=>{ev.stopPropagation();zMiniSum(key,id,'c:'+key+':'+id)}}catch(e){}return r}}
/* el bloque de compañeros en la mini hoja siempre aparece para el dueño, con atajos */
{const _om2=openMini;openMini=function(key,id){const r0=_om2.apply(this,arguments);try{const box=$('mapMini');if(!box||key!==MESA.uid||VIEW||box.querySelector('.zCmp'))return r0;const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!e)return r0;
    const d=document.createElement('div');d.className='zCmp';d.innerHTML=`<div class="msH">🐾 Compañeros e invocaciones</div><p class="muted" style="font-size:.85em;margin:2px 0">Todavía no tenés ninguno en el mapa.</p><div class="msHpCtl"><button data-zn="b">🐺 Invocar bestia</button><button data-zn="m">🐾 Más opciones</button></div>`;
    const roll=$('msRoll');if(roll&&roll.parentNode===box)box.insertBefore(d,roll);else box.appendChild(d);
    d.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();b.dataset.zn==='b'?(ZWS_WHO={key,id,t:Date.now()},rdSummon()):zMiniSum(key,id,'c:'+key+':'+id)}}catch(e){}return r0}}
GD_N.unshift(['🐺','Bestias del druida e invocar desde la mini hoja','Se sumaron todas las bestias del manual (CR 0 a 6) con CA, vida, ataques, daño y rasgos. En la mini hoja del mapa, 🐾 Invocar / compañeros abre un menú: bestia del manual (con filtros Familiares, Forma salvaje según tu nivel de druida y Círculo de la Luna, Conjurar animales con cantidad), compañero de tu hoja, crear compañero nuevo o guardián. Después las editás con ✏️.']);

/* 👥 invocaciones de todo el grupo, agrupadas por personaje y clase */
function zOwnerInfo(f){const E=mapChars();let e=E.find(x=>x.key===f.own&&(!f.ownN||x.char.name===f.ownN))||E.find(x=>x.key===f.own);return{n:f.ownN||(e&&e.char.name)||'Alguien',c:(e&&e.char.cls)||''}}
{const _om3=openMini;openMini=function(key,id){const r0=_om3.apply(this,arguments);try{const box=$('mapMini');if(!box)return r0;box.querySelectorAll('.zGrp').forEach(x=>x.remove());
    if(!window.ZGRP_ON)return r0;/* pedido: en tu hoja solo aparecen tus compañeros */
    const all=Object.entries(MAP.fichas||{}).filter(([fid,f])=>f&&f.own&&f.own!==key&&zMonEff(f));if(!all.length)return r0;
    const G={};all.forEach(([fid,f])=>{const o=zOwnerInfo(f);const k=(o.c||'Sin clase')+'|'+o.n;(G[k]=G[k]||{o,L:[]}).L.push([fid,f])});
    const can=mapBoss();let h=`<div class="zCmp zGrp"><div class="msH">👥 Invocaciones del grupo</div>`;
    Object.values(G).sort((a,b)=>(a.o.c+a.o.n).localeCompare(b.o.c+b.o.n)).forEach(g=>{h+=`<div class="msH" style="font-size:.82em;opacity:.85;margin-top:6px">${esc(g.o.c||'Sin clase')} · ${esc(g.o.n)}</div>`;
      g.L.forEach(([fid,f])=>{const m=zMonEff(f);const hp=+f.hp||0,mx=+f.hpMax||0,pct=mx?Math.max(0,Math.min(100,Math.round(100*hp/mx))):0;
        h+=`<div class="zCr"><div class="zCh"><b>${esc(f.name||m.n)}</b><span>🛡️ CA ${m.ac}</span><span>❤️ ${hp}/${mx}</span><i style="--p:${pct}%"></i></div><div class="msHpCtl"><button data-gp="${fid}">👆 Elegir</button><button data-go="${fid}">📖 Abrir</button>${can?`<button data-gh="${fid}:-1">−1</button><button data-gh="${fid}:1">+1</button>`:''}</div></div>`})});
    h+='</div>';box.insertAdjacentHTML('beforeend',h);const z=box.querySelector('.zGrp');
    z.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();const d=b.dataset;
      if(d.go)openMiniF(d.go);else if(d.gp){const t=tokList().find(q=>q.t==='f'&&q.id===d.gp);if(t)try{selectTok(t)}catch(x){}else toast('Está en otro mapa')}
      else if(d.gh){const[fid,v]=d.gh.split(':');const f=MAP.fichas[fid];if(f){setFicha(fid,{hp:Math.max(0,Math.min(+f.hpMax||0,(+f.hp||0)+(+v)))});setTimeout(()=>openMini(key,id),80)}}}}catch(e){}return r0}}
GD_N[0][2]+=' Si la invocación es un hechizo (Encontrar familiar, Conjurar animales, Invocar bestia…), elegís el hechizo y el nivel en el diálogo y se te descuenta el espacio automáticamente.';

/* ================= 🛡️ Paladín: Golpe divino que pregunta, Imposición de manos, Aura de protección ================= */
function zPalLvl(c){c=c||S;let L=0;try{if(c&&c.cls==='Paladín')L+=Math.max(1,+c.level||1);mcList(c).forEach(m=>{if(m.cls==='Paladín')L+=+m.level||0})}catch(e){}return L}
/* Golpe divino: pregunta después de cada golpe cuerpo a cuerpo (aunque no haya objetivo marcado), con interruptor */
rxSmiteAsk=function(o,a){const c=DB.chars.find(x=>S&&x.id===S.id);if(!c||c.smiteOff||zPalLvl(c)<2)return;if(rxRangedName(a.name)||/pies/.test(a.extraTxt||''))return;
  const g=Array.isArray(o.g)?o.g:[];const lv=[];for(let i=1;i<=5;i++){const s=c.slots&&c.slots[i];if(s&&+s.max>(+s.used||0))lv.push(i)}if(!lv.length)return;
  const crit=/\(crítico\)/.test(o.l||'')||!!o.cr;
  const und=g.some(t=>{const f=t.t==='f'&&MAP.fichas[t.id];const m=f&&f.mon&&monById(f.mon);return m&&/no muerto|infernal/i.test(m.t)});
  setTimeout(()=>{const dice=i=>{const n=Math.min(5,1+i)+(und?1:0);return crit?n*2:n};
    const b=xModal('✨ ¿Golpe divino?',`<p>Pegaste con <b>${esc(a.name)}</b>${crit?' (¡crítico! los dados se duplican)':''}. Podés gastar un espacio de conjuro para sumar daño radiante${und?' (+1d8 extra contra no muertos e infernales)':''}.</p><div class="xbtns">${lv.map(i=>`<button data-sm="${i}">Nivel ${i} · quedan ${c.slots[i].max-(+c.slots[i].used||0)}: ${dice(i)}d8</button>`).join('')}<button data-sm="0">No, gracias</button></div><p style="margin:8px 0 0"><button type="button" class="ghost" data-sm="off" style="font-size:.85em">🔕 No preguntarme más</button></p><p class="muted" style="font-size:.8em;margin:2px 0 0">Lo volvés a prender con el botón ✨ Golpe divino del bloque 🛡️ Paladín.</p>`,{});
    b.querySelectorAll('[data-sm]').forEach(x=>x.onclick=()=>{const v=x.dataset.sm;xClose();if(v==='off'){c.smiteOff=true;save();try{zPalBuild()}catch(e){}return toast('🔕 Golpe divino: ya no te pregunto (prendelo en 🛡️ Paladín)')}
      const i=+v;if(!i)return;const s=c.slots[i];if(!s||(+s.used||0)>=+s.max)return toast('No te quedan espacios de nivel '+i);s.used=(+s.used||0)+1;const q=rollFormula(dice(i)+'d8');
      save();try{if(!VIEW&&S.id===c.id)buildSlots()}catch(e){}postRoll({k:'dmg',l:'Golpe divino (daño radiante)',t:q.t,d:q.txt,g,dice:diceFromDetail(q.txt),dt:'radiante',mg:true,c:c.name||''});toast('✨ Golpe divino: +'+q.t+' radiante (nv '+i+')');try{zPalBuild()}catch(e){}})},300)};
/* Imposición de manos: reserva 5 × nivel */
async function zLoh(c,after){const L=zPalLvl(c),pool=5*L,left=Math.max(0,pool-(+c.lohUsed||0));if(left<=0)return toast('Se te acabó la reserva de Imposición de manos (vuelve con el descanso largo)');
  const v=await cmbForm('🙏 Imposición de manos',`<p style="margin:0 0 6px">Reserva: <b>${left}</b> de ${pool} PG.</p><label>PG a gastar<input name="n" type="number" min="1" max="${left}" value="${left}"></label><label>¿Qué hacés?<select name="m"><option value="h">💚 Curar PG</option><option value="c"${left<5?' disabled':''}>🧪 Quitar una enfermedad o un veneno (cuesta 5)</option></select></label>`,'Seguir');if(!v)return;
  const spend=n=>{c.lohUsed=(+c.lohUsed||0)+n;save();try{zPalBuild()}catch(e){}try{if(after)after()}catch(e){}};
  if(v.m==='c'){if(left<5)return toast('Necesitás 5 puntos en la reserva');spend(5);try{xMsg('🙏 '+(c.name||'El paladín')+' quita una enfermedad o un veneno (−5 de la reserva)')}catch(e){}return toast('🙏 Gastaste 5 puntos (quedan '+(left-5)+')')}
  const n=Math.max(1,Math.min(left,+v.n||0));const g=await pickTargets('heal','🙏 ¿A quién le imponés las manos?');if(g==null)return;
  if(!g.length){c.hpCur=Math.min(+c.hpMax||0,(+c.hpCur||0)+n);try{if(!VIEW&&S.id===c.id)sync()}catch(e){}spend(n);return toast('🙏 Te curaste '+n+' PG')}
  postRoll({k:'heal',l:'Imposición de manos',t:n,d:n+' PG de tu reserva',g,c:c.name||''});spend(n);toast('🙏 Imposición de manos: +'+n+' PG (quedan '+(left-n)+')')}
/* Aura de protección: el Carisma del paladín a las salvaciones de los que están cerca (6.º; 18.º = 30 pies) */
let zAuC={t:0,id:'',v:null};
function zAuraGet(c){if(!c||VIEW||!MESA.db||!MAP||!MAP.pos)return null;const now=Date.now();if(zAuC.id===c.id&&now-zAuC.t<1500)return zAuC.v;let best=null;
  try{const me=posOf(MESA.uid,c.id);if(me)mapChars().forEach(e=>{const ch=e.char,L=zPalLvl(ch);if(L<6)return;if(ch.hpCur!=null&&+ch.hpCur<=0)return;const p=posOf(e.key,ch.id);if(!p||mOf(p)!==mOf(me))return;
    const r=L>=18?30:10;if(zDist(p,me)>r)return;const b=Math.max(1,auW(ch,()=>mod('cha')));if(!best||b>best.b)best={b,n:ch.name||'El paladín',r,self:ch.id===c.id}})}catch(e){}
  zAuC={t:now,id:c.id,v:best};return best}
{const _kb=kBf;kBf=function(k,c){let v=_kb.apply(this,arguments);if(k==='sv'){const cc=c||S;if(cc&&S&&cc.id===S.id){const a=zAuraGet(cc);if(a)v+=a.b}}return v}}
function zAuraBar(){try{const c=!VIEW&&S;let bar=$('zAuraBar');const a=c?zAuraGet(c):null;if(!a){if(bar)bar.remove();if(zAuraBar.k!=null){zAuraBar.k=null;try{buildAttrs()}catch(e){}}return}
  if(!bar){bar=document.createElement('div');bar.id='zAuraBar';bar.className='kBfC';bar.style.cssText='margin:6px 0;padding:6px 10px;border-radius:10px;border:1px solid var(--line);font-size:.9em';const j=$('kBfBar')||$('kJump');if(j)j.after(bar);else return}
  const t='🛡️ Aura de protección de '+(a.self?'tu paladín':a.n)+' ('+a.r+' pies): '+sg(a.b)+' a todas tus salvaciones';if(bar.textContent!==t)bar.textContent=t;
  const k=a.b+'|'+a.n;if(zAuraBar.k!==k){zAuraBar.k=k;try{buildAttrs()}catch(e){}}}catch(e){}}
setInterval(zAuraBar,2500);
/* bloque 🛡️ Paladín en la hoja y en la mini hoja */
function zPalHtml(c){const L=zPalLvl(c);if(!L)return'';const pool=5*L,left=Math.max(0,pool-(+c.lohUsed||0));const ch=Math.max(1,Math.floor((((c.attrs||{}).cha||10)-10)/2));
  return `<div class="msH">🛡️ Paladín</div><div class="msChips"><button type="button" data-zpl="loh" data-zid="${esc(c.id)}">🙏 Imponer manos · ${left}/${pool}</button>${L>=2?`<button type="button" data-zpl="sm" data-zid="${esc(c.id)}"${c.smiteOff?' class="ghost"':''}>✨ Golpe divino: ${c.smiteOff?'apagado':'botón al pegar'}</button>`:''}</div>${L>=6?`<div class="muted" style="font-size:.82em;margin-top:4px">🛡️ Aura de protección (${L>=18?30:10} pies): vos y tus aliados cerca suman +${ch} a las salvaciones.${L>=10?' Aura de valentía: inmunes al miedo.':''}</div>`:''}`}
function zPalBuild(){try{const c=!VIEW&&S;let d=$('zPal');if(!c||!zPalLvl(c)){if(d)d.remove();return}
  if(!d){d=document.createElement('div');d.id='zPal';d.className='zPalB';const rl=$('resList');if(!rl)return;rl.parentNode.insertBefore(d,rl)}d.innerHTML=zPalHtml(c)}catch(e){}}
{const _br=buildRes;buildRes=function(){const r=_br.apply(this,arguments);zPalBuild();return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zpl]');if(!b)return;e.stopPropagation();const c=DB.chars.find(x=>x.id===b.dataset.zid);if(!c||(S&&S.id!==c.id&&VIEW))return;
  const back=()=>{try{zPalBuild()}catch(x){}try{if(MAP.mini&&MAP.mini.id===c.id)openMini(MAP.mini.key,c.id)}catch(x){}};
  if(b.dataset.zpl==='sm'){c.smiteOff=!c.smiteOff;save();toast(c.smiteOff?'🔕 Golpe divino: ya no aparece el botón':'✨ Golpe divino: después de pegar te aparece el botón');back()}else zLoh(c,back)},true);
setTimeout(()=>{try{$('longRest').addEventListener('click',()=>{if(S&&!VIEW){S.lohUsed=0;zPalBuild()}})}catch(e){}zPalBuild()},800);
{const _om4=openMini;openMini=function(key,id){const r0=_om4.apply(this,arguments);try{const box=$('mapMini');if(!box||key!==MESA.uid||VIEW)return r0;box.querySelectorAll('.zPalM').forEach(x=>x.remove());const c=DB.chars.find(x=>x.id===id);if(!c||!zPalLvl(c))return r0;
    const d=document.createElement('div');d.className='zPalM zCmp';d.innerHTML=zPalHtml(c);const roll=$('msRoll');if(roll&&roll.parentNode===box)box.insertBefore(d,roll);else box.appendChild(d)}catch(e){}return r0}}
GD_N.unshift(['🛡️','Paladín: Golpe divino, Imposición de manos y aura','Después de cada golpe cuerpo a cuerpo (con o sin objetivo marcado) te sale ✨ ¿Golpe divino?: elegís el nivel del espacio (te muestra cuántos quedan), duplica los dados si fue crítico y suma 1d8 contra no muertos e infernales. Si no querés que pregunte, 🔕 en el cartel o en el bloque 🛡️ Paladín (de la hoja y de la mini hoja), y ahí mismo lo prendés de nuevo. 🙏 Imposición de manos tiene su reserva (5 × nivel) y te deja elegir a quién curar y cuántos puntos gastar, o quitar enfermedad/veneno (5). Se recarga con el descanso largo. Desde nivel 6, el Carisma del paladín se suma solo a las salvaciones de los que están a 10 pies (30 desde nivel 18) y te aparece un cartel arriba de la hoja.']);

/* ================= 🗡️ Ataque furtivo: pregunta después del golpe (se charla con el master) ================= */
function zSneakMode(c){return c&&c.sneakMode?c.sneakMode:(c&&c.sneakOff?'off':'ask')}
function zRogLvl(c){let L=0;try{if(/p[ií]caro|rogue/i.test(c.cls||''))L+=Math.max(1,+c.level||1);mcList(c).forEach(m=>{if(/p[ií]caro|rogue/i.test(m.cls||''))L+=+m.level||0})}catch(e){}return L}
function zSneakHint(o,tg,c){const la=RX.myAtk&&Date.now()-RX.myAtk.at<20000?RX.myAtk:null;const za=RX.zAtk&&Date.now()-RX.zAtk.at<20000?RX.zAtk:null;const w=[];
  if(za&&za.hid)w.push('estabas escondido');if((la&&/ventaja/.test(la.d||'')&&!/desventaja/.test(la.d||''))||(za&&za.adv))w.push('tiraste con ventaja');
  try{if(tg){const y=typeof zSneakWhy==='function'?zSneakWhy(tg,c):'';if(y&&!w.includes(y))w.push(y);if(!y&&rxAllyNear(tg,c.id))w.push('hay un aliado al lado del objetivo')}}catch(e){}
  const dis=(la&&/desventaja/.test(la.d||''))||(za&&za.dis);return{w,dis:!!dis}}
function zSneakAsk(o,a){const c=DB.chars.find(x=>S&&x.id===S.id);if(!c||zSneakMode(c)!=='ask'||!zRogLvl(c)||!rxFinesse(a)||!rxOnce(c,'sneak'))return;
  const L=zRogLvl(c),n=Math.ceil(L/2),crit=/\(crítico\)/.test(o.l||'')||!!o.cr,g=Array.isArray(o.g)?o.g:[],tg=g[0];const h=zSneakHint(o,tg,c);const nd=crit?n*2:n;
  const hint=h.dis?'⚠️ Tiraste con desventaja: en general no corresponde el furtivo.':h.w.length?'🔎 Detecté que corresponde: '+h.w.join(', ')+'.':'🔎 No detecté nada que lo justifique (ventaja, escondido o un aliado pegado al objetivo). Si lo charlás con el master y te lo autoriza, aplicalo igual.';
  setTimeout(()=>{const b=xModal('🗡️ ¿Ataque furtivo?',`<p>Pegaste con <b>${esc(a.name)}</b>${crit?' (¡crítico! los dados se duplican)':''}. ¿Aplicás el ataque furtivo (${nd}d6)?</p><p class="muted" style="font-size:.9em">${hint}</p><div class="xbtns"><button data-sn="1">✅ Sí, aplicar ${nd}d6</button><button data-sn="0">No</button></div><p style="margin:8px 0 0"><button type="button" class="ghost" data-sn="off" style="font-size:.85em">🔕 No preguntarme más</button></p>`,{});
    b.querySelectorAll('[data-sn]').forEach(x=>x.onclick=()=>{const v=x.dataset.sn;xClose();if(v==='off'){c.sneakMode='off';c.sneakOff=true;save();try{rxSheetUI()}catch(e){}return toast('🔕 Furtivo apagado: lo tirás vos con su botón (se cambia en la pestaña de combate)')}
      if(v!=='1')return;if(!rxOnce(c,'sneak'))return toast('Ya aplicaste el furtivo en este turno');const q=rollFormula(nd+'d6');rxMark(c,'sneak');
      postRoll({k:'dmg',l:'Ataque furtivo (daño)',t:q.t,d:q.txt,g,dice:diceFromDetail(q.txt),dt:o.dt||'',mg:!!o.mg,c:c.name||''});toast('🗡️ Ataque furtivo: +'+q.t)})},crit?350:250)}
{const _sk=rxSmiteAsk;rxSmiteAsk=function(o,a){if(/^Ataque furtivo/.test(o.l||''))return;try{zSneakAsk(o,a)}catch(e){}return _sk.apply(this,arguments)}}
GD_N.unshift(['🗡️','Ataque furtivo manual (te pregunta)','Ahora el pícaro, después de pegar con un arma sutil o a distancia, ve el cartel 🗡️ ¿Ataque furtivo?. Te marca si detectó ventaja, que estabas escondido o un aliado al lado; si no detectó nada, lo charlás con el master y lo aplicás igual si te lo autoriza. Si decís que sí, tira los d6 (el doble si fue crítico) y se los suma al daño. En la pestaña de combate, el botón 🗡️ cambia entre: pregunta siempre, automático (como antes) o apagado.']);

/* ================= 🧰 Cofres: abrir/cerrar siempre disponible, ver contenido o "vacío" ================= */
{const _s=cmbSelHtml;cmbSelHtml=function(t){let h=_s.apply(this,arguments)||'';try{if(t&&t.t==='f'&&t.f&&t.f.lk&&!t.f.mon)h=`<button data-a="lk" title="Abrir, cerrar o ver qué tiene adentro">${t.f.lk.open?'🔓 Cerrar / ver adentro':'🧰 Abrir'}</button>`+h}catch(e){}return h}}
let zLk=null;
{const _lo=lkOpen;lkOpen=function(kind,ref){zLk={kind,ref};return _lo.apply(this,arguments)}}
{const _lm=lkMenu;lkMenu=async function(title,html,opts){const L=zLk;let o2=opts;
  try{if(L&&L.kind==='k'){const f=MAP.fichas[L.ref];if(f&&(mapBoss()||f.lk&&f.lk.open))o2=opts.concat([['peek','👀 Ver qué hay adentro']])}}catch(e){}
  const v=await _lm.call(this,title,html,o2);if(v==='peek'){zChestPeek(L.ref);return null}return v}}
function zChestPeek(ref){const f=MAP.fichas[ref];if(!f)return;const lt=f.lt;
  if(rcLtHas(lt)){rcChestFound(ref,f);return}
  xModal('🧰 '+esc(f.name||'Cofre'),`<p style="font-size:1.05em">${lt&&lt.got?'Ya lo vaciaron: no queda nada adentro.':'No hay nada adentro.'}</p>`,{})}
{const _ld=lkDo;lkDo=function(kind,ref,o,msg){const before=kind==='k'?MAP.fichas[ref]:null;const r=_ld.apply(this,arguments);
  try{if(kind==='k'&&o&&o.open&&before&&!rcLtHas(before.lt))setTimeout(()=>{zChestPeek(ref)},mapBoss()?300:700)}catch(e){}return r}}
GD_N.unshift(['🧰','Cofres: abrir, cerrar y ver qué hay adentro','Tocá el cofre (o usá el botón 🧰 Abrir de la barra de abajo) y te sale el menú para abrir, cerrar, forzar o romper. Al abrirlo te muestra lo que tiene adentro, y si está vacío te avisa que no hay nada. En un cofre abierto podés usar 👀 Ver qué hay adentro cuando quieras. El master también puede abrirlo con un toque.']);

/* ================= ✨ Hechizos: lanzar los que no tienen dados (Escudo, Armadura de mago…) y editarlos entre todos ================= */
function zSpOwn(c){return DB.chars.find(y=>y.id===c.id)||c}
function zSpBuff(s){const n=String(s.n||'')+' '+String(s.e||'');if(/\bescudo\b|\bshield\b/i.test(n)&&!/fe\b|faith|escudo de fuego|fire shield|de la fe/i.test(n))return'ac5';if(/armadura de mago|mage armor/i.test(n))return'ma';return''}
async function zCastNoDice(e,i){if(!zCtl(e))return toast('🔒 Solo su dueño lanza los hechizos de este personaje');const c=e.char,own=zSpOwn(c),x=(own.spells||[])[i],s=x&&spData(x);if(!s)return;
  const L=await msPickLvl(e,i);if(L==null)return;let bonus=0,bn='';const bk=zSpBuff(s);
  if(bk){const base=+own.ac||10;const dm=Math.floor((((own.attrs||{}).dex||10)-10)/2);const tgt=bk==='ac5'?5:Math.max(0,13+dm-base);
    if(tgt>0){const ok=await new Promise(res=>{const b=xModal('✨ '+esc(s.n),`<p>${bk==='ac5'?'Escudo: +5 a la CA hasta el comienzo de tu próximo turno.':'Armadura de mago: tu CA pasa a 13 + DES.'}</p><div class="xbtns"><button class="go" data-y="1">✅ Lanzar y sumar +${tgt} a la CA</button><button data-y="0">Solo lanzar (sin tocar la CA)</button></div><p class="muted" style="font-size:.82em">El bono queda en ✨ Bonos en juego; sacalo con 🧹 cuando termine.</p>`,{});b.querySelectorAll('[data-y]').forEach(z=>z.onclick=()=>{xClose();res(z.dataset.y==='1')})});bonus=ok?tgt:0;bn=s.n}}
  let gt=[];if(MESA.db&&!/personal/i.test(String(s.r||''))&&!bonus){try{gt=await pickTargets('atk','🎯 ¿A quién se lo lanzás? (sin elegir a nadie, es sobre vos)')}catch(er){gt=[]}if(gt===null)return}
  if(L>0&&!spSpend(i,L,own))return;
  if(bonus){const bf=Object.assign({},own.bf||{});bf.ac=(+bf.ac||0)+bonus;bf.n=bn;try{kBfSet(own,bf)}catch(x2){}}
  try{xMsg('✨ '+(own.name||'Alguien')+' lanza '+s.n+(L>0?' (espacio de nivel '+L+')':' (truco)')+(bonus?' · +'+bonus+' CA':''),{spf:s.n,u:MESA.uid,c:own.name||'',g:gt||[]})}catch(x3){}
  toast('✨ '+s.n+(L>0?' · nv '+L:'')+(bonus?' · +'+bonus+' CA':''));save();setTimeout(()=>{try{openMini(MAP.mini.key,own.id)}catch(x4){}},150)}
/* editor de un hechizo (sirve para los de la lista y para los personalizados) */
async function zSpEdit(cid,idx){const c=DB.chars.find(y=>y.id===cid);if(!c)return;c.spells=c.spells||[];const x=idx>=0?c.spells[idx]:null;const sr=x&&!x.custom?SPI[x.i]:null;let v0;
  if(!x)v0={n:'',l:1,t:'1 acción',r:'',d:'Instantánea',dmg:'',up:'',dt:'',how:'',sv:'Destreza',desc:'',prep:1};
  else if(x.custom)v0={n:x.n,l:+x.l||0,t:x.t,r:x.r,d:x.d,dmg:x.dmg,up:x.up||'',dt:x.dt||'',how:x.at?'at':x.heal?'heal':x.sv?'sv':'',sv:x.sv||'Destreza',desc:x.desc,prep:x.prep?1:0};
  else{const heal=!!(sr.hs&&!(sr.ds||sr.dc));let f='';try{f=withChar(normalize(Object.assign({},c)),()=>spFormula(x,sr.l,heal))||''}catch(er){}try{f=String(f).replace(/MOD/g,String(withChar(normalize(Object.assign({},c)),()=>castMod())))}catch(er){}
    v0={n:sr.n,l:+sr.l||0,t:sr.t||'',r:sr.r||'',d:(sr.co?'Concentración, ':'')+(sr.d||''),dmg:f,up:'',dt:sr.dt||'',how:sr.at?'at':heal?'heal':sr.sv?'sv':'',sv:{FUE:'Fuerza',DES:'Destreza',CON:'Constitución',INT:'Inteligencia',SAB:'Sabiduría',CAR:'Carisma'}[auAb(sr.sv)]||'Destreza',desc:(sr.desc||[]).join('\n\n'),prep:x.prep?1:0}}
  const AB=['Fuerza','Destreza','Constitución','Inteligencia','Sabiduría','Carisma'];
  const h=`<div class="kgFm"><p class="muted" style="margin:0;font-size:.85em">${sr?'Al guardar, este hechizo pasa a ser tuyo y editable (queda como personalizado).':'Cambiá lo que quieras.'}</p>
   <label>Nombre<input name="n" maxlength="60" value="${esc(v0.n)}"></label>
   <div class="kgF3"><label>Nivel (0 = truco)<input name="l" type="number" min="0" max="9" value="${v0.l}"></label><label>Tiempo<input name="t" value="${esc(v0.t)}"></label><label>Alcance<input name="r" value="${esc(v0.r)}"></label></div>
   <div class="kgF3"><label>Duración<input name="d" value="${esc(v0.d)}"></label><label>Dados (ej: 3d6)<input name="dmg" value="${esc(v0.dmg)}"></label><label>Tipo de daño<input name="dt" value="${esc(v0.dt)}"></label></div>
   <div class="kgF3"><label>Extra por nivel más alto<input name="up" value="${esc(v0.up)}" placeholder="ej: 1d6"></label><label>¿Cómo se resuelve?<select name="how"><option value="">Ninguna (solo se lanza)</option><option value="at"${v0.how==='at'?' selected':''}>Ataque de conjuro</option><option value="sv"${v0.how==='sv'?' selected':''}>Salvación del objetivo</option><option value="heal"${v0.how==='heal'?' selected':''}>Curación</option></select></label><label>Salvación de<select name="sv">${AB.map(a=>`<option${v0.sv===a?' selected':''}>${a}</option>`).join('')}</select></label></div>
   <label>Preparado<select name="prep"><option value="1"${v0.prep?' selected':''}>Sí</option><option value="0"${v0.prep?'':' selected'}>No</option></select></label>
   <label>Descripción<textarea name="desc" rows="4">${esc(v0.desc)}</textarea></label></div>`;
  const v=await cmbForm(x?'✏️ Editar hechizo':'✨ Hechizo nuevo',h,'💾 Guardar');if(!v)return;
  const n=String(v.n||'').trim();if(!n)return toast('Ponele un nombre');const dm=String(v.dmg||'').replace(/\s+/g,'');if(dm&&!/^(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/i.test(dm))return toast('Los dados van así: 2d6, 3d8+2');
  const o={i:x&&x.custom?x.i:'custom-'+Date.now().toString(36),custom:true,n:n.slice(0,60),l:Math.max(0,Math.min(9,+v.l||0)),t:String(v.t||''),r:String(v.r||''),d:String(v.d||''),dmg:dm,up:String(v.up||'').replace(/\s+/g,''),dt:v.how==='heal'?'':String(v.dt||''),at:v.how==='at',heal:v.how==='heal',sv:v.how==='sv'?String(v.sv||''):'',desc:String(v.desc||'').slice(0,3000),prep:v.prep==='1',note:(x&&x.note)||''};if(x&&!x.custom)o.base=x.i;else if(x&&x.base)o.base=x.base;
  if(x&&x.src){o.src=x.src;o.srcAt=x.srcAt}if(x&&x.custom&&+x.ad)o.ad=x.ad;
  if(x)c.spells[idx]=o;else c.spells.push(o);save();try{if(!VIEW&&S&&S.id===c.id)buildSpells()}catch(er){}toast('✅ '+o.n+' guardado');
  try{if(MAP.mini&&MAP.mini.id===c.id)openMini(MAP.mini.key,c.id)}catch(er){}}
function zSpListDlg(cid){const c=DB.chars.find(y=>y.id===cid);if(!c)return;const L=(c.spells||[]).map((x,i)=>({x,i,s:spData(x)})).filter(o=>o.s).sort((a,b)=>a.s.l-b.s.l||String(a.s.n).localeCompare(b.s.n));
  const b=xModal('✏️ Mis hechizos',`<div class="xbtns"><button class="go" data-ze="new">➕ Hechizo nuevo</button></div>${L.map(o=>`<div class="auRow" style="display:flex;gap:8px;align-items:center"><div style="flex:1"><b>${esc(o.s.n)}</b> <small>${o.s.l?'Nv '+o.s.l:'Truco'}${o.x.prep?'':' · sin preparar'}${o.x.custom?' · personalizado':''}</small></div><button data-ze="${o.i}">✏️ Editar</button></div>`).join('')||'<p class="muted">Todavía no tenés hechizos.</p>'}`,{});
  b.querySelectorAll('[data-ze]').forEach(z=>z.onclick=()=>{const k=z.dataset.ze;xClose();setTimeout(()=>zSpEdit(cid,k==='new'?-1:+k),80)})}
/* mini hoja: chips sin dados pasan a ser botones, y botón para editar */
{const _om5=openMini;openMini=function(key,id){const r0=_om5.apply(this,arguments);try{const box=$('mapMini');const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!box||!e)return r0;box.querySelectorAll('.zSpEd').forEach(x=>x.remove());
    const H=[...box.querySelectorAll('.msH')].find(h=>/Conjuros/.test(h.textContent));let box2=H&&H.nextElementSibling;
    if(H&&box2&&box2.classList.contains('msChips')&&zCtl(e)){const sp=zSpList(e.char);sp.slice(0,40).forEach((o,k)=>{const ch=box2.children[k];if(ch&&ch.tagName==='SPAN'){const bt=document.createElement('button');bt.dataset.zsc=o.i;bt.className='zSpC';bt.textContent='✨ '+ch.textContent;ch.replaceWith(bt)}})}
    if(e.mine&&!VIEW){const d=document.createElement('div');d.className='zSpEd msChips';d.innerHTML='<button type="button" class="ghost" data-zse="1">✏️ Editar mis hechizos</button>';const roll=$('msRoll');if(roll&&roll.parentNode===box)box.insertBefore(d,roll);else box.appendChild(d)}
    box.onclick=ev=>{const b=ev.target.closest&&ev.target.closest('[data-zsc],[data-zse]');if(!b)return;ev.stopPropagation();if(b.dataset.zsc!=null)zCastNoDice(e,+b.dataset.zsc);else zSpListDlg(id)}}catch(er){}return r0}}
function zSpList(c){return (c.spells||[]).map((x,i)=>({x,i,s:spData(x)})).filter(o=>o.s&&(o.x.prep||MAP.miniAll)).sort((a,b)=>a.s.l-b.s.l||String(a.s.n).localeCompare(b.s.n))}
/* hoja: botón de editar en cada hechizo de la lista (los del manual también) + botón de hechizo nuevo ya existe */
{const _bs=buildSpells;buildSpells=function(){const r=_bs.apply(this,arguments);try{if(VIEW||!S)return r;document.querySelectorAll('#spellList details.sp').forEach(d=>{if(d.querySelector('.zSpBtn'))return;const idx=S.spells.findIndex(x=>x.i===d.dataset.key);if(idx<0||S.spells[idx].custom)return;
    d.insertAdjacentHTML('beforeend',`<div class="tracker"><button type="button" class="ghost zSpBtn" data-zspe="${idx}">✏️ Editar este hechizo</button></div>`)})}catch(e){}return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zspe]');if(!b||VIEW||!S)return;e.preventDefault();e.stopPropagation();zSpEdit(S.id,+b.dataset.zspe)},true);
GD_N.unshift(['✨','Hechizos: lanzar todos y editarlos','En la mini hoja del mapa ahora se pueden tocar TODOS los hechizos, también los que no tiran dados (Escudo, Armadura de mago…): elegís el espacio, se descuenta y se avisa en el chat. Escudo suma +5 a la CA y Armadura de mago la pone en 13 + DES (te pregunta). Y cualquier jugador puede editar sus hechizos: en la mini hoja con ✏️ Editar mis hechizos (también para crear uno nuevo), y en la hoja con ✏️ Editar este hechizo dentro de cada hechizo del manual. Al editar uno del manual pasa a ser tuyo y personalizado.']);

/* ================= 🎆 Efectos visuales para TODOS los hechizos ================= */
const ZFX_C={ward:['#5ec8ff','#b8ecff','#ffffff'],buff:['#ffd34a','#fff2a8','#ffffff'],charm:['#ff7ac8','#ffc2e8','#d79cff'],illusion:['#c77dff','#6ee7ff','#ffffff'],divin:['#9fd8ff','#e8f6ff','#ffe9a0'],summon:['#9b5cff','#ff9a3c','#ffd9a0'],tele:['#7fffe8','#d6fbff','#ffffff'],wind:['#e8f1f5','#b8d4de','#ffffff'],earth:['#b98a4a','#7fc24f','#e0c387'],water:['#3fa7ff','#9bd8ff','#e6f6ff'],shadow:['#7a4fd0','#a77bff','#4a2a8a'],trans:['#5fffd0','#ffe27a','#ffffff']};
const ZFX_E={ward:'🛡️',buff:'⬆️',charm:'💖',illusion:'🎭',divin:'👁️',summon:'🌀',tele:'💨',wind:'🍃',earth:'🪨',water:'💧',shadow:'🌑',trans:'✨'};
Object.assign(SFX_C,ZFX_C);Object.assign(FX2_EM,ZFX_E);
const ZFX_SND={ward:'force',buff:'heal',charm:'notes',illusion:'psychic',divin:'radiant',summon:'arcane',tele:'swoosh',wind:'swoosh',earth:'blunt',water:'cold',shadow:'shadow',trans:'force'};
{const _fs=fx2Snd;fx2Snd=function(k){return _fs.call(this,ZFX_SND[k]||k)}}
const ZFX_DT={fire:'fire',cold:'cold',lightning:'light',thunder:'thunder',acid:'acid',poison:'poison',necrotic:'necro',radiant:'radiant',psychic:'psychic',force:'force',bludgeoning:'earth',piercing:'earth',slashing:'wind'};
const ZFX_NAME=[[/paso brumoso|misty step|puerta dimensional|dimension door|teletransport|teleport|paso de trueno|thunder step|salto\b|jump|tr[aá]nsito|blink|parpadeo/i,'tele'],
 [/misil m[aá]gico|magic missile/i,'force'],[/oscuridad|darkness|ceguera|blindness|sombr|shadow|vampiric|vamp[ií]ric/i,'shadow'],
 [/^luz\b|^light\b|luces dan|dancing lights|daylight|luz del d[ií]a|fuego f[eé]rico|faerie fire|rayo de luna|moonbeam/i,'radiant'],
 [/curar|curaci|restaur|revivir|resurrecci|raise dead|reincarn|healing|cure |regenera|palabra curativa|vida falsa|false life|bayas buenas|goodberry/i,'heal'],
 [/invocar|conjurar|convocar|summon|conjure|encontrar familiar|find familiar|arma espiritual|spiritual weapon|animar|animate|guardi[aá]n|portal|sirviente|servant|esp[ií]ritu/i,'summon'],
 [/viento|gust|levitar|levitate|volar|\bfly\b|ca[ií]da de pluma|feather|torbellino|whirlwind|nube de|niebla|fog|tormenta/i,'wind'],
 [/enmara|entangle|espin|spike|piel p[eé]trea|stoneskin|piedra|stone|tierra|earth|crecimiento|growth|ra[ií]ces|vine|zarza|bramble|muro de|wall of/i,'earth'],
 [/agua|water|ola|wave|marea|tide|lluvia|rain|respirar bajo|water breathing|caminar sobre/i,'water'],
 [/bendici[oó]n|bless|heroísmo|heroism|celeridad|haste|lentitud|slow|mejorar|enhance|ayuda|\baid\b|fuerza de|bestia|trepar|spider climb|pasos largos|longstrider|acelerar|invisib|invisib/i,'buff'],
 [/dormir|sleep|hechizar|charm|sugesti|suggestion|orden\b|command|miedo|fear|confusi|domin|hechizo de|hold |paralizar|inmoviliz|risa|laughter|burla|mockery|amistad|friends|calmar|calm/i,'charm']];
const ZFX_SCH={'Abjuración':'ward','Adivinación':'divin','Conjuración':'summon','Encantamiento':'charm','Evocación':'force','Ilusión':'illusion','Nigromancia':'necro','Transmutación':'trans'};
const ZFX_FIX=[[/llama continua|continual flame/i,'radiant'],[/telara|\bweb\b/i,'earth'],[/tormenta de hielo|ice storm/i,'cold'],[/muro de viento|wall of wind/i,'wind'],[/controlar agua|control water/i,'water'],[/aguanieve|sleet/i,'cold'],[/apestos|stinking/i,'poison'],[/grasa|grease/i,'earth'],[/terreno alucinatorio|hallucinatory/i,'illusion'],[/invocar rel[aá]mpagos|call lightning/i,'light'],[/prism[aá]tic|prismatic/i,'illusion'],[/muro de fuerza|wall of force|jaula de fuerza|forcecage/i,'force'],[/perro fiel|faithful hound/i,'summon'],[/escudo de fuego|fire shield/i,'fire'],[/rayo de luna|moonbeam/i,'radiant']];
function zFxOf(sp){if(!sp)return'';if(sp.fxt)return sp.fxt;const key=sp.i||sp.n;zFxOf.c=zFxOf.c||{};if(zFxOf.c[key])return zFxOf.c[key];
  const nm=String(sp.n||'')+' '+String(sp.e||'');for(const[re,t]of ZFX_FIX){if(re.test(nm))return zFxOf.c[key]=t}const desc=(sp.desc||[]).join(' ');let r='';
  const hasDmg=!!(sp.ds||sp.dc||sp.at||/\d+d\d+/.test(desc));
  const mt=hasDmg&&desc.match(/\b(fire|cold|lightning|thunder|acid|poison|necrotic|radiant|psychic|force|bludgeoning|piercing|slashing)\s+damage/i);
  for(const[re,t]of ZFX_NAME){if(re.test(nm)){r=t;break}}
  if(r==='tele'||r==='summon'){}
  else if(sp.hs&&!(sp.ds||sp.dc))r='heal';
  else if(mt&&(!r||r==='buff'||r==='charm'||r==='wind'||r==='earth'||r==='water'||r==='shadow'||r==='radiant'||r==='force'))r=ZFX_DT[mt[1].toLowerCase()]||r;
  if(!r)r=ZFX_SCH[sp.sc]||'arcane';
  return zFxOf.c[key]=r}
{const _st=sfxType;sfxType=function(d,sp){if(d&&(d.k==='heal'||/curaci/i.test(d.l||'')))return'heal';const t=zFxOf(sp);return t||_st.apply(this,arguments)}}
{const _ss2=sfxSpell;sfxSpell=function(d){if(d&&d.spf){const s=SPELLS.find(x=>x.n===d.spf||x.e===d.spf);if(s)return s;return{n:String(d.spf),fxt:zFxOf({n:d.spf,e:d.spf,sc:'',desc:[]}),r:''}}
  if(d&&d.fxs&&SPI[d.fxs])return SPI[d.fxs];if(d&&d.fxt)return{n:String(d.l||d.spf||'Hechizo'),fxt:d.fxt,r:''};
  const r=_ss2.apply(this,arguments);if(r)return r;const l=String(d&&d.l||'');if(!l||d.k==='msg')return null;return SPELLS.find(x=>x.n&&l.startsWith(x.n))||null}}
/* hechizos personalizados / editados: el tipo de efecto viaja en la tirada */
{const _pr2=postRoll;postRoll=function(o){try{if(o&&o.l&&!o.spf&&!o.fxs&&!o.fxt&&S&&Array.isArray(S.spells)){const l=String(o.l);const cs=S.spells.filter(x=>x&&x.custom&&x.n&&l.startsWith(x.n)).sort((a,b)=>b.n.length-a.n.length)[0];
    if(cs){if(cs.base&&SPI[cs.base])o.fxs=cs.base;else{const t=(SFX_T.find(([re])=>re.test(cs.n+' '+(cs.dt||'')))||[])[1];o.fxt=cs.heal?'heal':t||zFxOf({n:cs.n,e:cs.n,sc:'',desc:[]})}}}}catch(e){}return _pr2.apply(this,arguments)}}
/* dibujo de cada tipo nuevo */
function zEmo(p,e,n,o){o=o||{};for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sfxR(.1,.6)*(o.v||1);SFX.ps.push({x:p.x+sfxR(-p.r,p.r),y:p.y+sfxR(-p.r*.5,p.r*.5),vx:Math.cos(a)*v,vy:(o.up!=null?o.up:-.8)*sfxR(.5,1.2),g:o.g||0,life:sfxR(40,70),t:-((o.d||0)+i*3),c:'#fff',s:sfxR(o.s0||14,o.s1||22),shape:'emo',e})}}
function zDots(p,C,n,o){o=o||{};for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sfxR(o.v0||.3,o.v1||1.4)*p.r/20;SFX.ps.push({x:p.x+Math.cos(a)*p.r*.3,y:p.y+Math.sin(a)*p.r*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v+(o.up||0),g:o.g||0,life:sfxR(30,60),t:-(o.d||0),c:C[i%3],s:sfxR(2,o.s||5),shape:o.shape||'dot'})}}
function zRing(p,r0,r1,C,d,o){o=o||{};SFX.rings.push({x:p.x,y:p.y,r0,r1,t:-d-(o.o||0),life:o.life||28,c:C,w:o.w||3,rays:!!o.rays})}
const ZB={
 ward(p,big,d,C){[0,7,14].forEach((o,i)=>zRing(p,p.r*.5,p.r*(big?3.4:2),C[i%2],d,{o,w:4-i,life:32}));for(let i=0;i<28;i++){const a=i/28*6.283;SFX.ps.push({x:p.x+Math.cos(a)*p.r*1.6,y:p.y+Math.sin(a)*p.r*1.6,vx:Math.cos(a)*.25,vy:Math.sin(a)*.25,g:0,life:46,t:-d,c:C[i%3],s:3.5,shape:'star'})}zEmo(p,'🛡️',1,{up:-.25,s0:26,s1:30,d})},
 buff(p,big,d,C){zRing(p,p.r*2,p.r*.5,C[0],d,{w:4,life:30});zRing(p,p.r*2.6,p.r*.6,C[1],d,{w:3,life:34,o:6});zDots(p,C,34,{up:-1.4,v0:.1,v1:.5,shape:'star',s:5,d});zEmo(p,'⬆️',5,{up:-1.1,s0:16,s1:22,d})},
 charm(p,big,d,C){zRing(p,p.r*.6,p.r*2.2,C[0],d,{w:3});zDots(p,C,22,{up:-.5,v1:.7,shape:'star',d});zEmo(p,'💖',9,{up:-1,g:-.01,s0:18,s1:28,d})},
 illusion(p,big,d,C){zRing(p,p.r*.4,p.r*2.4,C[0],d,{w:3});zRing(p,p.r*.4,p.r*1.8,C[1],d,{w:2,o:8});zDots(p,C,46,{v1:1.8,shape:'shard',d});zEmo(p,'✨',5,{up:-.5,s0:16,s1:24,d})},
 divin(p,big,d,C){zRing(p,p.r*2.8,p.r*.5,C[1],d,{w:4,life:34,rays:true});zRing(p,p.r*1.6,p.r*.3,C[2],d,{w:2,life:30,o:8});zDots(p,C,26,{up:-.6,shape:'star',d});zEmo(p,'👁️',1,{up:-.4,s0:30,s1:34,d})},
 summon(p,big,d,C){[0,9].forEach((o,i)=>zRing(p,p.r*(.4+i*.4),p.r*(big?3.2:2.2),C[i],d,{o,w:4,life:34,rays:true}));for(let i=0;i<40;i++){const a=i/40*12.5,rr=p.r*(.3+i/40*1.8);SFX.ps.push({x:p.x+Math.cos(a)*rr,y:p.y+Math.sin(a)*rr,vx:Math.cos(a)*.2,vy:Math.sin(a)*.2-.3,g:0,life:44,t:-d-i,c:C[i%3],s:4,shape:'dot'})}zEmo(p,'🌀',1,{up:-.2,s0:30,s1:36,d})},
 tele(p,big,d,C){zRing(p,p.r*2.4,p.r*.3,C[0],d,{w:4,life:20});zRing(p,p.r*.3,p.r*2.2,C[2],d,{w:3,life:26,o:16});zDots(p,C,60,{v0:1,v1:3.2,shape:'shard',d:d+14});zEmo(p,'💨',4,{up:-.3,v:1.6,s0:20,s1:28,d})},
 wind(p,big,d,C){zDots(p,C,60,{v0:.8,v1:3,shape:'shard',d});zRing(p,p.r*.5,p.r*(big?3.4:2.2),C[0],d,{w:3,life:30});zEmo(p,'🍃',7,{up:-.4,v:2.4,s0:16,s1:24,d})},
 earth(p,big,d,C){zDots(p,C,50,{v1:1.8,g:.08,s:7,d});zRing(p,p.r*.5,p.r*(big?3:1.8),C[0],d,{w:5,life:24});zEmo(p,'🪨',5,{up:-1.2,g:.07,v:1,s0:16,s1:22,d});zEmo(p,'🌿',3,{up:-.7,g:.03,s0:16,s1:22,d})},
 water(p,big,d,C){zDots(p,C,48,{v1:1.6,g:.04,shape:'bub',d});zRing(p,p.r*.5,p.r*(big?3.2:2),C[0],d,{w:3});zRing(p,p.r*.3,p.r*(big?2.4:1.5),C[1],d,{w:2,o:7});zEmo(p,'💧',7,{up:-.9,g:.06,s0:14,s1:20,d})},
 shadow(p,big,d,C){zDots(p,C,60,{v1:1.2,s:9,up:-.2,d});zRing(p,p.r*2.6,p.r*.4,C[0],d,{w:5,life:34});zEmo(p,'🌑',2,{up:-.2,s0:26,s1:32,d})},
 trans(p,big,d,C){for(let i=0;i<46;i++){const a=i/46*18,rr=p.r*(.4+i/46*1.6);SFX.ps.push({x:p.x+Math.cos(a)*rr,y:p.y+Math.sin(a)*rr,vx:-Math.sin(a)*.6,vy:Math.cos(a)*.6-.2,g:0,life:44,t:-d-Math.floor(i/2),c:C[i%3],s:4.5,shape:'star'})}zRing(p,p.r*.4,p.r*2,C[1],d,{w:3,life:30})}};
{const _sb=sfxBurst;sfxBurst=function(ty,p,big,delay){if(ZB[ty]&&SFX_C[ty]){ZB[ty](p,big,delay||0,SFX_C[ty]);if(!SFX.raf){SFX.last=0;SFX.raf=requestAnimationFrame(sfxFrame)}return}return _sb.apply(this,arguments)}}
const ZFX_SELF=new Set(['ward','buff','divin','summon','tele','trans']);
{const _sp=sfxPlay;sfxPlay=function(ty,src,tgs,big,atk){if(ZFX_SELF.has(ty)&&tgs&&tgs.length)return _sp.call(this,ty,null,tgs,big,atk);return _sp.apply(this,arguments)}}
/* hoja: "Gastar espacio" también tira el efecto del hechizo */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-spcast]');if(!b||VIEW||!S||!MESA.db)return;const idx=+b.dataset.spcast,x=(S.spells||[])[idx];if(!x)return;const s=spData(x);if(!s)return;const used=JSON.stringify(S.slots||{});
  const before=JSON.parse(used);const me=S;setTimeout(async()=>{try{if(JSON.stringify(me.slots||{})===used)return;let L=+x.l||0;try{Object.keys(me.slots||{}).forEach(k=>{if((+((me.slots[k]||{}).used)||0)>(+((before[k]||{}).used)||0))L=+k})}catch(er){}
    /* a quién se lo lanzás (si no es solo sobre vos) y queda el efecto sobre ellos mientras dura */
    const self=/^personal|^self/i.test(String(s.r||''));const dur=zEfDur(s);let gt=[];const myTk='c:'+MESA.uid+':'+me.id;
    if(MAP.open&&!self&&(dur!=null||zEfSpec(s,L,0,0))){try{gt=await pickTargets('atk','🎯 ¿Sobre quién lanzás '+s.n+'? (sin elegir a nadie, es sobre vos)')}catch(er){gt=[]}if(gt===null)gt=[]}
    let E=null;if(MAP.open&&posOf(MESA.uid,me.id)){let cm=0;try{cm=withChar(normalize(Object.assign({},me)),()=>castMod())}catch(er){}try{const r1=zEfCast(s,L,myTk,me.name||'Alguien',gt,cm);E=r1&&r1.E}catch(er){}}
    xMsg('✨ '+(me.name||'Alguien')+' lanza '+s.n+(gt&&gt.length?' sobre '+gt.map(g=>g.n).join(', '):''),{spf:x.custom&&x.base?SPI[x.base]&&SPI[x.base].n:(x.custom?undefined:s.n),fxt:x.custom&&!x.base?zFxOf(s):undefined,l:x.custom&&!x.base?s.n:undefined,u:MESA.uid,c:me.name||'',g:gt&&gt.length?gt:undefined})}catch(er){}},120)});
GD_N.unshift(['🎆','Efectos para todos los hechizos','Ahora cada hechizo tiene su efecto visual en el mapa, según el tipo de daño que hace (fuego, frío, rayo, fuerza, ácido, veneno…) o, si no hace daño, según su escuela: escudos y protecciones, encantamientos con corazones, ilusiones, adivinación, invocaciones, teletransporte, viento, tierra, agua, sombras… También salen cuando lanzás un hechizo sin dados desde la mini hoja (Escudo, Dormir, Invisibilidad…), y desde “Gastar espacio” en la hoja. Los hechizos que editaste o creaste también conservan su efecto.']);

/* ================= 🧪 ETAPA 1: efectos activos, PG temporales, Paso brumoso, Encontrar familiar ================= */
/* fichas: los PG temporales se gastan antes que la vida (salvo que el master escriba la vida a mano) */
{const _sf=setFicha;setFicha=function(id,v){try{if(v&&typeof v==='object'){const man=v._man;delete v._man;const f=MAP.fichas[id];
    if(!man&&f&&v.hp!=null&&+f.thp>0&&v.thp==null&&+v.hp<(+f.hp||0)){const d=(+f.hp||0)-(+v.hp),u=Math.min(+f.thp,d);v.hp=(+f.hp||0)-(d-u);v.thp=+f.thp-u;if(u)toast('💙 '+(f.name||'La ficha')+': el escudo absorbió '+u)}}}catch(e){}return _sf.apply(this,arguments)}}
/* duración de un hechizo en rondas (null = instantáneo, 0 = hasta que se disipe) */
function zEfDur(s){const d=String(s.d||'').toLowerCase();if(!d||/instant/.test(d))return null;if(/disip|dispel|hasta que/.test(d)&&!/\d/.test(d))return 0;
  const m=d.match(/(\d+)\s*(ronda|round|minut|hora|hour|d[ií]a|day)/);if(!m)return/especial|special/.test(d)?0:null;const n=+m[1],u=m[2];
  return n*(/ronda|round/.test(u)?1:/minut/.test(u)?10:/hora|hour/.test(u)?600:14400)}
const ZEF_SP=[[/^(escudo|shield)$/i,s=>({ac:5,r:1,ic:'🛡️'})],[/armadura de mago|mage armor/i,(s,L,t)=>({acb:13,ic:'🔷'})],[/escudo de (la )?fe|shield of faith/i,()=>({ac:2,ic:'✝️'})],
  [/celeridad|^haste$/i,()=>({ac:2,ic:'⚡',x:'Velocidad doble, acción extra'})],[/lentitud|^slow$/i,()=>({ac:-2,ic:'🐌',x:'Velocidad a la mitad, −2 a CA y salvaciones de DES'})],
  [/piel robliza|piel de corteza|barkskin/i,()=>({acb:16,ic:'🌳',x:'La CA no puede ser menor a 16'})],
  [/vida falsa|falsa vida|false life/i,(s,L)=>({thp:r(4)+4+5*Math.max(0,L-1),ic:'💀'})],[/armadura de agathys|armor of agathys/i,(s,L)=>({thp:5*Math.max(1,L),ic:'❄️',x:'Quien te pegue cuerpo a cuerpo recibe '+5*Math.max(1,L)+' de frío'})],
  [/hero[ií]smo|heroism/i,(s,L,t,cm)=>({thp:Math.max(1,cm||0),ic:'🦸',x:'Inmune a asustado; renueva los temporales cada turno'})],
  [/bendici[oó]n|^bless$/i,()=>({ic:'🙏',x:'+1d4 a ataques y salvaciones'})],[/perdici[oó]n|^bane$/i,()=>({ic:'☠️',x:'−1d4 a ataques y salvaciones'})],
  [/^ayuda$|^aid$/i,(s,L)=>({ic:'💪',x:'+'+5*Math.max(1,L-1)+' a la vida máxima y actual'})],[/invisib/i,()=>({ic:'👻',x:'Invisible'})],[/escudo de fuego|fire shield/i,()=>({ic:'🔥',x:'Resistencia y daño a quien te pegue'})],
  [/piel p[eé]trea|stoneskin/i,()=>({ic:'🪨',x:'Resistencia a daño físico no mágico'})],[/protecci[oó]n contra/i,()=>({ic:'🛡️',x:'Protección'})],[/agrandar|reducir|enlarge|reduce/i,()=>({ic:'📏'})],[/volar|^fly$/i,()=>({ic:'🪽',x:'Velocidad de vuelo 60 pies'})]];
function zEfSpec(s,L,tgtAc,cm){const n=String(s.n||'')+' '+String(s.e||'');const dur=zEfDur(s);let o=null;for(const[re,f]of ZEF_SP){if(re.test(n.trim())||re.test(String(s.n||'').trim())||re.test(String(s.e||'').trim())){o=f(s,L,tgtAc,cm);break}}
  if(!o&&dur==null)return null;o=o||{};const co=!!(s.co||/concentra/i.test(String(s.d||'')));const ic=o.ic||(typeof FX2_EM!=='undefined'&&FX2_EM[zFxOf(s)])||'✨';
  return Object.assign({n:String(s.n||'Hechizo').slice(0,40),ic,co:co?1:0,dr:o.r!=null?o.r:(dur==null?600:dur)},o,{ic})}
/* dónde vive cada efecto: en la posición del personaje (mapapos) o en la ficha */
function zEfGet(tk){const a=cmbSplit(tk);const p=a.t==='c'?posOf(a.key,a.id):MAP.fichas[a.id];return Array.isArray(p&&p.ef)?p.ef:[]}
function zEfPut(tk,list){const a=cmbSplit(tk);if(a.t==='c'){const p=posOf(a.key,a.id);if(!p)return false;setPos(a.key,a.id,Object.assign({},p,{ef:list}));return true}if(!MAP.fichas[a.id])return false;setFicha(a.id,{ef:list});return true}
function zEfMine(tk){const a=cmbSplit(tk);if(a.t==='c')return a.key===MESA.uid;let prim=true;try{prim=cmbPrimary()}catch(e){}return mapBoss()&&prim}
function zEfSame(e){const T=cmbT();return e.tn!=null&&T&&T.cid===e.cid}
function zEfLeft(e){if(zEfSame(e)){const n=cmbTN();if(e.dr>0)return Math.max(0,Math.ceil((e.tn+e.dr*1000-n)/1000))+' ronda'+(e.dr===1?'':'s')}
  if(e.dr===0)return'hasta que se disipe';const ms=(e.t||(+e.at||0)+e.dr*6000)-Date.now();if(ms<=0)return'terminando';const m=Math.ceil(ms/60000);return m>=120?Math.round(m/60)+' h':m+' min'}
function zEfDone(e){if(e.dr===0)return false;if(zEfSame(e))return cmbTN()>=e.tn+e.dr*1000;return Date.now()>=(e.t||(+e.at||0)+e.dr*6000)}
/* aplicar un efecto a quien me toca (mis personajes o, si soy el master, las fichas) */
function zEfApply(tk,E){if(!zEfMine(tk))return false;const a=cmbSplit(tk);let list=zEfGet(tk).filter(x=>!(x.n===E.n&&x.by===E.by)&&x.id!==E.id);
  const e=Object.assign({},E);let base=0,c=null,f=null;if(a.t==='c'){c=DB.chars.find(x=>x.id===a.id);base=c?+c.ac||10:10}else{f=MAP.fichas[a.id];base=f?+f.ac||10:10}
  if(e.acb){const dm=c?Math.floor((((c.attrs||{}).dex||10)-10)/2):0;const want=e.acb===13?13+dm:e.acb;e.ac=Math.max(0,want-base);delete e.acb}
  if(e.thp){if(c){if(+e.thp>(+c.hpTmp||0)){c.hpTmp=+e.thp;save();try{if(!VIEW&&S&&S.id===c.id)buildAll()}catch(x){}}else e.x=(e.x?e.x+' · ':'')+'ya tenías más temporales (no se suman)'}
    else if(f){if(+e.thp>(+f.thp||0))setFicha(a.id,{thp:+e.thp})}}
  list.push(e);zEfPut(tk,list.slice(-12));return true}
function zEfEnd(tk,pred){if(!zEfMine(tk))return;const a=cmbSplit(tk);const L=zEfGet(tk);const gone=L.filter(pred);if(!gone.length)return;
  gone.forEach(e=>{if(+e.thp>0){if(a.t==='c'){const c=DB.chars.find(x=>x.id===a.id);if(c&&+c.hpTmp>0&&+c.hpTmp<=+e.thp){c.hpTmp=0;save();try{if(!VIEW&&S&&S.id===c.id)buildAll()}catch(x){}}}else{const f=MAP.fichas[a.id];if(f&&+f.thp>0&&+f.thp<=+e.thp)setFicha(a.id,{thp:0})}}});
  zEfPut(tk,L.filter(e=>!pred(e)));gone.forEach(e=>toast('⌛ Terminó '+e.n+' sobre '+cmbName(tk)))}
/* CA: personajes (kBf) y fichas (kFbf) suman los efectos */
function zEfAc(tk){return zEfGet(tk).reduce((s,e)=>s+(+e.ac||0),0)}
{const _kb=kBf;kBf=function(k,c){let v=_kb.apply(this,arguments);if(k==='ac'){c=c||S;try{const e=c&&mapChars().find(x=>x.char.id===c.id);if(e)v+=zEfAc('c:'+e.key+':'+c.id)}catch(er){}}return v}}
{const _kf=kFbf;kFbf=function(fid,k){let v=_kf.apply(this,arguments);if(k==='ac'&&fid)v+=zEfAc('f::'+fid);return v}}
/* íconos en el token y lista en la mini hoja */
function zEfIcons(t){const L=zEfGet(tkey(t));if(!L.length)return'';return'<span class="efi">'+L.slice(0,4).map(e=>esc(e.ic||'✨')).join('')+'</span>'}
function zEfHtml(tk,can){const L=zEfGet(tk);if(!L.length)return'';return`<div class="msH">✨ Efectos activos</div><div class="zEfL">${L.map(e=>`<div class="zEf"><span>${esc(e.ic||'✨')}</span><b>${esc(e.n)}${+e.ac?` <small>CA ${sg(+e.ac)}</small>`:''}${+e.thp?` <small>💙 dio +${+e.thp} temp.</small>`:''}${e.co?' <small>· concentración</small>':''}${e.x?`<br><small>${esc(e.x)}</small>`:''}</b><small>${esc(zEfLeft(e))}</small>${can?`<button data-zefx="${esc(tk)}|${esc(e.id)}" title="Quitar">✖</button>`:''}</div>`).join('')}</div>`}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-zefx]');if(!b)return;ev.stopPropagation();const[tk,id]=b.dataset.zefx.split('|');
  if(zEfMine(tk))zEfEnd(tk,e=>e.id===id);else xMsg('✖ Se termina un efecto sobre '+cmbName(tk),{ev:'ef',op:'end',tk,id});setTimeout(()=>{try{if(MAP.mini)openMini(MAP.mini.key,MAP.mini.id);else if(MAP.miniF)openMiniF(MAP.miniF)}catch(e){}},300)},true);
/* mensajes de los demás: me aplican o terminan un efecto */
{const _om=xOnMsg;xOnMsg=function(d){if(d&&d.ev==='ef'){try{if(d.op==='add'&&Array.isArray(d.tg))d.tg.forEach(tk=>zEfApply(tk,d.E));else if(d.op==='end'&&d.tk)zEfEnd(d.tk,e=>e.id===d.id);else if(d.op==='conc')zEfConcEnd(d.by,true)}catch(e){}return true}return _om.apply(this,arguments)}}
function zEfConcEnd(by,remote){const all=tokList().map(t=>tkey(t));all.forEach(tk=>{if(zEfGet(tk).some(e=>e.co&&e.by===by))zEfEnd(tk,e=>e.co&&e.by===by)});if(!remote)xMsg('🧠 '+by+' deja de concentrarse',{ev:'ef',op:'conc',by})}
/* vencimientos: cada 3 s reviso lo mío */
setInterval(()=>{try{if(!MAP.open&&!MAP.pos)return;tokList().forEach(t=>{const tk=tkey(t);if(!zEfMine(tk))return;const L=zEfGet(tk);if(L.some(zEfDone))zEfEnd(tk,zEfDone)})}catch(e){}},3000);
/* descanso largo: se terminan los efectos de mis personajes */
setTimeout(()=>{try{$('longRest').addEventListener('click',()=>{try{tokList().filter(t=>t.t==='c'&&t.key===MESA.uid).forEach(t=>zEfEnd(tkey(t),e=>e.dr!==0))}catch(e){}})}catch(e){}},900);
/* crear el efecto y mandarlo a los objetivos */
function zEfCast(s,L,casterTk,casterName,tgs,cm){const tks=(tgs&&tgs.length?tgs.map(g=>g.t==='c'?'c:'+g.key+':'+g.id:'f::'+g.id):[casterTk]).filter(Boolean);
  const sp=zEfSpec(s,L,0,cm);if(!sp)return null;if(sp.co){const had=tokList().some(t=>zEfGet(tkey(t)).some(e=>e.co&&e.by===casterName));if(had)zEfConcEnd(casterName)}
  const T=cmbT();const E=Object.assign({},sp,{id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),by:casterName,at:Date.now()});
  if(T){E.tn=cmbTN();E.cid=T.cid}else if(E.dr>0)E.t=Date.now()+Math.max(E.dr*6000,60000);delete E.r;
  const loc=tks.filter(zEfMine),rem=tks.filter(tk=>!zEfMine(tk));loc.forEach(tk=>zEfApply(tk,E));if(rem.length)xMsg('✨ '+E.n+' → '+rem.map(cmbName).join(', '),{ev:'ef',op:'add',tg:rem,E});return{E,tks}}
/* lanzar sin dados desde la mini hoja: ahora con efecto real */
zCastNoDice=async function(e,i){if(!zCtl(e))return toast('🔒 Solo su dueño lanza los hechizos de este personaje');const own=zSpOwn(e.char),x=(own.spells||[])[i],s=x&&spData(x);if(!s)return;const nm=String(s.n||'')+' '+String(s.e||'');
  if(/paso brumoso|misty step/i.test(nm))return zMisty(e,i);
  if(/encontrar familiar|find familiar/i.test(nm))return zFamiliar(e,i);
  const L=await msPickLvl(e,i);if(L==null)return;const self=/personal|self/i.test(String(s.r||''));const casterTk='c:'+e.key+':'+own.id;
  let gt=[];if(MESA.db&&!self){try{gt=await pickTargets('atk','🎯 ¿Sobre quién? (sin elegir a nadie, es sobre vos)')}catch(er){gt=[]}if(gt===null)return}
  if(L>0&&!spSpend(i,L,own))return;let cm=0;try{cm=withChar(normalize(Object.assign({},own)),()=>castMod())}catch(er){}
  const r1=zEfCast(s,L,casterTk,own.name||'Alguien',gt,cm);const E=r1&&r1.E;
  try{xMsg('✨ '+(own.name||'Alguien')+' lanza '+s.n+(L>0?' (nivel '+L+')':' (truco)')+(gt&&gt.length?' sobre '+gt.map(g=>g.n).join(', '):'')+(E?' · '+[+E.ac?'CA '+sg(+E.ac):'',E.acb?'CA base '+E.acb:'',+E.thp?E.thp+' PG temporales':'',E.co?'concentración':''].filter(Boolean).join(' · '):''),{spf:s.n,u:MESA.uid,c:own.name||'',g:gt&&gt.length?gt:[{t:'c',key:e.key,id:own.id,n:own.name||''}]})}catch(x3){}
  toast('✨ '+s.n+(L>0?' · nv '+L:''));save();setTimeout(()=>{try{openMini(MAP.mini?MAP.mini.key:e.key,own.id)}catch(x4){}},250)};
/* 💨 Paso brumoso: tocás el destino (hasta 30 pies que veas) */
function zMisty(e,i){const own=zSpOwn(e.char);const p=posOf(e.key,own.id);if(!p)return toast('Primero poné tu ficha en el mapa');if(slotLeft(2,own)<=0&&slotLeft(3,own)<=0&&slotLeft(4,own)<=0)return toast('No te quedan espacios de nivel 2 o más');
  const st=$('mapStage');const g=cmbGrid();const W=st.clientWidth,H=st.clientHeight;const cw=W/g.gw,ch=H/g.gh;const R=6;
  closeMini();const ring=document.createElement('div');ring.id='zMistyR';ring.style.cssText=`position:absolute;left:${p.x*W-(R+.5)*cw}px;top:${p.y*H-(R+.5)*ch}px;width:${(2*R+1)*cw}px;height:${(2*R+1)*ch}px;border-radius:50%;border:3px dashed #7fffe8;background:radial-gradient(circle,rgba(127,255,232,.18),rgba(127,255,232,.05));z-index:6;pointer-events:none;box-shadow:0 0 18px #7fffe8`;st.appendChild(ring);
  const bar=document.createElement('div');bar.id='zMistyB';bar.style.cssText='position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:9999;background:#123;color:#dff;border:1px solid #7fffe8;border-radius:12px;padding:8px 12px;font-weight:600;display:flex;gap:10px;align-items:center';bar.innerHTML='💨 Tocá adónde te teletransportás (hasta 30 pies) <button type="button" id="zMistyX">Cancelar</button>';document.body.appendChild(bar);
  const done=()=>{ring.remove();bar.remove();st.removeEventListener('pointerdown',pick,true)};$('zMistyX').onclick=done;
  const pick=async ev=>{ev.preventDefault();ev.stopPropagation();const q=stageXY(ev);const[i0,j0]=cmbCell(g,p.x,p.y),[i1,j1]=cmbCell(g,q.x,q.y);const ft=Math.round(Math.hypot(i1-i0,j1-j0)*5);
    if(ft>32){toast('🚫 Eso queda a '+ft+' pies: el máximo es 30');return}
    if(tokList().some(o=>!(o.t==='c'&&o.key===e.key&&o.id===own.id)&&!(o.t==='f'&&(o.f.lk||o.f.hd||o.f.li||o.f.hs))&&cmbCell(g,o.p.x,o.p.y).join()===i1+','+j1)){toast('🚫 Ese lugar está ocupado');return}
    done();const Ls=[2,3,4,5,6,7,8,9].filter(l=>slotLeft(l,own)>0);const L=Ls[0];if(!spSpend(i,L,own))return;
    const dest={x:(i1+.5)/g.gw,y:(j1+.5)/g.gh};try{sfxPlay('tele',null,[sfxTokXY(t=>t.t==='c'&&t.id===own.id)].filter(Boolean),false,false)}catch(er){}
    setTimeout(()=>{setPos(e.key,own.id,Object.assign({},posOf(e.key,own.id)||p,dest,{m:MAP.view}));try{xMsg('💨 '+(own.name||'Alguien')+' usa Paso brumoso y aparece a '+ft+' pies (espacio de nivel '+L+')',{spf:'Paso brumoso',u:MESA.uid,c:own.name||'',g:[{t:'c',key:e.key,id:own.id,n:own.name||''}]})}catch(er){}toast('💨 Paso brumoso: '+ft+' pies')},380)};
  st.addEventListener('pointerdown',pick,true)}
/* 🐱 Encontrar familiar: abre el invocador con los familiares y el conjuro ya elegido */
function zFamiliar(e,i){const own=zSpOwn(e.char);if(!VIEW&&S&&S.id!==own.id)toast('Abrí la hoja de '+own.name+' para invocar con sus espacios');try{rdSummon()}catch(er){return toast('No pude abrir el invocador')}
  setTimeout(()=>{try{const pp=$('zSmP');if(pp){pp.value='p0';pp.dispatchEvent(new Event('change'))}const fb=document.querySelector('[data-zf="fam"]');if(fb)fb.click()}catch(er){}},120)}
GD_N.unshift(['💙','Escudos, efectos activos y Paso brumoso','Los PG temporales ahora se ven como una barra azul debajo de la vida (en la ficha del mapa y en la mini hoja) y se gastan antes que la vida, también en los monstruos. Los hechizos sin dados aplican su efecto de verdad: Escudo (+5 CA por 1 ronda), Armadura de mago (CA 13 + DES), Escudo de la fe, Celeridad, Vida falsa y Armadura de Agathys (temporales), Bendición, Invisibilidad… Cada personaje y monstruo muestra sus ✨ Efectos activos con ícono, bono y tiempo que queda, y se borran solos al terminar (en combate cuentan las rondas). Los temporales no se suman: queda el más alto. Si lanzás otro hechizo de concentración, el anterior se corta. Paso brumoso: tocás adónde ir (hasta 30 pies, círculo celeste) y te teletransporta. Encontrar familiar abre el invocador con los familiares.']);

/* ================= 🎯 ETAPA 2: apuntado libre con geometría exacta ================= */
/* todo en pies: x = fracción·ancho_en_casillas·5 */
function zFt(){const g=cmbGrid();return{g,kx:g.gw*5,ky:g.gh*5}}
function zAimSpec(s){const a=xAreaFromSpell(s);if(!a)return null;const r=String(s.r||''),all=r+' '+(s.desc||[]).join(' ');
  const self=/^\s*(personal|self|uno mismo)/i.test(r);const m=r.match(/^\s*(\d+)\s*(pies|feet|ft)/i);const rng=self?0:m?+m[1]:/toque|touch/i.test(r)?5:120;
  const wm=all.match(/(\d+)\s*pies de ancho|(\d+)\s*feet wide/i);return{sh:a.sh,ft:a.ft,w:a.sh==='linea'?(wm?+(wm[1]||wm[2]):5):0,rng,so:self&&a.sh!=='esf'?1:0,sc:self&&a.sh==='esf'?1:0,sp:s.n}}
/* forma → polígono (o círculo) en pies */
function zGeo(A){const F=zFt();const ox=A.x*F.kx,oy=A.y*F.ky,L=+A.ft||5;
  if(A.sh==='esf')return{c:[ox,oy,L]};let ux,uy;if(A.sh==='cubo'&&!A.so){ux=Math.cos(+A.rot||0);uy=Math.sin(+A.rot||0)}else{const dl=Math.hypot(A.dx||0,A.dy||0)||1;ux=(A.dx||1)/dl;uy=(A.dy||0)/dl}
  const px=-uy,py=ux;const P=(a,b)=>[ox+ux*a+px*b,oy+uy*a+py*b];
  if(A.sh==='linea'){const w=(+A.w||5)/2;return{p:[P(0,w),P(L,w),P(L,-w),P(0,-w)]}}
  if(A.sh==='cono')return{p:[P(0,0),P(L,L/2),P(L,-L/2)]};
  const c0=A.so?L/2:0;return{p:[P(c0-L/2,-L/2),P(c0+L/2,-L/2),P(c0+L/2,L/2),P(c0-L/2,L/2)]}}
function zInPoly(x,y,p){let o=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)o=!o}return o}
function zSegD(x,y,a,b,c,d){const dx=c-a,dy=d-b,l=dx*dx+dy*dy;let t=l?((x-a)*dx+(y-b)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a-t*dx,y-b-t*dy)}
function zHit(G,x,y,r){if(G.c)return Math.hypot(x-G.c[0],y-G.c[1])<=G.c[2]+r;if(zInPoly(x,y,G.p))return true;for(let i=0,j=G.p.length-1;i<G.p.length;j=i++)if(zSegD(x,y,G.p[j][0],G.p[j][1],G.p[i][0],G.p[i][1])<r)return true;return false}
/* ¿una pared o puerta cerrada corta la línea entre dos puntos (fracciones)? */
function zBlocked(x1,y1,x2,y2){const As=cmbGrid().A;const a=x1*As,b=y1,c=x2*As,d=y2;try{return visWalls().filter(mvBlocks).some(w=>cmbSegX(a,b,c,d,[w[0]*As,w[1],w[2]*As,w[3]]))}catch(e){return false}}
function zTokR(t){const F=zFt();return Math.max(2,(+t.p.s||1/F.g.gw)*F.kx/2*.9)}
/* a quiénes agarra (cualquier parte de la ficha adentro, sin pared en el medio) */
xAreaToks=function(A){const G=zGeo(A);const F=zFt();const sx=A.x,sy=A.y;
  return tokList().filter(t=>{if(t.t==='f'&&(t.f.hs||t.f.li||t.f.lk))return false;if(!mapBoss()&&t.t==='f'&&t.f.hd&&!t.f.hd.rv)return false;if(A.self&&xTk(t)===A.self)return false;
    if(A.m&&(t.p.m||'main')!==A.m)return false;if(!zHit(G,t.p.x*F.kx,t.p.y*F.ky,zTokR(t)))return false;return!zBlocked(sx,sy,t.p.x,t.p.y)})};
/* dibujo exacto (sin deformar a casillas) */
{const _xd=xDraw;xDraw=function(){const keep=XS.areas;XS.areas={};try{_xd()}finally{XS.areas=keep}
  const cv=$('xCv');if(!cv)return;const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;if(!MAP.open||!W||!H)return;const view=MAP.view||'main';const now=Date.now();
  const areas=Object.entries(XS.areas).filter(([k,A])=>A&&(A.m||view)===view&&(A.pv||now-(+A.at||0)<180e3));if(!areas.length)return;
  const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));if(cv.hidden||cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.getContext('2d').clearRect(0,0,cv.width,cv.height)}cv.hidden=false;
  const cx=cv.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);const F=zFt();const fx=W/F.kx,fy=H/F.ky;
  areas.forEach(([k,A])=>{const mine=k==='_me'||!!A.mine;const bad=A.pv&&A.bad;const col=bad?'235,70,70':A.au?(mine?'185,110,255':'150,125,235'):mine?'255,120,60':'120,170,255';
    if(A.pv&&A.rng>0&&A.cx!=null){cx.save();cx.setLineDash([3,5]);cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(A.cx*W,A.cy*H,A.rng*fx,A.rng*fy,0,0,7);cx.stroke();cx.restore();
      cx.strokeStyle=`rgba(${col},.7)`;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(A.cx*W,A.cy*H);cx.lineTo(A.x*W,A.y*H);cx.stroke()}
    const G=zGeo(A);cx.beginPath();if(G.c)cx.ellipse(G.c[0]*fx,G.c[1]*fy,G.c[2]*fx,G.c[2]*fy,0,0,7);else G.p.forEach((q,i)=>i?cx.lineTo(q[0]*fx,q[1]*fy):cx.moveTo(q[0]*fx,q[1]*fy));cx.closePath();
    cx.fillStyle=`rgba(${col},${A.au?.18:.28})`;cx.fill();cx.strokeStyle=`rgba(${col},.95)`;cx.lineWidth=2;cx.setLineDash(A.pv?[]:[6,4]);cx.stroke();cx.setLineDash([]);
    (A.hit||[]).forEach(tk=>{const t=tokList().find(q=>xTk(q)===tk);if(!t)return;const r=zTokR(t);cx.strokeStyle='rgba(255,230,90,.95)';cx.lineWidth=3;cx.beginPath();cx.ellipse(t.p.x*W,t.p.y*H,(r+1.5)*fx,(r+1.5)*fy,0,0,7);cx.stroke()});
    const ox=A.x*W,oy=A.y*H;cx.font='600 12px system-ui';cx.fillStyle='#fff';cx.strokeStyle='rgba(0,0,0,.75)';cx.lineWidth=3;
    const lab=(A.sp||XSH[A.sh][1])+' '+A.ft+'′'+(A.sh==='linea'?'×'+(+A.w||5)+'′':'')+(A.pv&&A.dist!=null?' · a '+A.dist+'/'+A.rng+'′':'')+(A.pv?' · agarra '+(A.hit||[]).length:'')+(mine?'':' · '+(A.n||''));cx.strokeText(lab,ox+8,oy-8);cx.fillText(lab,ox+8,oy-8)})}}
/* el apuntador: mover libre, ver, confirmar */
function zAim(spec,srcTk){return new Promise(res=>{const st=$('mapStage');if(!st||!MAP.open){res(null);return}const F=zFt();
  const src=srcTk?tokList().find(q=>xTk(q)===srcTk):null;if((spec.so||spec.sc)&&!src){toast('Elegí primero tu ficha en el mapa (el área sale de ella)');res(null);return}
  const A=Object.assign({sh:spec.sh,ft:spec.ft,w:spec.w||5,sp:spec.sp||'',so:spec.so||0,rng:spec.rng||0,by:MESA.uid,n:myName(),at:Date.now(),dx:1,dy:0,rot:0,pv:1,m:MAP.view||'main'},
    src?{cx:src.p.x,cy:src.p.y}:{});if(spec.so||spec.sc){A.x=src.p.x;A.y=src.p.y;A.self=srcTk}else{A.x=src?src.p.x+(2/F.g.gw):.5;A.y=src?src.p.y:.5}
  const pad=document.createElement('div');pad.id='zAimPad';pad.style.cssText='position:absolute;inset:0;z-index:40;touch-action:none;cursor:crosshair';st.appendChild(pad);
  const bar=document.createElement('div');bar.id='zAreaBar';const how=A.so?'Mové el dedo o el mouse: apunta hacia donde vayas':A.sh==='esf'&&spec.sc?'El área está centrada en vos':'Tocá o arrastrá donde va el centro';
  bar.innerHTML=`<div><b>🎯 ${esc(A.sp||XSH[A.sh][1])}</b> · ${A.ft} pies${A.sh==='linea'?' × '+A.w:''}${A.rng?' · alcance '+A.rng:''}<small id="zAimH">${how}</small></div>${A.sh==='cubo'&&!A.so?'<button type="button" data-z="rot">⟳ Girar</button>':''}<button type="button" class="go" data-z="ok">✅ Lanzar</button><button type="button" data-z="man">📋 A mano</button><button type="button" data-z="no">✖</button>`;document.body.appendChild(bar);
  const upd=()=>{A.hit=xAreaToks(A).map(xTk);let bad='';if(A.cx!=null&&!A.so&&!spec.sc){const d=Math.hypot((A.x-A.cx)*F.kx,(A.y-A.cy)*F.ky);A.dist=Math.round(d/5)*5;
      if(A.rng&&d>A.rng+2.5)bad='🚫 Fuera de alcance ('+A.dist+' de '+A.rng+' pies)';else if(zBlocked(A.cx,A.cy,A.x,A.y))bad='🧱 No ves ese punto: hay una pared en el medio'}
    A.bad=!!bad;XS.areas._me=A;xDraw();const h=$('zAimH');if(h)h.textContent=bad||('Agarra a '+A.hit.length+(A.hit.length?': '+A.hit.map(cmbName).join(', '):'')+' · ajustá y tocá ✅');
    const ok=bar.querySelector('[data-z=ok]');if(ok){ok.disabled=!!bad;ok.textContent='✅ Lanzar ('+A.hit.length+')'}};
  const mv=e=>{const p=stageXY(e);if(A.so){const dx=(p.x-A.x)*F.g.gw,dy=(p.y-A.y)*F.g.gh;if(Math.hypot(dx,dy)>.15){A.dx=dx;A.dy=dy}}else if(!spec.sc){A.x=p.x;A.y=p.y}upd()};
  let down=false;pad.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();down=true;try{pad.setPointerCapture(e.pointerId)}catch(x){}mv(e)});
  pad.addEventListener('pointermove',e=>{if(down||e.pointerType==='mouse')mv(e)});pad.addEventListener('pointerup',()=>{down=false});pad.addEventListener('click',e=>e.stopPropagation());
  const end=v=>{pad.remove();bar.remove();if(v===undefined){delete XS.areas._me}xDraw();res(v)};
  bar.querySelector('[data-z=no]').onclick=()=>end(false);bar.querySelector('[data-z=man]').onclick=()=>end(null);
  const rb=bar.querySelector('[data-z=rot]');if(rb)rb.onclick=()=>{A.rot=(+A.rot||0)+Math.PI/12;upd()};
  bar.querySelector('[data-z=ok]').onclick=()=>{if(A.bad)return;const toks=xAreaToks(A);const B=Object.assign({},A);delete B.pv;delete B.bad;delete B.hit;B.at=Date.now();XS.areas._me=B;
    try{xMsg('📐 '+(B.sp||XSH[B.sh][1])+' de '+B.ft+' pies'+(toks.length?': '+toks.map(t=>t.t==='f'?t.f.name:t.c.name).join(', '):''),{ev:'area',A:B})}catch(x){}pad.remove();bar.remove();xDraw();res(toks)};
  upd()})}
/* los conjuros de área de la mini hoja ahora usan el apuntador */
zPlace=function(s,A0,tk){const sp=zAimSpec(s)||Object.assign({sp:s.n,rng:0,w:5},A0);return zAim(sp,tk)};
/* 📐 Plantilla de área del menú: mismo apuntador, desde la ficha elegida (sirve para monstruos del master) */
xAreaStart=async function(){if(!MAP.open){toast('Abrí el mapa primero');return}const ops=xMySpellsWithArea();
  const v=await cmbForm('📐 Plantilla de área',`${ops.length?`<label>Desde un conjuro<select name="sp"><option value="">— elegir —</option>${ops.map((o,i)=>`<option value="${i}">${esc(o.s.n)} (${XSH[o.a.sh][1].toLowerCase()} ${o.a.ft} pies)</option>`).join('')}</select></label>`:''}
    <label>Forma<select name="sh">${Object.entries(XSH).map(([k,v])=>`<option value="${k}">${v[0]} ${v[1]}</option>`).join('')}</select></label>
    <div class="kgF3"><label>Tamaño (pies)<input name="ft" type="number" min="5" max="300" step="5" value="20"></label><label>Ancho de línea<input name="w" type="number" min="5" max="60" step="5" value="5"></label><label>Alcance (0 = sale de la ficha)<input name="rng" type="number" min="0" max="1000" step="5" value="0"></label></div>
    <p class="muted" style="font-size:.85em;margin:4px 0">Cono, línea y cubo con alcance 0 salen de la ficha elegida hacia donde apuntes. Con alcance, ponés el centro donde quieras dentro de esa distancia.</p>`,'Apuntar en el mapa',f=>{const s=f.querySelector('[name=sp]');if(s&&s.value!==''&&s._v!==s.value){s._v=s.value;const o=ops[+s.value];const z=zAimSpec(o.s)||{};f.querySelector('[name=sh]').value=o.a.sh;f.querySelector('[name=ft]').value=o.a.ft;f.querySelector('[name=w]').value=z.w||5;f.querySelector('[name=rng]').value=z.rng||0}});
  if(!v)return;const sp=v.sp!==''&&v.sp!=null?ops[+v.sp]:null;const t=curSelTok();const src=t&&(t.mine||mapBoss())?xTk(t):null;
  const rng=Math.max(0,+v.rng||0);const spec={sh:v.sh,ft:Math.max(5,Math.min(300,+v.ft||20)),w:Math.max(5,+v.w||5),rng,so:!rng&&v.sh!=='esf'&&src?1:0,sc:!rng&&v.sh==='esf'&&src?1:0,sp:sp?sp.s.n:''};
  if(spec.so&&!src)return toast('Elegí primero la ficha de donde sale');const toks=await zAim(spec,src);if(toks===false||toks===null){if(toks===false)xAreaClear();return}
  xAreaMenu(XS.areas._me,toks,{sh:spec.sh,ft:spec.ft,sp:spec.sp,sv:sp?sp.s.sv:'',ds:sp?sp.s:null})};
GD_N.unshift(['🎯','Apuntado libre de hechizos','Al lanzar un hechizo de área (Bola de fuego, Relámpago, Ola atronadora, Manos ardientes…) aparece el apuntador: movés el dedo o el mouse y el área se mueve libre, en cualquier ángulo, sin pegarse a las casillas. Las líneas salen como un láser con su largo y ancho exactos, los conos y cubos salen de tu ficha hacia donde apuntes, y las esferas las ponés donde quieras dentro del alcance del hechizo (se ve el círculo de alcance; si te pasás o hay una pared en el medio, se pone rojo y no deja lanzar). Las fichas alcanzadas se marcan con un anillo amarillo: cuenta si cualquier parte de la ficha queda adentro, y las paredes cubren. Tocá ✅ Lanzar para confirmar. El master puede usar 📐 Plantilla de área desde un monstruo con las mismas reglas.']);
/* área que no agarra a nadie: "No pasó nada" en el centro */
{const _za=zAim;zAim=function(spec,src){return _za.apply(this,arguments).then(t=>{try{if(Array.isArray(t)&&!t.length){const A=XS.areas._me;const st=$('mapStage');if(A&&st){const p={x:A.x*st.clientWidth,y:A.y*st.clientHeight,r:18};wfxBanner(p,'No pasó nada…','#c9d1d9',0);wfxStart()}}}catch(e){}return t})}}
GD_N.unshift(['💥','Números y carteles de combate','Los números de daño y curación que saltan sobre las fichas ahora son más grandes y con efecto de golpe. Además aparecen carteles: ¡CRÍTICO! cuando sale un crítico, ¡FALLÓ! cuando un ataque no pega, y “No pasó nada…” cuando un área no agarra a nadie.']);

/* ================= 👥 ETAPA 4: mover varios personajes a la vez ================= */
MAP.msel=new Set();MAP.gmode=false;
function zGTok(k){return tokList().find(t=>tkey(t)===k)}
function zGBar(){let b=$('zGrpBar');const n=MAP.msel.size;if(!MAP.gmode&&n<2){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='zGrpBar';b.className='zAreaBarL';document.body.appendChild(b)}
  b.style.cssText='position:fixed;right:8px;top:58px;z-index:9998;background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:12px;padding:4px 6px;display:flex;flex-wrap:nowrap;gap:6px;align-items:center;font-weight:600;font-size:.85em;box-shadow:0 4px 18px #0006';
  b.title=MAP.gmode?'Tocá fichas para sumarlas o sacarlas':'Arrastrá una y se mueven todas';b.innerHTML=`<span style="white-space:nowrap">👥 ${n}${MAP.gmode?' · tocá fichas':' · arrastrá una'}</span><button type="button" data-g="mode" style="padding:3px 8px">${MAP.gmode?'✅ Listo':'➕'}</button><button type="button" data-g="x" style="padding:3px 8px">✖</button>`;
  b.querySelector('[data-g=mode]').onclick=()=>{MAP.gmode=!MAP.gmode;zGBar()};b.querySelector('[data-g=x]').onclick=()=>{MAP.msel.clear();MAP.gmode=false;zGBar();zGMark()}}
function zGMark(){document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;el.classList.toggle('msel',!!(t&&MAP.msel.has(tkey(t))))})}
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{zGMark()}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='.tok.msel .tim{outline:3px solid #ffd54a;outline-offset:3px;box-shadow:0 0 12px #ffd54a}';document.head.appendChild(st)}
/* botón en la barra de la ficha elegida */
{const _rs=renderSel;renderSel=function(){const r=_rs.apply(this,arguments);try{const box=$('mapSel');const t=curSelTok();if(box&&!box.hidden&&t&&t.mv&&!box.querySelector('[data-zg]')){const b=document.createElement('button');b.dataset.zg='1';b.textContent='👥 Grupo';b.title='Mover en grupo';
  b.onclick=ev=>{ev.stopPropagation();MAP.msel.add(tkey(t));MAP.gmode=true;zGBar();zGMark();toast('👥 Tocá las otras fichas que van con '+(t.t==='f'?t.f.name:t.c.name))};box.appendChild(b)}}catch(e){}return r}}
/* sumar/sacar: modo grupo o Shift/Ctrl + clic */
document.addEventListener('pointerdown',ev=>{const el=ev.target.closest&&ev.target.closest('#mapTokens .tok');if(!el||!el._t)return;const t=el._t,k=tkey(t);
  if(!(MAP.gmode||ev.shiftKey||ev.ctrlKey||ev.metaKey))return;if(MAP.msel.has(k)&&!MAP.gmode)return;
  ev.stopPropagation();ev.preventDefault();if(!t.mv){toast('🔒 Esa ficha no la podés mover');return}
  if(MAP.msel.has(k))MAP.msel.delete(k);else{const c=curSelTok();if(c&&c.mv&&!MAP.msel.size)MAP.msel.add(tkey(c));MAP.msel.add(k)}zGBar();zGMark()},true);
/* mientras arrastrás una del grupo, las demás la siguen */
function zGOthers(){const d=MAP.drag;if(!d||!d.el||!d.el._t)return null;const k=tkey(d.el._t);if(MAP.msel.size<2||!MAP.msel.has(k)||MAP.gmode)return null;return{d,k,o:[...MAP.msel].filter(x=>x!==k).map(zGTok).filter(t=>t&&t.mv)}}
document.addEventListener('pointermove',()=>{const G=zGOthers();if(!G||!G.d.moved||!G.d.p)return;const t0=G.d.el._t;const dx=G.d.p.x-t0.p.x,dy=G.d.p.y-t0.p.y;
  G.o.forEach(t=>{const el=$('mapTokens').querySelector(`[data-tk="${CSS.escape(tkey(t))}"]`);if(el){el.style.left=(Math.max(0,Math.min(1,t.p.x+dx))*100)+'%';el.style.top=(Math.max(0,Math.min(1,t.p.y+dy))*100)+'%'}})});
document.addEventListener('pointerup',ev=>{const G=zGOthers();if(!G||!G.d.moved||!G.d.p)return;
  if(cmbHere()&&!mapBoss()){toast('⚔️ En combate cada uno se mueve en su turno');setTimeout(renderTokens,50);return}
  const t0=G.d.el._t;const from={x:t0.p.x,y:t0.p.y},to={x:G.d.p.x,y:G.d.p.y};const dx=to.x-from.x,dy=to.y-from.y;
  setTimeout(()=>{const L=zGTok(G.k);if(!L||Math.hypot(L.p.x-to.x,L.p.y-to.y)>1e-3){renderTokens();return}let bad=[];const g=cmbGrid();const taken=new Set([cmbCell(g,to.x,to.y).join()]);
    G.o.forEach(t=>{let q={x:Math.max(0,Math.min(1,t.p.x+dx)),y:Math.max(0,Math.min(1,t.p.y+dy))};let ok=true;try{ok=cmbPathOk(t.p,q)}catch(e){}
      const c=cmbCell(g,q.x,q.y).join();if(ok&&taken.has(c))ok=false;if(!ok){bad.push(t.t==='f'?t.f.name:t.c.name);return}taken.add(c);
      if(t.t==='c')setPos(t.key,t.id,Object.assign({},t.p,q,{m:MAP.view}));else setFicha(t.id,q)});
    renderTokens();if(bad.length)toast('🧱 No pudieron pasar: '+bad.join(', '));else toast('👥 Se movió el grupo ('+(G.o.length+1)+')')},60)},true);
GD_N.unshift(['👥','Mover en grupo','Elegí una ficha y tocá 👥 Mover en grupo: después tocá las otras que van con ella (se marcan en dorado) y tocá ✅ Listo. Ahora arrastrás cualquiera del grupo y se mueven todas, manteniendo la formación. Cada una respeta las paredes y no se encima con otra: la que no puede pasar se queda y te avisa. En PC también sirve Shift + clic. En combate, cada uno se mueve en su turno (el master sí puede mover grupos). ✖ Soltar deshace el grupo.']);

/* ================= 🧊 ETAPA 5: vista 3D isométrica (prototipo, Three.js) ================= */
const Z3={on:false,T:null,toks:{},fx:[],az:Math.PI/4,el:Math.atan(1/Math.SQRT2),zoom:1,cx:0,cz:0,wk:'',gk:'',sel:null,reach:null,rk:''};
function z3Load(){if(window.THREE)return Promise.resolve();return new Promise((ok,ko)=>{const s=document.createElement('script');s.src='three.min.js?v=196';s.onload=ok;s.onerror=()=>ko(new Error('No se pudo cargar el motor 3D'));document.head.appendChild(s)})}
function z3Dim(){const g=cmbGrid();return{gw:g.gw,gh:g.gh}}
function z3W(x,y){const d=z3Dim();return[x*d.gw-d.gw/2,y*d.gh-d.gh/2]}
async function z3Open(){if(!MAP.open)return toast('Abrí el mapa primero');try{await z3Load()}catch(e){return toast('🧊 '+e.message+'. Revisá la conexión.')}
  const T=THREE;let box=$('z3d');if(box)box.remove();box=document.createElement('div');box.id='z3d';
  box.innerHTML=`<canvas id="z3cv"></canvas><div class="z3bar"><button data-z3="l" title="Girar">⟲</button><button data-z3="r" title="Girar">⟳</button><button data-z3="o" title="Alejar">➖</button><button data-z3="i" title="Acercar">➕</button><button data-z3="c" title="Centrar en mi ficha">🎯</button><button data-z3="s" title="Cómo se ven las paredes">🎨</button><button data-z3="cal" title="Calendario y hora">📅</button><button data-z3="x" class="go">🗺️ 2D</button></div><div id="z3info" hidden></div><div class="z3help">Arrastrá para mover la cámara · rueda o pellizco para zoom · tocá una ficha y después el piso para moverla</div>`;
  const sc0=$('mapScroll');(sc0&&sc0.parentNode||document.body).appendChild(box);z3Place();try{localStorage.setItem('z3on','1')}catch(e){}const cv=$('z3cv');let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){box.remove();return toast('🧊 Este dispositivo no soporta 3D (WebGL)')}
  R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputColorSpace=T.SRGBColorSpace;
  const S3=new T.Scene();R.toneMapping=4;R.toneMappingExposure=1.08;const cam=new T.OrthographicCamera(-10,10,10,-10,-500,500);
  S3.add(new T.HemisphereLight(0xcfe0ff,0x2a2018,1.0));const fill=new T.DirectionalLight(0x8fb4ff,.35);fill.position.set(30,25,-30);S3.add(fill);const sun=new T.DirectionalLight(0xffe2b8,1.9);sun.shadow.radius=4;sun.shadow.bias=-.0005;sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);S3.add(sun);S3.add(sun.target);
  const root=new T.Group();S3.add(root);const tokG=new T.Group();S3.add(tokG);const fxG=new T.Group();S3.add(fxG);const wallG=new T.Group();root.add(wallG);const reachG=new T.Group();S3.add(reachG);
  Z3.T={R,S3,cam,sun,root,tokG,fxG,wallG,reachG,ground:null,box};Z3.on=true;Z3.toks={};Z3.wk='';Z3.gk='';Z3.rk='';
  const me=tokList().find(t=>t.t==='c'&&t.key===MESA.uid&&t.p);const d=z3Dim();if(me){const w=z3W(me.p.x,me.p.y);Z3.cx=w[0];Z3.cz=w[1]}else{Z3.cx=0;Z3.cz=0}Z3.zoom=Math.max(.6,Math.min(3,22/Math.max(d.gw,d.gh)*1.6));
  try{$('toast').style.zIndex='99999'}catch(e){}try{if(window.innerWidth<700&&!$('mapView').classList.contains('kSideOff')){kSideSet(true,false);Z3.sideAuto=true}}catch(e){}if(window.innerWidth<700)Z3.zoom*=1.7;z3Events();z3Sync(true);z3Size();z3Loop();setTimeout(()=>{const h=document.querySelector('#z3d .z3help');if(h)h.classList.add('off')},7000)}
function z3Close(user){if(user)try{localStorage.setItem('z3on','0')}catch(e){}Z3.on=false;try{if(Z3.sideAuto&&user){kSideSet(false,false)}Z3.sideAuto=false}catch(e){}try{$('toast').style.zIndex=''}catch(e){}const b=$('z3d');if(b)b.remove();if(Z3.T){try{Z3.T.R.dispose()}catch(e){}}Z3.T=null}
function z3Place(){const b=$('z3d'),sc=$('mapScroll');if(!b||!sc)return;b.style.left=sc.offsetLeft+'px';b.style.top=sc.offsetTop+'px';b.style.width=sc.clientWidth+'px';b.style.height=sc.clientHeight+'px'}
function z3Size(){if(!Z3.T)return;z3Place();const cv=$('z3cv'),bx=$('z3d');const W=Math.max(50,bx.clientWidth),H=Math.max(50,bx.clientHeight);Z3.T.R.setSize(W,H,false);cv.style.width=W+'px';cv.style.height=H+'px';Z3.asp=W/H}
function z3Cam(){const{cam,sun}=Z3.T;const d=z3Dim();const span=Math.max(d.gw,d.gh)*.75/Z3.zoom;cam.left=-span*Z3.asp;cam.right=span*Z3.asp;cam.top=span;cam.bottom=-span;cam.updateProjectionMatrix();
  const r=60;cam.position.set(Z3.cx+r*Math.cos(Z3.el)*Math.sin(Z3.az),r*Math.sin(Z3.el),Z3.cz+r*Math.cos(Z3.el)*Math.cos(Z3.az));cam.lookAt(Z3.cx,0,Z3.cz);
  const m=Math.max(d.gw,d.gh);sun.position.set(-m*.4,m*.9,m*.3);sun.target.position.set(0,0,0);const sc=sun.shadow.camera;sc.left=-m*.8;sc.right=m*.8;sc.top=m*.8;sc.bottom=-m*.8;sc.near=.1;sc.far=m*3;sc.updateProjectionMatrix()}
/* piso: la imagen del mapa + la niebla que ve este jugador */
function z3Ground(){const T=THREE,Q=Z3.T;const d=z3Dim();const img=$('mapImg');const k=[MAP.view,d.gw,d.gh,img&&img.src&&img.src.length,img&&img.naturalWidth].join('|');
  if(!(Q.ground&&Z3.gk===k)){
  const c=document.createElement('canvas');const nw=img&&img.naturalWidth||1024,nh=img&&img.naturalHeight||Math.round(1024*d.gh/d.gw);const sc=Math.min(1,2048/Math.max(nw,nh));c.width=Math.round(nw*sc);c.height=Math.round(nh*sc);const x=c.getContext('2d');
  x.fillStyle='#4a4536';x.fillRect(0,0,c.width,c.height);try{if(img&&img.naturalWidth)x.drawImage(img,0,0,c.width,c.height)}catch(e){}
  /* las paredes se pintan con la imagen sin la cuadrícula (si no, se ven rayas cruzadas) */
  try{const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;c2.getContext('2d').drawImage(c,0,0);if(Q.skinTex)Q.skinTex.dispose();Q.skinTex=new T.CanvasTexture(c2);Q.skinTex.colorSpace=T.SRGBColorSpace;Q.skinTex.anisotropy=4}catch(e){}
  x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1;x.beginPath();for(let i=0;i<=d.gw;i++){x.moveTo(i*c.width/d.gw,0);x.lineTo(i*c.width/d.gw,c.height)}for(let j=0;j<=d.gh;j++){x.moveTo(0,j*c.height/d.gh);x.lineTo(c.width,j*c.height/d.gh)}x.stroke();
  let tex;try{tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4}catch(e){return}
  if(!Q.ground){Q.ground=new T.Mesh(new T.PlaneGeometry(d.gw,d.gh),new T.MeshLambertMaterial({map:tex}));Q.ground.rotation.x=-Math.PI/2;Q.ground.receiveShadow=true;Q.root.add(Q.ground);
    const base=new T.Mesh(new T.BoxGeometry(d.gw+.4,.6,d.gh+.4),new T.MeshLambertMaterial({color:0x2a2219}));base.position.y=-.31;Q.root.add(base);Q.base=base}
  else{if(Q.ground.material.map)Q.ground.material.map.dispose();Q.ground.material.map=tex;Q.ground.material.needsUpdate=true;if(Z3.gk.split('|')[1]!==String(d.gw)||Z3.gk.split('|')[2]!==String(d.gh)){Q.ground.geometry.dispose();Q.ground.geometry=new T.PlaneGeometry(d.gw,d.gh);Q.base.geometry=new T.BoxGeometry(d.gw+.4,.6,d.gh+.4)}}
  Z3.gk=k;if(Q.skinMat){Q.skinMat.map=Q.skinTex||tex;Q.skinMat.needsUpdate=true}}
  try{z3FogLayers()}catch(e){console.warn('niebla 3D',e)}}
function z3Fogged(x,y){const D=Z3.fmD;if(!D)return false;const W=Z3.fmW,H=Z3.fmH;const i=Math.min(W-1,Math.max(0,Math.floor(x*W))),j=Math.min(H-1,Math.max(0,Math.floor(y*H)));return D[(j*W+i)*4]>200}
function z3WallFog(w){if(!Z3.fmD)return false;for(let i=0;i<=6;i++){const f=i/6;if(!z3Fogged(w[0]+(w[2]-w[0])*f,w[1]+(w[3]-w[1])*f))return false}return true}
/* paredes, puertas, ventanas, rocas y árboles con volumen */
const Z3M={};function z3Mat(k,o){if(!Z3M[k])Z3M[k]=new THREE.MeshStandardMaterial(o);return Z3M[k]}
function z3Walls(){const T=THREE,Q=Z3.T;const W=visWalls();const WT=zWallT(),WH=zWallH();const k=JSON.stringify(W)+'|'+MAP.view+'|'+(Z3.fogH||0)+'|'+z3Skin()+'|'+Z3.gk+'|'+WT+'|'+WH+'|'+((visMeta()||{}).wtex||'').length;if(k===Z3.wk)return;Z3.wk=k;
  Q.wallG.children.slice().forEach(m=>{Q.wallG.remove(m);if(m.geometry)m.geometry.dispose()});
  const stone=z3Mat('w',{color:0x8a8172,roughness:.9}),cap=z3Mat('wc',{color:0x6b6255,roughness:.95}),wood=z3Mat('d',{color:0x7a4a22,roughness:.7}),dOpen=z3Mat('do',{color:0x5e3a1a,roughness:.7}),glass=z3Mat('g',{color:0x9fd8ff,transparent:true,opacity:.35,roughness:.1}),rock=z3Mat('r',{color:0x6f6a63,roughness:1}),leaf=z3Mat('a',{color:0x3f7d3a,roughness:.9}),trunk=z3Mat('t',{color:0x5a3d22,roughness:1});
  const wm=zWallMat();const skin=m=>(m===stone||m===cap)?wm:m;const noCap=true;
  const add=(geo,mat,x,y,z,ry)=>{const m=new T.Mesh(geo,skin(mat));m.position.set(x,y,z);if(ry)m.rotation.y=ry;m.castShadow=true;m.receiveShadow=true;Q.wallG.add(m);if(m.material===wm)zBoxUV(geo);return m};
  W.forEach(w=>{if(w[8]&&zBldHasSides(w[8]))return;const[a,b]=z3W(w[0],w[1]),[c,e]=z3W(w[2],w[3]);const L=Math.hypot(c-a,e-b);if(L<.05)return;if(!mapBoss()&&z3WallFog(w))return;const mx=(a+c)/2,mz=(b+e)/2,ry=-Math.atan2(e-b,c-a),ty=w[4];
    if(ty==='w'){add(new T.BoxGeometry(L+WT,WH,WT),stone,mx,WH/2,mz,ry);if(!noCap)add(new T.BoxGeometry(L+WT*1.3,.1,WT*1.35),cap,mx,WH+.04,mz,ry)}
    else if(ty==='v'){const a1=WH*.36,a2=WH*.8;add(new T.BoxGeometry(L+WT,a1,WT),stone,mx,a1/2,mz,ry);add(new T.BoxGeometry(L+WT,WH-a2,WT),stone,mx,(a2+WH)/2,mz,ry);add(new T.BoxGeometry(L,a2-a1,.05),glass,mx,(a1+a2)/2,mz,ry)}
    else if(ty==='d'){const DH=Math.min(1.5,WH*.86);if(WH-DH>.05)add(new T.BoxGeometry(L+WT,WH-DH,WT),stone,mx,(DH+WH)/2,mz,ry);if(w[5]){const g=new T.Group();g.position.set(a,0,b);g.rotation.y=ry-1.3;const p=new T.Mesh(new T.BoxGeometry(L,DH-.04,.08),dOpen);p.position.set(L/2,(DH-.04)/2,0);p.castShadow=true;g.add(p);Q.wallG.add(g)}else add(new T.BoxGeometry(L,DH,.1),wood,mx,DH/2,mz,ry)}
    else if(ty==='r'){const n=Math.max(1,Math.round(L/.8));for(let i=0;i<n;i++){const f=(i+.5)/n,s=.5+((i*37)%10)/22;const m=add(new T.BoxGeometry(s*1.1,s*.9,s),rock,a+(c-a)*f,s*.42,b+(e-b)*f,i*.7);m.rotation.x=.15*(i%3)}}
    else if(ty==='a'){const n=Math.max(1,Math.round(L/1.1));for(let i=0;i<n;i++){const f=(i+.5)/n,s=.8+((i*53)%10)/25;const x=a+(c-a)*f,z=b+(e-b)*f;add(new T.CylinderGeometry(.09*s,.13*s,.9*s,6),trunk,x,.45*s,z);add(new T.ConeGeometry(.6*s,1.5*s,7),leaf,x,1.5*s,z);add(new T.ConeGeometry(.45*s,1.1*s,7),leaf,x,2.1*s,z)}}
    else add(new T.BoxGeometry(L+WT,1.2,WT),stone,mx,.6,mz,ry)})}
/* fichas: figura de cartón parada sobre una base con anillo y vida */
function z3TokTex(t){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const draw=()=>{const tx=Z3.toks[tkey(t)];if(tx&&tx.mat){tx.mat.map.needsUpdate=true}};
  x.beginPath();x.arc(128,128,118,0,7);x.fillStyle=t.t==='f'?'#3a1d1d':'#1d2a3a';x.fill();x.lineWidth=10;x.strokeStyle=t.t==='f'?'#c0392b':'#4aa3ff';x.stroke();
  const src=t.t==='f'?(okImg(t.f.img)?t.f.img:''):(okImg(t.c.portrait)?t.c.portrait:'');
  if(src){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{x.save();x.beginPath();x.arc(128,128,110,0,7);x.clip();x.drawImage(im,18,18,220,220);x.restore();draw()};im.src=src}
  else{let em=t.t==='f'?(t.f.em||'👹'):'🛡️';try{if(t.t==='c'){const th=themeFor(t.c).th;if(th&&th.icon)em=th.icon}}catch(e){}x.font='140px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText(em,128,138)}
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex}
function z3Label(txt,hp,mx,th){const c=document.createElement('canvas');c.width=256;c.height=72;const x=c.getContext('2d');x.font='600 23px system-ui,Segoe UI,sans-serif';x.textAlign='center';x.lineJoin='round';x.lineWidth=5;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(txt,128,27);x.fillStyle='#f4f6fb';x.fillText(txt,128,27);
  if(mx>0){const p=Math.max(0,Math.min(1,hp/mx));const rr=(X,Y,W,H,c)=>{x.fillStyle=c;x.beginPath();x.roundRect?x.roundRect(X,Y,W,H,H/2):x.rect(X,Y,W,H);x.fill()};rr(58,40,140,10,'rgba(0,0,0,.65)');if(p>0)rr(60,42,136*p,6,p>.5?'#3fb950':p>.25?'#e3b341':'#e5534b');if(th>0)rr(58,53,Math.min(140,140*th/mx),6,'#4aa8ff')}
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex}
function z3Toks(){const T=THREE,Q=Z3.T;const view=MAP.view||'main';const seen=new Set();const d=z3Dim();
  tokList().forEach(t=>{if(!t.p||(t.p.m||'main')!==view)return;if(t.t==='f'&&(t.f.li))return;if(!mapBoss()&&t.t==='f'&&((t.f.hd&&!t.f.hd.rv)||(VIS.hid&&VIS.hid.has(t.id))))return;if(!mapBoss()&&z3Fogged(t.p.x,t.p.y)&&!(t.t==='c'&&t.key===MESA.uid))return;
    const k=tkey(t);seen.add(k);let o=Z3.toks[k];const sz=Math.max(.3,(+t.p.s||1/d.gw)*d.gw);const name=t.t==='f'?(t.f.name||''):(t.c.name||'');const hp=t.t==='f'?+t.f.hp||0:+t.c.hpCur||0,mx=t.t==='f'?(kHpV()==='none'?0:+t.f.hpMax||0):+t.c.hpMax||0,th=t.t==='f'?+t.f.thp||0:+t.c.hpTmp||0;
    const m3=z3M3(t);const img=(t.t==='f'?(t.f.img||t.f.em):(t.c.portrait||''))+'|'+(m3?m3.id+m3.at+'|'+(m3.br||1):'');const lk=[name,hp,mx,th].join('|');
    if(!o||o.img!==img||o.sz!==sz){if(o){Q.tokG.remove(o.g)}const g=new T.Group();
      const ped={userData:{}};
      const ring=new T.Mesh(new T.RingGeometry(sz*.36,sz*.42,48),new T.MeshBasicMaterial({color:t.t==='f'&&!t.f.ow?0xff4d4d:0x3aa0ff,side:T.DoubleSide,transparent:true,opacity:.7,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.03;g.add(ring);
      const mat=new T.SpriteMaterial({map:z3TokTex(t),transparent:true,alphaTest:.05});const sp=new T.Sprite(mat);const FH=Math.max(.5,sz*1.55);sp.scale.set(FH*2/3,FH,1);sp.center.set(.5,0);sp.position.y=.1;sp.userData.k=null;g.add(sp);
      const sh=new T.Mesh(new T.CylinderGeometry(sz*.28,sz*.28,FH*.9,12),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));sh.position.y=FH*.5;sh.castShadow=true;g.add(sh);
      const lm=new T.SpriteMaterial({map:z3Label(name,hp,mx,th),transparent:true,depthTest:false});const lab=new T.Sprite(lm);lab.scale.set(2.4,.68,1);lab.position.y=FH+.45;lab.renderOrder=5;g.add(lab);
      const w=z3W(t.p.x,t.p.y);g.position.set(w[0],0,w[1]);Q.tokG.add(g);o=Z3.toks[k]={g,ring,sp,lab,img,sz,lk,mat,t,FH,face:1};if(m3&&m3.id)z3Model(o,m3);g.userData.k=k;ped.userData.k=k;sp.userData.k=k}
    if(o.lk!==lk){o.lab.material.map.dispose();o.lab.material.map=z3Label(name,hp,mx,th);o.lab.material.needsUpdate=true;o.lk=lk}
    o.t=t;const w=z3W(t.p.x,t.p.y);z3SetTarget(o,w[0],w[1]);const sel=MAP.sel&&tkey(MAP.sel)===k;o.ring.material.color.set(sel?0xffd54a:(MAP.msel&&MAP.msel.has(k))?0xffb300:t.t==='f'&&!t.f.ow?0xff4d4d:0x3aa0ff);o.dead=mx>0&&hp<=0;o.sp.material.opacity=o.dead?.45:1});
  Object.keys(Z3.toks).forEach(k=>{if(!seen.has(k)){Q.tokG.remove(Z3.toks[k].g);delete Z3.toks[k]}})}
/* casillas alcanzables en combate (mismo cálculo que en 2D) */
function z3Reach(){const T=THREE,Q=Z3.T;const t=curSelTok();let mode='';try{if(t&&cmbHere()){mode=cmbMoveMode(t);if(!(mode==='limit'||mode==='react')||!t.mv)mode=''}}catch(e){mode=''}
  const B=mode?cmbBudget(tkey(t),mode):null;const k=mode?[tkey(t),t.p.x,t.p.y,B.rem,B.pot,Z3.wk.length].join('|'):'';if(k===Z3.rk)return;Z3.rk=k;Q.reachG.clear();if(!mode)return;
  const R=cmbReach(t.p.x,t.p.y,B.pot);const g1=new T.PlaneGeometry(.92,.92);const mOk=z3Mat('rok',{color:0x46d77d,transparent:true,opacity:.17,emissive:0x1a5a33,depthWrite:false}),mRun=z3Mat('rrun',{color:0xffb83c,transparent:true,opacity:.09,emissive:0x5a3a10,depthWrite:false});
  R.D.forEach((s,key)=>{const[i,j]=key.split(',').map(Number);const m=new T.Mesh(g1,s<=B.rem?mOk:mRun);m.rotation.x=-Math.PI/2;const w=z3W((i+.5)/R.g.gw,(j+.5)/R.g.gh);m.position.set(w[0],.03,w[1]);Q.reachG.add(m)})}
function z3Sync(force){if(!Z3.on||!Z3.T)return;try{z3Ground();z3Walls();z3Toks();z3Reach()}catch(e){console.warn('3D',e)}if(force)z3Cam()}
/* efectos: partículas 3D y textos que suben */
function z3Burst(fx,fy,cols,n,up){if(!Z3.on)return;const T=THREE;const w=z3W(fx,fy);for(let i=0;i<(n||26);i++){const m=new T.SpriteMaterial({color:new T.Color(cols[i%cols.length]),transparent:true,opacity:1,depthWrite:false});const s=new T.Sprite(m);const sc=.12+Math.random()*.2;s.scale.set(sc,sc,1);s.position.set(w[0],.8,w[1]);
  const a=Math.random()*6.283,v=.03+Math.random()*.07;s.userData={vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:(up||.04)+Math.random()*.05,life:40+Math.random()*30,t:0};Z3.T.fxG.add(s);Z3.fx.push(s)}}
function z3Text(fx,fy,txt,col,big){if(!Z3.on)return;const T=THREE;const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.font=`${big?'italic ':''}900 ${big?72:84}px system-ui`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=12;x.strokeStyle='rgba(0,0,0,.85)';x.strokeText(txt,256,64);x.fillStyle=col;x.fillText(txt,256,64);
  const tex=new T.CanvasTexture(c);const s=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthTest:false}));s.renderOrder=9;const w=z3W(fx,fy);s.position.set(w[0],2.3,w[1]);s.scale.set(3.2,.8,1);s.userData={vx:0,vz:0,vy:.025,life:big?95:70,t:0,txt:1};Z3.T.fxG.add(s);Z3.fx.push(s)}
const z3Px=p=>{const st=$('mapStage');return[p.x/st.clientWidth,p.y/st.clientHeight]};
{const _sp=sfxPlay;sfxPlay=function(ty,src,tgs){try{if(Z3.on){const C=SFX_C[ty]||['#fff','#ccc','#999'];(tgs||[]).forEach(p=>{if(p){const[a,b]=z3Px(p);z3Burst(a,b,C,34,ty==='heal'?.06:.03)}});if(src){const[a,b]=z3Px(src);z3Burst(a,b,C,10,.05)}}}catch(e){}return _sp.apply(this,arguments)}}
{const _wt=wfxText;wfxText=function(p,txt,c,big){try{if(Z3.on&&p){const[a,b]=z3Px(p);z3Text(a,b,txt,c,big)}}catch(e){}return _wt.apply(this,arguments)}}
{const _wb=wfxBanner;wfxBanner=function(p,txt,c){try{if(Z3.on&&p){const[a,b]=z3Px(p);z3Text(a,b-.04,txt,c||'#ffb300',true)}}catch(e){}return _wb.apply(this,arguments)}}
function z3Loop(){if(!Z3.on||!Z3.T)return;const Q=Z3.T;if(!MAP.open){z3Close(false);return}
  const need2d=!!(VIS.edit||XS.dtEdit||($('zAimPad')&&!Z3.aim3d)||$('zMistyR')||(XS.placing&&$('xPad')&&!$('xPad').hidden));if(Q.box.style.display!==(need2d?'none':''))Q.box.style.display=need2d?'none':'';if(need2d){requestAnimationFrame(z3Loop);return}
  {const vis=Q.box.style.display!=='none';const pn=Q.box.parentNode;if(pn&&pn.classList.contains('z3vis')!==vis)pn.classList.toggle('z3vis',vis)}
  if((Z3.fr=(Z3.fr||0)+1)%30===0){const sc=$('mapScroll');if(sc&&(Math.abs(sc.clientWidth-Q.box.clientWidth)>2||Math.abs(sc.clientHeight-Q.box.clientHeight)>2))z3Size()}
  Object.values(Z3.toks).forEach(o=>{const g=o.g;if(o.tx==null)return;const dx=o.tx-g.position.x,dz=o.tz-g.position.z;const dist=Math.hypot(dx,dz);if(dist>.01){const st=Math.min(dist,Math.max(.06,dist*.12));g.position.x+=dx/dist*st;g.position.z+=dz/dist*st;o.sp.position.y=.1+Math.abs(Math.sin(performance.now()/85))*.14;
      const rx=Math.cos(Z3.az)*dx-Math.sin(Z3.az)*dz;if(Math.abs(rx)>.02)o.face=rx<0?-1:1}else{g.position.x=o.tx;g.position.z=o.tz;o.sp.position.y=.1+Math.sin(performance.now()/700+(o.FH*7))*.015}
    o.sp.scale.x=Math.abs(o.sp.scale.x)*(o.face||1);});
  Z3.fx=Z3.fx.filter(s=>{const u=s.userData;u.t++;s.position.x+=u.vx;s.position.y+=u.vy;s.position.z+=u.vz;if(!u.txt)u.vy-=.0015;s.material.opacity=Math.max(0,1-u.t/u.life);if(u.t>=u.life){Q.fxG.remove(s);if(s.material.map)s.material.map.dispose();s.material.dispose();return false}return true});
  z3Cam();Q.R.render(Q.S3,Q.cam);requestAnimationFrame(z3Loop)}
/* tocar / arrastrar / zoom */
function z3Pick(ev){const Q=Z3.T;const cv=$('z3cv');const r=cv.getBoundingClientRect();const v=new THREE.Vector2((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);const rc=new THREE.Raycaster();rc.setFromCamera(v,Q.cam);
  const hits=rc.intersectObjects(Q.tokG.children,true).filter(h=>h.object.userData.k);if(hits.length)return{tok:hits[0].object.userData.k};const gh=rc.intersectObject(Q.ground);if(gh.length){const p=gh[0].point;const d=z3Dim();return{x:(p.x+d.gw/2)/d.gw,y:(p.z+d.gh/2)/d.gh}}return null}
function z3Move(t,p){if(p.x<0||p.y<0||p.x>1||p.y>1)return;let cm='free';try{cm=cmbMoveMode(t)}catch(e){}if(cm.startsWith('no')){try{cmbNoMove(cm,t)}catch(e){}return}
  if(cm==='limit'||cm==='react'){let q=null;try{q=cmbDrop(t,p,cm)}catch(e){}if(!q)return;if(t.t==='c')setPos(t.key,t.id,Object.assign({},t.p,q,{m:MAP.view}));else setFicha(t.id,q);return}
  if(!mapBoss()||!MAP.ghost){let ok=true;try{ok=cmbPathOk(t.p,p)}catch(e){}if(!ok){toast('🧱 Por ahí no pasás: hay una pared o una puerta cerrada');return}}
  const g=cmbGrid();const q={x:(Math.floor(p.x*g.gw)+.5)/g.gw,y:(Math.floor(p.y*g.gh)+.5)/g.gh};const rot=((Math.round(Math.atan2((q.x-t.p.x)*g.gw,-(q.y-t.p.y)*g.gh)*180/Math.PI/45)*45)%360+360)%360;q.rot=rot;if(t.t==='c')setPos(t.key,t.id,Object.assign({},t.p,q,{m:MAP.view}));else setFicha(t.id,q)}
function z3Info(){const b=$('z3info');if(!b)return;b.hidden=true;return;const t=curSelTok();if(!t){b.hidden=true;return}b.hidden=false;const n=t.t==='f'?t.f.name:t.c.name;
  b.innerHTML=`<b>${esc(n||'')}</b> ${t.mv?'· tocá el piso para moverla':''} <button data-z3="m">📋 Hoja</button> <button data-z3="u">✖</button>`}
function z3Events(){const cv=$('z3cv'),box=$('z3d');const P=new Map();let drag=null,pinch=0;
  box.querySelector('.z3bar').onclick=e=>{const b=e.target.closest('[data-z3]');if(!b)return;const a=b.dataset.z3;if(a==='l')Z3.azT=(Z3.azT??Z3.az)+Math.PI/4;if(a==='r')Z3.azT=(Z3.azT??Z3.az)-Math.PI/4;if(a==='i')Z3.zT=Math.min(16,(Z3.zT??Z3.zoom)*1.35);if(a==='o')Z3.zT=Math.max(.25,(Z3.zT??Z3.zoom)/1.35);
    if(a==='c'){const t=curSelTok()||tokList().find(t=>t.t==='c'&&t.key===MESA.uid&&t.p);if(t){const w=z3W(t.p.x,t.p.y);Z3.cx=w[0];Z3.cz=w[1]}}if(a==='cal'){try{rxCalOpen()}catch(x){}}if(a==='s'){z3Skin(!z3Skin());Z3.wk='';z3Sync();toast(z3Skin()?'🎨 Paredes con la imagen del mapa':'🎨 Paredes de piedra gris')}if(a==='x')z3Close(true)};
  $('z3info').onclick=e=>{const b=e.target.closest('[data-z3]');if(!b)return;const t=curSelTok();if(b.dataset.z3==='u'){MAP.sel=null;z3Info();z3Sync();return}if(t){z3Close();if(t.t==='c')openMini(t.key,t.id);else if(mapBoss())openMiniF(t.id)}};
  cv.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{cv.setPointerCapture(e.pointerId)}catch(x){}if(P.size===1)drag={x:e.clientX,y:e.clientY,moved:false,cx:Z3.cx,cz:Z3.cz};else{drag=null;const a=[...P.values()];pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}});
  cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2){const a=[...P.values()];const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(pinch>0){Z3.zoom=Math.max(.25,Math.min(16,Z3.zoom*d/pinch));Z3.zT=null}pinch=d;return}
    if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>(e.pointerType==='mouse'?6:14))drag.moved=true;if(!drag.moved)return;const cam=Z3.T.cam;const wpp=(cam.right-cam.left)/Math.max(50,cv.clientWidth);
    const ax=dx*wpp,ag=dy*wpp/Math.sin(Z3.el),sa=Math.sin(Z3.az),ca=Math.cos(Z3.az);Z3.cx=drag.cx-ax*ca-ag*sa;Z3.cz=drag.cz+ax*sa-ag*ca});
  const up=e=>{const was=P.has(e.pointerId);P.delete(e.pointerId);if(P.size<2)pinch=0;if(!was||!drag||drag.moved||P.size){if(!P.size)drag=null;return}drag=null;
    if(typeof ZPA!=='undefined'&&ZPA){const gp=z3PickGround(e);if(gp)zPropPlace(gp.x,gp.y);return}
    if(MAP.arm){const gp=z3PickGround(e);if(gp){const a=MAP.arm;MAP.arm=null;const g=cmbGrid();const q={x:(Math.floor(gp.x*g.gw)+.5)/g.gw,y:(Math.floor(gp.y*g.gh)+.5)/g.gh};const old=posOf(a.key,a.id);setPos(a.key,a.id,{x:q.x,y:q.y,s:old&&old.s||+(1/g.gw).toFixed(4),m:MAP.view});renderSide();z3Mark(q.x,q.y);toast('📍 Listo');setTimeout(()=>z3Sync(),80)}return}
    const h=z3Pick(e);if(!h)return;
    if(h.tok){const t=tokList().find(q=>tkey(q)===h.tok);if(t){MAP.sel={t:t.t,key:t.key,id:t.id};try{renderSel()}catch(x){}try{if(t.t==='c')openMini(t.key,t.id);else if(t.f.mon&&mapBoss())openMiniF(t.id);else if(t.f.lk)lkOpen('k',t.id)}catch(x){}z3Sync()}return}
    let t=curSelTok();if(!t||!t.mv){const me=tokList().filter(q=>q.t==='c'&&q.key===MESA.uid&&q.p&&(q.p.m||'main')===(MAP.view||'main'));if(me.length===1){t=me[0];MAP.sel={t:t.t,key:t.key,id:t.id};z3Info()}}
    if(!t)return toast('Tocá primero una ficha tuya y después el piso');if(!t.mv)return toast('🔒 Esa ficha no la podés mover');z3Mark(h.x,h.y);z3Move(t,h);setTimeout(()=>z3Sync(),80)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();Z3.zT=Math.max(.25,Math.min(16,(Z3.zT??Z3.zoom)*(e.deltaY<0?1.15:1/1.15)))},{passive:false});
  window.addEventListener('resize',z3Size);document.addEventListener('keydown',e=>{if(!Z3.on)return;/* al escribir (chat, notas, nombres) las teclas no mueven la cámara */try{const a=e.target||document.activeElement;if(e.ctrlKey||e.metaKey||e.altKey||(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))))return;const ae=document.activeElement;if(ae&&(ae.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)))return}catch(x){}if(e.key==='q'||e.key==='Q')Z3.azT=(Z3.azT??Z3.az)+Math.PI/4;if(e.key==='e'||e.key==='E')Z3.azT=(Z3.azT??Z3.az)-Math.PI/4;if(e.key==='Escape')z3Close(true)})}
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);if(Z3.on)z3Sync();return r}}
setInterval(()=>{if(Z3.on)z3Sync()},1500);
/* botón 🧊 en la barra del mapa */
setTimeout(function z3Btn(){const mb=$('mapMore');if(!mb){setTimeout(z3Btn,1500);return}if($('z3Btn'))return;const b=document.createElement('button');b.id='z3Btn';b.className=mb.className;b.title='Vista 3D';b.textContent='🧊';b.onclick=()=>{if(Z3.on)z3Close(true);else z3Open()};mb.parentNode.insertBefore(b,mb)},1200);
{const _om3=openMap;openMap=function(){const r=_om3.apply(this,arguments);try{if(localStorage.getItem('z3on')==='1')setTimeout(()=>{if(MAP.open&&!Z3.on)z3Open()},700)}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`#z3d{position:absolute;z-index:2;background:radial-gradient(120% 90% at 50% 40%,#243049 0%,#121826 55%,#06080c 100%);overflow:hidden}#z3d:after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 58%,rgba(0,0,0,.42) 100%)}#z3d canvas{display:block;touch-action:none}
#z3d .z3bar{position:absolute;top:10px;right:10px;display:flex;gap:6px;flex-wrap:wrap}#z3d .z3bar{z-index:2}#z3d .z3bar button,#z3info button{background:rgba(16,21,32,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#e8eefc;border:1px solid rgba(140,180,255,.28);border-radius:11px;padding:7px 10px;font-size:15px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35);transition:background .15s}#z3d .z3bar button:hover{background:rgba(40,56,86,.8)}@media (max-width:640px){#z3d .z3bar{top:6px;right:6px;gap:4px}#z3d .z3bar button{padding:5px 8px;font-size:14px}}#z3d .z3bar button.go{background:#8b4513;border-color:#c97b3a}
#z3info{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(20,26,36,.9);color:#fff;border:1px solid #ffd54a88;border-radius:12px;padding:6px 10px;display:flex;gap:8px;align-items:center}#z3info[hidden]{display:none}
#z3d .z3help{position:absolute;left:10px;bottom:70px;color:#c9d1d9;font-size:12px;max-width:70vw;pointer-events:none;background:rgba(0,0,0,.45);padding:6px 9px;border-radius:8px;transition:opacity 1s}#z3d .z3help.off{opacity:0}`;document.head.appendChild(st)}
GD_N.unshift(['🧊','Vista 3D (prototipo)','En el mapa tocá 🧊 y lo ves en 3D, en perspectiva isométrica: el piso es tu mapa y las paredes, puertas, ventanas, rocas y árboles que dibujó el master con 🧱 Paredes y visión se levantan con volumen y sombras. Las fichas son figuras paradas sobre una base con su vida y temporales. Arrastrá para mover la cámara, ⟲ ⟳ para girar (o Q y E), rueda o pellizco para el zoom. Tocá una ficha y después el piso para moverla: respeta paredes, turnos y las casillas de combate (se ven en verde). Los hechizos y los números de daño también salen en 3D. Los jugadores ven la misma niebla que en 2D. Es un prototipo: los personajes 3D animados vienen más adelante.']);

/* marquita donde tocaste el piso */
function z3Mark(fx,fy){if(!Z3.on)return;const T=THREE;const m=new T.Mesh(new T.RingGeometry(.25,.4,28),new T.MeshBasicMaterial({color:0xffd54a,transparent:true,opacity:1,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;const w=z3W(fx,fy);m.position.set(w[0],.05,w[1]);
  m.userData={vx:0,vy:0,vz:0,life:40,t:0,txt:1};Z3.T.fxG.add(m);Z3.fx.push(m)}

/* paredes con la imagen del mapa: cada vértice toma el color de la imagen que tiene debajo (desde arriba se ve igual al mapa) */
function z3Skin(v){if(v!=null){try{localStorage.setItem('z3skin',v?'1':'0')}catch(e){}return v}try{return localStorage.getItem('z3skin')!=='0'}catch(e){return true}}
function z3Proj(m){const d=z3Dim();m.updateMatrixWorld(true);const g=m.geometry,P=g.attributes.position,UV=g.attributes.uv;const v=new THREE.Vector3();const pr=g.parameters||{};const hh=(pr.height||1)/2,band=Math.max(.5,Math.min(1.2,(pr.height||1)*.45));
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);if(pr.height&&i>=16&&i<24&&pr.width>pr.depth*1.5){const f=(v.y+hh)/(2*hh);v.set(v.x,0,(f-.5)*band)}v.applyMatrix4(m.matrixWorld);UV.setXY(i,Math.max(0,Math.min(1,(v.x+d.gw/2)/d.gw)),Math.max(0,Math.min(1,1-(v.z+d.gh/2)/d.gh)))}UV.needsUpdate=true}
GD_N.unshift(['🧊','La vista 3D ahora es para jugar','La vista 3D queda dentro del mapa, así tenés todo a mano: la barra de arriba (chat, dados, regla…), los turnos, y al tocar tu personaje se abre tu mini hoja para tirar ataques y hechizos, igual que en 2D. La app se acuerda: si dejaste el mapa en 3D, la próxima vez se abre en 3D (con 🧊 o 🗺️ 2D volvés al plano). Cuando el master edita paredes o alguien apunta un hechizo de área o Paso brumoso, se pasa solo a 2D un momento y después vuelve a 3D.']);

/* 👻 el master también choca con las paredes, salvo que active "atravesar" */
MAP.ghost=false;
{const _rs2=renderSel;renderSel=function(){const r=_rs2.apply(this,arguments);try{const box=$('mapSel');if(box&&!box.hidden&&mapBoss()&&!box.querySelector('[data-zgh]')){const b=document.createElement('button');b.dataset.zgh='1';b.title='Si está activado, el master mueve fichas atravesando paredes';b.textContent=MAP.ghost?'👻 Atraviesa':'🧱 Frenan';
  b.onclick=ev=>{ev.stopPropagation();MAP.ghost=!MAP.ghost;b.textContent=MAP.ghost?'👻 Atraviesa':'🧱 Frenan';toast(MAP.ghost?'👻 Ahora movés fichas atravesando paredes':'🧱 Las paredes frenan también al master')};box.appendChild(b)}}catch(e){}return r}}
GD_N.unshift(['🧱','Las paredes frenan a todos','Ahora las paredes, rocas, ventanas y puertas cerradas frenan también al master cuando mueve fichas, en 2D y en 3D. Si el master necesita acomodar algo del otro lado, en la barra de la ficha elegida toca 🧱 Paredes: frenan y pasa a 👻 Atravesar: sí. Además, las casillas de movimiento en combate ahora son mucho más suaves: solo se marca el borde de hasta dónde llegás (verde caminando, naranja corriendo) y el número de pies aparece en la ficha mientras la arrastrás.']);

/* ✏️ Detector de paredes: "De a una casilla" pinta arrastrando (clic o dedo mantenido) */
{const _rdu=rfDetUI;rfDetUI=function(){const r=_rdu.apply(this,arguments);try{const D=RF.det;const cv=$('rfPrev');if(!cv)return r;cv.onclick=null;cv.style.touchAction='none';cv.style.cursor='crosshair';
  let down=false,last=null,raf=0;const cell=e=>{const R=cv.getBoundingClientRect();const i=Math.floor((e.clientX-R.left)/R.width*D.C),j=Math.floor((e.clientY-R.top)/R.height*D.R);return i<0||j<0||i>=D.C||j>=D.R?null:[i,j]};
  const paint=(i,j)=>D.ovr.set(j*D.C+i,D.mode);const redraw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;rfPrev()})};
  cv.addEventListener('pointerdown',e=>{const c=cell(e);if(!c)return;e.preventDefault();if(D.tool!=='one'){rfWand(c[1]*D.C+c[0]).forEach(q=>D.ovr.set(q,D.mode));rfPrev();return}
    down=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}paint(c[0],c[1]);last=c;redraw()});
  cv.addEventListener('pointermove',e=>{if(!down)return;const c=cell(e);if(!c)return;const[a,b]=last;const n=Math.max(Math.abs(c[0]-a),Math.abs(c[1]-b));
    for(let k=1;k<=n;k++)paint(Math.round(a+(c[0]-a)*k/n),Math.round(b+(c[1]-b)*k/n));last=c;redraw()});
  const up=()=>{down=false;last=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}catch(e){}return r}}

/* figura parada: PNG con transparencia = muñeco recortado; foto con fondo = figura de cartón con marco */
z3TokTex=function(t){const c=document.createElement('canvas');c.width=256;c.height=384;const x=c.getContext('2d');const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const foe=t.t==='f'&&!t.f.ow;const fr=foe?'#7a2323':'#23466e';
  const card=(fill)=>{x.save();const r=22;x.beginPath();x.moveTo(r,6);x.arcTo(250,6,250,378,r);x.arcTo(250,378,6,378,r);x.arcTo(6,378,6,6,r);x.arcTo(6,6,250,6,r);x.closePath();x.fillStyle='#14181f';x.fill();x.clip();fill();x.restore();
    x.lineWidth=8;x.strokeStyle=fr;x.beginPath();const r2=22;x.moveTo(r2,6);x.arcTo(250,6,250,378,r2);x.arcTo(250,378,6,378,r2);x.arcTo(6,378,6,6,r2);x.arcTo(6,6,250,6,r2);x.closePath();x.stroke();
    const g=x.createLinearGradient(0,300,0,384);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(6,300,244,78)};
  const src=t.t==='f'?(okImg(t.f.img)?t.f.img:''):(okImg(t.c.portrait)?t.c.portrait:'');
  if(src){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{let alpha=false;try{const k=document.createElement('canvas');k.width=k.height=16;const kx=k.getContext('2d');kx.drawImage(im,0,0,16,16);const d=kx.getImageData(0,0,16,16).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]<40)n++;alpha=n>16}catch(e){}
      x.clearRect(0,0,256,384);if(alpha){const s=Math.min(244/im.width,372/im.height);const w=im.width*s,h=im.height*s;x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=10;x.drawImage(im,128-w/2,380-h,w,h);x.shadowBlur=0}
      else card(()=>{const s=Math.max(244/im.width,372/im.height);const w=im.width*s,h=im.height*s;x.drawImage(im,128-w/2,(384-h)*.25,w,h)});tex.needsUpdate=true};
    im.onerror=()=>{card(()=>{});tex.needsUpdate=true};im.src=src}
  else{let em=t.t==='f'?(t.f.em||'👹'):'🛡️';try{if(t.t==='c'){const th=themeFor(t.c).th;if(th&&th.icon)em=th.icon}}catch(e){}
    x.font='200px system-ui';x.textAlign='center';x.textBaseline='bottom';x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=14;x.fillText(em,128,370);x.shadowBlur=0}
  return tex};
/* 🔍 zoom y vista 3D en vivo dentro del detector de paredes */
{const _rdu2=rfDetUI;rfDetUI=function(){const r=_rdu2.apply(this,arguments);try{const cv=$('rfPrev');if(!cv||cv.dataset.z3w)return r;cv.dataset.z3w='1';const D=RF.det;D.zoom=D.zoom||1;
  const wrap=document.createElement('div');wrap.id='rfWrap';wrap.style.cssText='overflow:auto;max-height:58vh;border-radius:10px;position:relative';cv.parentNode.insertBefore(wrap,cv);wrap.appendChild(cv);
  const bar=document.createElement('div');bar.className='rfZBar';bar.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0';
  bar.innerHTML='<button type="button" data-rz="o">➖</button><span id="rfZv" style="min-width:44px;text-align:center">100%</span><button type="button" data-rz="i">➕</button><button type="button" data-rz="h">✋ Mover</button><button type="button" data-rz="3">🧊 Ver en 3D</button>';wrap.parentNode.insertBefore(bar,wrap);
  const box3=document.createElement('div');box3.id='rf3d';box3.hidden=true;box3.style.cssText='height:240px;border-radius:10px;overflow:hidden;margin:6px 0;position:relative;background:#0d1117;touch-action:none';box3.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas><small style="position:absolute;left:8px;bottom:6px;color:#c9d1d9;pointer-events:none">Arrastrá para girar · se actualiza mientras pintás</small>';wrap.parentNode.insertBefore(box3,wrap.nextSibling);
  let hand=false;const setZ=z=>{D.zoom=Math.max(1,Math.min(6,z));cv.style.width=(100*D.zoom)+'%';cv.style.maxWidth='none';$('rfZv').textContent=Math.round(D.zoom*100)+'%'};setZ(D.zoom);
  const setHand=h=>{hand=h;cv.style.touchAction=h?'auto':'none';cv.style.pointerEvents=h?'none':'';wrap.style.cursor=h?'grab':'';bar.querySelector('[data-rz=h]').textContent=h?'✏️ Pintar':'✋ Mover'};
  bar.onclick=e=>{const b=e.target.closest('[data-rz]');if(!b)return;const a=b.dataset.rz;const cx=wrap.scrollLeft+wrap.clientWidth/2,cy=wrap.scrollTop+wrap.clientHeight/2,z0=D.zoom;
    if(a==='i'||a==='o'){setZ(z0*(a==='i'?1.5:1/1.5));const k=D.zoom/z0;wrap.scrollLeft=cx*k-wrap.clientWidth/2;wrap.scrollTop=cy*k-wrap.clientHeight/2}
    if(a==='h')setHand(!hand);if(a==='3'){box3.hidden=!box3.hidden;wrap.style.maxHeight=box3.hidden?'58vh':'36vh';b.textContent=box3.hidden?'🧊 Ver en 3D':'🧊 Ocultar 3D';if(!box3.hidden)rf3dShow(box3)}};
  wrap.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.altKey||true))return;e.preventDefault();const R=cv.getBoundingClientRect(),z0=D.zoom;const px=e.clientX-R.left,py=e.clientY-R.top;setZ(z0*(e.deltaY<0?1.2:1/1.2));const k=D.zoom/z0;wrap.scrollLeft+=px*(k-1);wrap.scrollTop+=py*(k-1)},{passive:false});
  /* arrastrar con ✋ (mouse): mover la vista */
  let pan=null;wrap.addEventListener('pointerdown',e=>{if(!hand||e.pointerType!=='mouse')return;pan={x:e.clientX,y:e.clientY,l:wrap.scrollLeft,t:wrap.scrollTop}});window.addEventListener('pointermove',e=>{if(pan){wrap.scrollLeft=pan.l-(e.clientX-pan.x);wrap.scrollTop=pan.t-(e.clientY-pan.y)}});window.addEventListener('pointerup',()=>{pan=null});
  cv.addEventListener('pointerup',()=>{if(!box3.hidden)rf3dUpd()})}catch(e){console.warn(e)}return r}}
{const _rp=rfPrev;rfPrev=function(){const r=_rp.apply(this,arguments);try{const b=$('rf3d');if(b&&!b.hidden){clearTimeout(rfPrev._t);rfPrev._t=setTimeout(rf3dUpd,350)}}catch(e){}return r}}
const RF3={};
async function rf3dShow(box){try{await z3Load()}catch(e){box.hidden=true;return toast('🧊 No se pudo cargar el 3D')}const T=THREE;const cv=box.querySelector('canvas');
  if(!RF3.R||RF3.cv!==cv){try{RF3.R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){box.hidden=true;return toast('🧊 Este dispositivo no soporta 3D')}RF3.cv=cv;RF3.S=new T.Scene();RF3.S.background=new T.Color('#0d1117');RF3.cam=new T.OrthographicCamera(-10,10,10,-10,-500,500);
    RF3.S.add(new T.HemisphereLight(0xdfe8ff,0x3a2f25,1.1));const sun=new T.DirectionalLight(0xfff1d6,1.5);sun.position.set(-20,40,15);RF3.S.add(sun);RF3.g=new T.Group();RF3.S.add(RF3.g);RF3.az=Math.PI/4;
    let d=null;cv.addEventListener('pointerdown',e=>{d={x:e.clientX,az:RF3.az};try{cv.setPointerCapture(e.pointerId)}catch(x){}});cv.addEventListener('pointermove',e=>{if(d){RF3.az=d.az-(e.clientX-d.x)/120;rf3dDraw()}});cv.addEventListener('pointerup',()=>{d=null})}
  rf3dUpd()}
function rf3dUpd(){if(!RF3.R||!$('rf3d')||$('rf3d').hidden)return;const T=THREE;const g=cmbGrid(),gw=g.gw,gh=g.gh;const im=$('mapImg');RF3.g.children.slice().forEach(m=>{RF3.g.remove(m);if(m.geometry)m.geometry.dispose()});
  if(!RF3.tex||RF3.src!==im.src){const c=document.createElement('canvas');const sc=Math.min(1,1024/Math.max(im.naturalWidth,im.naturalHeight));c.width=Math.round(im.naturalWidth*sc);c.height=Math.round(im.naturalHeight*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);RF3.tex=new T.CanvasTexture(c);RF3.tex.colorSpace=T.SRGBColorSpace;RF3.src=im.src;RF3.mat=new T.MeshLambertMaterial({map:RF3.tex});RF3.wm=new T.MeshStandardMaterial({map:RF3.tex,roughness:.92})}
  const gr=new T.Mesh(new T.PlaneGeometry(gw,gh),RF3.mat);gr.rotation.x=-Math.PI/2;RF3.g.add(gr);
  let segs=[];try{segs=VIS.walls.filter(w=>!w[6]).concat(rfSegs(rfLabels(),RF.det.C,RF.det.R))}catch(e){}
  const W=(x,y)=>[x*gw-gw/2,y*gh-gh/2];const leaf=new T.MeshStandardMaterial({color:0x3f7d3a}),rock=RF3.wm;
  segs.forEach(w=>{const[a,b]=W(w[0],w[1]),[c,e]=W(w[2],w[3]);const L=Math.hypot(c-a,e-b);if(L<.05)return;const ty=w[4];const h=ty==='a'?1.6:ty==='r'?1.1:ty==='d'?Math.min(1.5,zWallH()*.86):zWallH();const wt=zWallT();const wm=zWallMat();
    const geo=new T.BoxGeometry(L+wt,h,ty==='a'?.5:wt);const m=new T.Mesh(geo,ty==='a'?leaf:ty==='d'?new T.MeshStandardMaterial({color:0x7a4a22}):ty==='r'?RF3.wm:wm);m.position.set((a+c)/2,h/2,(b+e)/2);m.rotation.y=-Math.atan2(e-b,c-a);RF3.g.add(m);if(m.material===RF3.wm)z3Proj(m);else if(m.material===wm)zBoxUV(geo)});
  rf3dDraw()}
function rf3dDraw(){if(!RF3.R)return;const cv=RF3.cv;const W=cv.clientWidth||300,H=cv.clientHeight||240;RF3.R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));RF3.R.setSize(W,H,false);const g=cmbGrid();const span=Math.max(g.gw,g.gh)*.6;const asp=W/H;
  const c=RF3.cam;c.left=-span*asp;c.right=span*asp;c.top=span;c.bottom=-span;c.updateProjectionMatrix();c.position.set(60*Math.cos(.6)*Math.sin(RF3.az),60*Math.sin(.6),60*Math.cos(.6)*Math.cos(RF3.az));c.lookAt(0,0,0);RF3.R.render(RF3.S,c)}

/* ================= 🎯 3D: los efectos 2D no se dibujan encima; proyectiles en 3D ================= */
{const _l=z3Loop;z3Loop=function(){try{const fx=$('mapFx');if(fx){const hid=Z3.on&&Z3.T&&Z3.T.box.style.display!=='none';const v=hid?'hidden':'';if(fx.style.visibility!==v)fx.style.visibility=v}z3Shots()}catch(e){}return _l.apply(this,arguments)}}
{const _c=z3Close;z3Close=function(){try{$('mapFx').style.visibility='';document.querySelectorAll('.z3vis').forEach(x=>x.classList.remove('z3vis'))}catch(e){}return _c.apply(this,arguments)}}
Z3.sh=[];
function z3Shot(a,b,col,kind,delay){if(!Z3.on||!Z3.T)return;const T=THREE;const[ax,az]=z3W(a[0],a[1]),[bx,bz]=z3W(b[0],b[1]);let m;
  if(kind==='arrow'){m=new T.Mesh(new T.CylinderGeometry(.025,.025,.7,5),new T.MeshBasicMaterial({color:0xe8d9b0}));m.geometry.rotateX(Math.PI/2)}
  else if(kind==='orb'){m=new T.Sprite(new T.SpriteMaterial({color:new T.Color(col),transparent:true,depthWrite:false}));m.scale.set(.5,.5,1)}
  else{m=new T.Mesh(new T.TorusGeometry?new T.CylinderGeometry(.04,.04,1,6):new T.BoxGeometry(.05,1,.05),new T.MeshBasicMaterial({color:new T.Color(col),transparent:true}))}
  m.position.set(ax,1.1,az);Z3.T.fxG.add(m);const L=Math.hypot(bx-ax,bz-az);Z3.sh.push({m,a:[ax,az],b:[bx,bz],t:-(delay||0),n:kind==='slash'?10:Math.max(10,Math.min(34,L*2.2)),kind,col,arc:kind==='arrow'||kind==='orb'?Math.min(1.6,L*.12):0})}
function z3Shots(){if(!Z3.sh.length)return;Z3.sh=Z3.sh.filter(s=>{s.t++;if(s.t<0){s.m.visible=false;return true}s.m.visible=true;const k=Math.min(1,s.t/s.n);
  if(s.kind==='slash'){s.m.position.set(s.b[0]+Math.cos(k*3)*.4,1+Math.sin(k*3)*.4,s.b[1]);s.m.rotation.z=k*3;s.m.material.opacity=1-k}
  else{const x=s.a[0]+(s.b[0]-s.a[0])*k,z=s.a[1]+(s.b[1]-s.a[1])*k,y=1.1+Math.sin(k*Math.PI)*s.arc;if(s.kind==='arrow'){s.m.lookAt(x+(s.b[0]-s.a[0])*.01,y+Math.cos(k*Math.PI)*s.arc*.03,z+(s.b[1]-s.a[1])*.01)}s.m.position.set(x,y,z)}
  if(k>=1){Z3.T.fxG.remove(s.m);if(s.m.geometry)s.m.geometry.dispose();s.m.material.dispose();if(s.kind!=='slash'){const d=z3Dim();z3Burst((s.b[0]+d.gw/2)/d.gw,(s.b[1]+d.gh/2)/d.gh,[s.col,'#fff',s.col],14,.03)}return false}return true})}
/* ataques: flecha o golpe en 3D desde el atacante al objetivo */
{const _w=wfxOnRoll;wfxOnRoll=function(d){try{if(Z3.on&&d&&d.k==='atk'&&!sfxSpell(d)){const src=wfxSrc(d);const kind=wfxKind(d.l);(d.g||[]).forEach((g,i)=>{const p=wfxTok(g);if(!p)return;const b=z3Px(p);const h=Array.isArray(d.h)?d.h[i]:null;const miss=h&&h.r==='miss';
    const b2=miss?[b[0]+.02,b[1]-.02]:b;if((kind==='arrow'||kind==='sling'||kind==='throw')&&src)z3Shot(z3Px(src),b2,'#e8d9b0','arrow',i*6);else z3Shot(b,b,'#ffffff','slash',i*6)})}}catch(e){}return _w.apply(this,arguments)}}
/* hechizos con origen: un orbe viaja del que lanza al objetivo (en vez de aparecer todo junto) */
sfxPlay=(function(prev){return function(ty,src,tgs){if(Z3.on&&src&&tgs&&tgs.length){try{const C=SFX_C[ty]||['#fff'];tgs.forEach((p,i)=>{if(p)z3Shot(z3Px(src),z3Px(p),C[0],'orb',i*4)})}catch(e){}}return prev.apply(this,arguments)}})(sfxPlay);

/* ================= 🌋 Terrenos: agua, lava, ácido, veneno, hielo, pantano ================= */
const ZTZ={agua:['🌊','Agua','#2f8fff',1,'',''],lava:['🌋','Lava','#ff5a00',0,'4d10','fuego'],acido:['🧪','Ácido','#7cff3a',0,'2d6','ácido'],veneno:['☠️','Veneno','#a24bff',0,'2d6','veneno'],hielo:['🧊','Hielo','#bfefff',1,'',''],pantano:['🟤','Pantano','#6b7a2a',1,'','']};
const zTzMeta=()=>{const m=visMeta();return{tz:(m.tz&&typeof m.tz==='object')?m.tz:{},tzd:Object.assign({lava:'4d10',acido:'2d6',veneno:'2d6'},m.tzd||{})}};
let ZTE=null;
function zTzStart(){if(!mapBoss())return;const st=$('mapStage');if(!st)return;if(ZTE)return;const M=zTzMeta();ZTE={tz:Object.assign({},M.tz),tzd:Object.assign({},M.tzd),tool:'lava'};
  const pad=document.createElement('div');pad.id='zTzPad';pad.style.cssText='position:absolute;inset:0;z-index:45;touch-action:none;cursor:crosshair';st.appendChild(pad);
  const bar=document.createElement('div');bar.id='zTzBar';bar.style.cssText='position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:99999;background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:14px;padding:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;max-width:96vw;box-shadow:0 6px 24px #0008;font-size:.9em';
  const draw=()=>{bar.innerHTML=Object.entries(ZTZ).map(([k,v])=>`<button type="button" data-tz="${k}" class="${ZTE.tool===k?'go':''}">${v[0]} ${v[1]}</button>`).join('')+`<button type="button" data-tz="x" class="${ZTE.tool==='x'?'go':''}">🧽 Borrar</button>`+
    (ZTZ[ZTE.tool]&&!ZTZ[ZTE.tool][3]?`<label>Daño al entrar <input id="zTzD" value="${esc(ZTE.tzd[ZTE.tool]||'')}" style="width:70px"> de ${ZTZ[ZTE.tool][5]}</label>`:ZTZ[ZTE.tool]?'<small>cuesta el doble moverse</small>':'')+`<button type="button" data-tz="ok" class="go">✅ Listo</button><button type="button" data-tz="no">✖</button>`;
    const i=$('zTzD');if(i)i.onchange=()=>{const v=i.value.replace(/\s+/g,'');if(v&&!/^\d*d\d+([+-]\d+)?$|^\d+$/i.test(v)){toast('Los dados van así: 4d10');return}ZTE.tzd[ZTE.tool]=v}};draw();document.body.appendChild(bar);
  bar.onclick=e=>{const b=e.target.closest('[data-tz]');if(!b)return;const a=b.dataset.tz;if(a==='ok')return zTzEnd(true);if(a==='no')return zTzEnd(false);ZTE.tool=a;draw()};
  let down=false,last=null;const g=()=>cmbGrid();const cell=e=>{const p=stageXY(e);const G=g();return cmbCell(G,p.x,p.y)};
  const paint=(i,j)=>{const k=i+','+j;if(ZTE.tool==='x')delete ZTE.tz[k];else ZTE.tz[k]=ZTE.tool};
  pad.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();down=true;try{pad.setPointerCapture(e.pointerId)}catch(x){}const c=cell(e);paint(c[0],c[1]);last=c;zTzDraw2d(true)});
  pad.addEventListener('pointermove',e=>{if(!down)return;const c=cell(e);const n=Math.max(Math.abs(c[0]-last[0]),Math.abs(c[1]-last[1]));for(let k=1;k<=n;k++)paint(Math.round(last[0]+(c[0]-last[0])*k/n),Math.round(last[1]+(c[1]-last[1])*k/n));last=c;zTzDraw2d(true)});
  const up=()=>{down=false};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);pad.addEventListener('click',e=>e.stopPropagation());
  toast('🖌️ Elegí el terreno y pintá arrastrando sobre el mapa');zTzDraw2d(true)}
function zTzEnd(save){const pad=$('zTzPad'),bar=$('zTzBar');if(pad)pad.remove();if(bar)bar.remove();const E=ZTE;ZTE=null;if(!save||!E){zTzDraw2d(true);return}
  const id=MAP.view||'main';const m=MAP.metas[id]||{};const old=new Set(Array.isArray(m.tzdc)?m.tzdc:[]);const dif=Object.entries(E.tz).filter(([k,t])=>ZTZ[t]&&ZTZ[t][3]).map(([k])=>k);
  const dtc=[...new Set((Array.isArray(m.dtc)?m.dtc:[]).filter(k=>!old.has(k)).concat(dif))];const o={tz:E.tz,tzd:E.tzd,tzdc:dif,dtc};
  MAP.metas[id]=Object.assign({},m,o);if(MESA.db)MESA.db.doc('mapameta/'+id).set(o,{merge:true}).catch(()=>toast('No se pudo guardar el terreno'));
  toast('🌋 Terreno guardado: '+Object.keys(E.tz).length+' casillas');zTzDraw2d(true);try{if(Z3.on){Z3.tzk='';z3Sync()}}catch(e){}}
/* menú ✨: herramienta del master */
{const _xm=xMenu;xMenu=function(){const r=_xm.apply(this,arguments);try{if(mapBoss()){const box=document.querySelector('.xmenu');if(box&&!box.querySelector('[data-xm="tz"]')){const b=document.createElement('button');b.type='button';b.dataset.xm='tz';b.innerHTML='<span>🌋</span><b>Agua, lava y terrenos</b><small>Pintá agua, lava, ácido, hielo… Se mueven, frenan o hacen daño al pasar</small>';
  b.onclick=e=>{e.stopPropagation();xClose();setTimeout(zTzStart,80)};box.insertBefore(b,box.children[4]||null)}}}catch(e){}return r}}
/* dibujo animado en 2D */
function zTzDraw2d(force){const st=$('mapStage');if(!st||!MAP.open)return;let cv=$('zTzCv');const tz=ZTE?ZTE.tz:zTzMeta().tz;const keys=Object.keys(tz);
  if(!keys.length){if(cv)cv.hidden=true;return}if(!cv){cv=document.createElement('canvas');cv.id='zTzCv';cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0';const tk=$('mapTokens');st.insertBefore(cv,tk||null)}cv.hidden=false;
  const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;const dpr=Math.min(1.5,window.devicePixelRatio||1,2400/Math.max(W,H));if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  const g=cmbGrid();const cw=W/g.gw,ch=H/g.gh;const t=performance.now()/1000;
  keys.forEach(k=>{const ty=tz[k];const Z=ZTZ[ty];if(!Z)return;const[i,j]=k.split(',').map(Number);const X=i*cw,Y=j*ch;const ph=(i*1.7+j*2.3);
    if(ty==='lava'){const a=.28+.12*Math.sin(t*2+ph);x.fillStyle=`rgba(255,${80+40*Math.sin(t*1.3+ph)|0},0,${a})`;x.fillRect(X,Y,cw,ch);x.fillStyle=`rgba(255,220,80,${.25+.2*Math.sin(t*3+ph*2)})`;const bx=X+cw*(.5+.35*Math.sin(t*.8+ph)),by=Y+ch*(.5+.35*Math.cos(t*.6+ph));x.beginPath();x.arc(bx,by,Math.max(1.5,cw*.12*(1+Math.sin(t*4+ph))),0,7);x.fill()}
    else if(ty==='agua'){x.fillStyle='rgba(40,140,255,.22)';x.fillRect(X,Y,cw,ch);x.strokeStyle='rgba(200,235,255,.45)';x.lineWidth=1;x.beginPath();for(let q=0;q<2;q++){const yy=Y+ch*(.3+q*.4)+Math.sin(t*2+ph+q)*ch*.08;x.moveTo(X+cw*.1,yy);x.quadraticCurveTo(X+cw*.5,yy+Math.sin(t*3+ph)*ch*.12,X+cw*.9,yy)}x.stroke()}
    else if(ty==='acido'||ty==='veneno'){const c=ty==='acido'?'124,255,58':'162,75,255';x.fillStyle=`rgba(${c},.2)`;x.fillRect(X,Y,cw,ch);for(let q=0;q<2;q++){const f=(t*.6+q*.5+ph*.1)%1;x.fillStyle=`rgba(${c},${.6*(1-f)})`;x.beginPath();x.arc(X+cw*(.3+q*.4),Y+ch*(1-f),Math.max(1,cw*.08),0,7);x.fill()}}
    else if(ty==='hielo'){x.fillStyle='rgba(200,240,255,.3)';x.fillRect(X,Y,cw,ch);if(Math.sin(t*2+ph*3)>.85){x.fillStyle='rgba(255,255,255,.9)';x.fillRect(X+cw*.6,Y+ch*.3,2,2)}}
    else{x.fillStyle='rgba(90,105,40,.3)';x.fillRect(X,Y,cw,ch)}
    if(ZTE){x.strokeStyle=Z[2];x.lineWidth=1;x.strokeRect(X+.5,Y+.5,cw-1,ch-1)}})}
setInterval(()=>{try{if(MAP.open&&(ZTE||Object.keys(zTzMeta().tz).length)&&!(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'))zTzDraw2d()}catch(e){}},70);
/* daño al entrar (o pasar) por lava, ácido o veneno */
function zTzCross(a,b){const g=cmbGrid();const tz=zTzMeta().tz;if(!a||!b||!Object.keys(tz).length)return null;const s=cmbCell(g,a.x,a.y).join();const n=Math.max(2,Math.ceil(Math.hypot((b.x-a.x)*g.gw,(b.y-a.y)*g.gh)*3));let hit=null;
  for(let k=1;k<=n;k++){const c=cmbCell(g,a.x+(b.x-a.x)*k/n,a.y+(b.y-a.y)*k/n).join();if(c===s)continue;const ty=tz[c];if(ty&&ZTZ[ty]&&!ZTZ[ty][3]){if(!hit||ty==='lava')hit=ty}}return hit}
function zTzRoll(f){let m=String(f||'').match(/^(\d*)d(\d+)([+-]\d+)?$/i);if(!m){const n=+f;return{t:isFinite(n)?n:0,d:String(n)}}const q=+(m[1]||1),s=+m[2];let tot=0;const r1=[];for(let i=0;i<q;i++){const v=r(s);r1.push(v);tot+=v}tot+=+(m[3]||0);return{t:Math.max(0,tot),d:f+' ['+r1.join(', ')+']'}}
function zTzHurt(t,ty){const M=zTzMeta();const Z=ZTZ[ty];const R=zTzRoll(M.tzd[ty]||Z[4]);if(!R.t)return;const name=t.t==='f'?(t.f.name||'Ficha'):(t.c.name||'');let dmg=R.t,note='';
  if(t.t==='c'){const c=DB.chars.find(x=>x.id===t.id);if(!c)return;try{const a=rxAdj(dmg,Z[5],false,rxDefC(c));dmg=a.v;note=a.n?' ('+a.n+')':''}catch(e){}let v=dmg;if(+c.hpTmp>0){const u=Math.min(+c.hpTmp,v);c.hpTmp=+c.hpTmp-u;v-=u}c.hpCur=Math.max(0,(+c.hpCur||0)-v);save();try{if(!VIEW&&S&&S.id===c.id)sync()}catch(e){}}
  else{const f=MAP.fichas[t.id];if(!f)return;try{const a=rxAdj(dmg,Z[5],false,rxDefF(f));dmg=a.v;note=a.n?' ('+a.n+')':''}catch(e){}if(+f.hpMax>0)setFicha(t.id,{hp:Math.max(0,(+f.hp||0)-dmg)})}
  toast(Z[0]+' '+name+' se quema: −'+dmg+note);try{xMsg(Z[0]+' '+name+' pasa por '+Z[1].toLowerCase()+' y recibe '+dmg+' de '+Z[5]+note+' · '+R.d)}catch(e){}
  setTimeout(()=>{try{const p=sfxTokXY(q=>tkey(q)===tkey(t));if(p){sfxPlay(ty==='lava'?'fire':ty==='acido'?'acid':'poison',null,[p],false,false);wfxText(p,'−'+dmg,'#ff4d4d',false,0);wfxStart()}}catch(e){}},300)}
{const _sp=setPos;setPos=function(key,id,v){let hz=null,t=null;try{if(key===MESA.uid&&v&&typeof v.x==='number'){const p=posOf(key,id);if(p&&(Math.abs(p.x-v.x)>1e-4||Math.abs(p.y-v.y)>1e-4)&&(p.m||'main')===(v.m||'main')){hz=zTzCross(p,v);t=hz&&tokList().find(q=>q.t==='c'&&q.key===key&&q.id===id)}}}catch(e){}
  const r=_sp.apply(this,arguments);if(hz&&t)zTzHurt(t,hz);return r}}
{const _sf=setFicha;setFicha=function(id,v){let hz=null,t=null;try{const f=MAP.fichas[id];let prim=true;try{prim=cmbPrimary()}catch(e){}if(mapBoss()&&prim&&f&&v&&typeof v.x==='number'&&(Math.abs(f.x-v.x)>1e-4||Math.abs(f.y-v.y)>1e-4)){hz=zTzCross(f,v);t=hz&&tokList().find(q=>q.t==='f'&&q.id===id)}}catch(e){}
  const r=_sf.apply(this,arguments);if(hz&&t)zTzHurt(t,hz);return r}}
/* 3D: casillas de terreno con textura animada */
const Z3TZ={};
function z3TzTex(ty){if(Z3TZ[ty])return Z3TZ[ty];const c=document.createElement('canvas');c.width=c.height=64;const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=1000;tex.colorSpace=THREE.SRGBColorSpace;Z3TZ[ty]={c,tex,x:c.getContext('2d')};return Z3TZ[ty]}
function z3TzPaint(t){Object.entries(Z3TZ).forEach(([ty,o])=>{const x=o.x;x.clearRect(0,0,64,64);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=Math.sin(i*.9+t*(ty==='lava'?1.4:2.2))+Math.cos(j*.8-t*(ty==='lava'?1.1:1.7));
  const col=ty==='lava'?`rgb(255,${Math.max(30,110+50*v)|0},${Math.max(0,20*v)|0})`:ty==='agua'?`rgb(${40+15*v|0},${130+25*v|0},255)`:ty==='acido'?`rgb(${110+20*v|0},255,${50+10*v|0})`:ty==='veneno'?`rgb(${150+20*v|0},${60+10*v|0},255)`:ty==='hielo'?`rgb(${210+15*v|0},245,255)`:`rgb(${90+10*v|0},${100+10*v|0},40)`;x.fillStyle=col;x.fillRect(i*8,j*8,8,8)}o.tex.needsUpdate=true})}
function z3Tz(){if(!Z3.on||!Z3.T)return;const T=THREE,Q=Z3.T;const tz=zTzMeta().tz;const k=JSON.stringify(tz)+MAP.view;if(Z3.tzk===k)return;Z3.tzk=k;if(!Q.tzG){Q.tzG=new T.Group();Q.S3.add(Q.tzG)}Q.tzG.clear();
  const geo=new T.PlaneGeometry(1,1);const mats={};Object.entries(tz).forEach(([key,ty])=>{if(!ZTZ[ty])return;if(!mats[ty]){const o=z3TzTex(ty);mats[ty]=new T.MeshBasicMaterial({map:o.tex,transparent:true,opacity:ty==='lava'?.72:ty==='hielo'?.45:.55,depthWrite:false})}
    const[i,j]=key.split(',').map(Number);const d=z3Dim();const m=new T.Mesh(geo,mats[ty]);m.rotation.x=-Math.PI/2;const w=z3W((i+.5)/d.gw,(j+.5)/d.gh);m.position.set(w[0],ty==='agua'||ty==='lava'?.04:.03,w[1]);Q.tzG.add(m)})}
{const _s=z3Sync;z3Sync=function(f){const r=_s.apply(this,arguments);try{z3Tz()}catch(e){}return r}}
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T&&Object.keys(Z3TZ).length){Z3.tzf=(Z3.tzf||0)+1;if(Z3.tzf%3===0)z3TzPaint(performance.now()/1000);
  if(Z3.tzf%9===0){const L=Object.entries(zTzMeta().tz).filter(([k,t])=>t==='lava');if(L.length){const[k]=L[Math.floor(Math.random()*L.length)];const[i,j]=k.split(',').map(Number);const d=z3Dim();z3Burst((i+.5)/d.gw,(j+.5)/d.gh,['#ffb300','#ff5a00','#ffe08a'],3,.02)}}}}catch(e){}return _l.apply(this,arguments)}}
GD_N.unshift(['🌋','Agua, lava y terrenos que se mueven','El master, desde ✨ → 🌋 Agua, lava y terrenos, pinta arrastrando sobre el mapa: 🌊 agua, 🌋 lava, 🧪 ácido, ☠️ veneno, 🧊 hielo y 🟤 pantano. Se ven animados en 2D y en 3D (la lava burbujea y larga chispas, el agua hace olas). El agua, el hielo y el pantano cuentan como terreno difícil (moverse cuesta el doble). La lava, el ácido y el veneno hacen daño al que entra o pasa por encima (lava 4d10 de fuego, ácido y veneno 2d6: el master lo cambia), y se tienen en cuenta las resistencias. En 3D, los ataques ahora salen desde el atacante hasta el objetivo (la flecha vuela hasta él) y los efectos caen justo sobre la ficha.']);

/* ================= 🧊 Figuras 3D propias (.glb) ================= */
const Z3MOD=new Map();
async function z3ModelGet(m){const ck=m.id+'|'+m.at;if(Z3MOD.has(ck))return Z3MOD.get(ck);const p=(async()=>{const cb=await zIdbGet(ck);if(cb){await z3Load();try{return await new Promise((ok,ko)=>z3NewLoader().parse(cb,'',ok,ko))}catch(e){}}if(!MESA.db)throw new Error('sin sala');let d=null;try{d=await MESA.db.doc('modelos3d/'+m.id).get()}catch(e){}if(!(d&&d.exists)){/* figuras subidas antes: estaban fuera de la sala */try{const raw=Object.getPrototypeOf(MESA.db);if(raw&&raw.doc&&raw!==Object.prototype)d=await raw.doc('modelos3d/'+m.id).get()}catch(e){}}const v=d&&d.exists&&d.data();if(!v||!v.b)throw new Error('no está');
  let buf=await (await fetch(v.b)).arrayBuffer();if(/^data:application\/gzip/.test(v.b)){await z3Load();const u=fflate.gunzipSync(new Uint8Array(buf));buf=u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength)}zIdbPut(ck,buf);return await new Promise((ok,ko)=>z3NewLoader().parse(buf,'',ok,ko))})();Z3MOD.set(ck,p);p.catch(()=>Z3MOD.delete(ck));return p}
async function z3Model(o,m){let gl;try{gl=await z3ModelGet(m)}catch(e){console.warn('modelo 3D',e);return}if(!Z3.on||!o.g.parent)return;const T=THREE;
  const src=gl.scene;const sc=(src.userData._used?z3Clone(src):src);src.userData._used=true;
  z3MatFix(sc);zMatBright(sc,+m.br||1);const box=new T.Box3().setFromObject(sc);const h=Math.max(.01,box.max.y-box.min.y);const k=o.FH*1.12/h;sc.scale.setScalar(k);const b2=new T.Box3().setFromObject(sc);const cx=(b2.max.x+b2.min.x)/2,cz=(b2.max.z+b2.min.z)/2;
  const holder=new T.Group();sc.position.set(-cx,-b2.min.y+.02,-cz);holder.add(sc);sc.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true;x.userData.k=o.g.userData.k;if(x.material&&x.material.map)x.material.map.colorSpace=T.SRGBColorSpace}});
  o.g.add(holder);o.mdl=holder;o.sp.visible=false;
  if(gl.animations&&gl.animations.length){o.mix=new T.AnimationMixer(sc);const A=gl.animations;const f=re=>A.find(a=>re.test(a.name));o.aIdle=f(/idle|stand|breath|reposo/i)||A[0];o.aWalk=f(/walk|run|move|camin|corr/i);o.cur=o.mix.clipAction(o.aIdle);o.cur.play()}}
{const _l=z3Loop;let last=performance.now();z3Loop=function(){try{const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;if(Z3.on)Object.values(Z3.toks).forEach(o=>{if(!o.mdl)return;const g=o.g;const dx=(o.tx??g.position.x)-g.position.x,dz=(o.tz??g.position.z)-g.position.z;const mov=Math.hypot(dx,dz)>.02;
  {let want=null;if(mov)want=Math.atan2(dx,dz);else{const r=kRotOf(o.t);if(o.t&&(o.t.t==='f'?o.t.f.rot!=null:o.t.p&&o.t.p.rot!=null))want=Math.PI-r*Math.PI/180}if(want!=null){let d=want-o.mdl.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));o.mdl.rotation.y+=d*.25}}
  if(o.mix){const want=mov&&o.aWalk?o.aWalk:o.aIdle;if(o.curClip!==want){const nx=o.mix.clipAction(want);nx.reset().play();if(o.cur&&o.cur!==nx)o.cur.crossFadeTo(nx,.25,false);o.cur=nx;o.curClip=want}o.mix.update(dt)}
  o.sp.visible=false})}catch(e){}return _l.apply(this,arguments)}}
/* subir la figura desde Mi hoja */
setTimeout(function z3Up(){const del=$('portraitDel');if(!del){setTimeout(z3Up,1500);return}if($('m3dFile'))return;
  const w=document.createElement('span');w.innerHTML='<label class="ghost btnlike" title="Modelo 3D: .glb o .zip (glTF con texturas)">🧊 Figura 3D (.glb / .zip)<input type="file" id="m3dFile" accept=".glb,.zip,model/gltf-binary,application/zip" hidden></label> <button class="ghost" id="m3dDel" hidden>Quitar 3D</button> <small id="m3dSt" class="muted"></small>';del.after(w);
  const st=()=>{const has=!!(S&&S.m3d);$('m3dDel').hidden=!has;$('m3dSt').textContent=has?'✅ '+(S.m3d.n||'figura cargada'):''};st();setInterval(st,3000);
  $('m3dDel').onclick=()=>{if(VIEW||!S)return;delete S.m3d;save();st();toast('🧊 Saqué la figura 3D')};
  $('m3dFile').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f||VIEW||!S)return;
    if(!MESA.db||!MESA.uid)return toast('🧊 Entrá a la mesa (sala) para subir la figura: se comparte con los demás jugadores');
    if(Z3.upBusy)return toast('🧊 Ya estoy subiendo una figura: esperá a que termine');Z3.upBusy=1;let R3;try{toast('🧊 Preparando figura…');R3=await z3Read3D(f)}catch(er){Z3.upBusy=0;return toast('🧊 '+(er.message||er))}const b=R3.b;
    const id=MESA.uid+'_'+S.id+'_'+Date.now().toString(36);const mb=(b.length*.75/1048576).toFixed(1);let last=Date.now();const stS=$('m3dSt');const show=t=>{toast(t);if(stS)stS.textContent=t};show('🧊 Subiendo figura ('+mb+' MB)… no cierres la app');
    window.__hojaProg=(i,n)=>{last=Date.now();show('🧊 Subiendo figura: '+Math.round(i/n*100)+'% ('+mb+' MB)')};const wd=setInterval(()=>{if(Date.now()-last>90000)show('🧊 La subida va muy lenta: revisá tu internet (sigue intentando)…')},15000);
    try{await MESA.db.doc('modelos3d/'+id).set({b,n:R3.n,at:Date.now(),by:MESA.uid})}catch(er){clearInterval(wd);window.__hojaProg=null;Z3.upBusy=0;return toast('🧊 No se pudo guardar: '+(er.message||er))}clearInterval(wd);window.__hojaProg=null;Z3.upBusy=0;
    S.m3d={id,n:R3.n,at:Date.now(),dg:R3.dg};S.m3dF=false;z3Lib();save();st();try{z3GalDraw()}catch(x){}toast(R3.dg&&R3.dg.p!=='original'?'✅ Figura lista, pero era muy pesada y se achicó ('+R3.dg.p+'). Para que quede igual al original, bajala de Rodin con menos calidad (menos de 20 MB) y subila de nuevo':'✅ Figura 3D lista, sin cambios: la elegís tocando tu imagen → 🧊 Figuras 3D')}},1500);
function b2ab(d){const s=atob(d.split(',')[1]);const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer}
GD_N.unshift(['🧊','Tu figura 3D en el mapa','En Mi hoja, al lado de la foto, tocá 🧊 Figura 3D (.glb) y subí un modelo 3D en formato GLB (hasta 25 MB comprimido; tenés que estar en una mesa). En la vista 3D del mapa tu personaje aparece con ese modelo en vez de la figura plana: se gira hacia donde camina y, si el archivo trae animaciones (quieto, caminar), las usa solas. Además, las fichas en 3D ya no tienen el disco gris abajo: solo un aro finito y la sombra, así se ve el piso.']);

function z3M3(t){if(t.t==='c')return t.c.m3d||null;const f=t.f;if(f.m3d)return f.m3d;const M=MAP.metas&&MAP.metas._m3d;return f.mon&&M&&M[f.mon]||null}
/* nombre y vida con tamaño fijo en pantalla (no se agrandan con el zoom) */
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T){const cam=Z3.T.cam,cv=$('z3cv');const wpp=(cam.top-cam.bottom)/Math.max(50,cv.clientHeight);const W=(cv.clientWidth<520?92:110)*wpp;
  Object.values(Z3.toks).forEach(o=>{o.lab.scale.set(W,W*72/256,1);o.lab.position.y=(o.mdl?o.FH+.05:o.FH+.12)+W*.2})}}catch(e){}return _l.apply(this,arguments)}}
/* 🧊 Figura 3D para monstruos (master): desde la barra de la ficha elegida */
{const _rs3=renderSel;renderSel=function(){const r=_rs3.apply(this,arguments);try{const box=$('mapSel');const t=curSelTok();if(box&&!box.hidden&&mapBoss()&&t&&t.t==='f'&&!t.f.lk&&!box.querySelector('[data-zm3]')){const b=document.createElement('button');b.dataset.zm3='1';b.textContent=z3M3(t)?'🧊 3D ✓':'🧊 3D';b.title='Figura 3D';b.onclick=ev=>{ev.stopPropagation();z3MonUp(t)};box.appendChild(b)}}catch(e){}return r}}
async function z3MonUp(t){const f=t.f;const nm=esc(f.name||'esta ficha');const has=z3M3(t);
  const v=await cmbForm('🧊 Figura 3D de '+nm,`<p class="muted" style="margin:0 0 6px">Subí un modelo .glb o .zip (glTF con texturas). Se ve en la vista 3D del mapa en lugar de la figura plana.</p>
    <label>¿Para quién?<select name="who"><option value="one">Solo esta ficha (${nm})</option>${f.mon?`<option value="all">Todos los ${esc((monById(f.mon)||{}).n||f.name||'de este tipo')} (también los que pongas después)</option>`:''}</select></label>${has?'<label><input type="checkbox" name="del" value="1"> Quitar la figura 3D</label>':''}`,'Elegir archivo');if(!v)return;
  if(v.del==='1'||v.del===true){if(v.who==='all'&&f.mon){const M=Object.assign({},MAP.metas._m3d||{});delete M[f.mon];MAP.metas._m3d=M;await MESA.db.doc('mapameta/_m3d').set(M)}else setFicha(t.id,{m3d:null});toast('🧊 Saqué la figura 3D');return}
  const inp=document.createElement('input');inp.type='file';inp.accept='.glb,.zip,model/gltf-binary,application/zip';inp.onchange=async()=>{const file=inp.files&&inp.files[0];if(!file)return;
    let R3;try{toast('🧊 Preparando figura…');R3=await z3Read3D(file)}catch(er){return toast('🧊 '+(er.message||er))}const b=R3.b;
    const id=MESA.uid+'_'+(v.who==='all'&&f.mon?'mon_'+f.mon:'f_'+t.id);const m={id,n:R3.n,at:Date.now()};
    try{await MESA.db.doc('modelos3d/'+id).set({b,n:m.n,at:m.at,by:MESA.uid})}catch(er){return toast('🧊 No se pudo guardar: '+(er.message||er))}
    if(v.who==='all'&&f.mon){const M=Object.assign({},MAP.metas._m3d||{},{[f.mon]:m});MAP.metas._m3d=M;try{await MESA.db.doc('mapameta/_m3d').set(M)}catch(er){}}else setFicha(t.id,{m3d:m});
    toast('✅ Figura 3D lista para '+(v.who==='all'?'todos los de ese tipo':(f.name||'la ficha')));try{if(Z3.on){Z3.toks={};Z3.T.tokG.clear();z3Sync()}}catch(e){}};inp.click()}
GD_N.unshift(['🧊','Figuras 3D para monstruos','El master elige un monstruo en el mapa y en su barra toca 🧊 Figura 3D: sube un .glb para esa ficha sola o para todos los de ese tipo (por ejemplo, todos los goblins, incluso los que ponga después). Además, el nombre y la vida en 3D ahora tienen un tamaño fijo y chico en pantalla, no se agrandan al hacer zoom.']);

/* cámara suave y aro de la ficha elegida que late */
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T){if(Z3.azT!=null){const d=Z3.azT-Z3.az;Z3.az+=d*.16;if(Math.abs(d)<.002){Z3.az=Z3.azT;Z3.azT=null}}if(Z3.zT!=null){const d=Z3.zT-Z3.zoom;Z3.zoom+=d*.18;if(Math.abs(d)<.002){Z3.zoom=Z3.zT;Z3.zT=null}}
  const ts=performance.now()/1000;Object.entries(Z3.toks).forEach(([k,o])=>{const sel=MAP.sel&&tkey(MAP.sel)===k;const s=sel?1+.08*Math.sin(ts*4):1;o.ring.scale.set(s,s,1);o.ring.material.opacity=sel?.75+.25*Math.sin(ts*4):.6})}}catch(e){}return _l.apply(this,arguments)}}
/* barra de la ficha elegida: compacta, en una fila y translúcida */
{const st=document.createElement('style');st.textContent=`#mapSel{justify-content:flex-start!important;padding:5px 6px!important;gap:4px!important;border-radius:14px!important;flex-wrap:nowrap!important;overflow-x:auto;max-width:min(96vw,820px)!important;scrollbar-width:none;background:color-mix(in srgb,var(--card) 84%,transparent)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 28px rgba(0,0,0,.35)!important}
#mapSel::-webkit-scrollbar{display:none}#mapSel>*{flex:none}#mapSel b{font-size:13px;margin:0 4px 0 2px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mapSel button{padding:4px 8px!important;font-size:12.5px!important;border-radius:9px!important;white-space:nowrap;line-height:1.3}#mapSel input{padding:3px 5px!important;font-size:12px!important;width:64px}#mapSel input[type=number]{width:48px!important}
.tok .tn{font-size:11px;letter-spacing:.2px}.tok .tim{box-shadow:0 3px 8px rgba(0,0,0,.45)}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent='.z3vis #rxClock,.z3vis #todTag,.z3vis #mapClr{display:none!important}';document.head.appendChild(st)}
GD_N.unshift(['✨','Mapa más lindo y con más zoom','El mapa 2D ahora acerca hasta 10x. La vista 3D tiene mejor luz y colores, fondo con degradé, cámara que gira y hace zoom suave (y llega mucho más cerca), y el aro de la ficha elegida late. La barra de la ficha elegida es más compacta: una sola fila que se desliza si no entra. En 3D el calendario está en el botón 📅.']);

/* ================= 🌙 Hora del día y luces reales en 3D ================= */
const Z3TOD={dia:{h:[0xcfe0ff,0x2a2018,1.0],s:[0xffe2b8,1.9],e:1.08,l:3},manana:{h:[0xffe0c0,0x2a2018,.8],s:[0xffb070,1.5],e:1.05,l:4},tarde:{h:[0xffc0a8,0x2a1a18,.68],s:[0xff8a50,1.3],e:1.02,l:5},noche:{h:[0x6080c0,0x0c0c14,.16],s:[0x9fb8ff,.2],e:1.15,l:9}};
function z3Tod(){let t='dia';try{t=todOf()||'dia'}catch(e){}return Z3TOD[t]?t:'dia'}
function z3Lights(){const Q=Z3.T;if(!Q)return;const T=THREE;if(!Q.hemi)Q.hemi=Q.S3.children.find(c=>c.isHemisphereLight);
  if(!Q.pl){Q.pl=[];for(let i=0;i<8;i++){const L=new T.PointLight(0xffa048,0,10,1.3);L.position.set(0,-50,0);Q.S3.add(L);const f=new T.Sprite(new T.SpriteMaterial({color:0xffb347,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));f.scale.set(.9,.9,1);Q.S3.add(f);Q.pl.push({L,f})}}
  const t=z3Tod(),P=Z3TOD[t];if(Q.tod!==t){Q.tod=t;Q.hemi.color.set(P.h[0]);Q.hemi.groundColor.set(P.h[1]);Q.hemi.intensity=P.h[2];Q.sun.color.set(P.s[0]);Q.sun.intensity=P.s[1];Q.R.toneMappingExposure=P.e;Q.box.classList.toggle('z3night',t==='noche');Q.box.classList.toggle('z3dusk',t==='tarde'||t==='manana')}
  let L=[];try{L=xLights()}catch(e){}const ts=performance.now()/1000;L=L.map(l=>{const w=z3W(l.x,l.y);return{w,ft:l.ft,d:Math.hypot(w[0]-Z3.cx,w[1]-Z3.cz)}}).sort((a,b)=>a.d-b.d).slice(0,8);
  Q.pl.forEach((p,i)=>{const l=L[i];if(!l){p.L.intensity=0;p.f.material.opacity=0;return}const fl=1+.08*Math.sin(ts*9+i*2)+.05*Math.sin(ts*23+i);p.L.position.set(l.w[0],1.4,l.w[1]);p.L.distance=l.ft/5*1.7+2;p.L.intensity=P.l*fl;p.f.position.set(l.w[0],1.25,l.w[1]);p.f.material.opacity=t==='dia'?.35:.85*fl;p.f.scale.setScalar(.55+.08*fl)})}
/* ================= 🧱 Paredes que se transparentan si tapan a tu ficha ================= */
const Z3FADE=new Map();function z3Faded(m){if(!Z3FADE.has(m)){const c=m.clone();c.transparent=true;c.opacity=.22;c.depthWrite=false;Z3FADE.set(m,c)}return Z3FADE.get(m)}
function z3Cut(){const Q=Z3.T;if(!Q)return;const cam=Q.cam;const dir=new THREE.Vector3().subVectors(cam.position,new THREE.Vector3(Z3.cx,0,Z3.cz)).normalize();const rc=new THREE.Raycaster();const hit=new Set();
  const foc=Object.entries(Z3.toks).filter(([k,o])=>(MAP.sel&&tkey(MAP.sel)===k)||(o.t&&o.t.t==='c'&&o.t.key===MESA.uid)).map(([k,o])=>o.g.position);
  foc.forEach(p=>{[.4,1.1].forEach(h=>{rc.set(new THREE.Vector3(p.x,h,p.z),dir);rc.intersectObjects(Q.wallG.children,true).forEach(x=>hit.add(x.object))})});
  Q.wallG.traverse(m=>{if(!m.isMesh)return;if(!m.userData.base)m.userData.base=m.material;const want=hit.has(m)?z3Faded(m.userData.base):m.userData.base;if(m.material!==want)m.material=want})}
/* ================= 🚶 Caminar por el recorrido (rodeando paredes) ================= */
function z3SetTarget(o,x,z){if(o.fx===x&&o.fz===z&&o.tx!=null)return;o.fx=x;o.fz=z;o.path=null;const g=o.g;const d=z3Dim();
  if(o.tx==null||!visWalls().some(mvBlocks)){o.tx=x;o.tz=z;return}const a={x:(g.position.x+d.gw/2)/d.gw,y:(g.position.z+d.gh/2)/d.gh},b={x:(x+d.gw/2)/d.gw,y:(z+d.gh/2)/d.gh};
  if(Math.hypot(b.x-a.x,b.y-a.y)<1.5/d.gw||!zBlocked(a.x,a.y,b.x,b.y)){o.tx=x;o.tz=z;return}
  let R;try{R=cmbReach(a.x,a.y,d.gw+d.gh)}catch(e){o.tx=x;o.tz=z;return}const G=R.g;let[ci,cj]=cmbCell(G,b.x,b.y);if(!R.D.has(ci+','+cj)){o.tx=x;o.tz=z;return}
  const pts=[];let guard=0;const cx=i=>(i+.5)/G.gw,cy=j=>(j+.5)/G.gh;while(!(ci===R.sx&&cj===R.sy)&&guard++<400){let best=null,bv=R.D.get(ci+','+cj);
    for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const k=(ci+di)+','+(cj+dj);const v=R.D.get(k);if(v!=null&&v<bv&&!zBlocked(cx(ci),cy(cj),cx(ci+di),cy(cj+dj))){bv=v;best=[ci+di,cj+dj]}}if(!best)break;pts.push([ci,cj]);[ci,cj]=best}
  pts.reverse();const way=[];pts.forEach(([i,j],n)=>{if(n===pts.length-1)return;way.push(z3W(cx(i),cy(j)))});way.push([x,z]);
  const simp=[];let prev=[g.position.x,g.position.z];way.forEach((w,i)=>{const nx=way[i+1];if(nx){const pa=(w[0]-prev[0])*(nx[1]-w[1])-(w[1]-prev[1])*(nx[0]-w[0]);if(Math.abs(pa)<1e-6)return}simp.push(w);prev=w});
  o.path=simp;const f=o.path.shift();o.tx=f[0];o.tz=f[1]}
/* ================= 🌧️ Clima ================= */
const ZWX={'':'☀️ Despejado',lluvia:'🌧️ Lluvia',nieve:'❄️ Nieve',niebla:'🌫️ Niebla',brasas:'🔥 Brasas y ceniza',tormenta:'⛈️ Tormenta'};
const zWx=()=>((MAP.metas&&MAP.metas._clima)||{}).k||'';
const ZW2={ps:[],k:''};
function zWx2d(){const st=$('mapStage');if(!st||!MAP.open)return;let cv=$('zWxCv');const k=zWx();if(!k){if(cv)cv.hidden=true;return}
  if(!cv){cv=document.createElement('canvas');cv.id='zWxCv';cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2';st.appendChild(cv)}cv.hidden=false;
  const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;if(cv.width!==W){cv.width=W;cv.height=H}const x=cv.getContext('2d');x.clearRect(0,0,W,H);
  const n=k==='niebla'?40:k==='brasas'?90:k==='nieve'?220:300;if(ZW2.k!==k||ZW2.ps.length!==n){ZW2.k=k;ZW2.ps=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,s:Math.random()}))}
  ZW2.ps.forEach(p=>{if(k==='lluvia'||k==='tormenta'){p.x+=2.5;p.y+=14+p.s*6;x.strokeStyle='rgba(180,210,255,.45)';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-3,p.y-12);x.stroke()}
    else if(k==='nieve'){p.x+=Math.sin(performance.now()/900+p.s*9)*.6;p.y+=1+p.s*1.5;x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(p.x,p.y,1+p.s*1.8,0,7);x.fill()}
    else if(k==='brasas'){p.x+=Math.sin(performance.now()/700+p.s*9)*.7;p.y-=.8+p.s;x.fillStyle=`rgba(255,${120+p.s*100|0},40,${.5+.4*Math.sin(performance.now()/200+p.s*20)})`;x.fillRect(p.x,p.y,2,2)}
    else{p.x+=.25+p.s*.3;x.fillStyle='rgba(220,225,235,.07)';x.beginPath();x.arc(p.x,p.y,60+p.s*90,0,7);x.fill()}
    if(p.y>H+20){p.y=-20;p.x=Math.random()*W}if(p.y<-20){p.y=H+20;p.x=Math.random()*W}if(p.x>W+150)p.x=-150});
  if(k==='tormenta'&&Math.random()<.004){x.fillStyle='rgba(230,240,255,.55)';x.fillRect(0,0,W,H)}}
setInterval(()=>{try{if(MAP.open&&zWx()&&!(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'))zWx2d();else{const c=$('zWxCv');if(c&&!zWx())c.hidden=true}}catch(e){}},40);
function z3Wx(){const Q=Z3.T;if(!Q)return;const T=THREE;const k=zWx();const d=z3Dim();
  if(Q.wxK!==k){if(Q.wx){Q.S3.remove(Q.wx);Q.wx.geometry.dispose();Q.wx.material.dispose();Q.wx=null}Q.wxK=k;Q.box.classList.toggle('z3fog',k==='niebla');if(!k||k==='niebla')return;
    const n=k==='brasas'?260:k==='nieve'?900:1400;const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*d.gw;pos[i*3+1]=Math.random()*12;pos[i*3+2]=(Math.random()-.5)*d.gh}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));const m=new T.PointsMaterial({color:k==='brasas'?0xff8a30:k==='nieve'?0xffffff:0x9cc4ff,size:k==='nieve'?.12:k==='brasas'?.1:.06,transparent:true,opacity:k==='nieve'?.9:.7,depthWrite:false,blending:k==='brasas'?T.AdditiveBlending:1});
    Q.wx=new T.Points(g,m);Q.S3.add(Q.wx)}
  if(!Q.wx)return;const a=Q.wx.geometry.attributes.position;const ts=performance.now()/1000;for(let i=0;i<a.count;i++){let y=a.getY(i);if(k==='brasas'){y+=.02;a.setX(i,a.getX(i)+Math.sin(ts+i)*.01)}else if(k==='nieve'){y-=.03;a.setX(i,a.getX(i)+Math.sin(ts+i)*.008)}else{y-=.35;a.setX(i,a.getX(i)+.05)}
    if(y<0)y=12;if(y>12)y=0;if(a.getX(i)>d.gw/2)a.setX(i,-d.gw/2);a.setY(i,y)}a.needsUpdate=true;
  if(k==='tormenta'&&Math.random()<.004){Q.hemi.intensity=2.5;setTimeout(()=>{Q.tod=''},120)}}
{const _xm2=xMenu;xMenu=function(){const r=_xm2.apply(this,arguments);try{if(mapBoss()){const box=document.querySelector('.xmenu');if(box&&!box.querySelector('[data-xm="wx"]')){const b=document.createElement('button');b.type='button';b.dataset.xm='wx';b.innerHTML='<span>🌦️</span><b>Clima: '+ZWX[zWx()]+'</b><small>Lluvia, nieve, niebla, brasas o tormenta, en 2D y 3D</small>';
  b.onclick=async e=>{e.stopPropagation();xClose();const v=await cmbForm('🌦️ Clima',`<label>¿Qué clima?<select name="k">${Object.entries(ZWX).map(([k,n])=>`<option value="${k}"${zWx()===k?' selected':''}>${n}</option>`).join('')}</select></label>`,'Listo');if(!v)return;
    MAP.metas._clima={k:v.k};try{await MESA.db.doc('mapameta/_clima').set({k:v.k})}catch(er){}toast('🌦️ '+ZWX[v.k])};box.insertBefore(b,box.children[5]||null)}}}catch(e){}return r}}
/* ================= 🔮 Concentración: los efectos nuevos usan la salvación que ya existe ================= */
{const _zc=zEfCast;zEfCast=function(s,L,casterTk,casterName){const r=_zc.apply(this,arguments);try{if(r&&r.E&&r.E.co){const p=cmbP(casterTk);if(p&&zEfMine(casterTk))cmbPatch(casterTk,{co:r.E.n,cn:xCnSet(p.cn,'concentrado',0)})}}catch(e){}return r}}
{const _cp=cmbPatch;cmbPatch=function(tk,o){try{if(o&&o.co===null){const n=cmbName(tk);if(tokList().some(t=>zEfGet(tkey(t)).some(e=>e.co&&e.by===n)))setTimeout(()=>zEfConcEnd(n),50)}}catch(e){}return _cp.apply(this,arguments)}}
/* ================= 🌋 Daño del terreno al empezar el turno ================= */
const ZTZT=new Set();
setInterval(()=>{try{const T=cmbT();if(!T)return;const cur=cmbCurE(T);if(!cur||!zEfMine(cur.tk))return;const key=T.cid+':'+cmbTN(T)+':'+cur.tk;if(ZTZT.has(key))return;ZTZT.add(key);
  const t=tokList().find(q=>tkey(q)===cur.tk);if(!t||!t.p)return;const g=cmbGrid();const ty=zTzMeta().tz[cmbCell(g,t.p.x,t.p.y).join()];if(ty&&ZTZ[ty]&&!ZTZ[ty][3])zTzHurt(t,ty)}catch(e){}},1500);
/* engancho todo al ciclo 3D */
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'){z3Lights();z3Wx();Z3.cf=(Z3.cf||0)+1;if(Z3.cf%5===0)z3Cut();
  Object.values(Z3.toks).forEach(o=>{if(o.path&&o.path.length&&o.g&&Math.hypot(o.tx-o.g.position.x,o.tz-o.g.position.z)<.06){const n=o.path.shift();o.tx=n[0];o.tz=n[1]}})}}catch(e){console.warn(e)}return _l.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent=`#z3d.z3night{background:radial-gradient(120% 90% at 50% 40%,#0f1830 0%,#070b16 60%,#020306 100%)}#z3d.z3dusk{background:radial-gradient(120% 90% at 50% 40%,#3a2a3a 0%,#1a1420 60%,#07060a 100%)}
#z3d.z3fog:before{content:'';position:absolute;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse at 30% 40%,rgba(220,226,235,.28),transparent 60%),radial-gradient(ellipse at 75% 65%,rgba(220,226,235,.22),transparent 55%);animation:z3fog 18s ease-in-out infinite alternate}
@keyframes z3fog{from{transform:translateX(-4%)}to{transform:translateX(4%)}}`;document.head.appendChild(st)}
GD_N.unshift(['🌙','Noche, luces, clima y caminar de verdad','En la vista 3D la luz sigue la hora del día de la mesa: de mañana y a la tarde es cálida, y de noche todo queda oscuro y solo iluminan las 🔥 fuentes de luz que pone el master (antorchas, faroles, fogatas), que titilan. Las paredes que tapan a tu ficha (o a la elegida) se vuelven transparentes. Las fichas caminan rodeando las paredes en vez de atravesarlas. El master elige el clima en ✨ → 🌦️ Clima: lluvia, nieve, niebla, brasas o tormenta, y se ve en 2D y 3D. La lava, el ácido y el veneno ahora también lastiman si empezás tu turno parado ahí. Y los hechizos de concentración nuevos usan la tirada de concentración de siempre: si la perdés, se terminan solos.']);

/* ================= 📦 Leer figuras 3D: .glb o .zip (glTF + .bin + texturas) → un solo .glb liviano ================= */
async function z3Read3D(file){await z3Load();const T=THREE;const name=String(file.name||'figura').slice(0,60);if(file.size>300*1024*1024)throw new Error('El archivo pesa '+(file.size/1048576).toFixed(0)+' MB: el máximo es 300 MB');if(file.size>60*1024*1024&&window.innerWidth<700)toast('🧊 Es muy pesado para el celular: si se traba, subilo desde la PC');const u8=new Uint8Array(await file.arrayBuffer());const RAW=20*1024*1024,MAX=12*1024*1024,HARD=24*1024*1024;
  const isGlb=a=>a.length>4&&a[0]===0x67&&a[1]===0x6c&&a[2]===0x54&&a[3]===0x46;
  const parse=(data,path,mgr)=>new Promise((ok,ko)=>z3NewLoader(mgr).parse(data,path||'',ok,e=>ko(new Error('No pude leer el modelo: '+((e&&e.message)||e)))));
  let gl,raw=null;
  if(isGlb(u8)){raw=u8;gl=await parse(u8.buffer)}
  else if(u8[0]===0x50&&u8[1]===0x4b){let files;try{files=fflate.unzipSync(u8)}catch(e){throw new Error('No pude abrir el .zip')}const names=Object.keys(files).filter(n=>!/(^|\/)__MACOSX\//.test(n));
    const glb=names.find(n=>/\.glb$/i.test(n));
    if(glb){raw=files[glb];gl=await parse(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength))}
    else{const gf=names.find(n=>/\.gltf$/i.test(n));if(!gf){const other=names.find(n=>/\.(fbx|obj|blend|stl|dae|3ds|max|usdz?)$/i.test(n));throw new Error(other?'El zip trae un modelo en otro formato ('+other.split('.').pop().toUpperCase()+'). Bajá la versión glTF o GLB':'El zip no trae ningún modelo .gltf ni .glb')}
      const dir=gf.includes('/')?gf.slice(0,gf.lastIndexOf('/')+1):'';const urls={};const mime=n=>/\.png$/i.test(n)?'image/png':/\.jpe?g$/i.test(n)?'image/jpeg':/\.webp$/i.test(n)?'image/webp':/\.ktx2$/i.test(n)?'image/ktx2':'application/octet-stream';
      names.forEach(n=>{urls[n]=URL.createObjectURL(new Blob([files[n]],{type:mime(n)}))});
      const mgr=new T.LoadingManager();mgr.setURLModifier(url=>{let u=decodeURIComponent(String(url).replace(/^\.\//,''));if(urls[dir+u])return urls[dir+u];if(urls[u])return urls[u];const base=u.split('/').pop();const k=names.find(n=>n.split('/').pop()===base);return k?urls[k]:url});
      try{gl=await parse(new TextDecoder().decode(files[gf]),'',mgr)}finally{setTimeout(()=>Object.values(urls).forEach(u=>URL.revokeObjectURL(u)),20000)}}}
  else throw new Error('Ese archivo no es .glb ni .zip');
  const dg={o:+(file.size/1048576).toFixed(1),p:'original'};try{const tx=new Set();let vc=0,nm=0,vt=0;gl.scene.traverse(x=>{if(!x.isMesh)return;nm++;vt+=x.geometry.attributes.position?x.geometry.attributes.position.count:0;if(x.geometry.attributes.color)vc=1;(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>{if(m&&m.map&&m.map.image)tx.add((m.map.image.width||0)+'×'+(m.map.image.height||0))})});dg.m=nm;dg.v=vt;dg.tx=[...tx].join(', ')||'sin textura de color';dg.vc=vc}catch(e){}
  let out=raw;
  /* textura «shaded» como color base, y mallas enormes (más de 250 mil puntos) se achican: en el celular se trababan o se veían mal */
  let fixMat=false;try{gl.scene.traverse(x=>{if(!x.isMesh)return;(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>{if(m&&!m.map&&m.emissiveMap){m.map=m.emissiveMap;m.map.colorSpace=T.SRGBColorSpace;m.color&&m.color.set(0xffffff);m.emissiveMap=null;m.emissive&&m.emissive.set(0);fixMat=true}})})}catch(e){}
  if(fixMat){dg.p='textura arreglada';dg.tx=dg.tx==='sin textura de color'?'(venía como brillo)':dg.tx}
  if((dg.v||0)>250000){try{toast('🧊 La figura tiene '+Math.round(dg.v/1000)+' mil puntos: la achico para que ande en el celular…');await z3Decimate(gl.scene,Math.max(.15,200000/dg.v));dg.p=(fixMat?'textura arreglada, ':'')+'malla achicada para el celular';let v2=0;gl.scene.traverse(x=>{if(x.isMesh&&x.geometry.attributes.position)v2+=x.geometry.attributes.position.count});dg.v2=v2;fixMat=true}catch(e){console.warn(e)}}
  if(!out||out.byteLength>RAW||fixMat){let best=out;const exp=async mt=>{try{return new Uint8Array(await new T.GLTFExporter().parseAsync(gl.scene,{binary:true,maxTextureSize:mt,animations:gl.animations||[]}))}catch(e){return null}};
    for(const mt of [2048,1024]){toast('🧊 Achicando texturas ('+mt+' px)…');dg.p='texturas a '+mt+' px';const o2=await exp(mt);if(!o2){if(best)break;throw new Error('No pude preparar el modelo')}if(!best||o2.byteLength<best.byteLength)best=o2;if(o2.byteLength<=MAX)break}
    if(best.byteLength>MAX){let ratio=Math.max(.02,Math.min(.8,MAX/best.byteLength*.9));for(let k=0;k<4&&best.byteLength>MAX;k++){toast('🧊 Simplificando la malla ('+Math.round(ratio*100)+'% de los polígonos)…');dg.p='texturas achicadas y malla al '+Math.round(ratio*100)+'%';try{await z3Decimate(gl.scene,ratio)}catch(e){console.warn(e);break}const o3=await exp(1024);if(o3&&o3.byteLength<best.byteLength)best=o3;ratio=Math.max(.3,Math.min(.8,MAX/best.byteLength*.9))}}
    if(best.byteLength>HARD){toast('🧊 Achicando texturas (512 px)…');const o4=await exp(512);if(o4&&o4.byteLength<best.byteLength){best=o4;dg.p+=', texturas a 512 px'}}
    out=best}
  let z=null;try{z=fflate.gzipSync(out,{level:6})}catch(e){}const useZ=z&&z.byteLength<out.byteLength*.95;const fin=useZ?z:out;
  if(fin.byteLength>HARD)throw new Error('Aun achicado pesa '+(fin.byteLength/1048576).toFixed(1)+' MB (máximo 24). Probá con un modelo más simple');out=fin;
  let bin='';const CH=0x8000;for(let i=0;i<out.length;i+=CH)bin+=String.fromCharCode.apply(null,out.subarray(i,i+CH));
  dg.s=+(out.byteLength/1048576).toFixed(1);return{b:(useZ?'data:application/gzip;base64,':'data:model/gltf-binary;base64,')+btoa(bin),n:name.replace(/\.zip$/i,'.glb'),kb:Math.round(out.byteLength/1024),dg}}
async function z3SaveModel(file,id){if(!MESA.db||!MESA.uid)throw new Error('Entrá a la mesa (sala) para subir figuras 3D');const R=await z3Read3D(file);await MESA.db.doc('modelos3d/'+id).set({b:R.b,n:R.n,at:Date.now(),by:MESA.uid});return{id,n:R.n,at:Date.now()}}

/* ================= 🎭 Formas de Muchos Rostros: cambiar imagen y elegir imagen o figura 3D ================= */
function kpRec(url){if(!url)return null;if(/^id:/.test(url))return(S.ids||[]).find(x=>'id:'+x.id===url)||null;S.formaInfo=S.formaInfo||{};return S.formaInfo[url]||(S.formaInfo[url]={})}
function kpApply3D(url){const r=kpRec(url);if(r&&r.v3==='3d'&&r.m3d)S.m3d=r.m3d;else if(S.m3dF)delete S.m3d;S.m3dF=!!(r&&r.v3==='3d'&&r.m3d)}
{const _ke=kpEdit;kpEdit=async function(url){const r0=await _ke.apply(this,arguments);try{const b=document.querySelector('.kpF');if(!b||b.querySelector('.kp3'))return r0;const isNew=!url;const rec=url?kpRec(url):null;
  let v3=(rec&&rec.v3)||'img',m3=(rec&&rec.m3d)||null,img2=null,file3=null;const custom=!url||/^id:/.test(url);
  const sec=document.createElement('div');sec.className='kp3';sec.style.cssText='border:1px solid var(--line);border-radius:12px;padding:8px;margin:6px 0;display:flex;flex-direction:column;gap:6px';
  const draw=()=>{sec.innerHTML=`<b>¿Cómo se ve en el mapa 3D?</b><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="${v3==='img'?'go':'ghost'}" data-k3="img">🖼️ Imagen</button><button type="button" class="${v3==='3d'?'go':'ghost'}" data-k3="3d">🧊 Figura 3D</button></div>`+
    (v3==='3d'?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><label class="ghost btnlike">📦 ${m3||file3?'Cambiar':'Subir'} figura (.glb / .zip)<input type="file" accept=".glb,.zip,model/gltf-binary,application/zip" hidden data-k3f></label><small class="muted">${file3?'✅ '+esc(file3.name)+' (se sube al guardar)':m3?'✅ '+esc(m3.n||'figura cargada'):'Sin figura todavía'}</small></div>`:'')+
    (!custom?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><label class="ghost btnlike">📷 Cambiar la imagen de esta forma<input type="file" accept="image/*" hidden data-k3i></label>${img2?'<img src="'+esc(img2)+'" style="width:40px;height:40px;object-fit:cover;border-radius:8px">':(rec&&rec.img?'<small class="muted">✅ con imagen propia</small>':'')}</div>`:'');
    sec.querySelectorAll('[data-k3]').forEach(x=>x.onclick=()=>{v3=x.dataset.k3;draw()});const fi=sec.querySelector('[data-k3f]');if(fi)fi.onchange=()=>{file3=fi.files[0]||null;draw()};
    const ii=sec.querySelector('[data-k3i]');if(ii)ii.onchange=async()=>{const f=ii.files[0];if(!f)return;try{img2=await kpSmall(f);if(b.querySelector('.kpPv'))b.querySelector('.kpPv').innerHTML='<img src="'+esc(img2)+'" alt="">';draw()}catch(e){toast('No se pudo leer esa imagen')}}};
  draw();const btns=b.querySelector('.kgB');b.insertBefore(sec,btns);
  const ok=b.querySelector('[data-k=ok]');const orig=ok.onclick;ok.onclick=async function(){const before=new Set((S.ids||[]).map(x=>x.id));
    if(v3==='3d'&&!m3&&!file3)return toast('🧊 Subí la figura 3D o elegí 🖼️ Imagen');
    let m=m3;if(v3==='3d'&&file3){ok.disabled=true;toast('🧊 Preparando la figura…');try{const fid=MESA.uid+'_'+S.id+'_'+(url?String(url).replace(/[^\w]/g,'').slice(-24):Date.now().toString(36));m=await z3SaveModel(file3,fid)}catch(e){ok.disabled=false;return toast('🧊 '+(e.message||e))}ok.disabled=false}
    const r=orig.apply(this,arguments);let u=url;if(isNew){const c=(S.ids||[]).find(x=>!before.has(x.id));if(c)u='id:'+c.id}
    const R=kpRec(u);if(R){R.v3=v3;if(m)R.m3d=m;if(img2&&!custom){R.img=img2;if(S.formaUrl===u)S.portrait=img2}if(S.formaUrl===u)kpApply3D(u);save();try{renderMesa&&renderMesa()}catch(e){}}return r}}catch(e){console.warn(e)}return r0}}
{const _ku=kpUse;kpUse=async function(url){const r=await _ku.apply(this,arguments);try{const R=kpRec(url);if(R&&R.img&&S.formaUrl===url){S.portrait=R.img}kpApply3D(url);save();try{renderMesa&&renderMesa()}catch(e){}}catch(e){}return r}}
{const _kc=kpUseC;kpUseC=async function(id){const r=await _kc.apply(this,arguments);try{kpApply3D('id:'+id);save()}catch(e){}return r}}
GD_N.unshift(['📦','Figuras 3D en .zip y formas con figura 3D','Ahora podés subir la figura 3D en .zip (como las que bajás de Sketchfab: un .gltf con su .bin y sus texturas) además de .glb. La app la junta en un solo archivo y, si pesa mucho, le achica las texturas sola. Y en 🎭 Formas, al editar cualquier forma (✏️) podés cambiarle la imagen y elegir cómo se ve en el mapa 3D: 🖼️ Imagen o 🧊 Figura 3D, con su propia figura. Cuando cambiás de forma, también cambia la figura en el mapa.']);
/* partículas redondas y suaves (llamas, chispas, orbes, lluvia) */
function z3DotTex(){if(Z3.dot)return Z3.dot;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);Z3.dot=new THREE.CanvasTexture(c);return Z3.dot}
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T&&window.THREE){const tx=z3DotTex();const fix=m=>{if(m&&m.isSpriteMaterial&&!m.map&&!m.userData.dot){m.map=tx;m.userData.dot=1;m.needsUpdate=true}};
  Z3.T.fxG.children.forEach(s=>fix(s.material));(Z3.T.pl||[]).forEach(p=>fix(p.f.material));if(Z3.T.wx&&!Z3.T.wx.material.map){Z3.T.wx.material.map=tx;Z3.T.wx.material.needsUpdate=true}}}catch(e){}return _l.apply(this,arguments)}}

/* figura plana: mira a la izquierda o derecha según el giro de la ficha */
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on)Object.values(Z3.toks).forEach(o=>{if(o.mdl||!o.t)return;const has=o.t.t==='f'?o.t.f.rot!=null:o.t.p&&o.t.p.rot!=null;if(!has)return;const g=o.g;if(Math.hypot((o.tx??0)-g.position.x,(o.tz??0)-g.position.z)>.02)return;
  const r=kRotOf(o.t)*Math.PI/180;const sx=Math.sin(r),sz=-Math.cos(r);const rx=Math.cos(Z3.az)*sx-Math.sin(Z3.az)*sz;if(Math.abs(rx)>.2)o.face=rx<0?-1:1})}catch(e){}return _l.apply(this,arguments)}}
/* ↺ ↻ en 3D giran al toque */
{const _krs2=kRotSet;kRotSet=function(){const r=_krs2.apply(this,arguments);try{if(Z3.on)setTimeout(()=>z3Sync(),60)}catch(e){}return r}}
/* 3) barra de la ficha: en dos filas si no entra (nada queda escondido) */
{const st=document.createElement('style');st.textContent=`#mapSel{flex-wrap:wrap!important;overflow-x:visible!important;justify-content:center!important;row-gap:4px!important;max-width:min(96vw,980px)!important}
/* 4) ventanas largas (crear criatura, invocar…): con scroll y los botones siempre a la vista */
#cmbAsk .ca,.ca{max-height:min(92vh,900px);overflow-y:auto;overscroll-behavior:contain}.ca .cab{position:sticky;bottom:-16px;background:var(--card);padding:10px 0 6px;margin-bottom:-6px;z-index:1;box-shadow:0 -8px 12px -8px rgba(0,0,0,.35)}
#cmbAsk{overflow-y:auto}.xm{max-height:min(92vh,900px)}`;document.head.appendChild(st)}
/* 5) clima en 3D: capa de pantalla (lluvia en diagonal, nieve, brasas) en vez de partículas flotando */
z3Wx=function(){const Q=Z3.T;if(!Q)return;if(Q.wx){Q.S3.remove(Q.wx);Q.wx.geometry.dispose();Q.wx.material.dispose();Q.wx=null}const k=zWx();Q.box.classList.toggle('z3fog',k==='niebla');
  let cv=Q.box.querySelector('#z3wx');if(!k||k==='niebla'){if(cv)cv.hidden=true;return}if(!cv){cv=document.createElement('canvas');cv.id='z3wx';cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';Q.box.insertBefore(cv,Q.box.querySelector('.z3bar'))}cv.hidden=false;
  const W=Q.box.clientWidth,H=Q.box.clientHeight;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}zWxDraw(cv.getContext('2d'),W,H,k,Z3W);
  if(k==='tormenta'&&Math.random()<.004){Q.hemi.intensity=2.5;setTimeout(()=>{Q.tod=''},120)}};
const Z3W={ps:[],k:''};
function zWxDraw(x,W,H,k,P){x.clearRect(0,0,W,H);const n=k==='brasas'?110:k==='nieve'?260:k==='tormenta'?420:340;if(P.k!==k||P.ps.length!==n||P.W!==W){P.k=k;P.W=W;P.ps=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,s:Math.random()}))}const ts=performance.now();
  if(k==='lluvia'||k==='tormenta'){x.lineCap='round';P.ps.forEach(p=>{const sp=12+p.s*10;p.x+=sp*.28;p.y+=sp;const L=10+p.s*14;x.strokeStyle=`rgba(190,215,255,${.25+p.s*.35})`;x.lineWidth=.8+p.s*.9;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-L*.28,p.y-L);x.stroke();if(p.y>H+20){p.y=-20-Math.random()*40;p.x=Math.random()*(W+200)-200}})}
  else if(k==='nieve'){P.ps.forEach(p=>{p.x+=Math.sin(ts/1100+p.s*12)*.5+.15;p.y+=.6+p.s*1.4;const r=.8+p.s*2.4;x.fillStyle=`rgba(255,255,255,${.45+p.s*.5})`;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill();if(p.y>H+10){p.y=-10;p.x=Math.random()*W}if(p.x>W+10)p.x=-10})}
  else if(k==='brasas'){x.globalCompositeOperation='lighter';P.ps.forEach(p=>{p.x+=Math.sin(ts/800+p.s*20)*.6;p.y-=.5+p.s*1.1;const a=.35+.45*Math.max(0,Math.sin(ts/240+p.s*30));const r=1+p.s*2.2;const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r*3);g.addColorStop(0,`rgba(255,${150+p.s*80|0},60,${a})`);g.addColorStop(1,'rgba(255,90,0,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,r*3,0,7);x.fill();if(p.y<-12){p.y=H+12;p.x=Math.random()*W}});x.globalCompositeOperation='source-over'}}
/* el clima 2D usa el mismo dibujo lindo */
zWx2d=function(){const st=$('mapStage');if(!st||!MAP.open)return;let cv=$('zWxCv');const k=zWx();if(!k||k==='niebla'){if(cv)cv.hidden=true;st.classList.toggle('zFog2d',k==='niebla');return}st.classList.remove('zFog2d');
  const sc=$('mapScroll');if(!sc)return;if(cv&&cv.parentNode!==sc.parentNode){cv.remove();cv=null}
  if(!cv){cv=document.createElement('canvas');cv.id='zWxCv';cv.style.cssText='position:absolute;pointer-events:none;z-index:1';sc.parentNode.appendChild(cv)}cv.hidden=false;
  cv.style.left=sc.offsetLeft+'px';cv.style.top=sc.offsetTop+'px';const W=sc.clientWidth,H=sc.clientHeight;if(!W||!H)return;cv.style.width=W+'px';cv.style.height=H+'px';if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}zWxDraw(cv.getContext('2d'),W,H,k,ZW2)};
{const st=document.createElement('style');st.textContent=`#mapStage.zFog2d:after{position:absolute;content:'';position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 30% 40%,rgba(220,226,235,.3),transparent 60%),radial-gradient(ellipse at 75% 65%,rgba(220,226,235,.25),transparent 55%);animation:z3fog 18s ease-in-out infinite alternate}`;document.head.appendChild(st)}
/* entorno de reflejos para modelos metálicos/brillantes (si no, se ven negros); se atenúa de noche */
{const _l=z3Loop;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q&&window.THREE&&THREE.RoomEnvironment){if(!Q.env){const pm=new THREE.PMREMGenerator(Q.R);Q.env=pm.fromScene(new THREE.RoomEnvironment(),.04).texture;Q.S3.environment=Q.env;pm.dispose()}
  const t=z3Tod();const ei=t==='noche'?.12:t==='dia'?.55:.38;if(Q.S3.environmentIntensity!==ei)Q.S3.environmentIntensity=ei}}catch(e){}return _l.apply(this,arguments)}}

/* ================= ⚡ Rendimiento y celular ================= */
const ZAPK=!!window.HojaApp,ZPHONE=()=>window.innerWidth<700;
try{document.documentElement.classList.toggle('isApk',ZAPK)}catch(e){}
/* el pellizco no agranda la página (solo el mapa con su propio zoom) */
try{document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1&&!(e.target.closest&&e.target.closest('#mapScroll,#z3d,#mkWrap,#rfWrap')))e.preventDefault()},{passive:false})}catch(e){}
/* 3D: si no pasa nada, dibuja a 30 cuadros por segundo; con movimiento vuelve a 60 */
{const _l=z3Loop;let last=0;z3Loop=function(){const now=performance.now();if(Z3.on&&Z3.T){const busy=(Z3.fx&&Z3.fx.length)||(Z3.sh&&Z3.sh.length)||Z3.azT!=null||Z3.zT!=null||Object.values(Z3.toks).some(o=>o.tx!=null&&Math.hypot(o.tx-o.g.position.x,o.tz-o.g.position.z)>.01||o.mix)||document.querySelector('#z3cv:active');
  const min=busy?0:(ZAPK?40:32);if(now-last<min){requestAnimationFrame(z3Loop);return}last=now}return _l.apply(this,arguments)}}
/* luces que no se usan: apagadas del todo (no cuestan) */
{const _zl=z3Lights;z3Lights=function(){const r=_zl.apply(this,arguments);try{(Z3.T.pl||[]).forEach(p=>{const on=p.L.intensity>0;if(p.L.visible!==on)p.L.visible=on;if(p.f.visible!==on)p.f.visible=on})}catch(e){}return r}}
/* sombras y nitidez: en la app del celular un poco más livianas (casi no se nota) */
{const _o=z3Open;z3Open=async function(){const r=await _o.apply(this,arguments);try{const Q=Z3.T;if(Q&&ZAPK){Q.R.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));Q.sun.shadow.mapSize.set(1024,1024);if(Q.sun.shadow.map){Q.sun.shadow.map.dispose();Q.sun.shadow.map=null}z3Size()}}catch(e){}return r}}
/* mini hoja: botón para achicarla y ver el mapa; en celular más compacta */
{const _om6=openMini;openMini=function(key,id){const r=_om6.apply(this,arguments);try{const box=$('mapMini');const x=box&&box.querySelector('.msHead .msX');if(x&&!box.querySelector('.msMinB')){const b=document.createElement('button');b.className='msX msMinB';b.type='button';b.title='Achicar / agrandar';b.textContent=box.classList.contains('msMin')?'▴':'▾';
  b.onclick=ev=>{ev.stopPropagation();box.classList.toggle('msMin');b.textContent=box.classList.contains('msMin')?'▴':'▾';try{localStorage.setItem('msMin',box.classList.contains('msMin')?'1':'')}catch(e){}};x.before(b)}
  if(box&&box.dataset.mmInit!=='1'){box.dataset.mmInit='1';try{if(localStorage.getItem('msMin')==='1'&&ZPHONE())box.classList.add('msMin')}catch(e){}}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`
#mapMini .msHead{display:flex;align-items:center;gap:6px}#mapMini .msMinB{margin-left:auto}#mapMini .msMinB+.msX{margin-left:0}
#mapMini.msMin{max-height:none!important;overflow:hidden}@media (min-width:701px){#mapMini.msMin{bottom:auto!important}}#mapMini.msMin>*:not(.msHead):not(.msHp){display:none!important}
@media (max-width:700px){#mapMini{font-size:12.5px!important;padding:8px!important;max-height:52vh;top:auto!important;bottom:6px!important;left:6px!important;right:6px!important;width:auto!important;border-radius:14px}
 #mapMini button{padding:4px 7px;font-size:12px}#mapMini .msPic{width:38px!important;height:38px!important}#mapMini .msName{font-size:15px}#mapMini .msAttrs>*{padding:3px 2px}
 #mapSel{font-size:12px}#mapSel button{padding:3px 7px!important;font-size:12px!important}}
html.isApk #mapSel,html.isApk #z3d .z3bar button,html.isApk #z3info button{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html.isApk #mapSel{background:var(--card)!important}html.isApk #z3d .z3bar button{background:rgba(16,21,32,.88)}`;document.head.appendChild(st)}
GD_N.unshift(['⚡','Más fluido y cómodo en el celular','La app corre más liviana: las capas del mapa ya no crecen sin límite con el zoom, la vista 3D descansa cuando no pasa nada y las luces apagadas no consumen. En el celular la mini hoja es más compacta y abajo, y con ▾ la achicás a una barrita para ver el mapa (▴ la vuelve a abrir). Pellizcar ya no agranda toda la app: solo hace zoom en el mapa.']);
/* en celular la mini hoja queda justo arriba de la barra de la ficha */
setInterval(()=>{try{if(!ZPHONE())return;const m=$('mapMini');if(!m||m.hidden||m.dataset.zmv)return;const sel=$('mapSel');const body=m.parentNode;let b=6;if(sel&&!sel.hidden&&sel.offsetHeight){const rs=sel.getBoundingClientRect(),rb=body.getBoundingClientRect();b=Math.max(6,Math.round(rb.bottom-rs.top+6))}const v=b+'px';if(m.style.getPropertyValue('bottom')!==v)m.style.setProperty('bottom',v,'important')}catch(e){}},400);

/* simplificar la malla (menos polígonos) y compactar los vértices: sirve también para modelos con esqueleto */
async function z3Decimate(root,ratio){const MS=window.MeshoptSimplifier;await MS.ready;const T=THREE;
  root.traverse(m=>{if(!m.isMesh||!m.geometry||!m.geometry.attributes.position)return;const g=m.geometry;const P=g.attributes.position;const n=P.count;if(n<300)return;
    let idx=g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:n},(_,i)=>i);const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=P.getX(i);pos[i*3+1]=P.getY(i);pos[i*3+2]=P.getZ(i)}
    const groups=g.groups&&g.groups.length?g.groups:[{start:0,count:idx.length,materialIndex:0}];const outI=[];const ng=[];let off=0;
    groups.forEach(gr=>{const sub=idx.subarray(gr.start,gr.start+gr.count);const tgt=Math.max(36,Math.floor(sub.length*ratio/3)*3);let r=sub;if(tgt<sub.length){try{r=MS.simplify(sub,pos,3,tgt,.03)[0]}catch(e){r=sub}}outI.push(r);ng.push({start:off,count:r.length,materialIndex:gr.materialIndex});off+=r.length});
    const all=new Uint32Array(off);let o=0;outI.forEach(a=>{all.set(a,o);o+=a.length});
    const map=new Int32Array(n).fill(-1);let u=0;for(let i=0;i<all.length;i++){const v=all[i];if(map[v]<0)map[v]=u++}const back=new Uint32Array(u);for(let i=0;i<n;i++)if(map[i]>=0)back[map[i]]=i;
    const remapAttr=a=>{const isz=a.itemSize;const il=!!a.isInterleavedBufferAttribute;const src=il?a.data.array:a.array;const st=il?a.data.stride:isz,of=il?a.offset:0;const C=(src&&src.constructor)||Float32Array;const arr=new C(u*isz);for(let j=0;j<u;j++)for(let k=0;k<isz;k++)arr[j*isz+k]=src[back[j]*st+of+k];return new T.BufferAttribute(arr,isz,a.normalized)};
    const G=new T.BufferGeometry();Object.keys(g.attributes).forEach(k=>G.setAttribute(k,remapAttr(g.attributes[k])));
    Object.keys(g.morphAttributes||{}).forEach(k=>{G.morphAttributes[k]=g.morphAttributes[k].map(remapAttr)});G.morphTargetsRelative=g.morphTargetsRelative;
    const NI=u>65535?new Uint32Array(all.length):new Uint16Array(all.length);for(let i=0;i<all.length;i++)NI[i]=map[all[i]];G.setIndex(new T.BufferAttribute(NI,1));
    if(g.groups&&g.groups.length)ng.forEach(x=>G.addGroup(x.start,x.count,x.materialIndex));G.computeBoundingBox();G.computeBoundingSphere();m.geometry=G;g.dispose()})}

/* ================= 🛡️ El master edita la hoja y las cosas de cualquier jugador ================= */
let MEDIT=null,MEDT=0;const zIsBoss=()=>{try{return mapBoss()||(typeof masterId==='function'&&masterId()===MESA.uid)||MESA.owner}catch(e){return false}};
function zMeditStart(){if(!VIEW||!zIsBoss()||!MESA.db)return;const en=curEntry();if(!en||en.key===MESA.uid)return;MEDIT={key:en.key,id:en.char.id,name:en.char.name||'',player:VIEW.player||''};
  S=JSON.parse(JSON.stringify(en.char));VIEW=null;curThemeKey=null;buildAll();renderBanner();window.scrollTo({top:0});toast('✏️ Editando la hoja de '+(MEDIT.name||'el jugador')+': los cambios le llegan solos')}
function zMeditSend(){if(!MEDIT||!S||S.id!==MEDIT.id||DB.chars.includes(S))return;clearTimeout(MEDT);MEDT=setTimeout(()=>{if(!MEDIT||!S||S.id!==MEDIT.id||DB.chars.includes(S))return;const c=JSON.parse(JSON.stringify(S));
  MESA.db.doc('medit/'+MEDIT.key+'__'+MEDIT.id).set({c,at:Date.now(),by:MESA.uid,bn:myName()}).then(()=>{const b=$('meditSt');if(b)b.textContent='✅ guardado'}).catch(e=>toast('No se pudo mandar el cambio: '+(e.message||e)))},700)}
function zMeditEnd(){if(!MEDIT)return;if(MEDT){clearTimeout(MEDT);const keep=MEDIT;MEDT=0;try{const c=JSON.parse(JSON.stringify(S));if(S&&S.id===keep.id&&!DB.chars.includes(S))MESA.db.doc('medit/'+keep.key+'__'+keep.id).set({c,at:Date.now(),by:MESA.uid,bn:myName()})}catch(e){}}
  MEDIT=null;S=DB.chars.find(c=>c.id===DB.cur)||DB.chars[0];curThemeKey=null;buildAll();renderBanner();toast('Volviste a tus personajes')}
{const _sv=save;save=function(){if(MEDIT){const b=$('meditSt');if(b)b.textContent='💾 guardando…';zMeditSend();return}return _sv.apply(this,arguments)}}
{const _rb=renderBanner;renderBanner=function(){const r=_rb.apply(this,arguments);try{const b=$('viewBanner');if(!b)return r;
  if(MEDIT){b.hidden=false;b.innerHTML=`<div class="vb-top" style="border-color:#e3b341"><span>🛡️ Estás <b>editando como master</b> la hoja de <b>${esc(S.name||MEDIT.name||'')}</b>${MEDIT.player?' · jugador: '+esc(MEDIT.player):''}. Todo lo que cambies le llega solo. <small id="meditSt" class="muted"></small></span><button id="meditEnd">✅ Terminar</button></div>`;$('meditEnd').onclick=zMeditEnd;return r}
  if(VIEW&&zIsBoss()&&VIEW.key&&VIEW.key!==MESA.uid&&!b.querySelector('#meditGo')){const top=b.querySelector('.vb-top');if(top){const bt=document.createElement('button');bt.id='meditGo';bt.textContent='✏️ Editar como master';bt.onclick=zMeditStart;top.appendChild(bt)}}}catch(e){}return r}}
/* si el master cambia de personaje con el selector, termina la edición sin mezclar nada */
document.addEventListener('change',e=>{if(MEDIT&&e.target&&e.target.id==='charSel')zMeditEnd()},true);
{const _ev=exitView;exitView=function(){if(MEDIT){zMeditEnd();return}return _ev.apply(this,arguments)}}
{const _ov=openView;openView=function(){if(MEDIT)zMeditEnd();return _ov.apply(this,arguments)}}
/* el jugador recibe los cambios del master (también si estaba desconectado) */
const ZMED={subs:{},seen:{}};try{ZMED.seen=JSON.parse(localStorage.getItem('meditSeen')||'{}')}catch(e){}
function zMeditApply(id,d){if(!d||!d.c||!d.at)return;if((ZMED.seen[id]||0)>=d.at)return;const i=DB.chars.findIndex(c=>c.id===id);if(i<0)return;ZMED.seen[id]=d.at;try{localStorage.setItem('meditSeen',JSON.stringify(ZMED.seen))}catch(e){}
  const nc=Object.assign({},d.c,{id});const wasCur=S&&S.id===id&&!VIEW;DB.chars[i]=nc;if(wasCur){S=nc;try{buildAll()}catch(e){}}save();toast('🛡️ El master editó la hoja de '+(nc.name||'tu personaje'));try{if(MAP.mini&&MAP.mini.id===id)openMini(MAP.mini.key,id)}catch(e){}}
setInterval(()=>{try{if(!MESA.db||!MESA.uid)return;const want=new Set(DB.chars.map(c=>c.id));Object.keys(ZMED.subs).forEach(id=>{if(!want.has(id)||ZMED.subs[id].db!==MESA.db){try{ZMED.subs[id].off()}catch(e){}delete ZMED.subs[id]}});
  want.forEach(id=>{if(ZMED.subs[id])return;const ref=MESA.db.doc('medit/'+MESA.uid+'__'+id);const off=ref.onSnapshot(s=>{try{const d=s&&s.exists&&(typeof s.data==='function'?s.data():null);if(d)zMeditApply(id,d)}catch(e){}},()=>{});ZMED.subs[id]={off:typeof off==='function'?off:()=>{},db:MESA.db}})}catch(e){}},3000);
GD_N.unshift(['🛡️','El master edita las hojas de los jugadores','El master abre la hoja de cualquier jugador (desde la mesa o con 📜 Hoja en el mapa) y toca ✏️ Editar como master: puede cambiar todo (vida, estadísticas, hechizos, inventario, objetos, notas). Los cambios se guardan solos y le llegan al jugador al instante; si no estaba conectado, los recibe al entrar a la sala. Con ✅ Terminar vuelve a sus personajes.']);

function z3PickGround(ev){const Q=Z3.T;if(!Q||!Q.ground)return null;const cv=$('z3cv');const r=cv.getBoundingClientRect();const v=new THREE.Vector2((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);const rc=new THREE.Raycaster();rc.setFromCamera(v,Q.cam);const gh=rc.intersectObject(Q.ground);if(!gh.length)return null;const p=gh[0].point;const d=z3Dim();const x=(p.x+d.gw/2)/d.gw,y=(p.z+d.gh/2)/d.gh;return x<0||y<0||x>1||y>1?null:{x,y}}
/* ⚡ la sincronización 3D se agrupa (como mucho cada 150 ms) */
{const _s=z3Sync;let pend=0,last=0;z3Sync=function(force){if(force)return _s.apply(this,arguments);const now=performance.now();if(now-last>150){last=now;return _s.apply(this,arguments)}if(!pend)pend=setTimeout(()=>{pend=0;last=performance.now();_s()},160)}}
/* ⚡ sombras más livianas */
{const _o2=z3Open;z3Open=async function(){const r=await _o2.apply(this,arguments);try{const Q=Z3.T;if(Q){Q.R.shadowMap.type=1;Q.R.shadowMap.needsUpdate=true}}catch(e){}return r}}

/* ================= 🗿 Objetos 3D sueltos del master (árboles, estatuas, cofres…) ================= */
const ZPR={pino:['🌲','Pino',2.4],arbol:['🌳','Árbol',2.2],arbusto:['🌿','Arbusto',.8],roca:['🪨','Roca',.9],estatua:['🗿','Estatua',2.2],cofre:['🧰','Cofre',.7],barril:['🛢️','Barril',1],cajon:['📦','Cajón',.8],mesa:['🪑','Mesa',.8],columna:['🏛️','Columna',2.6],brasero:['🔥','Brasero',1.1],fogata:['🔥','Fogata',.6]};
const zProps=()=>{const m=(MAP.metas||{})[MAP.view||'main']||{};return Array.isArray(m.props)?m.props:[]};
let ZPA=null;
async function zPropsSave(list){const id=MAP.view||'main';MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{props:list});try{await MESA.db.doc('mapameta/'+id).set({props:list},{merge:true})}catch(e){toast('No se pudo guardar el objeto')}zPropsDraw2d();try{if(Z3.on){Z3.prk='';z3Props()}}catch(e){}}
async function zPropsTool(){if(!mapBoss())return;const L=zProps();const b=xModal('🗿 Objetos 3D del mapa',`<p class="muted" style="margin:0 0 6px">Elegí un objeto y tocá el mapa (2D o 3D) donde va. Se ven en 2D como ícono y en 3D con volumen.</p>
  <div class="xbtns" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px">${Object.entries(ZPR).map(([k,v])=>`<button type="button" data-pk="${k}">${v[0]} ${v[1]}</button>`).join('')}<button type="button" data-pk="glb">📦 Subir mío (.glb/.zip)</button></div>
  <div class="kgF3" style="margin-top:8px"><label>Tamaño<select id="zpS">${[['.6','Chico'],['1','Normal'],['1.5','Grande'],['2.2','Enorme']].map(([v,n])=>`<option value="${v}"${v==='1'?' selected':''}>${n}</option>`).join('')}</select></label><label>Girado<select id="zpR">${[0,45,90,135,180,225,270,315].map(g=>`<option value="${g}">${g}°</option>`).join('')}</select></label></div>
  ${L.length?`<div style="margin-top:8px"><b>En este mapa (${L.length})</b><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">${L.map((p,i)=>`<button type="button" class="ghost" data-pdel="${i}" title="Quitar">${(ZPR[p.k]||['📦'])[0]} ${esc(p.n||(ZPR[p.k]||['','Objeto'])[1])} ✖</button>`).join('')}</div><button type="button" class="ghost" data-pdel="all" style="margin-top:6px">🗑️ Quitar todos</button></div>`:''}`,{});
  b.querySelectorAll('[data-pdel]').forEach(x=>x.onclick=()=>{const v=x.dataset.pdel;const l=zProps().slice();if(v==='all'){if(!confirm('¿Quitar todos los objetos de este mapa?'))return;zPropsSave([])}else{l.splice(+v,1);zPropsSave(l)}xClose();setTimeout(zPropsTool,120)});
  b.querySelectorAll('[data-pk]').forEach(x=>x.onclick=async()=>{const k=x.dataset.pk;const s=+$('zpS').value||1,r=+$('zpR').value||0;
    if(k==='glb'){const inp=document.createElement('input');inp.type='file';inp.accept='.glb,.zip,model/gltf-binary,application/zip';inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;xClose();toast('🧊 Preparando el objeto…');try{const m=await z3SaveModel(f,MESA.uid+'_prop_'+Date.now().toString(36));zPropArm({k:'glb',m3d:m,n:m.n.replace(/\.glb$/i,''),s,r})}catch(e){toast('🧊 '+(e.message||e))}};inp.click();return}
    xClose();zPropArm({k,s,r})})}
function zPropArm(o){ZPA=o;const st=$('mapStage');let pad=$('zPropPad');if(!pad){pad=document.createElement('div');pad.id='zPropPad';pad.style.cssText='position:absolute;inset:0;z-index:46;cursor:copy';st.appendChild(pad)}
  pad.onclick=ev=>{ev.stopPropagation();const p=stageXY(ev);zPropPlace(p.x,p.y)};toast('📍 Tocá el mapa donde va '+((ZPR[o.k]||['📦',o.n||'el objeto'])[1]||'')+' (tocá de nuevo para poner otro · ✖ en la barra para terminar)');
  let bar=$('zPropBar');if(!bar){bar=document.createElement('div');bar.id='zPropBar';bar.style.cssText='position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:99999;background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:12px;padding:6px 10px;display:flex;gap:8px;align-items:center;box-shadow:0 6px 20px #0007';document.body.appendChild(bar)}
  bar.innerHTML=`<span>${(ZPR[o.k]||['📦'])[0]} Colocando ${esc((ZPR[o.k]||['',o.n||'objeto'])[1])}</span><button type="button" id="zPropX">✖ Terminar</button>`;$('zPropX').onclick=zPropEnd}
function zPropEnd(){ZPA=null;const p=$('zPropPad');if(p)p.remove();const b=$('zPropBar');if(b)b.remove()}
function zPropPlace(x,y){if(!ZPA)return;const g=cmbGrid();const q={x:(Math.floor(x*g.gw)+.5)/g.gw,y:(Math.floor(y*g.gh)+.5)/g.gh};const o=Object.assign({id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),x:q.x,y:q.y},ZPA);zPropsSave(zProps().concat(o));try{z3Mark(q.x,q.y)}catch(e){}}
/* 2D: íconos debajo de las fichas */
function zPropsDraw2d(){const st=$('mapStage');if(!st||!MAP.open)return;let L=$('zPropL');const P=zProps();if(!P.length){if(L)L.innerHTML='';return}
  if(!L){L=document.createElement('div');L.id='zPropL';L.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:0';const tk=$('mapTokens');st.insertBefore(L,tk||null)}const g=cmbGrid();
  const sig=JSON.stringify(P)+g.gw;if(L._sig===sig)return;L._sig=sig;L.innerHTML=P.map(p=>{const e=(ZPR[p.k]||['📦'])[0];const sz=(100/g.gw)*Math.max(.6,(+p.s||1))*((ZPR[p.k]||[0,0,1])[2]>1.5?1.3:1);return`<span style="position:absolute;left:${p.x*100}%;top:${p.y*100}%;transform:translate(-50%,-55%) rotate(${+p.r||0}deg);font-size:${sz}cqw;line-height:1;filter:drop-shadow(0 3px 3px rgba(0,0,0,.6));opacity:.95">${e}</span>`}).join('');L.style.containerType='inline-size'}
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{zPropsDraw2d()}catch(e){}return r}}
/* 3D: objetos con volumen */
function z3PropMesh(p){const T=THREE,G=new T.Group();const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o||{}));const add=(geo,mat,x,y,z,rx,ry,rz)=>{const m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(rx)m.rotation.x=rx;if(ry)m.rotation.y=ry;if(rz)m.rotation.z=rz;m.castShadow=true;m.receiveShadow=true;G.add(m);return m};
  const wood=M(0x7a4a22),dark=M(0x4a2c14),stone=M(0x8d877d,{roughness:.95}),leaf=M(0x3f7d3a),leaf2=M(0x2f6a33),gold=M(0xd4a84a,{metalness:.7,roughness:.35});
  switch(p.k){case'pino':add(new T.CylinderGeometry(.08,.12,.8,7),dark,0,.4);[[.75,1.1,.9],[.6,.95,1.45],[.42,.8,1.95]].forEach(([r,h,y])=>add(new T.ConeGeometry(r,h,8),leaf2,0,y));break;
    case'arbol':add(new T.CylinderGeometry(.1,.16,1.1,7),dark,0,.55);[[0,1.55,0,.6],[.35,1.35,.1,.45],[-.3,1.4,-.15,.45],[0,1.95,.1,.42]].forEach(([x,y,z,r])=>add(new T.SphereGeometry(r,10,8),leaf,x,y,z));break;
    case'arbusto':[[0,.32,0,.36],[.28,.25,.1,.26],[-.25,.25,-.08,.27]].forEach(([x,y,z,r])=>add(new T.SphereGeometry(r,9,7),leaf,x,y,z));break;
    case'roca':{const m=add(new T.SphereGeometry(.5,6,4),stone,0,.3);m.scale.set(1.1,.7,.9);const m2=add(new T.SphereGeometry(.28,5,4),stone,.38,.18,.2);m2.scale.set(1,.7,1);break}
    case'estatua':add(new T.BoxGeometry(.8,.3,.8),stone,0,.15);add(new T.CylinderGeometry(.22,.3,1.2,10),stone,0,.9);add(new T.SphereGeometry(.2,12,10),stone,0,1.68);add(new T.BoxGeometry(.9,.12,.18),stone,0,1.35);break;
    case'cofre':add(new T.BoxGeometry(.8,.42,.52),wood,0,.21);add(new T.CylinderGeometry(.26,.26,.8,14,1,false,0,Math.PI),wood,0,.42,0,0,0,Math.PI/2);[-.3,.3].forEach(x=>add(new T.BoxGeometry(.06,.5,.56),gold,x,.3));add(new T.BoxGeometry(.12,.14,.04),gold,0,.4,.28);break;
    case'barril':add(new T.CylinderGeometry(.34,.34,.95,14),wood,0,.475);[.15,.8].forEach(y=>add(new T.CylinderGeometry(.355,.355,.06,14),dark,0,y));break;
    case'cajon':add(new T.BoxGeometry(.75,.75,.75),wood,0,.375);[-.33,.33].forEach(x=>add(new T.BoxGeometry(.08,.77,.77),dark,x,.375));break;
    case'mesa':add(new T.BoxGeometry(1.3,.08,.8),wood,0,.76);[[-.55,-.32],[.55,-.32],[-.55,.32],[.55,.32]].forEach(([x,z])=>add(new T.BoxGeometry(.08,.72,.08),dark,x,.36,z));break;
    case'columna':add(new T.BoxGeometry(.75,.2,.75),stone,0,.1);add(new T.CylinderGeometry(.27,.3,2.2,14),stone,0,1.3);add(new T.BoxGeometry(.75,.2,.75),stone,0,2.5);break;
    case'brasero':add(new T.CylinderGeometry(.08,.12,.7,8),M(0x333333,{metalness:.6}),0,.35);add(new T.CylinderGeometry(.35,.2,.25,12),M(0x333333,{metalness:.6}),0,.8);{const f=new T.Sprite(new T.SpriteMaterial({color:0xff9a3c,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));f.scale.set(.7,.9,1);f.position.y=1.15;f.userData.fire=1;G.add(f)}break;
    case'fogata':for(let i=0;i<4;i++)add(new T.CylinderGeometry(.06,.06,.7,6),dark,0,.08,0,Math.PI/2,i*Math.PI/4);[[.0,.32,.0,.4]].forEach(()=>{const f=new T.Sprite(new T.SpriteMaterial({color:0xff8a30,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));f.scale.set(.8,1,1);f.position.y=.45;f.userData.fire=1;G.add(f)});break}
  return G}
async function z3Props(){if(!Z3.on||!Z3.T)return;const T=THREE,Q=Z3.T;const P=zProps();const k=JSON.stringify(P)+MAP.view;if(Z3.prk===k)return;Z3.prk=k;if(!Q.prG){Q.prG=new T.Group();Q.S3.add(Q.prG)}Q.prG.clear();
  for(const p of P){let g;if(p.k==='glb'&&p.m3d){try{const gl=await z3ModelGet(p.m3d);const sc=z3Clone(gl.scene);z3MatFix(sc);const box=new T.Box3().setFromObject(sc);const h=Math.max(.01,box.max.y-box.min.y);sc.scale.setScalar(1.6/h);const b2=new T.Box3().setFromObject(sc);sc.position.set(-(b2.max.x+b2.min.x)/2,-b2.min.y,-(b2.max.z+b2.min.z)/2);g=new T.Group();g.add(sc);sc.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}})}catch(e){continue}}else g=z3PropMesh(p);
    const w=z3W(p.x,p.y);g.position.set(w[0],0,w[1]);g.rotation.y=-(+p.r||0)*Math.PI/180;g.scale.multiplyScalar(+p.s||1);g.userData.prop=p.id;Q.prG.add(g)}}
{const _s=z3Sync;z3Sync=function(){const r=_s.apply(this,arguments);try{z3Props()}catch(e){}return r}}
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T&&Z3.T.prG){const ts=performance.now()/1000;Z3.T.prG.traverse(o=>{if(o.isSprite&&o.userData.fire){if(!o.material.map&&Z3.dot){o.material.map=Z3.dot;o.material.needsUpdate=true}const f=1+.12*Math.sin(ts*11+o.id)+.06*Math.sin(ts*27);o.scale.y=.9*f;o.material.opacity=.85*f}})}}catch(e){}return _l.apply(this,arguments)}}
/* en 3D: con un objeto elegido, tocar el piso lo coloca */

{const _xm3=xMenu;xMenu=function(){const r=_xm3.apply(this,arguments);try{if(mapBoss()){const box=document.querySelector('.xmenu');if(box&&!box.querySelector('[data-xm="props"]')){const b=document.createElement('button');b.type='button';b.dataset.xm='props';b.innerHTML='<span>🗿</span><b>Objetos 3D</b><small>Árboles, rocas, estatuas, cofres, barriles, mesas, columnas, fogatas… o subí los tuyos</small>';
  b.onclick=e=>{e.stopPropagation();xClose();setTimeout(zPropsTool,80)};box.insertBefore(b,box.children[4]||null)}}}catch(e){}return r}}
GD_N.unshift(['🗿','Objetos 3D sueltos','El master, en ✨ → 🗿 Objetos 3D, elige pino, árbol, arbusto, roca, estatua, cofre, barril, cajón, mesa, columna, brasero o fogata (o sube el suyo en .glb/.zip), le pone tamaño y giro, y toca el mapa donde va (en 2D o en 3D; podés poner varios seguidos). En 2D se ven como ícono y en 3D con volumen y sombra (braseros y fogatas con fuego). Desde la misma ventana se quitan.']);
GD_N.unshift(['⚔️','Armas con cualquier característica','Cada arma de tu hoja puede usar Fuerza, Destreza, Constitución, Inteligencia, Sabiduría o Carisma (por ejemplo, el brujo con Pacto del Filo o armas que pegan con Carisma): elegilo en “Atrib.”. El ataque y el daño usan esa característica. También en las armas caseras y de la tienda.']);

/* ================= 🌫️ Niebla 3D en capas + figura 3D más clara + miniatura para ponerla en el mapa ================= */
function z3CloudCv(){if(Z3.cloudCv)return Z3.cloudCv;const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  x.fillStyle='rgba(255,255,255,.22)';x.fillRect(0,0,N,N);
  for(let i=0;i<80;i++){const px=rnd()*N,py=rnd()*N,r=16+rnd()*60,a=.12+rnd()*.3;for(const ox of[-N,0,N])for(const oy of[-N,0,N]){const cx=px+ox,cy=py+oy;if(cx+r<0||cy+r<0||cx-r>N||cy-r>N)continue;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)}}
  return Z3.cloudCv=c}
/* máscara de lo que este jugador NO ve: blanco = niebla (línea de visión + niebla que pinta el master) */
function z3FogMask(){if(mapBoss())return null;const fog=$('mapFog');const vOn=!!(fog&&!fog.hidden&&fog.width);let D=null;try{D=MAP.open&&typeof reFogDoc==='function'?reFogDoc():null}catch(e){}if(D&&!(D.b&&D.c&&D.r))D=null;
  if(!vOn&&!D)return null;const d=z3Dim();const W=192,H=Math.max(24,Math.min(512,Math.round(W*d.gh/d.gw)));
  const t=Z3.fmT||(Z3.fmT=document.createElement('canvas'));t.width=W;t.height=H;const tx=t.getContext('2d');tx.clearRect(0,0,W,H);
  if(vOn)try{tx.drawImage(fog,0,0,W,H)}catch(e){}
  if(D){tx.fillStyle='#000';const cw=W/D.c,ch=H/D.r;for(let j=0;j<D.r;j++)for(let i=0;i<D.c;i++)if(D.b[j*D.c+i]==='1')tx.fillRect(Math.floor(i*cw),Math.floor(j*ch),Math.ceil(cw)+1,Math.ceil(ch)+1)}
  tx.globalCompositeOperation='source-in';tx.fillStyle='#fff';tx.fillRect(0,0,W,H);tx.globalCompositeOperation='source-over';
  const c=Z3.fmC||(Z3.fmC=document.createElement('canvas'));if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d',{willReadFrequently:true});
  x.globalCompositeOperation='source-over';x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);x.drawImage(t,0,0);
  x.globalCompositeOperation='lighten';x.filter='blur(2.5px)';x.drawImage(t,0,0);x.filter='none';x.globalCompositeOperation='source-over';
  const data=x.getImageData(0,0,W,H).data;
  /* copia con los bordes del tablero difuminados para las nubes (así no se ven como hojas apiladas) */
  const c2=Z3.fmE||(Z3.fmE=document.createElement('canvas'));if(c2.width!==W||c2.height!==H){c2.width=W;c2.height=H}const y=c2.getContext('2d');y.globalCompositeOperation='source-over';y.drawImage(c,0,0);
  const v=Z3.fmV&&Z3.fmV.width===W&&Z3.fmV.height===H?Z3.fmV:(()=>{const q=document.createElement('canvas');q.width=W;q.height=H;const z=q.getContext('2d');z.fillStyle='#000';z.fillRect(0,0,W,H);const m=Math.round(Math.min(W,H)*.07);z.filter='blur('+Math.max(2,m*.6)+'px)';z.fillStyle='#fff';z.fillRect(m,m,W-2*m,H-2*m);z.filter='none';return Z3.fmV=q})();
  y.globalCompositeOperation='multiply';y.drawImage(v,0,0);y.globalCompositeOperation='source-over';
  return{c,c2,data,W,H}}
function z3FogLayers(force){const Q=Z3.T,T=THREE;if(!Q||!Q.root)return;const now=performance.now();if(!force&&Q.fogL&&now-(Z3.fmTs||0)<300)return;Z3.fmTs=now;
  const M=z3FogMask();
  if(!M){Z3.fmD=null;Z3.fogH=0;if(Q.fogL)Q.fogL.forEach(m=>m.visible=false);return}
  let h=7;for(let i=0;i<M.data.length;i+=24)h=(h*31+M.data[i])|0;h=h||1;Z3.fmD=M.data;Z3.fmW=M.W;Z3.fmH=M.H;
  const d=z3Dim();const dk=d.gw+'x'+d.gh+'x'+M.W+'x'+M.H;
  if(!Q.fogL||Q.fogDim!==dk){if(Q.fogL)Q.fogL.forEach(m=>{Q.root.remove(m);m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()});if(Q.fogMask)Q.fogMask.dispose();
    if(Q.fogMask2)Q.fogMask2.dispose();Q.fogDim=dk;const mk=new T.CanvasTexture(M.c);Q.fogMask=mk;const mk2=new T.CanvasTexture(M.c2);Q.fogMask2=mk2;const L=[];const geo=()=>new T.PlaneGeometry(d.gw+.04,d.gh+.04);
    const fl=new T.Mesh(geo(),new T.MeshBasicMaterial({color:0x0f131b,alphaMap:mk,transparent:true,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.position.y=.028;fl.renderOrder=1;L.push(fl);
    const lays=(ZPHONE()||ZAPK)?[[.45,.85],[1.3,.55]]:[[.3,.85],[.9,.62],[1.55,.45]];
    lays.forEach(([y,op],i)=>{const ct=new T.CanvasTexture(z3CloudCv());ct.wrapS=ct.wrapT=1000;ct.repeat.set(Math.max(1,d.gw/(6+i*2)),Math.max(1,d.gh/(6+i*2)));ct.offset.set(i*.37,i*.21);
      const m=new T.Mesh(geo(),new T.MeshBasicMaterial({color:0x7f8a9a,map:ct,alphaMap:mk2,transparent:true,opacity:op,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=y;m.renderOrder=2+i;m.userData.sp=[(i%2?-1:1)*(.010+i*.005),.004+i*.003];m.userData.op=op;L.push(m)});
    L.forEach(m=>{m.raycast=()=>{};m.castShadow=false;m.receiveShadow=false;Q.root.add(m)});Q.fogL=L;Z3.fogH=-1}
  if(Z3.fogH!==h){Z3.fogH=h;Q.fogMask.needsUpdate=true;Q.fogMask2.needsUpdate=true}
  Q.fogL.forEach(m=>m.visible=true)}
/* las figuras 3D se ven con sus colores (no quedan negras de noche ni metálicas) */
const Z3MATS=new Set();
function z3MatFix(root){const T=THREE;root.traverse(x=>{if(!x.isMesh||!x.material)return;try{const ca=x.geometry&&x.geometry.attributes.color;if(ca&&!x.userData.vcK){x.userData.vcK=1;let s=0,n=0;const st=Math.max(1,Math.floor(ca.count/400));for(let i=0;i<ca.count;i+=st){s+=ca.getX(i)+ca.getY(i)+ca.getZ(i);n++}if(n&&s/n<.12)(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>{if(m){m.vertexColors=false;m.needsUpdate=true}})}}catch(e){}(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>{if(!m||m.userData.fx)return;m.userData.fx=1;
  /* modelos «shaded» (Rodin y otros): la textura viene como brillo propio y el color base en negro */
  try{if(!m.map&&m.emissiveMap){m.map=m.emissiveMap;if(m.color)m.color.set(0xffffff)}else if(m.map&&m.color&&m.color.r+m.color.g+m.color.b<.03)m.color.set(0xffffff)}catch(e){}
  if(m.map)m.map.colorSpace=T.SRGBColorSpace;m.aoMap=null;m.lightMap=null;
  if(m.isMeshStandardMaterial){m.metalnessMap=null;m.metalness=Math.min(m.metalness,.12);m.roughness=Math.max(m.roughness,.55);if(m.map){m.emissiveMap=m.map;m.emissive=new T.Color(0xffffff)}else m.emissive=m.color.clone();m.emissiveIntensity=z3EmI();Z3MATS.add(m);m.needsUpdate=true}})})}
function z3EmI(){const t=(typeof z3Tod==='function')?z3Tod():'dia';return t==='noche'?.55:t==='dia'?.24:.36}
{const _l=z3Loop;let lt=performance.now(),ft=0;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q){const now=performance.now(),dt=Math.min(.1,(now-lt)/1000);lt=now;
  if(Q.fogL&&Q.fogL[0].visible){const night=z3Tod()==='noche';Q.fogL.forEach((m,i)=>{if(!i)return;const u=m.userData;const mp=m.material.map;mp.offset.x+=u.sp[0]*dt;mp.offset.y+=u.sp[1]*dt;m.material.opacity=u.op*(.88+.12*Math.sin(now/2600+i*1.7));const col=night?0x3c4556:0x7f8a9a;if(m.material.color.getHex()!==col)m.material.color.setHex(col)})}
  if(now-ft>500){ft=now;z3FogLayers();const ei=z3EmI();if(Z3.emI!==ei){Z3.emI=ei;Z3MATS.forEach(m=>{m.emissiveIntensity=ei*(m.userData.br||1)})}}}}catch(e){}return _l.apply(this,arguments)}}
{const _c=z3Close;z3Close=function(){Z3.fmD=null;Z3.fogH=0;Z3MATS.clear();return _c.apply(this,arguments)}}

/* miniatura de tu figura 3D en Mi hoja: tocala para verla girar y ponerla en el mapa */
const Z3TH={};
function z3Stage(cv,W,H){const T=THREE;const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.setSize(W,H,false);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=4;R.toneMappingExposure=1.1;
  const S3=new T.Scene();S3.add(new T.HemisphereLight(0xffffff,0x3a3040,1.5));const dl=new T.DirectionalLight(0xfff1dc,2.2);dl.position.set(2.5,4,3.5);S3.add(dl);const bl=new T.DirectionalLight(0x9ab8ff,.8);bl.position.set(-3,2,-3);S3.add(bl);
  try{const pm=new T.PMREMGenerator(R);S3.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;S3.environmentIntensity=.55}catch(e){}
  const a=W/H,top=2.18,bot=-.1,hw=(top-bot)*a/2;const cam=new T.OrthographicCamera(-hw,hw,top-1,bot-1,-50,50);cam.position.set(0,1+1.2,6);cam.lookAt(0,1,0);const G=new T.Group();S3.add(G);
  return{R,S3,cam,G,draw:()=>R.render(S3,cam),kill:()=>{try{R.dispose();R.forceContextLoss()}catch(e){}}}}
async function z3Fit(m,G){const gl=await z3ModelGet(m);const T=THREE;const sc=z3Clone(gl.scene);z3MatFix(sc);sc.traverse(x=>{if(x.material&&x.material.emissiveIntensity!=null)x.material.emissiveIntensity=Math.min(x.material.emissiveIntensity,.16)});
  const box=new T.Box3().setFromObject(sc);const h=Math.max(.01,box.max.y-box.min.y);sc.scale.setScalar(2/h);const b2=new T.Box3().setFromObject(sc);sc.position.set(-(b2.max.x+b2.min.x)/2,-b2.min.y,-(b2.max.z+b2.min.z)/2);G.add(sc);return{sc,gl}}
async function z3Thumb(m){const key=m.id+'|'+m.at+'|'+(+m.br||1);if(Z3TH[key])return Z3TH[key];let ls=null;try{ls=localStorage.getItem('m3th:'+key)}catch(e){}if(ls)return Z3TH[key]=ls;
  const p=(async()=>{await z3Load();const cv=document.createElement('canvas');const st=z3Stage(cv,150,200);try{await z3Fit(m,st.G);st.G.rotation.y=-.35;st.draw();const u=cv.toDataURL('image/png');try{localStorage.setItem('m3th:'+key,u)}catch(e){}return u}finally{st.kill()}})();Z3TH[key]=p;p.catch(()=>{delete Z3TH[key]});return p}
async function z3PreviewDlg(){if(!S||!S.m3d)return;const m=S.m3d;const mine=!VIEW;
  const b=xModal('🧊 '+esc(S.name||'Tu figura 3D'),`<div class="m3v"><canvas id="m3vCv"></canvas><small class="muted" id="m3vSt">Cargando figura…</small></div><p class="muted" style="text-align:center;margin:.3em 0 .6em">Arrastrá para girarla.</p><div class="cab">${mine?'<button class="go" id="m3vPlace">📍 Ponerla en el mapa</button>':''}<button class="ghost" id="m3vX">Cerrar</button></div>`,{onClose:()=>{alive=false;if(st)st.kill()}});
  let alive=true,st=null,rot=-.35,drag=null,last=performance.now();b.querySelector('#m3vX').onclick=xClose;if(mine)b.querySelector('#m3vPlace').onclick=z3PlaceMine;
  const cv=b.querySelector('#m3vCv');const W=Math.min(300,window.innerWidth-80),H=Math.round(W*1.3);cv.style.width=W+'px';cv.style.height=H+'px';
  try{await z3Load();st=z3Stage(cv,W,H);const r=await z3Fit(m,st.G);if(!alive)return;const sEl=b.querySelector('#m3vSt');if(sEl)sEl.textContent='';
    let mix=null;if(r.gl.animations&&r.gl.animations.length){mix=new THREE.AnimationMixer(r.sc);const A=r.gl.animations;mix.clipAction(A.find(a=>/idle|stand|breath/i.test(a.name))||A[0]).play()}
    cv.onpointerdown=e=>{drag=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(x){}};cv.onpointermove=e=>{if(drag==null)return;rot+=(e.clientX-drag)*.012;drag=e.clientX};cv.onpointerup=cv.onpointercancel=()=>{drag=null};
    const loop=()=>{if(!alive)return;const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;if(drag==null)rot+=dt*.5;st.G.rotation.y=rot;if(mix)mix.update(dt);st.draw();requestAnimationFrame(loop)};loop()}
  catch(e){const sEl=b.querySelector('#m3vSt');if(sEl)sEl.textContent='No pude cargar la figura: '+(e.message||e)+'. Revisá que estés en la sala.'}}
async function z3PlaceMine(){xClose();if(!S)return;if(!MESA.db||!MESA.uid)return toast('🧊 Entrá a la mesa (sala) para ponerla en el mapa');
  if(!MAP.open)openMap();await new Promise(r=>setTimeout(r,350));if(!Z3.on){try{await z3Open()}catch(e){}}
  const p=posOf(MESA.uid,S.id);if(p&&(p.m||'main')===(MAP.view||'main')){if(Z3.on){const w=z3W(p.x,p.y);Z3.cx=w[0];Z3.cz=w[1]}MAP.sel={t:'c',key:MESA.uid,id:S.id};toast('🧊 Ahí está tu figura. Tocá el piso para moverla')}
  else{MAP.arm={key:MESA.uid,id:S.id};try{renderSide()}catch(e){}toast('📍 Tocá en el mapa dónde ponés tu figura')}}
setTimeout(function z3ThumbUi(){return;const st0=$('m3dSt');if(!st0){setTimeout(z3ThumbUi,1600);return}if($('m3dPrev'))return;
  const bt=document.createElement('button');bt.type='button';bt.id='m3dPrev';bt.className='m3prev';bt.hidden=true;bt.title='Ver tu figura 3D y ponerla en el mapa';bt.innerHTML='<img alt=""><span>🧊 Ver y poner en el mapa</span>';st0.after(bt);bt.onclick=z3PreviewDlg;
  let cur='';const up=async()=>{const m=S&&S.m3d;bt.hidden=!m;st0.style.display=m?'none':'';if(!m){cur='';return}const k=m.id+'|'+m.at;if(k===cur)return;cur=k;const im=bt.querySelector('img');im.removeAttribute('src');bt.classList.add('ld');
    if(!MESA.db){bt.classList.remove('ld');return}try{const u=await z3Thumb(m);if(cur===k){im.src=u;bt.classList.remove('ld')}}catch(e){bt.classList.remove('ld');cur=''}};up();setInterval(up,2500)},1700);
{const st=document.createElement('style');st.textContent=`.m3prev{display:inline-flex;flex-direction:column;align-items:center;gap:.2em;padding:.35em .5em .4em;border-radius:12px;border:1px solid rgba(140,120,255,.45);background:radial-gradient(ellipse at 50% 35%,rgba(120,100,220,.28),rgba(20,16,40,.65));color:inherit;cursor:pointer;vertical-align:middle;margin:.2em .3em}
.m3prev img{width:72px;height:96px;object-fit:contain;display:block}.m3prev img:not([src]){visibility:hidden}.m3prev span{font-size:.72rem;opacity:.9}.m3prev.ld img{animation:m3pulse 1s ease-in-out infinite alternate}.m3prev:hover{border-color:#a48bff;box-shadow:0 0 12px rgba(150,120,255,.35)}
@keyframes m3pulse{from{opacity:.25}to{opacity:.6}}.m3v{display:flex;flex-direction:column;align-items:center}.m3v canvas{border-radius:14px;background:radial-gradient(ellipse at 50% 40%,#2c2552,#120f22);touch-action:none;cursor:grab}`;document.head.appendChild(st)}
GD_N.unshift(['🌫️','Niebla 3D y tu figura en Mi hoja','En la vista 3D, lo que tu personaje no ve ya no es un negro liso: queda cubierto por una niebla oscura en capas que se mueve despacio, y las paredes de esas zonas no se ven hasta que llegás. También respeta la niebla que pinta el master. En Mi hoja, cuando subís tu figura 3D aparece su miniatura al lado del botón: tocala para verla girar y con 📍 Ponerla en el mapa se abre el mapa en 3D y la ponés tocando el piso (si ya estaba, te lleva hasta ella). Las figuras 3D ahora se ven con sus colores, también de noche.']);

/* 🛡️ aviso en la mini hoja cuando el master usa el personaje de otro jugador */
{const _omM=openMini;openMini=function(key,id){const r=_omM.apply(this,arguments);try{const box=$('mapMini');const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(box&&!box.hidden&&e&&!e.mine&&mapBoss()&&!box.querySelector('.zMsAs')){const d=document.createElement('div');d.className='zMsAs';d.innerHTML='🛡️ Estás usando a <b>'+esc(e.char.name||'este personaje')+'</b> como master: tirá ataques, hechizos, habilidades y salvaciones para probar. No se le descuentan espacios de conjuro de su hoja.';box.insertBefore(d,box.children[1]||null)}}catch(x){}return r}}
{const st=document.createElement('style');st.textContent='.zMsAs{font-size:.78rem;line-height:1.3;margin:4px 0 8px;padding:6px 9px;border-radius:9px;background:rgba(227,179,65,.14);border:1px solid rgba(227,179,65,.45)}';document.head.appendChild(st)}
GD_N.unshift(['🛡️','El master usa los personajes de los jugadores','En el mapa, el master toca la ficha de cualquier jugador y en su mini hoja puede tirar todo: ataques y daño, hechizos (con o sin dados, escudos y auras incluidos), pruebas, habilidades y salvaciones, elegir objetivos y apuntar. Sirve para probar el juego. Para cambiar la hoja en sí (vida, objetos, hechizos), usá 📜 Hoja → ✏️ Editar como master.']);

/* ================= 🧱 Grosor y alto de las paredes + ✍️ paredes dibujadas a mano ================= */
const ZWT={f:[.07,'Fina'],n:[.14,'Normal'],g:[.26,'Gruesa']},ZWH={b:[1,'Baja'],n:[1.6,'Normal'],a:[2.4,'Alta']};
function zWallT(){const m=visMeta()||{};return(ZWT[m.wt]||ZWT.f)[0]}
function zWallH(){const m=visMeta()||{};return(ZWH[m.wh]||ZWH.n)[0]}
function zWallMeta(o){const id=VIS.editId||MAP.view||'main';MAP.metas[id]=Object.assign({},MAP.metas[id]||{},o);if(MESA.db)MESA.db.doc('mapameta/'+id).set(o,{merge:true}).catch(()=>{});try{Z3.wk='';z3Sync()}catch(e){}}
VIS.ftype=VIS.ftype||'w';
{const _vb=visBar;visBar=function(){const r=_vb.apply(this,arguments);try{const b=$('wallBar');if(!b||b.hidden||b.querySelector('[data-vt="f"]'))return r;const m=visMeta()||{};
  const fb=document.createElement('button');fb.dataset.vt='f';fb.className=VIS.tool==='f'?'on':'';fb.textContent='✍️ A mano';fb.title='Dibujá la pared como con un lápiz: puede ser curva u ondulada';
  const x=b.querySelector('[data-vt="x"]');(x||b.firstChild).before(fb);fb.onclick=()=>{VIS.tool='f';visBar();toast('✍️ Dibujá con el dedo o el mouse: se levanta lo que dibujes')};
  const w=document.createElement('span');w.className='zWopt';w.innerHTML=(VIS.tool==='f'?`<label>✍️ Es <select id="zFty"><option value="w">🧱 Pared</option><option value="r">⛰️ Roca</option><option value="a">🌳 Árboles</option><option value="v">🪟 Ventana</option></select></label>`:'')+
    `<label>Grosor <select id="zWt">${Object.entries(ZWT).map(([k,v])=>`<option value="${k}">${v[1]}</option>`).join('')}</select></label><label>Alto <select id="zWh">${Object.entries(ZWH).map(([k,v])=>`<option value="${k}">${v[1]}</option>`).join('')}</select></label>`;
  const ok=b.querySelector('[data-vok]');ok.before(w);
  const ft=w.querySelector('#zFty');if(ft){ft.value=VIS.ftype;ft.onchange=()=>{VIS.ftype=ft.value}}
  const st=w.querySelector('#zWt');st.value=ZWT[m.wt]?m.wt:'f';st.onchange=()=>{zWallMeta({wt:st.value});toast('🧱 Paredes '+ZWT[st.value][1].toLowerCase()+'s en 3D')};
  const sh=w.querySelector('#zWh');sh.value=ZWH[m.wh]?m.wh:'n';sh.onchange=()=>{zWallMeta({wh:sh.value});toast('🧱 Paredes '+ZWH[sh.value][1].toLowerCase()+'s en 3D')};
  if(VIS.tool==='f'){const h=b.querySelector('.vh');if(h)h.textContent='✍️ Mantené apretado y dibujá: la línea puede ser curva, ondulada o en zigzag. Al soltar se convierte en pared (en 3D se levanta). Con ↩️ la deshacés.'}}catch(e){console.warn(e)}return r}}
/* trazo a mano alzada: se junta, se suaviza y se simplifica en tramos de pared */
function zSimplify(P,eps){if(P.length<3)return P.slice();const d=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;if(!L)return Math.hypot(p[0]-a[0],p[1]-a[1]);const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
  const keep=new Uint8Array(P.length);keep[0]=keep[P.length-1]=1;const st=[[0,P.length-1]];while(st.length){const[i,j]=st.pop();let md=0,k=-1;for(let q=i+1;q<j;q++){const v=d(P[q],P[i],P[j]);if(v>md){md=v;k=q}}if(md>eps&&k>0){keep[k]=1;st.push([i,k],[k,j])}}return P.filter((p,i)=>keep[i])}
function zSmooth(P){if(P.length<3)return P;const o=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(P[P.length-1]);return o}
function zFreeDraw(){const cv=$('mapWallCv');if(!cv||!VIS.free)return;visDrawWalls();const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;const x=cv.getContext('2d');const P=VIS.free.p;if(P.length<2)return;
  x.save();x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.75)';x.lineWidth=8;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0]*W,p[1]*H):x.moveTo(p[0]*W,p[1]*H));x.stroke();x.strokeStyle='#ffd66b';x.lineWidth=4;x.stroke();x.restore()}
{const cv=$('mapWallCv');if(cv&&!cv.dataset.zfree){cv.dataset.zfree='1';
  cv.addEventListener('pointerdown',e=>{if(!VIS.edit||VIS.tool!=='f')return;e.preventDefault();e.stopImmediatePropagation();try{cv.setPointerCapture(e.pointerId)}catch(x){}const p=visXY(e);const a=visSnap(p);VIS.free={p:[a],W:p.W,H:p.H}},true);
  cv.addEventListener('pointermove',e=>{if(!VIS.free)return;e.preventDefault();e.stopImmediatePropagation();const p=visXY(e);const P=VIS.free.p,l=P[P.length-1];if(Math.hypot((p.x-l[0])*p.W,(p.y-l[1])*p.H)<5)return;P.push([p.x,p.y]);zFreeDraw()},true);
  const up=e=>{const F=VIS.free;if(!F)return;e.stopImmediatePropagation();VIS.free=null;const p=visXY(e);let P=F.p.slice();if(P.length>1)P[P.length-1]=visSnap({x:P[P.length-1][0],y:P[P.length-1][1],W:p.W,H:p.H});
    let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot((P[i][0]-P[i-1][0])*p.W,(P[i][1]-P[i-1][1])*p.H);if(len<10){visDrawWalls();return}
    const px=P.map(q=>[q[0]*p.W,q[1]*p.H]);const sm=zSimplify(zSmooth(zSmooth(px)),Math.max(2.5,Math.min(p.W,p.H)/260)).map(q=>[+(q[0]/p.W).toFixed(4),+(q[1]/p.H).toFixed(4)]);
    sm[0]=P[0];sm[sm.length-1]=P[P.length-1];const ty=VIS.ftype||'w';visPush();for(let i=1;i<sm.length;i++){const a=sm[i-1],b=sm[i];if(Math.hypot((b[0]-a[0])*p.W,(b[1]-a[1])*p.H)<1.5)continue;VIS.walls.push([a[0],a[1],b[0],b[1],ty])}visSave()};
  cv.addEventListener('pointerup',up,true);cv.addEventListener('pointercancel',up,true)}}
{const st=document.createElement('style');st.textContent='.zWopt{display:inline-flex;gap:6px;flex-wrap:wrap;align-items:center}#wallBar .zWopt select{max-width:120px}';document.head.appendChild(st)}
GD_N.unshift(['✍️','Paredes dibujadas a mano, más finas y del alto que quieras','En 🧱 Paredes y visión, el master tiene ✍️ A mano: mantené apretado y dibujá como con un lápiz (curvas, ondas, zigzag). Al soltar, el trazo se convierte en pared, roca, árboles o ventana (lo elegís en “Es”) y en 3D se levanta siguiendo la forma. También elegís el grosor (fina, normal, gruesa) y el alto (baja, normal, alta) de las paredes de ese mapa; ahora vienen finas por defecto.']);

/* ================= 🧱 Textura de las paredes: solo la parte de la imagen que elegís ================= */
function z3Clone(o){try{const SU=THREE.SkeletonUtils;if(SU&&SU.clone)return SU.clone(o)}catch(e){}try{return o.clone(true)}catch(e){return o}}
/* UV en metros: la textura se repite según el tamaño de cada cara (no se estira) */
function zBoxUV(g){const p=g.parameters||{};const W=p.width||1,H=p.height||1,D=p.depth||1;const uv=g.attributes.uv;if(!uv)return;const F=[[D,H],[D,H],[W,D],[W,D],[W,H],[W,H]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*F[f][0],uv.getY(i)*F[f][1])}uv.needsUpdate=true;
  /* sombra suave abajo (como polvo y humedad) y borde de arriba más claro: le da volumen */
  try{const P=g.attributes.position,n=P.count,col=new Float32Array(n*3);for(let i=0;i<n;i++){const t=(P.getY(i)+H/2)/H;const v=P.getY(i)>=H/2-1e-4&&Math.abs(g.attributes.normal.getY(i))>.5?1.08:.58+.42*t;col[i*3]=col[i*3+1]=col[i*3+2]=v}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3))}catch(e){}}
function zStoneCv(){if(Z3.stoneCv)return Z3.stoneCv;const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');let sd=5;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  x.fillStyle='#3d3833';x.fillRect(0,0,N,N);const rows=6,rh=N/rows;for(let r=0;r<rows;r++){const off=r%2?N/6:0;let xx=-off;while(xx<N){const w=N/3*(.75+rnd()*.5);const l=60+rnd()*28;x.fillStyle=`hsl(${28+rnd()*14},${8+rnd()*8}%,${l*.5}%)`;
    for(const ox of[0,N])x.fillRect(xx+2-ox+(xx<0?N:0)*0,r*rh+2,w-4,rh-4);xx+=w}}
  for(let i=0;i<1400;i++){x.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},${.04+rnd()*.05})`;x.fillRect(rnd()*N,rnd()*N,1+rnd()*3,1+rnd()*3)}
  return Z3.stoneCv=c}
function zWallMat(){const T=THREE;const m=visMeta()||{};const use=m.wtex&&z3Skin();const k=use?'s'+m.wtex.length+m.wtex.slice(-24)+'|'+m.wtw+'|'+m.wta+'|'+m.wtq:'stone';Z3.wmC=Z3.wmC||{};if(Z3.wmC[k])return Z3.wmC[k];
  let tex;if(use){const cv=document.createElement('canvas');cv.width=cv.height=256;const cx=cv.getContext('2d');cx.fillStyle='#5a5550';cx.fillRect(0,0,256,256);tex=new T.CanvasTexture(cv);const im=new Image();im.onload=()=>{cx.drawImage(im,0,0,256,256);tex.needsUpdate=true};im.src=m.wtex}else tex=new T.CanvasTexture(zStoneCv());
  tex.wrapS=tex.wrapT=1000;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;if(use){const tw=Math.max(.15,+m.wtw||1),a=Math.max(.05,+m.wta||1);tex.repeat.set(1/tw,1/(tw*a))}
  const mt=new T.MeshStandardMaterial({map:tex,roughness:.88,metalness:0,vertexColors:true});if(use&&m.wtq){mt.bumpMap=tex;mt.bumpScale=2.2}return Z3.wmC[k]=mt}
/* recorta 1 casilla de la imagen donde tocás y la espeja para que se repita sin cortes */
function zWallTexPick(fx,fy){const im=$('mapImg');if(!im||!im.naturalWidth)return toast('Primero poné una imagen');const g=cmbGrid();const cw=im.naturalWidth/g.gw,ch=im.naturalHeight/g.gh;const s=Math.max(8,Math.min(cw,ch));
  const sx=Math.max(0,Math.min(im.naturalWidth-s,fx*im.naturalWidth-s/2)),sy=Math.max(0,Math.min(im.naturalHeight-s,fy*im.naturalHeight-s/2));const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  try{[[0,0,1,1],[256,0,-1,1],[0,256,1,-1],[256,256,-1,-1]].forEach(([tx,ty,a,b])=>{x.setTransform(a,0,0,b,tx,ty);x.drawImage(im,sx,sy,s,s,0,0,128,128)});x.setTransform(1,0,0,1,0,0)}catch(e){return toast('No pude leer esa parte de la imagen')}
  let u='';try{u=c.toDataURL('image/jpeg',.85)}catch(e){return toast('No pude leer esa parte de la imagen')}z3Skin(true);zWallMeta({wtex:u});Z3.wmC={};VIS.tool='w';visBar();toast('🎨 Listo: las paredes usan esa parte de la imagen')}
{const _vb2=visBar;visBar=function(){const r=_vb2.apply(this,arguments);try{const b=$('wallBar');if(!b||b.hidden||b.querySelector('[data-vt="tex"]'))return r;const m=visMeta()||{};
  const t=document.createElement('span');t.className='zWopt';t.innerHTML=`<button type="button" data-vt="tex" class="${VIS.tool==='tex'?'on':''}" title="Tocá en la imagen una parte de pared: las paredes 3D usan solo esa textura">🎨 Textura de pared</button>${m.wtex?`<img src="${m.wtex}" alt="" style="width:30px;height:30px;border-radius:6px;object-fit:cover;border:1px solid var(--line)"><button type="button" data-wtx="0" title="Volver a piedra">✖</button>`:'<small class="muted">(ahora: piedra)</small>'}`;
  const ok=b.querySelector('[data-vok]');ok.before(t);t.querySelector('[data-vt="tex"]').onclick=()=>{VIS.tool='tex';visBar();toast('🎨 Tocá en la imagen un pedazo de pared (sin portales ni muebles)')};
  const x=t.querySelector('[data-wtx]');if(x)x.onclick=()=>{zWallMeta({wtex:''});Z3.wmC={};visBar();toast('🧱 Paredes de piedra')};
  if(VIS.tool==='tex'){const h=b.querySelector('.vh');if(h)h.textContent='🎨 Tocá en la imagen un pedazo que sea solo pared (piedra, madera, ladrillo…). Las paredes en 3D se pintan con esa textura repetida, sin tomar el resto del dibujo.'}}catch(e){console.warn(e)}return r}}
{const cv=$('mapWallCv');if(cv&&!cv.dataset.ztex){cv.dataset.ztex='1';cv.addEventListener('pointerdown',e=>{if(!VIS.edit||VIS.tool!=='tex')return;e.preventDefault();e.stopImmediatePropagation();const p=visXY(e);zTexDlg(p.x,p.y)},true)}}
/* el botón 🎨 del 3D alterna entre la textura elegida y piedra */
{const _ev=z3Events;z3Events=function(){const r=_ev.apply(this,arguments);try{const b=document.querySelector('#z3d [data-z3="s"]');if(b){b.title='Textura de las paredes';b.addEventListener('click',ev=>{ev.stopImmediatePropagation();const m=visMeta()||{};if(!m.wtex){toast(mapBoss()?'🎨 Elegí la textura en 🧱 Paredes y visión → 🎨 Textura de pared':'🎨 El master todavía no eligió textura de paredes');return}z3Skin(!z3Skin());Z3.wk='';z3Sync();toast(z3Skin()?'🎨 Paredes con la textura elegida':'🎨 Paredes de piedra')},true)}}catch(e){}return r}}

/* ================= 🧊 Galería de figuras 3D: tocás tu imagen y elegís cuál usar ================= */
function z3Lib(){if(!S)return[];if(!Array.isArray(S.m3ds))S.m3ds=[];{const seen=new Set();const f=S.m3ds.filter(x=>x&&x.id&&!seen.has(x.id)&&seen.add(x.id));if(f.length!==S.m3ds.length)S.m3ds=f}if(S.m3d&&S.m3d.id&&!S.m3ds.some(x=>x.id===S.m3d.id))S.m3ds.push(Object.assign({},S.m3d));return S.m3ds}
function z3GalHtml(){const L=z3Lib();const cur=S.m3d&&S.m3d.id;
  return`<div class="kgH">🧊 Figuras 3D <small style="font-weight:400;opacity:.75">(se ven en el mapa 3D)</small></div><div class="kgL">`+L.map((m,i)=>`<button class="kgF z3gF${cur===m.id?' on':''}" data-g3="${i}"><span class="z3gI" data-th="${i}">🧊</span><b>${esc(String(m.n||'Figura').replace(/\.(glb|zip)$/i,'').slice(0,22))}</b>${cur===m.id?'<small style="font-size:11px">✅ en uso</small>':''}<span class="kgEd" role="button" data-g3x="${i}" title="Quitar de la lista">🗑️</span></button>`).join('')+
  `<button class="kgF z3gF z3gAdd" data-g3a="1"><span class="z3gI">➕</span><b>Subir figura 3D</b><small style="font-size:11px">.glb o .zip</small></button></div>`+
  `<div class="kgB" style="margin-top:4px">${cur?'<button class="ghost" data-g3p="1">📍 Ponerla en el mapa</button><button class="ghost" data-g3v="1">👀 Verla girar</button><button class="ghost" data-g3n="1">Sin figura (usar la imagen)</button>':''}</div>`}
function z3GalDraw(){const sec=document.querySelector('#xModal .z3Gal');if(!sec||!S)return;sec.innerHTML=z3GalHtml();const L=z3Lib();
  sec.querySelectorAll('[data-g3]').forEach(b=>b.onclick=ev=>{if(ev.target.closest('[data-g3x]'))return;const m=L[+b.dataset.g3];if(!m)return;S.m3d=Object.assign({},m);S.m3dF=false;save();z3GalDraw();toast('🧊 Ahora usás '+String(m.n||'esa figura').replace(/\.(glb|zip)$/i,'')+' en el mapa 3D')});
  sec.querySelectorAll('[data-g3x]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const i=+b.dataset.g3x;const m=L[i];if(!m)return;if(S.m3d&&S.m3d.id===m.id)delete S.m3d;S.m3ds=(S.m3ds||[]).filter(x=>x&&x.id!==m.id);save();z3GalDraw();toast('🗑️ La saqué de tu lista')});
  const a=sec.querySelector('[data-g3a]');if(a)a.onclick=()=>{const f=$('m3dFile');if(f)f.click();else toast('Abrí Mi hoja para subirla')};
  const p=sec.querySelector('[data-g3p]');if(p)p.onclick=()=>z3PlaceMine();const v=sec.querySelector('[data-g3v]');if(v)v.onclick=()=>z3PreviewDlg();
  const n=sec.querySelector('[data-g3n]');if(n)n.onclick=()=>{delete S.m3d;S.m3dF=false;save();z3GalDraw();toast('🧊 En el mapa 3D se usa tu imagen')};
  sec.querySelectorAll('[data-th]').forEach(el=>{const m=L[+el.dataset.th];if(!m||!MESA.db)return;el.classList.add('ld');z3Thumb(m).then(u=>{if(!el.isConnected)return;el.classList.remove('ld');el.innerHTML='<img alt="" src="'+u+'">'}).catch(()=>{el.classList.remove('ld')})})}
{const _kd=kpDlg;kpDlg=async function(){const r=await _kd.apply(this,arguments);try{const body=document.querySelector('#xModal .xmb');if(!body||VIEW)return r;const put=()=>{const w=body.querySelector('.kpW');if(!w||w.querySelector('.z3Gal'))return;const sec=document.createElement('div');sec.className='kgG z3Gal';const kb=w.querySelector('.kgB');w.insertBefore(sec,kb||null);z3GalDraw()};put();
  const mo=new MutationObserver(()=>{if(!body.isConnected){mo.disconnect();return}put()});mo.observe(body,{childList:true})}catch(e){console.warn(e)}return r}}
/* en Mi hoja, el nombre de la figura abre la galería */
setInterval(()=>{try{const st=$('m3dSt');if(!st||!S)return;st.style.display='';const L=z3Lib();st.style.cursor='pointer';st.title='Elegir entre tus figuras 3D';st.onclick=()=>kpDlg();const t=S.m3d?'✅ '+String(S.m3d.n||'figura').replace(/\.(glb|zip)$/i,'')+(L.length>1?' · '+L.length+' figuras':''):(L.length?'🧊 '+L.length+' figura'+(L.length>1?'s':'')+' (ninguna en uso)':'');if(st.textContent!==t)st.textContent=t;const d=$('m3dDel');if(d)d.hidden=!S.m3d}catch(e){}},1500);
{const st=document.createElement('style');st.textContent=`.z3gI{width:100%;aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;font-size:34px;border-radius:10px;background:radial-gradient(ellipse at 50% 40%,rgba(120,100,220,.3),rgba(20,16,40,.6));overflow:hidden}.z3gI img{width:100%;height:100%;object-fit:contain}.z3gI.ld{animation:m3pulse 1s ease-in-out infinite alternate}.z3gAdd{opacity:.85;border-style:dashed!important}#m3dSt{text-decoration:underline dotted}`;document.head.appendChild(st)}
GD_N.unshift(['🧊','Varias figuras 3D y paredes con tu textura','Tocá tu imagen en Mi hoja: abajo de tus formas aparece 🧊 Figuras 3D con todas las que subiste. Tocá una para usarla en el mapa 3D, ➕ para subir otra, 🗑️ para sacarla de la lista. Para las paredes, el master en 🧱 Paredes y visión toca 🎨 Textura de pared y después un pedazo de pared en la imagen: las paredes 3D se pintan solo con esa textura repetida (sin tomar portales ni muebles). Sin elegir nada, son de piedra. Las paredes ahora son más bajas por defecto.']);

/* 🛡️ lo que cambia el master en la hoja de un jugador se guarda también en la mesa (así el mapa y la mini hoja lo ven ya, aunque el jugador no esté conectado) */
async function zMeditMesa(key,c){try{if(!MESA.db||!key||!c||!c.id)return;const d=MESA.docs&&MESA.docs[key];if(!d)return;const cs=parseJ(d.chars)||[];const i=cs.findIndex(x=>x&&x.id===c.id);if(i<0)return;cs[i]=c;
  const body={player:String(d.player||'Jugador'),updated:Date.now(),chars:JSON.stringify(cs)};MESA.docs=Object.assign({},MESA.docs,{[key]:Object.assign({},d,body)});await MESA.db.doc('mesa/'+key).set(body);try{renderSide()}catch(e){}try{if(MAP.mini&&MAP.mini.key===key&&MAP.mini.id===c.id)openMini(key,c.id)}catch(e){}}catch(e){console.warn('medit mesa',e)}}
{const _ms=zMeditSend;zMeditSend=function(){const r=_ms.apply(this,arguments);try{if(MEDIT&&S&&S.id===MEDIT.id){const key=MEDIT.key;clearTimeout(Z3.mmT);Z3.mmT=setTimeout(()=>{if(MEDIT&&S&&S.id===MEDIT.id&&!DB.chars.includes(S))zMeditMesa(key,JSON.parse(JSON.stringify(S)))},900)}}catch(e){}return r}}
{const _me=zMeditEnd;zMeditEnd=function(){try{if(MEDIT&&S&&S.id===MEDIT.id&&!DB.chars.includes(S)){clearTimeout(Z3.mmT);zMeditMesa(MEDIT.key,JSON.parse(JSON.stringify(S)))}}catch(e){}return _me.apply(this,arguments)}}

/* 🎨 elegir la textura de pared con precisión: lupa sobre la imagen y un rectángulo que marcás vos */
function zTexBuild(im,R,o){const long=Math.max(R.w,R.h),short=Math.min(R.w,R.h),rot=R.h>R.w;const tw=256,th=Math.max(8,Math.round(256*short/long));
  const c=document.createElement('canvas');c.width=tw;c.height=th;const x=c.getContext('2d');x.imageSmoothingQuality='high';if(o.q)x.filter='contrast(1.18) saturate(1.12) brightness(1.04)';
  if(rot){x.translate(tw/2,th/2);x.rotate(-Math.PI/2);x.drawImage(im,R.x,R.y,R.w,R.h,-th/2,-tw/2,th,tw);x.setTransform(1,0,0,1,0,0)}else x.drawImage(im,R.x,R.y,R.w,R.h,0,0,tw,th);x.filter='none';
  if(o.q){try{const d=x.getImageData(0,0,tw,th),s0=new Uint8ClampedArray(d.data),D=d.data,k=.55;for(let j=1;j<th-1;j++)for(let i=1;i<tw-1;i++){const p=(j*tw+i)*4;for(let ch=0;ch<3;ch++){const v=s0[p+ch]*(1+4*k)-k*(s0[p+ch-4]+s0[p+ch+4]+s0[p+ch-tw*4]+s0[p+ch+tw*4]);D[p+ch]=v}}x.putImageData(d,0,0)}catch(e){}}
  let out=c;if(o.m){out=document.createElement('canvas');out.width=tw*2;out.height=th*2;const y=out.getContext('2d');[[0,0,1,1],[tw*2,0,-1,1],[0,th*2,1,-1],[tw*2,th*2,-1,-1]].forEach(([a,b,sx,sy])=>{y.setTransform(sx,0,0,sy,a,b);y.drawImage(c,0,0)});y.setTransform(1,0,0,1,0,0)}
  return{cv:out,a:th/tw}}
function zTexDlg(fx,fy){const im=$('mapImg');if(!im||!im.naturalWidth)return toast('Primero poné una imagen');const g=cmbGrid();const cw=im.naturalWidth/g.gw;const NW=im.naturalWidth,NH=im.naturalHeight;
  let span=6,cx=fx*NW,cy=fy*NH;let R={x:cx-cw*.5,y:cy-cw*.15,w:cw,h:cw*.3};let q=true,mi=false;
  const b=xModal('🎨 Textura de pared',`<p style="margin:0 0 6px;font-size:.9em">Arrastrá sobre la imagen y marcá <b>solo la pared</b>: un rectángulo finito encima del borde (sin piso, portales ni muebles). Si es angosta, mejor.</p>
    <div style="display:flex;justify-content:center"><canvas id="zTxC" style="touch-action:none;border-radius:10px;cursor:crosshair;max-width:100%"></canvas></div>
    <div class="cab" style="margin:6px 0"><button type="button" class="ghost" data-tz="in">🔍➕ Acercar</button><button type="button" class="ghost" data-tz="out">🔍➖ Alejar</button><button type="button" class="ghost" data-tz="mv">✋ Mover la vista</button></div>
    <label style="display:block;font-size:.9em"><input type="checkbox" id="zTxQ" checked> ✨ Mejorarla (más nítida y con relieve)</label><label style="display:block;font-size:.9em"><input type="checkbox" id="zTxM"> 🪞 Espejarla (para que no se noten los cortes)</label>
    <div style="display:flex;gap:10px;align-items:center;margin-top:8px"><canvas id="zTxP" style="border-radius:8px;border:1px solid var(--line)"></canvas><small class="muted">Así se va a repetir en la pared (de lado).</small></div>
    <div class="cab"><button type="button" class="go" id="zTxOk">✅ Usar esta textura</button></div>`,{wide:1});
  const C=b.querySelector('#zTxC'),P=b.querySelector('#zTxP');const W=Math.min(560,window.innerWidth-70),H=Math.round(W*.66);C.width=W;C.height=H;C.style.width=W+'px';C.style.height=H+'px';P.width=220;P.height=110;let mv=false;
  const view=()=>{const vw=Math.min(NW,span*cw),vh=Math.min(NH,vw*H/W);const vx=Math.max(0,Math.min(NW-vw,cx-vw/2)),vy=Math.max(0,Math.min(NH-vh,cy-vh/2));return{vx,vy,vw,vh,k:W/vw}};
  const draw=()=>{const V=view();const x=C.getContext('2d');x.imageSmoothingEnabled=span>6;x.clearRect(0,0,W,H);try{x.drawImage(im,V.vx,V.vy,V.vw,V.vh,0,0,W,H)}catch(e){}
    const rx=(R.x-V.vx)*V.k,ry=(R.y-V.vy)*V.k,rw=R.w*V.k,rh=R.h*V.k;x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.rect(0,0,W,H);x.rect(rx+rw,ry,-rw,rh);x.fill('evenodd');x.strokeStyle='#ffd54a';x.lineWidth=2;x.setLineDash([6,4]);x.strokeRect(rx,ry,rw,rh);x.setLineDash([]);
    try{const t=zTexBuild(im,R,{q,m:mi});const y=P.getContext('2d');y.fillStyle='#222';y.fillRect(0,0,220,110);const tw=mi?110:55,th=tw*t.a;for(let yy=0;yy<110;yy+=th)for(let xx=0;xx<220;xx+=tw)y.drawImage(t.cv,xx,yy,tw,th)}catch(e){}};
  const toN=e=>{const r=C.getBoundingClientRect();const V=view();return[V.vx+(e.clientX-r.left)*(W/r.width)/V.k,V.vy+(e.clientY-r.top)*(H/r.height)/V.k]};let st=null;
  C.onpointerdown=e=>{e.preventDefault();try{C.setPointerCapture(e.pointerId)}catch(x){}st={p:toN(e),c:[cx,cy],sx:e.clientX,sy:e.clientY}};
  C.onpointermove=e=>{if(!st)return;if(mv){const V=view();cx=st.c[0]-(e.clientX-st.sx)/V.k*(W/C.getBoundingClientRect().width);cy=st.c[1]-(e.clientY-st.sy)/V.k*(W/C.getBoundingClientRect().width);draw();return}const p=toN(e);const a=st.p;R={x:Math.min(a[0],p[0]),y:Math.min(a[1],p[1]),w:Math.max(2,Math.abs(p[0]-a[0])),h:Math.max(2,Math.abs(p[1]-a[1]))};draw()};
  C.onpointerup=C.onpointercancel=()=>{st=null};
  b.querySelectorAll('[data-tz]').forEach(x=>x.onclick=()=>{const k=x.dataset.tz;if(k==='in')span=Math.max(1,span/1.6);else if(k==='out')span=Math.min(Math.max(g.gw,g.gh),span*1.6);else{mv=!mv;x.classList.toggle('on',mv);x.textContent=mv?'✏️ Volver a marcar':'✋ Mover la vista'}draw()});
  b.querySelector('#zTxQ').onchange=e=>{q=e.target.checked;draw()};b.querySelector('#zTxM').onchange=e=>{mi=e.target.checked;draw()};
  b.querySelector('#zTxOk').onclick=()=>{let t;try{t=zTexBuild(im,R,{q,m:mi})}catch(e){return toast('No pude leer esa parte de la imagen')}let u='';try{u=t.cv.toDataURL('image/jpeg',.9)}catch(e){return toast('No pude leer esa parte de la imagen')}
    const tw=Math.max(R.w,R.h)/cw*(mi?2:1);z3Skin(true);zWallMeta({wtex:u,wtw:+tw.toFixed(3),wta:+t.a.toFixed(4),wtq:q?1:0});Z3.wmC={};xClose();VIS.tool='w';visBar();toast('🎨 Listo: las paredes usan solo la parte que marcaste')};
  draw()}

/* ☀️ brillo de cada figura 3D (para las que vienen muy oscuras) */
function zMatBright(root,br){br=Math.max(.5,Math.min(3,+br||1));root.traverse(x=>{if(!x.isMesh||!x.material)return;(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>{if(!m||!m.color)return;if(!m.userData.c0)m.userData.c0=m.color.clone();m.color.copy(m.userData.c0).multiplyScalar(br);m.userData.br=br;if(m.emissiveIntensity!=null)m.emissiveIntensity=z3EmI()*br})})}
/* luz suave desde la cámara: las figuras oscuras se distinguen siempre */
{const _o3=z3Open;z3Open=async function(){const r=await _o3.apply(this,arguments);try{const Q=Z3.T;if(Q&&!Q.camL){Q.camL=new THREE.DirectionalLight(0xfff4e6,.55);Q.S3.add(Q.camL);Q.S3.add(Q.camL.target)}}catch(e){}return r}}
{const _l=z3Loop;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q&&Q.camL){const c=Q.cam.position;Q.camL.position.set(Z3.cx+(c.x-Z3.cx),c.y,Z3.cz+(c.z-Z3.cz));Q.camL.target.position.set(Z3.cx,0,Z3.cz);const n=z3Tod()==='noche';Q.camL.intensity=n?.3:.55}}catch(e){}return _l.apply(this,arguments)}}
/* en la vista que gira: control de brillo y nombre */
{const _pd=z3PreviewDlg;z3PreviewDlg=async function(){const pr=_pd.apply(this,arguments);try{await new Promise(r=>setTimeout(r,60));const b=document.querySelector('#xModal .xmb');if(!b||!S||!S.m3d||VIEW)return pr;const m=S.m3d;
  const d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;gap:6px;margin:4px 0 8px';d.innerHTML=`<label style="font-size:.9em">✏️ Nombre <input id="m3vN" maxlength="40" value="${esc(String(m.n||'').replace(/\.(glb|zip)$/i,''))}" style="width:100%"></label><label style="font-size:.9em">☀️ Brillo <input id="m3vB" type="range" min="0.5" max="3" step="0.1" value="${+m.br||1}" style="width:100%"></label>`;
  const cab=b.querySelector('.cab');b.insertBefore(d,cab);const upd=()=>{const L=z3Lib();const i=L.findIndex(x=>x.id===m.id);if(i>=0)L[i]=Object.assign({},L[i],{n:m.n,br:m.br});save();try{z3GalDraw()}catch(e){}};
  d.querySelector('#m3vN').onchange=e=>{m.n=(e.target.value.trim()||'Figura').slice(0,40);upd()};
  d.querySelector('#m3vB').oninput=e=>{m.br=+e.target.value;Z3.prevBr=m.br};
  d.querySelector('#m3vB').onchange=e=>{m.br=+e.target.value;Object.keys(Z3TH).forEach(k=>{if(k.startsWith(m.id+'|'))delete Z3TH[k]});try{Object.keys(localStorage).filter(k=>k.startsWith('m3th:'+m.id)).forEach(k=>localStorage.removeItem(k))}catch(x){}upd();toast('☀️ Brillo guardado: '+Math.round(m.br*100)+'%')}}catch(e){console.warn(e)}return pr}}
/* la vista que gira aplica el brillo en vivo */
{const _fit=z3Fit;z3Fit=async function(m,G){const r=await _fit.apply(this,arguments);try{zMatBright(r.sc,+m.br||1);Z3.prevBr=0;const tick=()=>{if(!r.sc.parent||!document.getElementById('m3vCv'))return;if(Z3.prevBr&&S&&S.m3d&&S.m3d.id===m.id&&r.sc.userData.lb!==Z3.prevBr){r.sc.userData.lb=Z3.prevBr;zMatBright(r.sc,Z3.prevBr)}requestAnimationFrame(tick)};tick()}catch(e){}return r}}

/* ================= 📏 Cuadrícula automática: calcula el tamaño de las casillas de la imagen ================= */
function zGridDetect(im){const NW=im.naturalWidth,NH=im.naturalHeight;if(!NW||!NH)return null;const k=Math.min(1,1400/Math.max(NW,NH));const W=Math.round(NW*k),H=Math.round(NH*k);
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});try{x.drawImage(im,0,0,W,H)}catch(e){return null}let D;try{D=x.getImageData(0,0,W,H).data}catch(e){return null}
  const L=new Float32Array(W*H);for(let i=0;i<W*H;i++)L[i]=.3*D[i*4]+.59*D[i*4+1]+.11*D[i*4+2];
  const col=new Float32Array(W),row=new Float32Array(H);for(let y=1;y<H;y++)for(let xx=1;xx<W;xx++){const i=y*W+xx;col[xx]+=Math.abs(L[i]-L[i-1]);row[y]+=Math.abs(L[i]-L[i-W])}
  const detr=a=>{const n=a.length,o=new Float32Array(n),r=7;for(let i=0;i<n;i++){let s=0,c=0;for(let j=Math.max(0,i-r);j<=Math.min(n-1,i+r);j++){s+=a[j];c++}o[i]=Math.max(0,a[i]-s/c)}return o};
  const ac=(a,lo,hi)=>{const n=a.length;let e0=0;for(let i=0;i<n;i++)e0+=a[i]*a[i];if(!e0)return null;const R=new Float32Array(hi+2);for(let l=lo;l<=hi+1;l++){let s=0;for(let i=0;i+l<n;i++)s+=a[i]*a[i+l];R[l]=s/(n-l)*n/e0}
    let best=-1,bl=0;for(let l=lo+1;l<=hi;l++)if(R[l]>R[l-1]&&R[l]>=R[l+1]&&R[l]>best){best=R[l];bl=l}if(!bl)return null;
    const pk=l=>{const li=Math.round(l);return Math.max(R[li-1]||0,R[li]||0,R[li+1]||0)};const sc=f=>{let t=0,n=0;for(let q=f;q<=hi;q+=f){t+=pk(q);n++}return n?t/n:0};
    let bs=sc(bl);for(let dv=2;dv<=6;dv++){const f=bl/dv;if(f<lo)break;const v=sc(f);if(v>=bs*.72&&pk(f)>best*.45){bl=f;bs=v}}
    const li=Math.round(bl);if(R[li-1]!=null&&R[li+1]!=null){const a1=R[li-1],b1=R[li],c1=R[li+1];const den=a1-2*b1+c1;if(den<0)bl=li+.5*(a1-c1)/den}return{p:bl,s:best}};
  const lo=Math.max(10,Math.round(Math.min(W,H)/80)),hi=Math.round(Math.min(W,H)/4);const cx=ac(detr(col),lo,hi),cy=ac(detr(row),lo,hi);if(!cx&&!cy)return null;
  let p;if(cx&&cy&&Math.abs(cx.p-cy.p)/Math.max(cx.p,cy.p)<.08)p=(cx.p+cy.p)/2;else p=(!cy||(cx&&cx.s>=cy.s))?cx.p:cy.p;const sc=Math.max(cx?cx.s:0,cy?cy.s:0);
  if(sc<.45)return null;const gw=Math.round(W/p),gh=Math.round(H/p);if(gw<5||gw>200||gh<3||gh>200)return null;return{w:gw,h:gh,px:p/k,conf:sc}}
function zGridAuto(quiet){const im=$('mapImg');if(!im||!im.naturalWidth)return toast('Primero poné una imagen');const r=zGridDetect(im);if(!r){if(!quiet)toast('📏 No encontré una cuadrícula clara en la imagen: poné a mano cuántas casillas hay a lo ancho');return null}
  const id=MAP.view||'main';const g={w:r.w,h:r.h};MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{grid:g,gauto:1,gtry:1,gv2:1});if(MESA.db)MESA.db.doc('mapameta/'+id).set({grid:g,gauto:1,gtry:1,gv2:1},{merge:true}).catch(()=>{});try{visApply()}catch(e){}try{renderTokens()}catch(e){}try{Z3.wk='';Z3.gk='';z3Sync(true)}catch(e){}try{visBar()}catch(e){}
  toast('📏 Cuadrícula calculada: '+r.w+' × '+r.h+' casillas'+(r.conf<.6?' (revisala: la imagen no tiene líneas muy marcadas)':''));return r}
/* el detector de grilla de siempre usa primero el nuevo (mide bien casillas de tamaño no exacto, como 37,5 px) */
{const _rd=rxGridDetect;rxGridDetect=function(im){try{const r=zGridDetect(im);if(r)return{w:r.w,h:r.h,conf:Math.min(1,r.conf)}}catch(e){}return _rd.apply(this,arguments)}}
/* mapas medidos solos con el detector viejo: se vuelven a medir una vez (si el master no la puso a mano) */
setInterval(()=>{try{if(!MAP.open||!mapBoss()||!MESA.db)return;const id=MAP.view||'main';const im=$('mapImg');if(!(MAP.bg&&MAP.bgOf===id&&im&&im.complete&&im.naturalWidth))return;const m=visMeta()||{};if(!m.gauto||m.gv2)return;
  const r=zGridDetect(im);const o={gv2:1};if(r&&r.conf>=.6&&m.grid&&(r.w!==+m.grid.w||r.h!==+m.grid.h)){o.grid={w:r.w,h:r.h};toast('📏 Volví a medir la cuadrícula de este mapa: '+r.w+' × '+r.h+' casillas')}MAP.metas[id]=Object.assign({},MAP.metas[id]||{},o);MESA.db.doc('mapameta/'+id).set(o,{merge:true}).catch(()=>{});if(o.grid){try{RXG.sig='';visApply();Z3.wk='';Z3.gk='';z3Sync(true)}catch(e){}}}catch(e){}},2500);
{const _vb3=visBar;visBar=function(){const r=_vb3.apply(this,arguments);try{const b=$('wallBar');const gi=$('visGrid');if(b&&gi&&!b.querySelector('[data-gauto]')){const bt=document.createElement('button');bt.type='button';bt.dataset.gauto='1';bt.textContent='📏 Calcular sola';bt.title='Busca las líneas o baldosas de la imagen y calcula cuántas casillas tiene';bt.onclick=()=>{const r2=zGridAuto(false);if(r2&&$('visGrid'))$('visGrid').value=r2.w};gi.closest('label').after(bt);gi.addEventListener('change',()=>{const id=VIS.editId||MAP.view||'main';MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{gauto:0,gtry:1});if(MESA.db)MESA.db.doc('mapameta/'+id).set({gauto:0,gtry:1},{merge:true}).catch(()=>{})})}}catch(e){}return r}}
GD_N.unshift(['📏','Cuadrícula automática y figuras más chicas','Cuando el master sube la imagen de un mapa que no tiene cuadrícula puesta, la app busca las líneas o baldosas del dibujo y calcula sola cuántas casillas tiene (avisa con un cartel). También está el botón 📏 Calcular sola en 🧱 Paredes y visión. Las fichas y figuras 3D ahora se pueden achicar mucho más con ➖. En la vista que gira de tu figura 3D (Tocá tu imagen → 🧊 → 👀 Verla girar) le cambiás el nombre y el ☀️ brillo si se ve muy oscura.']);

/* ================= ✨ Efectos compartidos: quien lanza el hechizo lo aplica (no hace falta que el otro esté conectado) ================= */
MAP.efs=MAP.efs||{};
const zEfKey=tk=>String(tk||'').replace(/[^\w-]/g,'_').slice(0,140);
setInterval(()=>{try{if(!MESA.db||Z3.efSubDb===MESA.db)return;Z3.efSubDb=MESA.db;if(Z3.efOff)try{Z3.efOff()}catch(e){}
  const off=MESA.db.collection('mapaef').onSnapshot(s=>{const o={};s.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});const sig=k=>JSON.stringify(Object.entries(k||{}).filter(([id])=>S&&id.endsWith('_'+String(S.id).replace(/[^\w-]/g,'_'))));const mineCh=sig(MAP.efs)!==sig(o);MAP.efs=o;try{renderTokens()}catch(e){}try{if(MAP.mini&&!$('mapMini').hidden)openMini(MAP.mini.key,MAP.mini.id);else if(MAP.miniF&&!$('mapMini').hidden)openMiniF(MAP.miniF)}catch(e){}try{if(mineCh&&S){const ae=document.activeElement;if(!(ae&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName)))recalc()}}catch(e){}},()=>{});Z3.efOff=typeof off==='function'?off:null}catch(e){}},1500);
{const _g=zEfGet;zEfGet=function(tk){const d=MAP.efs&&MAP.efs[zEfKey(tk)];if(d&&Array.isArray(d.L))return d.L;return _g.apply(this,arguments)}}
zEfPut=function(tk,list){const k=zEfKey(tk);const v={L:list,at:Date.now(),tk};MAP.efs=Object.assign({},MAP.efs,{[k]:v});if(MESA.db)MESA.db.doc('mapaef/'+k).set(v).catch(()=>{});try{renderTokens()}catch(e){}return true};
zEfMine=function(tk){return!!MESA.db};
zEfApply=function(tk,E){const a=cmbSplit(tk);let list=zEfGet(tk).filter(x=>!(x.n===E.n&&x.by===E.by)&&x.id!==E.id);const e=Object.assign({},E);let base=10,c=null,f=null,mine=false;
  if(a.t==='c'){mine=a.key===MESA.uid;const en=mapChars().find(x=>x.key===a.key&&x.char.id===a.id);c=(mine&&DB.chars.find(x=>x.id===a.id))||(en&&en.char)||null;base=c?+c.ac||10:10}else{f=MAP.fichas[a.id];base=f?+f.ac||10:10}
  if(e.acb){const dm=c?Math.floor((((c.attrs||{}).dex||10)-10)/2):0;const want=e.acb===13?13+dm:e.acb;e.ac=Math.max(0,want-base);delete e.acb}
  if(e.thp){if(c&&mine){if(+e.thp>(+c.hpTmp||0)){c.hpTmp=+e.thp;save();try{if(!VIEW&&S&&S.id===c.id)buildAll()}catch(x){}}else e.x=(e.x?e.x+' · ':'')+'ya tenía más temporales (no se suman)'}
    else if(c){try{xMsg('💙 '+(c.name||'')+' recibe '+e.thp+' PG temporales',{ev:'ef',op:'thp',tk,thp:+e.thp})}catch(x){}}else if(f){if(+e.thp>(+f.thp||0))setFicha(a.id,{thp:+e.thp})}}
  list.push(e);zEfPut(tk,list.slice(-12));return true};
{const _om=xOnMsg;xOnMsg=function(d){if(d&&d.ev==='ef'&&d.op==='thp'){try{const a=cmbSplit(d.tk);if(a.t==='c'&&a.key===MESA.uid){const c=DB.chars.find(x=>x.id===a.id);if(c&&+d.thp>(+c.hpTmp||0)){c.hpTmp=+d.thp;save();try{if(!VIEW&&S&&S.id===c.id)buildAll()}catch(x){}}}}catch(e){}return true}
  if(d&&d.ev==='ef'&&d.op==='add')return true;return _om.apply(this,arguments)}}
zEfCast=function(s,L,casterTk,casterName,tgs,cm){const tks=(tgs&&tgs.length?tgs.map(g=>g.t==='c'?'c:'+g.key+':'+g.id:'f::'+g.id):[casterTk]).filter(Boolean);
  const sp=zEfSpec(s,L,0,cm);if(!sp)return null;if(sp.co){const had=tokList().some(t=>zEfGet(tkey(t)).some(e=>e.co&&e.by===casterName));if(had)zEfConcEnd(casterName)}
  const T=cmbT();const E=Object.assign({},sp,{id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),by:casterName,at:Date.now()});if(T){E.tn=cmbTN();E.cid=T.cid}else if(E.dr>0)E.t=Date.now()+Math.max(E.dr*6000,60000);delete E.r;
  tks.forEach(tk=>zEfApply(tk,E));return{E,tks}};
/* que no se dupliquen los avisos de vencimiento: los revisa el dueño de cada ficha (o el master) */
{const _ee=zEfEnd;zEfEnd=function(tk,pred){return _ee.apply(this,arguments)}}
/* 🛡️ aura visible en las fichas con efectos (2D y 3D) */
function zAurCol(L){const t=L.map(e=>(e.n||'')+' '+(e.ic||'')).join(' ');if(/fuego|fire|🔥/i.test(t))return'#ff8a2a';if(/hielo|fr[ií]o|cold|❄/i.test(t))return'#8fe3ff';if(/escudo|shield|armadura|armor|🛡|🔷|barkskin|corteza/i.test(t))return'#5ec8ff';if(/bendici|bless|hero[ií]|valor|💛|⬆/i.test(t))return'#ffd34a';if(/vida falsa|false life|💙|agathys/i.test(t))return'#7aa8ff';return'#b98cff'}
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;if(!t)return;const L=zEfGet(tkey(t));let a=el.querySelector(':scope>.zAurR');
  if(!L.length){if(a)a.remove();return}if(!a){a=document.createElement('span');a.className='zAurR';el.insertBefore(a,el.firstChild)}a.style.setProperty('--auc',zAurCol(L))})}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.tok .zAurR{position:absolute;left:50%;top:50%;width:150%;height:150%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;z-index:0;border:2px solid var(--auc);box-shadow:0 0 12px var(--auc),inset 0 0 14px var(--auc);background:radial-gradient(circle,transparent 50%,color-mix(in srgb,var(--auc) 30%,transparent) 72%,transparent 74%);animation:zAur 2.2s ease-in-out infinite}
@keyframes zAur{0%,100%{opacity:.5;transform:translate(-50%,-50%) scale(.94)}50%{opacity:.95;transform:translate(-50%,-50%) scale(1.04)}}`;document.head.appendChild(st)}
{const _l=z3Loop;let ft=0;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q){const now=performance.now();const chk=now-ft>450;if(chk)ft=now;Object.entries(Z3.toks).forEach(([k,o])=>{
  if(chk){const L=zEfGet(k);const col=L.length?zAurCol(L):'';if(o.aurC!==col){if(o.aur){o.g.remove(o.aur);o.aur.children.forEach(m=>{m.geometry.dispose();m.material.dispose()});o.aur=null}o.aurC=col;
    if(col){const T=THREE;const G=new T.Group();const r=Math.max(.45,o.sz*.55),h=o.FH*1.25;const mat=new T.MeshBasicMaterial({color:new T.Color(col),transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
      const sh=new T.Mesh(new T.SphereGeometry(1,28,18),mat);sh.scale.set(r,h*.62,r);sh.position.y=h*.5;G.add(sh);const rg=new T.Mesh(new T.RingGeometry(r*.92,r*1.04,48),new T.MeshBasicMaterial({color:new T.Color(col),transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));rg.rotation.x=-Math.PI/2;rg.position.y=.05;G.add(rg);
      const rg2=rg.clone();rg2.material=rg.material.clone();rg2.position.y=h*.5;G.add(rg2);G.userData={sh,rg,rg2,h};o.g.add(G);o.aur=G}}}
  if(o.aur){const u=o.aur.userData,t=now/1000;u.sh.material.opacity=.11+.07*Math.sin(t*2.6);u.rg.material.opacity=.45+.25*Math.sin(t*3);u.rg2.position.y=u.h*(.15+.75*((t*.45)%1));u.rg2.material.opacity=.5*(1-((t*.45)%1));u.sh.rotation.y=t*.4}})}}catch(e){}return _l.apply(this,arguments)}}

/* ================= 🎆 Efecto visual propio para cada hechizo o habilidad (lo ven todos) ================= */
const ZFX_BASES=[['arcane','✨ Arcano'],['fire','🔥 Fuego'],['cold','❄️ Hielo'],['light','⚡ Rayo'],['thunder','💥 Trueno'],['acid','🧪 Ácido'],['poison','☠️ Veneno'],['necro','💀 Necrótico'],['radiant','☀️ Radiante'],['psychic','🧠 Psíquico'],['force','🔮 Fuerza'],['heal','💚 Curación'],['ward','🛡️ Escudo'],['buff','⬆️ Mejora'],['charm','💖 Encantamiento'],['illusion','🎭 Ilusión'],['divin','👁️ Adivinación'],['summon','🌀 Invocación'],['tele','💨 Teletransporte'],['wind','🍃 Viento'],['earth','🪨 Tierra'],['water','💧 Agua'],['shadow','🌑 Sombras'],['trans','🌟 Transmutación']];
function zFxReg(fx){if(!fx||!fx.b)return'';const b=SFX_C[fx.b]||ZB[fx.b]?fx.b:'arcane';const c1=/^#[0-9a-f]{6}$/i.test(fx.c1||'')?fx.c1:(SFX_C[b]||['#fff'])[0],c2=/^#[0-9a-f]{6}$/i.test(fx.c2||'')?fx.c2:(SFX_C[b]||['#fff','#ddd'])[1];
  const em=String(fx.em||'').slice(0,4);const key='u_'+b+'_'+c1.slice(1)+c2.slice(1)+'_'+[...em].map(ch=>ch.codePointAt(0).toString(36)).join('')+(fx.self?'s':'');if(SFX_C[key])return key;
  SFX_C[key]=[c1,c2,'#ffffff'];ZB[key]=(p,big,d,C)=>{const o0=SFX_C[b];SFX_C[b]=C;try{sfxBurst(b,p,big,d)}catch(e){}finally{SFX_C[b]=o0}if(em)try{zEmo(p,em,big?6:3,{d,s0:18,s1:28,up:-.6})}catch(e){}};if(fx.self)ZFX_SELF.add(key);return key}
function zFxFind(o){try{const nm=String(o.c||'');if(!nm)return null;const cs=[...DB.chars,...mapChars().map(e=>e.char)].filter(c=>c&&(c.name===nm||c.realName===nm));for(const c of cs){for(const x of(c.spells||[])){if(!x||!x.fx)continue;const s=spData(x);const n=s&&s.n;if(!n)continue;if(o.spf===n||o.spf===(s.e||'')||String(o.l||'').startsWith(n))return x.fx}
    for(const a of(c.attacks||[])){if(a&&a.fx&&a.name&&String(o.l||'').includes(a.name))return a.fx}}}catch(e){}return null}
{const _pr=postRoll;postRoll=function(o){try{if(o&&!o.fxu){const f=zFxFind(o);if(f)o.fxu=f}}catch(e){}return _pr.apply(this,arguments)}}
{const _xm=xMsg;xMsg=function(m,o){try{if(o&&o.spf&&!o.fxu){const f=zFxFind(Object.assign({},o,{l:o.spf}));if(f)o.fxu=f}}catch(e){}return _xm.apply(this,arguments)}}
{const _ss=sfxSpell;sfxSpell=function(d){if(d&&d.fxu&&d.fxu.b){const k=zFxReg(d.fxu);if(k)return{n:String(d.spf||d.l||'Hechizo'),fxt:k,r:''}}return _ss.apply(this,arguments)}}
{const _st=sfxType;sfxType=function(d,sp){if(d&&d.fxu&&sp&&sp.fxt&&String(sp.fxt).startsWith('u_'))return sp.fxt;return _st.apply(this,arguments)}}
function zFxEdit(cid,i,kind){const c=DB.chars.find(y=>y.id===cid);if(!c)return;const x=kind==='a'?(c.attacks||[])[i]:(c.spells||[])[i];if(!x)return;const s=kind==='a'?{n:x.name||'Ataque'}:spData(x);const fx=Object.assign({b:kind==='a'?'force':(zFxOf(s)||'arcane'),c1:'',c2:'',em:'',self:false},x.fx||{});
  const C0=SFX_C[fx.b]||['#a07bff','#7bc8ff'];const b=xModal('🎆 Efecto de '+esc(s.n||''),`<p class="muted" style="margin:0 0 8px;font-size:.88em">Elegí cómo se ve cuando lo usás. Lo ven todos en el mapa (2D y 3D).</p>
    <label>Estilo<select id="zfB">${ZFX_BASES.map(([k,n])=>`<option value="${k}"${fx.b===k?' selected':''}>${n}</option>`).join('')}</select></label>
    <div style="display:flex;gap:10px;margin:8px 0"><label>Color principal <input type="color" id="zfC1" value="${/^#/.test(fx.c1)?fx.c1:C0[0]}"></label><label>Color secundario <input type="color" id="zfC2" value="${/^#/.test(fx.c2)?fx.c2:C0[1]}"></label></div>
    <label>Emoji o símbolo que sale (opcional)<input id="zfE" maxlength="4" value="${esc(fx.em||'')}" placeholder="ej: 🐉 ⚔️ 🌙"></label>
    <label style="display:block;margin-top:6px">¿Cómo sale?<select id="zfS"><option value="0"${fx.self?'':' selected'}>Vuela desde mí hasta el objetivo</option><option value="1"${fx.self?' selected':''}>Aparece directo sobre el objetivo</option></select></label>
    <div class="cab" style="margin-top:10px"><button type="button" class="ghost" id="zfT">▶️ Probar</button>${x.fx?'<button type="button" class="ghost" id="zfX">Volver al automático</button>':''}<button type="button" class="go" id="zfOk">💾 Guardar</button></div>`,{});
  const read=()=>({b:b.querySelector('#zfB').value,c1:b.querySelector('#zfC1').value,c2:b.querySelector('#zfC2').value,em:b.querySelector('#zfE').value.trim(),self:b.querySelector('#zfS').value==='1'});
  b.querySelector('#zfB').onchange=e=>{const C=SFX_C[e.target.value];if(C){b.querySelector('#zfC1').value=C[0];b.querySelector('#zfC2').value=C[1]}};
  b.querySelector('#zfT').onclick=()=>{if(!MAP.open)return toast('Abrí el mapa para probarlo');const p=sfxTokXY(t=>t.t==='c'&&t.key===MESA.uid&&t.id===cid)||sfxTokXY(t=>t.t==='c'&&t.key===MESA.uid);if(!p)return toast('Poné a tu personaje en el mapa para probarlo');const f=read();const k=zFxReg(f);const tg=[{x:p.x+p.r*4,y:p.y-p.r*1.5,r:p.r}];
    sfxPlay(k,f.self?null:p,f.self?[p]:tg,false);toast('▶️ Así se ve (solo vos lo ves en la prueba)')};
  const X=b.querySelector('#zfX');if(X)X.onclick=()=>{delete x.fx;save();xClose();toast('🎆 Volvió al efecto automático')};
  b.querySelector('#zfOk').onclick=()=>{x.fx=read();save();xClose();toast('🎆 Efecto guardado: lo van a ver todos cuando lo uses')}}
{const _sl=zSpListDlg;zSpListDlg=function(cid){const r=_sl.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');if(!b)return r;const c=DB.chars.find(y=>y.id===cid);
  b.querySelectorAll('[data-ze]').forEach(z=>{const k=z.dataset.ze;if(k==='new')return;const bt=document.createElement('button');bt.type='button';bt.textContent='🎆 Efecto';bt.title='Elegir cómo se ve cuando lo lanzás';if(c&&c.spells[+k]&&c.spells[+k].fx)bt.classList.add('go');bt.onclick=()=>{xClose();setTimeout(()=>zFxEdit(cid,+k,'s'),80)};z.after(bt)});
  if(c&&(c.attacks||[]).length){const d=document.createElement('div');d.innerHTML=`<div class="msH" style="margin-top:10px">⚔️ Ataques y habilidades</div>`+(c.attacks||[]).map((a,i)=>`<div class="auRow" style="display:flex;gap:8px;align-items:center"><div style="flex:1"><b>${esc(a.name||'Ataque')}</b></div><button type="button" data-zfa="${i}"${a.fx?' class="go"':''}>🎆 Efecto</button></div>`).join('');b.appendChild(d);
    d.querySelectorAll('[data-zfa]').forEach(z=>z.onclick=()=>{xClose();setTimeout(()=>zFxEdit(cid,+z.dataset.zfa,'a'),80)})}}catch(e){console.warn(e)}return r}}
/* el título de la lista también dice que ahí se eligen los efectos */
{const _sl2=zSpListDlg;zSpListDlg=function(cid){const r=_sl2.apply(this,arguments);try{const h=document.querySelector('#xModal .xmh b');if(h)h.textContent='✏️ Mis hechizos y efectos'}catch(e){}return r}}
/* ataques con efecto propio también lo muestran (aunque no sean hechizos) */
{const _ss3=sfxSpell;sfxSpell=function(d){const r=_ss3.apply(this,arguments);return r}}

/* ================= 📥 PNJ desde un JSON de Foundry (u otros) ================= */
function zNpcJson(cb){const b=xModal('📥 PNJ desde JSON',`<p style="font-size:.9em;margin:0 0 6px">En Foundry: clic derecho en el PNJ → <b>Export Data</b>. Se baja un <b>.json</b>: elegilo acá, o abrilo y pegá todo el texto. También sirve 5etools, Open5e o la API del SRD.</p>
  <div class="xbtns"><button type="button" data-nj="file">📂 Elegir archivo JSON</button></div><textarea id="zNjT" rows="6" style="width:100%;font:12px monospace" placeholder="…o pegá el JSON acá"></textarea><div class="cab"><button type="button" class="go" data-nj="paste">Usar lo pegado</button></div>`,{});
  const go=txt=>{let j;try{j=JSON.parse(txt)}catch(e){return toast('Ese texto no es un JSON válido')}const L=rxMonList(j).map(o=>{try{return rxMonConv(o)}catch(e){return null}}).filter(Boolean);if(!L.length)return toast('No encontré un PNJ o monstruo en ese JSON');
    const out=L.slice(0,10).map(m=>{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);const r=rxMonReg(id,m);rxMonSave(id);return r||monById('cx_'+id)}).filter(Boolean);xClose();cb(out)};
  b.querySelector('[data-nj="file"]').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files&&i.files[0];if(f)go(await f.text())};i.click()};
  b.querySelector('[data-nj="paste"]').onclick=()=>{const t=(b.querySelector('#zNjT').value||'').trim();if(!t)return toast('Pegá el JSON primero');go(t)}}
{const _kp=knPickDlg;knPickDlg=function(){const r=_kp.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const P=b&&b.querySelector('.knP');if(P&&!P.querySelector('[data-njp]')){const d=document.createElement('div');d.className='xbtns';d.style.margin='0 0 8px';d.innerHTML='<button type="button" class="go" data-njp="1">📥 Importar PNJ (JSON de Foundry)</button>';P.insertBefore(d,P.firstChild);
  d.querySelector('[data-njp]').onclick=()=>zNpcJson(ms=>{const ids=ms.map((m,i)=>knPlace(['imp',m.em&&!/⭐/.test(m.em)?m.em:'🧑',m.n,'',m.i,'',''],'',m.n,'','',i,ms.length));if(ids[0]){MAP.sel={t:'f',id:ids[0]};renderTokens()}toast('🧑 '+ms.map(m=>m.n).join(', ')+' en el mapa, con sus estadísticas')})}}catch(e){console.warn(e)}return r}}
/* a un PNJ o monstruo que ya está en el mapa: cargarle las estadísticas de un JSON */
{const _mh=monHtml;monHtml=function(m,fid){let h=_mh.apply(this,arguments);try{if(fid&&mapBoss()&&MAP.fichas[fid])h=h.replace('<div class="msRoll" id="moRoll">','<div class="xbtns" style="margin:6px 0"><button type="button" class="ghost" data-mjson="1">📥 Cargar estadísticas desde JSON (Foundry)</button></div><div class="msRoll" id="moRoll">')}catch(e){}return h}}
{const _bm=bindMon;bindMon=function(box,m,fid){const r=_bm.apply(this,arguments);try{const b=box.querySelector('[data-mjson]');if(b)b.onclick=ev=>{ev.stopPropagation();zNpcJson(ms=>{const n=ms[0];const f=MAP.fichas[fid];if(!f||!n)return;setFicha(fid,{mon:n.i,ac:n.ac,hp:n.hp,hpMax:n.hp,name:f.npc?(f.name||n.n):n.n});toast('📥 '+(f.name||n.n)+' ahora tiene las estadísticas de '+n.n);setTimeout(()=>{try{openMiniF(fid)}catch(e){}},400)})}}catch(e){}return r}}

/* ================= 💬 Globitos de chat y de PNJ también en la vista 3D ================= */
function z3TokRect(tk){try{const Q=Z3.T;if(!Z3.on||!Q||Q.box.style.display==='none')return null;const o=Z3.toks[tk];if(!o)return null;const cv=$('z3cv');const R=cv.getBoundingClientRect();const T=THREE;
  const pr=y=>{const v=new T.Vector3(o.g.position.x,y,o.g.position.z).project(Q.cam);return[R.left+(v.x+1)/2*R.width,R.top+(1-v.y)/2*R.height]};const a=pr(0),b=pr(o.FH+.75);const w=40;
  return{left:a[0]-w/2,right:a[0]+w/2,top:Math.min(a[1],b[1]),bottom:Math.max(a[1],b[1]),width:w,height:Math.abs(a[1]-b[1])}}catch(e){return null}}
{const _te=chbTokEl;chbTokEl=function(tk){const r=z3TokRect(tk);if(r)return{offsetParent:document.body,getBoundingClientRect:()=>r};return _te.apply(this,arguments)}}
{const _kp2=ksyPos;ksyPos=function(){if(!(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'))return _kp2.apply(this,arguments);const now=Date.now();let any=false;
  Object.entries(KSY.bub).forEach(([id,o])=>{const r=z3TokRect('f::'+id);if(!MAP.open||now>o.until){o.el.remove();delete KSY.bub[id];return}if(!r){o.el.style.display='none';return}any=true;o.el.style.display='';
    const w=o.el.offsetWidth,h=o.el.offsetHeight;let x=r.left+r.width/2-w/2,y=r.top-h-8;x=Math.max(6,Math.min(innerWidth-w-6,x));if(y<6)y=r.bottom+8;o.el.style.left=x+'px';o.el.style.top=y+'px';o.el.classList.toggle('below',y>r.top);if(o.until-now<500)o.el.classList.add('out')});
  if(!any&&!Object.keys(KSY.bub).length){clearInterval(KSY.t);KSY.t=null}}}
GD_N.unshift(['🎆','Efectos propios, auras y globitos en 3D','Los efectos como Escudo, Armadura de mago o Escudo de fuego ahora los aplica el que lanza (aunque el otro no esté conectado): la CA sube en la hoja y en la mini hoja, y la ficha muestra un aura que late (azul para escudos, naranja para fuego…) en 2D y en 3D. En ✏️ Mis hechizos y efectos cada hechizo y ataque tiene 🎆 Efecto: elegís el estilo, dos colores, un emoji y si vuela o aparece sobre el objetivo; lo ven todos. El master en 🧑 PNJ puede 📥 Importar PNJ con el JSON de Foundry, y a cualquier ficha ya puesta le carga estadísticas desde un JSON. En 3D ahora se ven los globitos del chat y lo que dicen los PNJ.']);

/* ⏱️ fuera de combate, los efectos de "hasta tu próximo turno" (Escudo) duran 1 minuto, así se ven y se pueden probar */

/* ================= 🖼️ Animación propia (GIF, PNG, WEBP o varias imágenes) para hechizos y habilidades ================= */
const ZFXL=new Map();
function zFxLib(id){if(ZFXL.has(id))return ZFXL.get(id);const p=(async()=>{if(!MESA.db)throw new Error('sin sala');const d=await MESA.db.doc('fxlib/'+id).get();const v=d&&d.exists&&(typeof d.data==='function'?d.data():d);if(!v||!Array.isArray(v.fr)||!v.fr.length)throw new Error('no está');return v})();ZFXL.set(id,p);p.catch(()=>ZFXL.delete(id));return p}
function zImgShrink(file,max){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);let d=c.toDataURL('image/webp',.88);if(!/^data:image\/webp/.test(d))d=c.toDataURL('image/png');ok(d)};im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error('No pude leer '+file.name))};im.src=u})}
const zReadURL=f=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>ko(new Error('No pude leer '+f.name));r.readAsDataURL(f)});
async function zFxUpload(files){files=[...files].filter(f=>/^image\//.test(f.type)||/\.(gif|png|webp|jpe?g|apng)$/i.test(f.name)).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));if(!files.length)throw new Error('Elegí imágenes (GIF, PNG, WEBP o JPG)');
  if(!MESA.db||!MESA.uid)throw new Error('Entrá a la mesa (sala) para subir animaciones');let fr=[],gif=0;
  if(files.length===1&&/gif|webp|apng/i.test(files[0].type+files[0].name)){if(files[0].size>3*1024*1024)throw new Error('Pesa '+(files[0].size/1048576).toFixed(1)+' MB: el máximo es 3 MB');fr=[await zReadURL(files[0])];gif=1}
  else{const L=files.slice(0,36);const mx=L.length>1?(L.length>16?256:320):512;for(const f of L)fr.push(await zImgShrink(f,mx))}
  const tot=fr.reduce((s,x)=>s+x.length,0);if(tot>4.2*1024*1024)throw new Error('Las imágenes juntas pesan demasiado: probá con menos cuadros o más chicas');
  const id=MESA.uid+'_'+Date.now().toString(36);await MESA.db.doc('fxlib/'+id).set({fr,gif,n:files[0].name.slice(0,60),by:MESA.uid,at:Date.now()});ZFXL.set(id,Promise.resolve({fr,gif}));return{id,n:fr.length}}
/* dibuja la animación arriba de un punto del escenario (2D) o de la vista 3D */
function zFxImgAt(p,v,o){o=o||{};const fr=v.fr;const sz=Math.max(.4,Math.min(3,+o.sz||1));const dur=Math.max(900,Math.min(6000,+o.dur||(fr.length>1?Math.max(1200,fr.length*83):2200)));
  let host,x,y,w;if(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'){const Q=Z3.T;const cv=$('z3cv');const R=cv.getBoundingClientRect(),B=Q.box.getBoundingClientRect();const[fx,fy]=z3Px(p);const W3=z3W(fx,fy);const T=THREE;
    const a=new T.Vector3(W3[0],.9,W3[1]).project(Q.cam),b=new T.Vector3(W3[0],3.1,W3[1]).project(Q.cam);x=R.left-B.left+(a.x+1)/2*R.width;y=R.top-B.top+(1-a.y)/2*R.height;w=Math.max(60,Math.abs((a.y-b.y)/2*R.height))*sz;host=Q.box}
  else{host=$('mapStage');x=p.x;y=p.y;w=Math.max(70,(p.r||20)*4.4)*sz}
  const el=document.createElement('img');el.className='zFxImg';el.alt='';el.style.cssText=`left:${x}px;top:${y}px;width:${w}px;animation-duration:${dur}ms`;el.src=fr[0];host.appendChild(el);
  if(fr.length>1){let i=0;const iv=setInterval(()=>{i++;if(i>=fr.length){if(!el.isConnected){clearInterval(iv);return}i=0}el.src=fr[i]},Math.max(40,Math.round(dur/fr.length)))}
  setTimeout(()=>el.remove(),dur+80)}
async function zFxImgPlay(id,pts,o){if(!id||!pts||!pts.length)return;let v;try{v=await zFxLib(id)}catch(e){return}pts.slice(0,8).forEach(p=>{try{zFxImgAt(p,v,o)}catch(e){}})}
{const st=document.createElement('style');st.textContent=`.zFxImg{position:absolute;transform:translate(-50%,-78%);pointer-events:none;z-index:7;animation-name:zFxImgA;animation-timing-function:ease-out;animation-fill-mode:forwards;filter:drop-shadow(0 0 10px rgba(255,255,255,.35))}
@keyframes zFxImgA{0%{opacity:0;transform:translate(-50%,-78%) scale(.55)}12%{opacity:1;transform:translate(-50%,-78%) scale(1.05)}20%{transform:translate(-50%,-78%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-86%) scale(1.04)}}`;document.head.appendChild(st)}
/* cuando llega una tirada o un hechizo con animación propia, la mostramos sobre los objetivos */
{const _so=sfxOnRoll;sfxOnRoll=function(d){try{const fx=d&&d.fxu;if(fx&&fx.img&&MAP.open&&MESA.db){if(fx.only)Z3.fxSkip=Date.now()+2500;
  const src=sfxTokXY(t=>t.t==='c'?(t.key===d.u&&(t.c.name||'')===d.c):(t.f.name||'')===d.c)||sfxTokXY(t=>(t.t==='c'?t.c.name:t.f.name)===d.c);const tg=(d.g||[]).map(g=>sfxTokXY(t=>tkey(t)===g.t+':'+(g.key||'')+':'+g.id)).filter(Boolean);
  const pts=fx.self?(tg.length?tg:(src?[src]:[])):(tg.length?tg:(src?[src]:[]));setTimeout(()=>zFxImgPlay(fx.img,pts,{sz:fx.sz}),fx.self?300:700)}}catch(e){}return _so.apply(this,arguments)}}
{const _sp=sfxPlay;sfxPlay=function(){if(Z3.fxSkip&&Date.now()<Z3.fxSkip){Z3.fxSkip=0;return}return _sp.apply(this,arguments)}}
/* en la ventana 🎆 Efecto: subir la animación, tamaño y “solo mi animación” */
{const _fe=zFxEdit;zFxEdit=function(cid,i,kind){const r=_fe.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const c=DB.chars.find(y=>y.id===cid);const x=c&&(kind==='a'?(c.attacks||[])[i]:(c.spells||[])[i]);if(!b||!x)return r;
  const cur=Object.assign({},x.fx||{});const d=document.createElement('div');d.className='zfImgB';
  const draw=()=>{d.innerHTML=`<div class="msH" style="margin-top:10px">🖼️ Animación propia <small style="font-weight:400;opacity:.75">(opcional)</small></div><p class="muted" style="margin:2px 0 6px;font-size:.84em">Subí un <b>GIF</b>, <b>PNG</b> o <b>WEBP</b> (por ejemplo un círculo mágico o una explosión), o <b>varias imágenes</b> y se pasan como cuadros de una animación. La ven todos, en 2D y en 3D.</p>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="zfPv">${cur.img?'⏳':'—'}</span><label class="btnlike ghost" style="cursor:pointer">📂 ${cur.img?'Cambiar':'Subir'}<input type="file" id="zfImgF" accept="image/*,.gif,.webp,.apng" multiple hidden></label>${cur.img?'<button type="button" class="ghost" id="zfImgX">Quitar animación</button>':''}</div>
    ${cur.img?`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><label>📌 En el tablero <select id="zfSt"><option value="no"${!cur.st||cur.st.p==='no'?' selected':''}>Solo cuando lo lanzás</option><option value="suelo"${cur.st&&cur.st.p==='suelo'?' selected':''}>Queda en el suelo, debajo (como un círculo mágico)</option><option value="encima"${cur.st&&cur.st.p==='encima'?' selected':''}>Queda encima del personaje</option></select></label><label>⏱️ Dura <select id="zfSd">${(kind==='a'?[]:[['sp','Lo que dura el hechizo'+(zSpDurTxt(x)?' ('+zSpDurTxt(x)+')':'')]]).concat([['1','1 minuto'],['10','10 minutos'],['60','1 hora'],['480','8 horas'],['0','Hasta que lo saquen']]).map(([v,n])=>`<option value="${v}"${(cur.st&&String(cur.st.d))===v?' selected':''}>${n}</option>`).join('')}</select></label></div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><label>Tamaño <select id="zfSz">${[['0.7','Chico'],['1','Normal'],['1.5','Grande'],['2.2','Enorme']].map(([v,n])=>`<option value="${v}"${String(cur.sz||1)===v?' selected':''}>${n}</option>`).join('')}</select></label><label><input type="checkbox" id="zfOnly"${cur.only?' checked':''}> Solo mi animación (sin las chispas automáticas)</label></div>`:''}`;
    const pv=d.querySelector('.zfPv');if(cur.img)zFxLib(cur.img).then(v=>{pv.innerHTML='<img src="'+v.fr[0]+'" alt="">'+(v.fr.length>1?'<small>'+v.fr.length+' cuadros</small>':'')}).catch(()=>{pv.textContent='(no se encontró)'});
    d.querySelector('#zfImgF').onchange=async e=>{const fs=e.target.files;if(!fs||!fs.length)return;pv.textContent='⏳ Subiendo…';try{const u=await zFxUpload(fs);cur.img=u.id;cur.sz=cur.sz||1;toast('🖼️ Animación lista'+(u.n>1?' ('+u.n+' cuadros)':'')+': tocá 💾 Guardar');draw()}catch(er){pv.textContent='—';toast('🖼️ '+(er.message||er))}};
    const X=d.querySelector('#zfImgX');if(X)X.onclick=()=>{delete cur.img;delete cur.only;draw()};const sz=d.querySelector('#zfSz');if(sz)sz.onchange=()=>{cur.sz=+sz.value};const on=d.querySelector('#zfOnly');if(on)on.onchange=()=>{cur.only=on.checked?1:0};const sp=d.querySelector('#zfSt'),sd=d.querySelector('#zfSd');const stU=()=>{if(!sp)return;cur.st={p:sp.value,d:sd.value};if(sd.value==='sp')cur.st.r=zSpDurR(x)};if(sp){sp.onchange=stU;sd.onchange=stU;if(!cur.st)stU()}};
  draw();const cab=b.querySelector('.cab');b.insertBefore(d,cab);
  const ok=b.querySelector('#zfOk');const o0=ok.onclick;ok.onclick=()=>{o0&&o0();try{if(x.fx){if(cur.img){x.fx.img=cur.img;x.fx.sz=+cur.sz||1;if(cur.only)x.fx.only=1;else delete x.fx.only;if(cur.st&&cur.st.p!=='no')x.fx.st=cur.st;else delete x.fx.st}else{delete x.fx.img;delete x.fx.sz;delete x.fx.only;delete x.fx.st}save()}}catch(er){}};
  const t=b.querySelector('#zfT');if(t){const t0=t.onclick;t.onclick=()=>{if(!(cur.img&&cur.only))t0&&t0();if(cur.img&&MAP.open){const p=sfxTokXY(q=>q.t==='c'&&q.key===MESA.uid&&q.id===cid)||sfxTokXY(q=>q.t==='c'&&q.key===MESA.uid);if(p)setTimeout(()=>zFxImgPlay(cur.img,[cur.self||x.fx&&x.fx.self?p:{x:p.x+p.r*4,y:p.y-p.r*1.5,r:p.r}],{sz:cur.sz}),cur.only?0:500)}}}}catch(e){console.warn(e)}return r}}
{const st=document.createElement('style');st.textContent='.zfPv{display:inline-flex;align-items:center;gap:6px;min-width:56px;min-height:56px;justify-content:center;border-radius:10px;background:rgba(0,0,0,.25)}.zfPv img{max-width:72px;max-height:72px}';document.head.appendChild(st)}
GD_N.unshift(['🖼️','Tu propia animación para cada hechizo o habilidad','En la mini hoja del mapa → ✏️ Mis hechizos y efectos → 🎆 Efecto, además del estilo y los colores podés subir una animación propia: un GIF, un PNG o WEBP, o varias imágenes que se pasan como cuadros. Cuando lo lanzás aparece sobre el objetivo (o sobre vos), en 2D y en 3D, y la ven todos. Podés elegir el tamaño y si querés que salga solo tu animación sin las chispas automáticas. Fuera de combate, el Escudo y los efectos de “hasta tu próximo turno” duran 1 minuto.']);

/* 📏 fichas de personaje con el tamaño “de fábrica” (0,06 del ancho): pasan a ocupar 1 casilla de la cuadrícula del mapa */
setInterval(()=>{try{if(!MAP.open||!MESA.db)return;const g=cmbGrid();if(!g.gw)return;const want=+(1/g.gw).toFixed(4);const boss=mapBoss();
  tokList().forEach(t=>{if(t.t!=='c'||!t.p)return;if(!(t.key===MESA.uid||boss))return;const s=+t.p.s;if(!(s===0.06||!s))return;if(Math.abs(want-.06)<.004)return;setPos(t.key,t.id,Object.assign({},t.p,{s:want}))})}catch(e){}},4000);
/* 🎯 al elegir un ataque, hechizo o habilidad en la mini hoja, se achica sola para ver el mapa y los efectos (celu y tablet) */
document.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('#mapMini [data-ms],#mapMini [data-zsc],#mapMini [data-mo],#mapMini [data-aum]');if(!b)return;const a=b.dataset.ms||b.dataset.mo||'';if(/^(x|hp|hpd|hph|spall|place)$/.test(a))return;if(window.innerWidth>=1000)return;
  const box=$('mapMini');setTimeout(()=>{if(!box||box.hidden||box.classList.contains('msMin'))return;box.classList.add('msMin');const m=box.querySelector('.msMinB');if(m)m.textContent='▴'},60)}catch(e){}},true);
/* 🔄 girar el mapa 3D en 360°: botón de giro libre, clic derecho o Shift + arrastrar, o girar con dos dedos */
{const _ev2=z3Events;z3Events=function(){const r=_ev2.apply(this,arguments);try{const cv=$('z3cv'),box=$('z3d');const bar=box&&box.querySelector('.z3bar');
  if(bar&&!bar.querySelector('[data-z3="rot"]')){const bt=document.createElement('button');bt.dataset.z3='rot';bt.title='Girar libre (360°)';bt.textContent='🔄';const r0=bar.querySelector('[data-z3="r"]');(r0||bar.firstChild).after(bt);
    bt.addEventListener('click',ev=>{ev.stopImmediatePropagation();Z3.rotMode=!Z3.rotMode;bt.classList.toggle('on',Z3.rotMode);toast(Z3.rotMode?'🔄 Arrastrá para girar el mapa en 360° (y para inclinarlo). Tocá 🔄 otra vez para volver a mover':'✋ Arrastrá para mover el mapa')},true)}
  Z3.rotMode=false;const P=new Map();let rot=null,tw=null;cv.addEventListener('contextmenu',e=>e.preventDefault());
  const ang=()=>{const a=[...P.values()];return Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x)};
  cv.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2){rot=null;tw=ang();return}if(P.size===1&&(e.button===2||e.shiftKey||Z3.rotMode)){rot={x:e.clientX,y:e.clientY,az:Z3.az,el:Z3.el,moved:false};Z3.azT=null;try{cv.setPointerCapture(e.pointerId)}catch(x){}e.stopImmediatePropagation()}},true);
  cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===2&&tw!=null){const a=ang();let d=a-tw;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)>.002){Z3.azT=null;Z3.az-=d;tw=a}return}
    if(rot){const dx=e.clientX-rot.x,dy=e.clientY-rot.y;if(Math.hypot(dx,dy)>5)rot.moved=true;Z3.az=rot.az-dx*.008;Z3.el=Math.max(.32,Math.min(1.45,rot.el+dy*.005));e.stopImmediatePropagation()}},true);
  const up=e=>{P.delete(e.pointerId);if(P.size<2)tw=null;if(rot){const mv=rot.moved;rot=null;if(mv)e.stopImmediatePropagation()}};cv.addEventListener('pointerup',up,true);cv.addEventListener('pointercancel',up,true)}catch(e){console.warn(e)}return r}}
GD_N.unshift(['🔄','Girar el mapa 3D en 360°','En la vista 3D: tocá 🔄 y arrastrá para girar el mapa todo lo que quieras e inclinarlo (más de costado o más desde arriba). En la compu también con clic derecho o Shift + arrastrar, y en el celu girando con dos dedos. En el celu y la tablet, cuando elegís un ataque o hechizo en la mini hoja, se achica sola para que veas el mapa y los efectos (con ▴ la volvés a abrir). Las fichas de los personajes ocupan 1 casilla del mapa.']);

/* ================= 🧑 PNJ: al elegirlo, cargarle imagen y/o JSON; y exportarlo a JSON ================= */
let KNX=null;
function zDl(fn,txt,mime){try{if(window.HojaApp&&typeof appFile==='function'){appFile(fn,txt,mime||'application/json',true);return}}catch(e){}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:mime||'application/json'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
function zJsonMons(txt){let j;try{j=JSON.parse(txt)}catch(e){throw new Error('Ese archivo no es un JSON válido')}const L=rxMonList(j).map(o=>{try{const m=rxMonConv(o);if(m&&o&&typeof o.img==='string'&&/^data:image\//.test(o.img))m.img0=o.img;if(m&&o&&o.flags&&o.flags.mesa5e)m.x5=o.flags.mesa5e;return m}catch(e){return null}}).filter(Boolean);if(!L.length)throw new Error('No encontré un PNJ o monstruo en ese JSON');return L}
{const _ks=knSetup;knSetup=function(n){const r=_ks.apply(this,arguments);try{const f=document.querySelector('#xModal form.kgFm');if(!f)return r;KNX={};
  const d=document.createElement('div');d.className='knX';d.innerHTML=`<div class="msH" style="margin-top:6px">Opcional</div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
    <span class="knXi">${n[1]}</span><label class="btnlike ghost" style="cursor:pointer">🖼️ Cargar imagen<input type="file" accept="image/*" id="knXim" hidden></label>
    <label class="btnlike ghost" style="cursor:pointer">📥 Cargar JSON (Foundry)<input type="file" accept=".json,application/json" id="knXj" hidden></label></div><small class="muted" id="knXs">Con la imagen se ve en el mapa en vez del emoji. Con el JSON toma CA, vida, características y ataques de tu PNJ de Foundry.</small>`;
  f.querySelector('.kgEd').before(d);
  d.querySelector('#knXim').onchange=async e=>{const fl=e.target.files&&e.target.files[0];if(!fl)return;try{const u=await zBgAuto(await zImgShrink(fl,512),512);KNX.img=u;d.querySelector('.knXi').innerHTML='<img src="'+u+'" alt="">';toast('🖼️ Imagen lista')}catch(er){toast(er.message||'No pude leer la imagen')}};
  d.querySelector('#knXj').onchange=async e=>{const fl=e.target.files&&e.target.files[0];if(!fl)return;try{const L=zJsonMons(await fl.text());const m=L[0];const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);const reg=rxMonReg(id,m)||monById('cx_'+id);rxMonSave(id);KNX.mon=reg;if(m.img0&&!KNX.img){KNX.img=m.img0;d.querySelector('.knXi').innerHTML='<img src="'+m.img0+'" alt="">'}
    if(m.n&&f.nm)f.nm.value=String(m.n).slice(0,40);if(m.x5){if(m.x5.nd&&f.nd)f.nd.value=m.x5.nd;if(m.x5.rol&&f.rol)f.rol.value=m.x5.rol;if(m.x5.rz&&f.rz)f.rz.value=m.x5.rz}
    d.querySelector('#knXs').textContent='📥 Cargado: '+(reg&&reg.n||m.n)+' · CA '+(reg&&reg.ac||m.ac)+' · '+(reg&&reg.hp||m.hp)+' PG';toast('📥 Estadísticas cargadas del JSON')}catch(er){toast('📥 '+(er.message||er))}};
  const sub=f.onsubmit;f.onsubmit=ev=>{const keep=KNX;try{return sub.call(f,ev)}finally{setTimeout(()=>{if(KNX===keep)KNX=null},0)}}}catch(e){console.warn(e)}return r}}
{const _kpl=knPlace;knPlace=function(){if(!KNX)return _kpl.apply(this,arguments);const o={};if(KNX.img)o.img=KNX.img;const m=KNX.mon;if(m){o.mon=m.i;o.ac=m.ac;o.hp=m.hp;o.hpMax=m.hp}const sf=setFicha;let done=false;setFicha=function(id,v){if(!done&&v&&v.npc){done=true;v=Object.assign({},v,o)}return sf.call(this,id,v)};try{return _kpl.apply(this,arguments)}finally{setFicha=sf}}}
/* exportar un PNJ o monstruo del mapa a JSON (formato de Foundry, con la imagen adentro) */
function zNpcExport(fid){const f=MAP.fichas[fid];if(!f)return;const m=(typeof zMonEff==='function'?zMonEff(f):null)||monById(f.mon)||{};const AB=['str','dex','con','int','wis','cha'];const ab=(m.ab||[10,10,10,10,10,10]);
  const o={name:f.name||m.n||'PNJ',type:'npc',img:okImg(f.img)?f.img:'',system:{abilities:Object.fromEntries(AB.map((k,i)=>[k,{value:+ab[i]||10}])),attributes:{ac:{flat:+f.ac||+m.ac||10,calc:'flat'},hp:{value:+f.hp||0,max:+f.hpMax||+m.hp||1,formula:m.hd||''},movement:{walk:parseInt(m.sp)||30}},details:{cr:m.cr||0,biography:{value:f.nd||''}},traits:{size:({T:'tiny',S:'sm',M:'med',L:'lg',H:'huge',G:'grg'})[m.sz]||'med'}},
    items:(m.at||[]).map(a=>({name:a[0],type:'weapon',system:{attack:{bonus:a[1]!=null?String(a[1]):''},damage:{parts:a[2]?[[String(a[2]),a[3]||'']]:[]},description:{value:a[4]||''},actionType:'mwak'}})),flags:{mesa5e:{rz:f.rz||'',rol:f.rol||'',nd:f.nd||'',oc:f.oc||'',em:f.em||''}}};
  zDl(String(o.name).replace(/[^\w áéíóúñÁÉÍÓÚÑ-]/g,'').trim().slice(0,40)+'.json',JSON.stringify(o,null,1));toast('📤 Exporté '+o.name+' a JSON')}
{const _mh=monHtml;monHtml=function(m,fid){let h=_mh.apply(this,arguments);try{if(fid&&mapBoss()&&MAP.fichas[fid]&&!/data-mjx/.test(h))h=h.replace('<div class="msRoll" id="moRoll">','<div class="xbtns" style="margin:2px 0 6px"><button type="button" class="ghost" data-mjx="1">📤 Exportar a JSON</button></div><div class="msRoll" id="moRoll">')}catch(e){}return h}}
{const _bm=bindMon;bindMon=function(box,m,fid){const r=_bm.apply(this,arguments);try{const b=box.querySelector('[data-mjx]');if(b)b.onclick=ev=>{ev.stopPropagation();zNpcExport(fid)}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='.knXi{width:56px;height:56px;border-radius:10px;background:rgba(0,0,0,.2);display:inline-flex;align-items:center;justify-content:center;font-size:30px;overflow:hidden}.knXi img{width:100%;height:100%;object-fit:cover}';document.head.appendChild(st)}
GD_N.unshift(['🧑','PNJ con tu imagen y tu JSON','Cuando el master elige un PNJ para poner (🧑 PNJ → vendedor, guardia…), antes de ponerlo puede tocar 🖼️ Cargar imagen y/o 📥 Cargar JSON (el que exportás de Foundry): toma la imagen, el nombre, la CA, la vida, las características y los ataques. Desde la mini hoja de cualquier PNJ o monstruo del mapa, 📤 Exportar a JSON lo baja en formato de Foundry (con la imagen adentro), para guardarlo o pasarlo a otra mesa.']);

/* 💾 las figuras 3D quedan guardadas en el dispositivo: no se bajan de nuevo cada vez */
const ZIDB={db:null};
function zIdb(){if(ZIDB.db)return ZIDB.db;ZIDB.db=new Promise(ok=>{try{const r=indexedDB.open('mesa5e-3d',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('m')}catch(e){}};r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});return ZIDB.db}
async function zIdbGet(k){try{const db=await zIdb();if(!db)return null;return await new Promise(ok=>{const q=db.transaction('m').objectStore('m').get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)})}catch(e){return null}}
async function zIdbPut(k,v){try{const db=await zIdb();if(!db||!v||v.byteLength>90*1024*1024)return;db.transaction('m','readwrite').objectStore('m').put(v,k)}catch(e){}}
/* en la vista que gira: datos de la figura (para saber si se achicó) */
{const _pd2=z3PreviewDlg;z3PreviewDlg=async function(){const pr=_pd2.apply(this,arguments);try{await new Promise(r=>setTimeout(r,90));const b=document.querySelector('#xModal .xmb');const m=S&&S.m3d;if(!b||!m||b.querySelector('.m3dg'))return pr;const g=m.dg;const d=document.createElement('div');d.className='m3dg muted';d.style.cssText='font-size:.8em;margin:2px 0 6px;text-align:center';
  d.innerHTML=g?`📦 Archivo ${g.o} MB → guardado ${g.s||'?'} MB · ${g.p==='original'?'<b style="color:#8fd88f">sin cambios (calidad original)</b>':'<b style="color:#f0b860">'+esc(g.p)+'</b>'}<br>${g.m||'?'} mallas · ${g.v?Math.round(g.v/1000)+' mil vértices':''} · color: ${esc(g.tx||'?')}${g.vc?' · colores por vértice':''}`:'Subida antes de que la app guardara estos datos.';
  const cv=b.querySelector('.m3v');if(cv)cv.after(d)}catch(e){}return pr}}

/* ================= 🏠 Constructor de edificios: el techo del dibujo se levanta en 3D ================= */
/* Cada edificio se guarda en el mapa (mapameta.blds): contorno dibujado (p) o casillas de una habitación con paredes (c), alto, techo y costados. */
function zBlds(id){const m=(MAP.metas||{})[id||VIS.editId||MAP.view||'main']||{};return Array.isArray(m.blds)?m.blds:[]}
function zBldHasSides(bid){const b=zBlds(MAP.view||'main').find(x=>x.id===bid)||zBlds().find(x=>x.id===bid);return!!(b&&b.sd!=='no')}
function zBldSave(list){const id=VIS.editId||MAP.view||'main';MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{blds:list});if(MESA.db)MESA.db.doc('mapameta/'+id).set({blds:list},{merge:true}).catch(()=>toast('No se pudo guardar el edificio'));Z3.bk='';Z3.wk='';try{z3Sync(true)}catch(e){}try{visDrawWalls()}catch(e){}}
function zPolyIn(px,py,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1]+1e-12)+a[0]))c=!c}return c}
function zBldHas(b,x,y){if(b.c){const g=cmbGrid();const i=Math.floor(x*g.gw),j=Math.floor(y*g.gh);return b.c.includes(j*g.gw+i)}return b.p?zPolyIn(x,y,b.p):false}
function zSegCross(a,b,c,d){const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0}
function zPolyOk(P){if(P.length<3)return'Marcá al menos 3 puntos';for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1])<1e-4)return'Hay dos puntos repetidos';
  const n=P.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(j===i+1||(i===0&&j===n-1))continue;if(zSegCross(P[i],P[(i+1)%n],P[j],P[(j+1)%n]))return'Los lados se cruzan: marcá los puntos en orden, dando la vuelta'}return''}
/* habitación cerrada por paredes: se llena desde la casilla tocada sin cruzar paredes */
function zRoomCells(x,y){const g=cmbGrid();const A=g.A||1;const W=visWalls();const si=Math.floor(x*g.gw),sj=Math.floor(y*g.gh);if(si<0||sj<0||si>=g.gw||sj>=g.gh)return null;
  const cx=i=>(i+.5)/g.gw,cy=j=>(j+.5)/g.gh;const blocked=(i,j,k,l)=>W.some(w=>cmbSegX(cx(i)*A,cy(j),cx(k)*A,cy(l),[w[0]*A,w[1],w[2]*A,w[3]]));
  const seen=new Set([sj*g.gw+si]);const q=[[si,sj]];while(q.length){const[i,j]=q.shift();for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=i+di,l=j+dj;if(k<0||l<0||k>=g.gw||l>=g.gh)return null;const id=l*g.gw+k;if(seen.has(id)||blocked(i,j,k,l))continue;seen.add(id);if(seen.size>900)return null;q.push([k,l])}}return[...seen]}
/* ---- herramienta en la barra de Paredes ---- */
VIS.bp=VIS.bp||[];
{const _vb4=visBar;visBar=function(){const r=_vb4.apply(this,arguments);try{const b=$('wallBar');if(!b||b.hidden||b.querySelector('[data-vt="bld"]'))return r;const n=zBlds().length;
  const bt=document.createElement('button');bt.type='button';bt.dataset.vt='bld';bt.className=VIS.tool==='bld'?'on':'';bt.textContent='🏠 Edificio';bt.title='Marcá el contorno de un techo o una casa del dibujo y se levanta en 3D';
  const x=b.querySelector('[data-vt="x"]');(x||b.firstChild).before(bt);bt.onclick=()=>{VIS.tool='bld';VIS.bp=[];VIS.bmode='p';visBar();visDrawWalls();toast('🏠 Tocá las esquinas del techo en orden (o arrastrá para un rectángulo)')};
  if(VIS.tool==='bld'){const w=document.createElement('span');w.className='zWopt';w.innerHTML=`<button type="button" class="go" data-bz="ok">✅ Listo (${VIS.bp.length} puntos)</button><button type="button" data-bz="un">↩️ Punto</button><button type="button" data-bz="room" class="${VIS.bmode==='room'?'on':''}">🧱 Techar una habitación con paredes</button><button type="button" data-bz="list">📋 Edificios (${n})</button>`;
    b.querySelector('[data-vok]').before(w);const h=b.querySelector('.vh');if(h)h.textContent=VIS.bmode==='room'?'🧱 Tocá adentro de una habitación cerrada por paredes: se le pone techo arriba de esas paredes.':'🏠 Tocá las esquinas del techo o de la casa en orden, dando la vuelta (se pegan a la cuadrícula y a las paredes). Tocá el primer punto o ✅ para cerrar. Arrastrando hacés un rectángulo.';
    w.querySelector('[data-bz=ok]').onclick=()=>zBldFinish();w.querySelector('[data-bz=un]').onclick=()=>{VIS.bp.pop();visBar();visDrawWalls()};
    w.querySelector('[data-bz=room]').onclick=()=>{VIS.bmode=VIS.bmode==='room'?'p':'room';VIS.bp=[];visBar();visDrawWalls()};w.querySelector('[data-bz=list]').onclick=()=>zBldList()}
  else{const l=document.createElement('button');l.type='button';l.textContent='📋 Edificios ('+n+')';l.onclick=()=>zBldList();if(n)bt.after(l)}}catch(e){console.warn(e)}return r}}
{const _vd=visDrawWalls;visDrawWalls=function(){const r=_vd.apply(this,arguments);try{const cv=$('mapWallCv');if(!cv||!VIS.edit)return r;const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;const x=cv.getContext('2d');x.save();x.setTransform(cv.width/W,0,0,cv.height/H,0,0);
  zBlds().forEach(b=>{x.fillStyle='rgba(255,170,60,.16)';x.strokeStyle='rgba(255,170,60,.9)';x.lineWidth=2;x.setLineDash([5,4]);if(b.p){x.beginPath();b.p.forEach((q,i)=>i?x.lineTo(q[0]*W,q[1]*H):x.moveTo(q[0]*W,q[1]*H));x.closePath();x.fill();x.stroke()}else if(b.c){const g=cmbGrid();b.c.forEach(id=>{const i=id%g.gw,j=Math.floor(id/g.gw);x.fillRect(i/g.gw*W,j/g.gh*H,W/g.gw,H/g.gh)})}x.setLineDash([]);
    const c=b.p?b.p.reduce((a,q)=>[a[0]+q[0]/b.p.length,a[1]+q[1]/b.p.length],[0,0]):null;if(c){x.font='600 12px system-ui';x.fillStyle='#fff';x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=3;x.strokeText('🏠 '+(b.n||'Edificio'),c[0]*W-30,c[1]*H);x.fillText('🏠 '+(b.n||'Edificio'),c[0]*W-30,c[1]*H)}});
  if(VIS.tool==='bld'&&VIS.bp.length){const P=VIS.bp;x.strokeStyle='#ffd54a';x.fillStyle='rgba(255,213,74,.2)';x.lineWidth=3;x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0]*W,q[1]*H):x.moveTo(q[0]*W,q[1]*H));if(P.length>2){x.closePath();x.fill()}x.stroke();P.forEach((q,i)=>{x.fillStyle=i?'#ffd54a':'#7fffa0';x.beginPath();x.arc(q[0]*W,q[1]*H,i?5:7,0,7);x.fill()})}x.restore()}catch(e){}return r}}
{const cv=$('mapWallCv');if(cv&&!cv.dataset.zbld){cv.dataset.zbld='1';let st=null;
  cv.addEventListener('pointerdown',e=>{if(!VIS.edit||VIS.tool!=='bld')return;e.preventDefault();e.stopImmediatePropagation();try{cv.setPointerCapture(e.pointerId)}catch(x){}st=visXY(e)},true);
  cv.addEventListener('pointermove',e=>{if(!st||VIS.tool!=='bld')return;e.stopImmediatePropagation();const p=visXY(e);if(VIS.bmode!=='room'&&Math.hypot((p.x-st.x)*p.W,(p.y-st.y)*p.H)>12){const a=visSnap(st),c=visSnap(p);VIS.bp=[[a[0],a[1]],[c[0],a[1]],[c[0],c[1]],[a[0],c[1]]];visDrawWalls()}},true);
  cv.addEventListener('pointerup',e=>{if(!st||VIS.tool!=='bld')return;e.stopImmediatePropagation();const p=visXY(e);const s0=st;st=null;const drag=Math.hypot((p.x-s0.x)*p.W,(p.y-s0.y)*p.H)>12;
    if(VIS.bmode==='room'){const C=zRoomCells(p.x,p.y);if(!C)return toast('🧱 Esa habitación no está cerrada por paredes (o es enorme): cerrala o dibujá el contorno a mano');zBldDlg({c:C},true);return}
    if(drag){visBar();zBldFinish();return}const q=visSnap(p);const P=VIS.bp;if(P.length>=3&&Math.hypot((P[0][0]-q[0])*p.W,(P[0][1]-q[1])*p.H)<16){zBldFinish();return}P.push([q[0],q[1]]);visBar();visDrawWalls()},true)}}
function zBldFinish(){const P=VIS.bp.slice();const err=zPolyOk(P);if(err)return toast('🏠 '+err);zBldDlg({p:P},true)}
/* ventana para crear o editar */
function zBldDlg(b0,isNew){const b=Object.assign({id:'b'+Date.now().toString(36),n:'Edificio '+(zBlds().length+1),h:b0.c?+(zWallH()+.02).toFixed(2):2.2,rf:'plano',sd:b0.c?'no':'pared',bl:b0.c?0:1,v:1},b0);const rect=b.p&&b.p.length===4;
  const m=xModal(isNew?'🏠 Nuevo edificio':'🏠 '+esc(b.n),`<form class="kgFm"><label>Nombre<input name="n" maxlength="30" value="${esc(b.n)}"></label>
    <label>Altura <small>(en casillas; una pared normal mide ${zWallH()})</small><input name="h" type="number" min="0.5" max="8" step="any" value="${b.h}"></label>
    <label>Techo<select name="rf"><option value="plano"${b.rf==='plano'?' selected':''}>Plano (se ve el dibujo del techo arriba)</option>${rect?`<option value="dos"${b.rf==='dos'?' selected':''}>A dos aguas (inclinado)</option>`:''}<option value="no"${b.rf==='no'?' selected':''}>Sin techo (solo los costados)</option></select></label>
    ${b.p?`<label>Costados<select name="sd"><option value="pared"${b.sd==='pared'?' selected':''}>Con la textura de pared</option><option value="no"${b.sd==='no'?' selected':''}>Sin costados (uso las paredes que ya hay)</option></select></label>
    <label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" name="bl"${b.bl?' checked':''}> Que frene el paso y tape la vista (le pone paredes al contorno)</label>`:''}
    <label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" name="v"${b.v!==0?' checked':''}> Mostrar el techo (si un personaje entra, se vuelve transparente solo)</label>
    <div class="kgEd"><button type="submit" class="go">${isNew?'🏠 Levantar':'💾 Guardar'}</button>${isNew?'':'<button type="button" class="ghost" id="zbDel">🗑️ Borrar</button>'}<button type="button" class="ghost" id="zbX">Cancelar</button></div></form>`,{});
  const f=m.querySelector('form');m.querySelector('#zbX').onclick=()=>{xClose()};const del=m.querySelector('#zbDel');if(del)del.onclick=()=>{zBldDel(b.id);xClose()};
  f.onsubmit=ev=>{ev.preventDefault();b.n=(f.n.value.trim()||'Edificio').slice(0,30);b.h=Math.max(.5,Math.min(8,+f.h.value||2.2));b.rf=f.rf.value;if(b.rf==='dos'&&!rect)b.rf='plano';if(f.sd)b.sd=f.sd.value;b.bl=f.bl&&f.bl.checked?1:0;b.v=f.v.checked?1:0;
    const L=zBlds().filter(x=>x.id!==b.id);L.push(b);zBldWalls(b);zBldSave(L);VIS.bp=[];xClose();try{visBar()}catch(e){}toast(isNew?'🏠 '+b.n+' levantado: miralo en 🧊 3D':'🏠 Guardado')}}
/* paredes de colisión del contorno (marcadas con el id del edificio para no duplicarlas) */
function zBldWalls(b){if(!VIS.edit)return;VIS.walls=VIS.walls.filter(w=>w[8]!==b.id);if(b.p&&b.bl){visPush();const P=b.p;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];VIS.walls.push([a[0],a[1],c[0],c[1],'w',0,0,0,b.id])}}visSave()}
function zBldDel(id){const wasEd=VIS.edit;if(wasEd){VIS.walls=VIS.walls.filter(w=>w[8]!==id);visSave()}else{const mid=MAP.view||'main';const m=MAP.metas[mid]||{};if(Array.isArray(m.walls)&&m.walls.some(w=>w[8]===id)){const walls=m.walls.filter(w=>w[8]!==id);MAP.metas[mid]=Object.assign({},m,{walls});if(MESA.db)MESA.db.doc('mapameta/'+mid).set({walls},{merge:true}).catch(()=>{})}}
  zBldSave(zBlds().filter(x=>x.id!==id));toast('🗑️ Edificio borrado')}
function zBldList(){const L=zBlds();const m=xModal('🏠 Edificios de este mapa',L.length?L.map((b,i)=>`<div class="zbRow"><b>${esc(b.n||'Edificio')}</b><small>${b.c?'habitación':'contorno de '+b.p.length+' puntos'} · alto ${b.h} · techo ${b.rf==='dos'?'a dos aguas':b.rf==='no'?'sin techo':'plano'}</small><span><button type="button" data-bv="${i}">${b.v!==0?'👁️ Techo visible':'🙈 Techo oculto'}</button><button type="button" data-be="${i}">✏️</button><button type="button" data-bd="${i}">🗑️</button></span></div>`).join(''):'<p class="muted">Todavía no hay edificios. En 🧱 Paredes y visión → 🏠 Edificio marcás el contorno de un techo del dibujo.</p>',{});
  m.querySelectorAll('[data-bv]').forEach(x=>x.onclick=()=>{const L2=zBlds().slice();const b=Object.assign({},L2[+x.dataset.bv]);b.v=b.v!==0?0:1;L2[+x.dataset.bv]=b;zBldSave(L2);xClose();zBldList()});
  m.querySelectorAll('[data-be]').forEach(x=>x.onclick=()=>{const b=zBlds()[+x.dataset.be];xClose();setTimeout(()=>zBldDlg(Object.assign({},b),false),60)});
  m.querySelectorAll('[data-bd]').forEach(x=>x.onclick=()=>{const b=zBlds()[+x.dataset.bd];if(b)zBldDel(b.id);xClose();setTimeout(zBldList,60)})}
/* ---- 3D ---- */
function zBldUV(geo,top){const P=geo.attributes.position;const d=z3Dim();const uv=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){const fx=(P.getX(i)+d.gw/2)/d.gw,fy=(P.getZ(i)+d.gh/2)/d.gh;uv[i*2]=fx;uv[i*2+1]=1-fy}geo.setAttribute('uv',new THREE.BufferAttribute(uv,2))}
function zBldGeo(b){const T=THREE;const d=z3Dim();const out={top:[],side:[]};let P;
  if(b.c){const g=cmbGrid();const set=new Set(b.c);const sx=d.gw/g.gw,sz=d.gh/g.gh;const pos=[];b.c.forEach(id=>{const i=id%g.gw,j=Math.floor(id/g.gw);const x0=i*sx-d.gw/2,z0=j*sz-d.gh/2,x1=x0+sx,z1=z0+sz,y=b.h;pos.push(x0,y,z0,x0,y,z1,x1,y,z1,x0,y,z0,x1,y,z1,x1,y,z0)});
    const g1=new T.BufferGeometry();g1.setAttribute('position',new T.Float32BufferAttribute(pos,3));g1.computeVertexNormals();zBldUV(g1);out.top.push(g1);return out}
  P=b.p.map(q=>z3W(q[0],q[1]));let area=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];area+=a[0]*c[1]-c[0]*a[1]}if(area<0)P=P.slice().reverse();
  const H=b.h;
  if(b.sd!=='no'){const pos=[],uv=[];let acc=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];const L=Math.hypot(c[0]-a[0],c[1]-a[1]);pos.push(a[0],0,a[1],c[0],0,c[1],c[0],H,c[1],a[0],0,a[1],c[0],H,c[1],a[0],H,a[1]);uv.push(acc,0,acc+L,0,acc+L,H,acc,0,acc+L,H,acc,H);acc+=L}
    const gs=new T.BufferGeometry();gs.setAttribute('position',new T.Float32BufferAttribute(pos,3));gs.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gs.computeVertexNormals();const n=gs.attributes.position.count;const col=new Float32Array(n*3);for(let i=0;i<n;i++){const t=gs.attributes.position.getY(i)/H;const v=.58+.42*t;col[i*3]=col[i*3+1]=col[i*3+2]=v}gs.setAttribute('color',new T.Float32BufferAttribute(col,3));out.side.push(gs)}
  if(b.rf==='no')return out;
  if(b.rf==='dos'&&P.length===4){const L01=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]),L12=Math.hypot(P[2][0]-P[1][0],P[2][1]-P[1][1]);const R=L01>=L12?[0,1,2,3]:[1,2,3,0];const p0=P[R[0]],p1=P[R[1]],p2=P[R[2]],p3=P[R[3]];
    const mid=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];const m12=mid(p1,p2),m30=mid(p3,p0);const rh=Math.min(1.6,Math.max(.4,Math.min(L01,L12)*.45));const v=(q,y)=>[q[0],y,q[1]];
    const tri=(arr,a,c,e)=>arr.push(...a,...c,...e);const roof=[];const A=v(p0,H),B=v(p1,H),C=v(p2,H),D=v(p3,H),M1=v(m12,H+rh),M0=v(m30,H+rh);
    tri(roof,A,M1,B);tri(roof,A,M0,M1);tri(roof,C,M0,D);tri(roof,C,M1,M0);const gr=new T.BufferGeometry();gr.setAttribute('position',new T.Float32BufferAttribute(roof,3));gr.computeVertexNormals();
    /* si la normal sale para abajo damos vuelta los triángulos */
    if(gr.attributes.normal.getY(0)<0){const a=gr.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let k=0;k<3;k++){const t=a[i+3+k];a[i+3+k]=a[i+6+k];a[i+6+k]=t}gr.computeVertexNormals()}zBldUV(gr);out.top.push(gr);
    const gab=[];tri(gab,B,M1,C);tri(gab,D,M0,A);tri(gab,C,M1,B);tri(gab,A,M0,D);const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gab,3));const uvg=[];for(let i=0;i<12;i++)uvg.push(i%3===1?.5:i%3?1:0,i%3===1?rh:0);gg.setAttribute('uv',new T.Float32BufferAttribute(uvg,2));gg.computeVertexNormals();out.side.push(gg);return out}
  const tris=T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(q[0],q[1])),[]);const pos=[];tris.forEach(t=>{const a=P[t[0]],c=P[t[1]],e=P[t[2]];pos.push(a[0],H,a[1],c[0],H,c[1],e[0],H,e[1])});
  const gt=new T.BufferGeometry();gt.setAttribute('position',new T.Float32BufferAttribute(pos,3));gt.computeVertexNormals();if(gt.attributes.normal.getY(0)<0){const a=gt.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let k=0;k<3;k++){const t=a[i+3+k];a[i+3+k]=a[i+6+k];a[i+6+k]=t}gt.computeVertexNormals()}zBldUV(gt);out.top.push(gt);return out}
function z3Blds(){const Q=Z3.T,T=THREE;if(!Q||!Q.root)return;const L=zBlds(MAP.view||'main');const k=JSON.stringify(L)+'|'+Z3.gk+'|'+zWallT()+'|'+((visMeta()||{}).wtex||'').length+'|'+z3Skin();if(k===Z3.bk)return;Z3.bk=k;
  if(Q.bldG){Q.bldG.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.userData.own)o.material.dispose()}});Q.root.remove(Q.bldG)}Q.bldG=new T.Group();Q.root.add(Q.bldG);Q.bldR=[];
  const tex=Q.skinTex||(Q.ground&&Q.ground.material.map);const wm=zWallMat();
  L.forEach(b=>{let G;try{G=zBldGeo(b)}catch(e){console.warn('edificio',e);return}
    G.side.forEach(g=>{const m=new T.Mesh(g,wm);m.castShadow=true;m.receiveShadow=true;m.userData.bid=b.id;Q.bldG.add(m)});
    G.top.forEach(g=>{const mt=new T.MeshStandardMaterial({map:tex||null,color:tex?0xffffff:0x6a4a33,roughness:.9,metalness:0,side:T.DoubleSide,transparent:true,opacity:1});const m=new T.Mesh(g,mt);m.castShadow=true;m.receiveShadow=true;m.userData.own=1;m.userData.bid=b.id;m.userData.roof=1;m.visible=b.v!==0;m.raycast=()=>{};Q.bldG.add(m);Q.bldR.push({m,b})})})}
{const _zw=z3Walls;z3Walls=function(){const r=_zw.apply(this,arguments);try{z3Blds()}catch(e){console.warn(e)}return r}}
/* techo transparente si adentro hay un personaje tuyo o el elegido; botón 🏠 para ver todo por dentro */
{const _l=z3Loop;let lt=0;z3Loop=function(){try{const Q=Z3.T;const now=performance.now();if(Z3.on&&Q&&Q.bldR&&Q.bldR.length&&now-lt>200){lt=now;const ts=tokList().filter(t=>t.mine||(MAP.sel&&xTk(t)===xTk(MAP.sel.t==='c'?{t:'c',key:MAP.sel.key,id:MAP.sel.id}:{t:'f',id:MAP.sel.id})));
  Q.bldR.forEach(({m,b})=>{const inside=ts.some(t=>zBldHas(b,t.p.x,t.p.y));const want=Z3.roofOff?0:inside?.16:1;m.visible=b.v!==0&&want>0;const o=m.material;o.opacity+=(want-o.opacity)*.35;o.depthWrite=o.opacity>.95})}}catch(e){}return _l.apply(this,arguments)}}
{const _ev2=z3Events;z3Events=function(){const r=_ev2.apply(this,arguments);try{const bar=document.querySelector('#z3d .z3bar');if(bar&&!bar.querySelector('[data-z3b]')){const b=document.createElement('button');b.dataset.z3b='1';b.title='Mostrar u ocultar los techos';b.textContent='🏠';b.onclick=ev=>{ev.stopPropagation();Z3.roofOff=!Z3.roofOff;b.classList.toggle('on',!!Z3.roofOff);toast(Z3.roofOff?'🏠 Techos ocultos: ves adentro de las casas':'🏠 Techos visibles')};bar.appendChild(b)}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='.zbRow{display:flex;flex-direction:column;gap:2px;padding:8px;border:1px solid var(--line);border-radius:10px;margin:6px 0}.zbRow small{opacity:.75}.zbRow span{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}';document.head.appendChild(st)}
GD_N.unshift(['🏠','Edificios y techos en 3D','En 🧱 Paredes y visión, el master toca 🏠 Edificio y marca las esquinas de un techo o una casa del dibujo (o arrastra un rectángulo). Elige la altura, el techo (plano, a dos aguas o sin techo) y si lleva costados y frena el paso. En 3D la casa se levanta con el dibujo del techo arriba. Con 🧱 Techar una habitación tocás adentro de un cuarto cerrado por paredes y se le pone techo, sin duplicar paredes. Si un personaje tuyo entra, el techo se vuelve transparente; el botón 🏠 de la vista 3D oculta todos los techos. En 📋 Edificios los editás o borrás.']);

/* ================= 📌 Efectos que quedan en el tablero (círculo mágico debajo, o tu animación) mientras dura el hechizo ================= */
function zSpDurR(x){try{const r=zEfDur(spData(x));return r==null?10:r}catch(e){return 10}}
function zSpDurTxt(x){try{return String((spData(x)||{}).d||'').slice(0,40)}catch(e){return''}}
/* quien lanza deja el efecto puesto sobre los objetivos (o sobre sí mismo) */
function zFxStay(o){const fx=o&&o.fxu;if(!fx||!fx.img||!fx.st||fx.st.p==='no'||!MAP.open||!MESA.db)return;const nm=String(o.spf||o.l||'Efecto').replace(/^(Ataque|Daño|Hechizo|Conjuro)\s*:\s*/i,'').replace(/\s*\(.*$/,'').slice(0,40);
  let tks=(o.g||[]).map(g=>g&&g.t?g.t+':'+(g.key||'')+':'+g.id:null).filter(Boolean);if(!tks.length){const me=xMyTokOfName(o.c);if(me)tks=[me.tk]}if(!tks.length)return;
  const R=fx.st.d==='sp'?(+fx.st.r||10):(+fx.st.d)*10;const E={id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),n:nm,ic:'🔆',by:myName(),at:Date.now(),fxi:fx.img,fxp:fx.st.p,fxs:+fx.sz||1,x:'efecto en el tablero'};
  if(R>0){const T=cmbT();E.dr=R;if(T){E.tn=cmbTN();E.cid=T.cid}else E.t=Date.now()+R*6000}else E.dr=0;setTimeout(()=>tks.forEach(tk=>{try{zEfApply(tk,E)}catch(e){}}),500)}
{const _pr2=postRoll;postRoll=function(o){const r=_pr2.apply(this,arguments);try{if(o&&o.fxu&&o.fxu.st)zFxStay(o)}catch(e){}return r}}
{const _xm2=xMsg;xMsg=function(m,o){const r=_xm2.apply(this,arguments);try{if(o&&o.fxu&&o.fxu.st&&o.spf)zFxStay(Object.assign({c:(S&&S.name)||''},o))}catch(e){}return r}}
/* círculo mágico dibujado (para los efectos de los hechizos que no tienen animación propia) */
const ZMC={};
function zMcCv(col){if(ZMC[col])return ZMC[col];const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.translate(N/2,N/2);x.strokeStyle=col;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=8;x.lineWidth=3;
  x.beginPath();x.arc(0,0,118,0,7);x.stroke();x.lineWidth=1.6;x.beginPath();x.arc(0,0,104,0,7);x.stroke();x.beginPath();x.arc(0,0,62,0,7);x.stroke();
  for(let k=0;k<2;k++){x.beginPath();for(let i=0;i<=3;i++){const a=i*2*Math.PI/3+k*Math.PI/3-Math.PI/2;const px=Math.cos(a)*100,py=Math.sin(a)*100;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  x.font='bold 13px serif';x.textAlign='center';x.textBaseline='middle';const R='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';for(let i=0;i<24;i++){const a=i/24*Math.PI*2;x.save();x.rotate(a);x.fillText(R[i%R.length],0,-111);x.restore()}
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.beginPath();x.arc(Math.cos(a)*83,Math.sin(a)*83,3,0,7);x.fill()}return ZMC[col]=c}
function zMcInfo(k){const L=zEfGet(k);if(!L.length)return null;const st=L.filter(e=>e.fxi);if(st.length){const e=st[st.length-1];return{key:'i'+e.fxi+e.fxp+e.fxs,img:e.fxi,p:e.fxp||'suelo',sz:+e.fxs||1}}return{key:'c'+zAurCol(L),col:zAurCol(L),p:'suelo',sz:1}}
/* 3D: decal en el suelo que gira, o la animación arriba del personaje */
{const _l=z3Loop;let ft=0;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q){const now=performance.now();const chk=now-ft>500;if(chk)ft=now;const T=THREE;
  Object.entries(Z3.toks).forEach(([k,o])=>{if(chk){const inf=zMcInfo(k);const key=inf?inf.key:'';if(o.mcK!==key){if(o.mc){o.g.remove(o.mc);o.mc.traverse(m=>{if(m.isMesh||m.isSprite){m.geometry&&m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()}});o.mc=null;if(o.mcIv)clearInterval(o.mcIv)}o.mcK=key;
      if(inf){const cv=document.createElement('canvas');cv.width=cv.height=256;const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const cx=cv.getContext('2d');
        if(inf.col){cx.drawImage(zMcCv(inf.col),0,0)}else{zFxLib(inf.img).then(v=>{let i=0;const ims=v.fr.map(u=>{const im=new Image();im.src=u;return im});const draw=()=>{const im=ims[i%ims.length];if(im.complete&&im.naturalWidth){cx.clearRect(0,0,256,256);const kk=Math.min(256/im.naturalWidth,256/im.naturalHeight);const w=im.naturalWidth*kk,h=im.naturalHeight*kk;cx.drawImage(im,(256-w)/2,(256-h)/2,w,h);tex.needsUpdate=true}i++};draw();if(ims.length>1)o.mcIv=setInterval(draw,90);else ims[0].onload=draw}).catch(()=>{})}
        const sz=Math.max(.9,o.sz*1.5)*inf.sz;let m;if(inf.p==='encima'){m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));m.scale.set(sz,sz,1);m.position.y=o.FH*1.25+sz*.35}else{m=new T.Mesh(new T.PlaneGeometry(sz*1.25,sz*1.25),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:inf.col?T.AdditiveBlending:T.NormalBlending,opacity:inf.col?.85:1}));m.rotation.x=-Math.PI/2;m.position.y=.045}
        m.userData.spin=inf.p!=='encima';m.raycast=()=>{};const G=new T.Group();G.add(m);o.g.add(G);o.mc=G}}}
    if(o.mc){const m=o.mc.children[0];if(m&&m.userData.spin)m.rotation.z=now/4000}})}}catch(e){}return _l.apply(this,arguments)}}
/* 2D: el mismo círculo o tu animación debajo de la ficha */
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;if(!t)return;const inf=zMcInfo(tkey(t));let a=el.querySelector(':scope>.zMc');const key=inf?inf.key:'';
  if(!inf){if(a)a.remove();return}if(a&&a._k===key)return;if(a)a.remove();a=document.createElement('span');a.className='zMc'+(inf.p==='encima'?' up':'');a._k=key;a.style.setProperty('--mcs',String(inf.sz||1));
  if(inf.col){a.style.backgroundImage='url('+zMcCv(inf.col).toDataURL()+')'}else{zFxLib(inf.img).then(v=>{if(v.fr.length>1){let i=0;const iv=setInterval(()=>{if(!a.isConnected)return clearInterval(iv);a.style.backgroundImage='url('+v.fr[i++%v.fr.length]+')'},90)}a.style.backgroundImage='url('+v.fr[0]+')'}).catch(()=>{})}
  el.insertBefore(a,el.firstChild)})}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.tok .zMc{position:absolute;left:50%;top:50%;width:calc(190% * var(--mcs,1));height:calc(190% * var(--mcs,1));transform:translate(-50%,-50%);background:center/contain no-repeat;pointer-events:none;z-index:-1;opacity:.9;animation:zMcR 14s linear infinite}
.tok .zMc.up{top:-60%;animation:none;z-index:3;width:calc(140% * var(--mcs,1));height:calc(140% * var(--mcs,1))}@keyframes zMcR{to{transform:translate(-50%,-50%) rotate(360deg)}}`;document.head.appendChild(st)}
GD_N.unshift(['📌','Efectos que quedan en el tablero','Los hechizos de efecto (Escudo, Armadura de mago, Bendición…) dibujan un círculo mágico que gira en el suelo, debajo del personaje, mientras dura el hechizo (en combate cuenta por turnos; fuera de combate, en tiempo real). Con tu animación propia (🎆 Efecto → 🖼️) elegís 📌 si queda en el suelo o encima del personaje y ⏱️ cuánto dura: lo que dura el hechizo, 1 minuto, 10, 1 hora, 8 horas o hasta que lo saquen.']);

/* ================= 🎯 Áreas en la vista 3D: se apunta y se ven sobre el piso, sin volver a 2D ================= */
{const _za=zAim;zAim=function(){const Q=Z3.T;Z3.aim3d=!!(Z3.on&&Q&&Q.box&&Q.box.style.display!=='none');const pr=_za.apply(this,arguments);
  try{const pad=$('zAimPad');if(Z3.aim3d&&pad&&Q){pad.style.zIndex='5';Q.box.appendChild(pad);pad.addEventListener('wheel',e=>{e.preventDefault();Z3.zoom=Math.max(.35,Math.min(Z3.zmax||10,(Z3.zoom||1)*(e.deltaY>0?.9:1.1)))},{passive:false})}}catch(e){}
  return Promise.resolve(pr).finally(()=>{Z3.aim3d=false;Z3.xDirty=true})}}
{const _sx=stageXY;stageXY=function(ev){if(Z3.aim3d&&Z3.on){try{const g=z3PickGround(ev);if(g)return{x:Math.min(1,Math.max(0,g.x)),y:Math.min(1,Math.max(0,g.y))}}catch(e){}}return _sx.apply(this,arguments)}}
{const _xd2=xDraw;xDraw=function(){const r=_xd2.apply(this,arguments);Z3.xDirty=true;return r}}
{const _l=z3Loop;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q&&Q.root&&Z3.xDirty){Z3.xDirty=false;const cv=$('xCv');const T=THREE;const d=z3Dim();const show=!!(cv&&!cv.hidden&&cv.width>2);
    if(show){if(!Q.xPl||Q.xPlK!==d.gw+'x'+d.gh+'x'+cv.width+'x'+cv.height){if(Q.xPl){Q.root.remove(Q.xPl);Q.xPl.geometry.dispose();Q.xPl.material.map.dispose();Q.xPl.material.dispose()}const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
        Q.xPl=new T.Mesh(new T.PlaneGeometry(d.gw,d.gh),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));Q.xPl.rotation.x=-Math.PI/2;Q.xPl.position.y=.07;Q.xPl.renderOrder=9;Q.xPl.raycast=()=>{};Q.root.add(Q.xPl);Q.xPlK=d.gw+'x'+d.gh+'x'+cv.width+'x'+cv.height}
      else{if(Q.xPl.material.map.image!==cv)Q.xPl.material.map.image=cv;Q.xPl.material.map.needsUpdate=true}Q.xPl.visible=true}else if(Q.xPl)Q.xPl.visible=false}}catch(e){}return _l.apply(this,arguments)}}

/* ================= 🔥 Desbufos con iconito al costado de la ficha (2D y 3D) ================= */
[['quemado','🔥','Quemado','Se está quemando: al empezar su turno recibe daño de fuego (lo decide el master) hasta que use una acción para apagarse.'],
 ['sangrando','🩸','Sangrando','Pierde vida al empezar cada turno hasta que lo curen o hagan una prueba de Medicina.'],
 ['congelado','🥶','Congelado','Velocidad a la mitad y desventaja en las salvaciones de DES.'],
 ['ralentizado','🐌','Ralentizado','−2 a la CA y a las salvaciones de DES, velocidad a la mitad, solo una acción o una adicional por turno (como Lentitud).'],
 ['defrota','💔','Defensa rota','Su armadura o escudo está dañado: −2 a la CA hasta que lo arregle.'],
 ['debilitado','💢','Debilitado','Hace la mitad del daño con ataques que usan Fuerza.'],
 ['maldito','🕯️','Maldito','Tiene una maldición encima (por ejemplo Imponer maldición): el master decide el efecto.'],
 ['marcado','🎯','Marcado','Marca del cazador o Maleficio: quien lo marcó le hace daño extra.']].forEach(c=>{if(!XC[c[0]]){XCOND.push(c);XC[c[0]]=c}});
const ZDEB=new Set(['quemado','sangrando','congelado','ralentizado','defrota','debilitado','maldito','marcado','envenenado','asustado','cegado','aturdido','paralizado','apresado','agarrado','derribado','hechizado','ensordecido','petrificado','incapacitado','inconsciente','agotado']);
/* 2D: al costado de la ficha, en burbujitas */
{const st=document.createElement('style');st.textContent=`.tok .xcn{left:calc(100% + 3px);top:50%;transform:translateY(-50%);flex-direction:column;gap:2px;font-size:clamp(10px,34%,15px);z-index:4}
.tok .xcn i{display:flex;align-items:center;justify-content:center;width:1.55em;height:1.55em;border-radius:50%;background:rgba(15,12,25,.85);border:1.5px solid rgba(160,190,255,.7);box-shadow:0 1px 3px #000a}.tok .xcn i.db{border-color:#ff5a4a;box-shadow:0 0 6px rgba(255,80,60,.6)}`;document.head.appendChild(st)}
{const _xdc=xDecorate;xDecorate=function(){const r=_xdc.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok .xcn i[title]').forEach(i=>{const k=(XCOND.find(c=>c[2]===i.title)||[])[0];if(k&&ZDEB.has(k))i.classList.add('db')})}catch(e){}return r}}
/* 3D: cartelito con los iconos al costado de la figura */
function z3BadgeTex(icons,deb){const n=icons.length;const s=64,c=document.createElement('canvas');c.width=s;c.height=s*n;const x=c.getContext('2d');icons.forEach((ic,i)=>{const y=i*s;x.fillStyle='rgba(15,12,25,.88)';x.beginPath();x.arc(s/2,y+s/2,s/2-3,0,7);x.fill();x.lineWidth=4;x.strokeStyle=deb[i]?'#ff5a4a':'rgba(160,190,255,.8)';x.stroke();x.font='34px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"';x.textAlign='center';x.textBaseline='middle';x.fillText(ic,s/2,y+s/2+2)});return c}
{const _l=z3Loop;let ft=0;z3Loop=function(){try{const Q=Z3.T;const now=performance.now();if(Z3.on&&Q&&now-ft>600){ft=now;const T=THREE;const toks=tokList();
  Object.entries(Z3.toks).forEach(([k,o])=>{const t=toks.find(q=>tkey(q)===k);let ic=[],db=[];if(t){const p=t.t==='f'?t.f:t.p;try{xConds(p).forEach(([c])=>{if(XC[c]){ic.push(XC[c][1]);db.push(ZDEB.has(c))}})}catch(e){}
      try{zEfGet(k).filter(e=>!e.fxi).slice(0,3).forEach(e=>{ic.push(e.ic||'✨');db.push(/[-−]\d/.test(String(e.x||''))||+e.ac<0)})}catch(e){}}ic=ic.slice(0,6);const key=ic.join('')+db.join('');if(o.bdK===key)return;o.bdK=key;
    if(o.bd){o.g.remove(o.bd);o.bd.material.map.dispose();o.bd.material.dispose();o.bd=null}if(!ic.length)return;const tex=new T.CanvasTexture(z3BadgeTex(ic,db));tex.colorSpace=T.SRGBColorSpace;const sp=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
    const u=Math.max(.24,Math.min(.4,o.FH*.2));sp.scale.set(u,u*ic.length,1);sp.center.set(0,.5);sp.position.set(Math.max(.3,o.sz*.5)+.05,o.FH*.55,0);sp.renderOrder=20;sp.raycast=()=>{};o.g.add(sp);o.bd=sp})}}catch(e){}return _l.apply(this,arguments)}}
GD_N.unshift(['🔥','Desbufos con iconito al costado','En 🩹 Estados hay nuevos: 🔥 Quemado, 🩸 Sangrando, 🥶 Congelado, 🐌 Ralentizado, 💔 Defensa rota, 💢 Debilitado, 🕯️ Maldito y 🎯 Marcado. Todos los estados y efectos se ven en burbujitas al costado de la ficha (los malos con borde rojo), en 2D y en 3D.']);

/* ================= 🐺 Forma salvaje: el druida desaparece y queda la bestia; botón para volver ================= */
function zWildShape(m,me,p,key){key=key||MESA.uid;if(!MESA.db||!me||!p)return toast('Poné primero a tu druida en el mapa');const g=cmbGrid();const id='ws_'+MESA.uid.slice(0,8)+'_'+Date.now().toString(36);const sz={T:.5,S:1,M:1,L:2,H:3,G:4}[m.sz]||1;
  setFicha(id,{img:(MAP.metas._monimg||{})[m.i]||'',em:MON_EM[m.t]||'🐾',mon:m.i,name:(me.name||'Druida')+' ('+m.n+')',ac:m.ac,hp:m.hp,hpMax:m.hp,x:p.x,y:p.y,s:Math.max(.02,sz*1.05/g.gw),m:p.m||MAP.view||'main',at:Date.now(),own:key,ownN:me.name,
    ws:{id:me.id,s:p.s||null,n:me.name,hp:+me.hpCur||0}});
  setPos(key,me.id,null);MAP.sel={t:'f',id};renderTokens();try{renderSide()}catch(e){}try{xMsg('🐺 '+me.name+' usa Forma salvaje y se transforma en '+m.n)}catch(e){}toast(key===MESA.uid?'🐺 Sos '+m.n+'. Para volver, tocá la ficha → 🧍 Volver a mi forma':'🐺 '+(me.name||'El druida')+' ahora es '+m.n+'. Para volver, tocá la ficha → 🧍 Volver a mi forma');setTimeout(()=>{try{openMiniF(id)}catch(e){}},400)}
function zWildBack(fid,auto){const f=MAP.fichas[fid];if(!f||!f.ws)return;const w=f.ws;if(f.own!==MESA.uid&&!mapBoss())return toast('Solo su dueño (o el master) lo destransforma');const key=f.own;
  const over=Math.max(0,-(+f.hp||0),+f.wsOv||0);setPos(key,w.id,{x:f.x,y:f.y,s:w.s||f.s,m:f.m||MAP.view||'main'});setFicha(fid,null);
  if(key===MESA.uid&&over>0){const c=DB.chars.find(x=>x.id===w.id);if(c){c.hpCur=Math.max(0,(+c.hpCur||0)-over);save();try{if(!VIEW&&S&&S.id===c.id)buildAll()}catch(e){}}}
  else if(over>0&&mapBoss()){try{const e=mapChars().find(x=>x.key===key&&x.char.id===w.id);if(e)manualHp(e,-over)}catch(e){}}
  try{xMsg('🧍 '+(w.n||'El druida')+' vuelve a su forma'+(auto?' (la bestia cayó a 0)':'')+(over?' y recibe '+over+' de daño que sobró':''))}catch(e){}MAP.sel={t:'c',key,id:w.id};try{closeMini()}catch(e){}renderTokens();try{renderSide()}catch(e){}toast((key===MESA.uid?'🧍 Volviste a tu forma':'🧍 '+(w.n||'El druida')+' volvió a su forma')+(over?' (−'+over+' PG)':''))}
/* botón en la mini hoja de la bestia */
{const _mh2=monHtml;monHtml=function(m,fid){let h=_mh2.apply(this,arguments);try{const f=fid&&MAP.fichas[fid];if(f&&f.ws&&(f.own===MESA.uid||mapBoss())&&!/data-wsb/.test(h))h=h.replace('<div class="msRoll" id="moRoll">','<div class="xbtns" style="margin:2px 0 6px"><button type="button" class="go" data-wsb="1">🧍 Volver a mi forma ('+esc(f.ws.n||'druida')+')</button></div><div class="msRoll" id="moRoll">')}catch(e){}return h}}
{const _bm2=bindMon;bindMon=function(box,m,fid){const r=_bm2.apply(this,arguments);try{const b=box.querySelector('[data-wsb]');if(b)b.onclick=ev=>{ev.stopPropagation();zWildBack(fid)}}catch(e){}return r}}
/* en la barra de abajo también, y si la bestia cae a 0 vuelve sola */
{const _rs=renderSel;renderSel=function(){const r=_rs.apply(this,arguments);try{const s=MAP.sel;const f=s&&s.t==='f'&&MAP.fichas[s.id];const bar=$('mapSel');if(f&&f.ws&&(f.own===MESA.uid||mapBoss())&&bar&&!bar.querySelector('[data-wsb2]')){const b=document.createElement('button');b.type='button';b.dataset.wsb2='1';b.textContent='🧍 Volver a mi forma';b.onclick=ev=>{ev.stopPropagation();zWildBack(s.id)};bar.appendChild(b)}}catch(e){}return r}}
setInterval(()=>{try{Object.entries(MAP.fichas||{}).forEach(([id,f])=>{if(!(f&&f.ws&&f.hp!=null&&+f.hp<=0)||Z3['wsb'+id])return;
  if(f.own===MESA.uid){Z3['wsb'+id]=1;zWildBack(id,true);return}
  if(mapBoss()){const k='wst'+id;Z3[k]=Z3[k]||Date.now();if(Date.now()-Z3[k]>4500){Z3['wsb'+id]=1;zWildBack(id,true)}}})}catch(e){}},1500);
GD_N.unshift(['🐺','Forma salvaje de verdad','Desde 🐾 Invocar → 🐺 Forma salvaje, al elegir la bestia tu druida desaparece del mapa y en su lugar queda la bestia (con su CA, vida y ataques, y la movés vos). Para volver, tocá la bestia → 🧍 Volver a mi forma (también está en la barra de abajo). Si la bestia cae a 0 PG vuelve sola y el daño que sobra se le resta al druida.']);

/* ================= 📶 Sin conexión: aviso claro (los cambios se guardan cuando vuelve) ================= */
{const bn=document.createElement('div');bn.id='zOff';bn.textContent='📶 Sin conexión: podés seguir, los cambios se mandan cuando vuelva internet';bn.hidden=true;document.body.appendChild(bn);
  const st=document.createElement('style');st.textContent='#zOff{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:99999;background:#3a2a10;color:#ffe2a8;border:1px solid #d9a441;border-radius:999px;padding:6px 14px;font-size:.85rem;box-shadow:0 4px 14px #0008;max-width:92vw;text-align:center}';document.head.appendChild(st);
  const up=()=>{const off=navigator.onLine===false;if(bn.hidden===!off)return;bn.hidden=!off;if(!off)toast('📶 Volvió la conexión')};window.addEventListener('online',up);window.addEventListener('offline',up);up()}
/* errores inesperados: se anotan y no se repiten mil carteles */
{let last=0;window.addEventListener('error',e=>{try{const now=Date.now();if(now-last<20000)return;last=now;console.warn('Mesa 5e:',e.message)}catch(x){}})}

/* ================= 💻 Mesa 5e para Windows: botón de descarga (web) y respaldos / versiones (programa) ================= */
const ZWIN={v:null};
async function zWinInfo(){if(ZWIN.v)return ZWIN.v;try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(r.ok){const j=await r.json();ZWIN.v=j&&j.win||null}}catch(e){}return ZWIN.v}
function zWinDlg(){const DESK=!!window.HojaDesk;const b=xModal('💻 Mesa 5e para Windows','<div id="zWinB" class="muted">Buscando la última versión…</div>',{});
  zWinInfo().then(w=>{const el=b.querySelector('#zWinB');if(!el)return;if(!w||!w.url){el.innerHTML='Todavía no hay una versión publicada. Probá más tarde.';return}
    el.classList.remove('muted');el.innerHTML=`<p style="margin:0 0 8px">Instalá Mesa 5e en tu computadora como cualquier programa: ventana propia, ícono en el escritorio y funciona <b>sin internet</b> con lo que ya tenés guardado. Usa tu misma cuenta: tus personajes y mapas se sincronizan con el celular y la web.</p>
      <div class="zWinV"><b>Versión ${esc(w.v)}</b>${w.fecha?' · '+esc(w.fecha):''}${w.mb?' · '+esc(String(w.mb))+' MB':''}</div>${w.notas?`<p class="muted" style="font-size:.85em">${esc(w.notas)}</p>`:''}
      <div class="cab"><button type="button" class="go" id="zWinGo">⬇️ Descargar para Windows (.EXE)</button></div>
      ${w.alt?`<div class="cab"><button type="button" class="ghost" id="zWinAl">⬇️ Si Drive no anda: descargar desde la página</button></div>`:''}${w.drive?`<div class="cab"><button type="button" class="ghost" id="zWinDr">📁 Abrir la carpeta de Google Drive</button></div>`:''}<p class="muted" style="font-size:.8em;margin-top:8px">${/drive\.google/.test(w.url)?'Se descarga desde Google Drive: tocá «Descargar» arriba a la derecha.':'Se descarga directo desde la página de Mesa 5e.'} Como el instalador no está firmado, Windows puede mostrar “Windows protegió tu PC”: tocá <b>Más información → Ejecutar de todas formas</b>. Requiere Windows 10 u 11 de 64 bits.</p>
      ${DESK?`<p style="font-size:.85em">Tenés instalada la versión <b>${esc(window.HojaDesk.version||'?')}</b>.</p>`:''}`;
    const go=u=>{if(DESK)window.HojaDesk.openUrl(u);else if(window.HojaApp&&HojaApp.openUrl)HojaApp.openUrl(u);else window.open(u,'_blank','noopener')};b.querySelector('#zWinGo').onclick=()=>go(w.url);const dr=b.querySelector('#zWinDr');if(dr)dr.onclick=()=>go(w.drive);const al=b.querySelector('#zWinAl');if(al)al.onclick=()=>go(w.alt)})}
/* en el menú ☰ */
{const dp=document.querySelector('#drawer .dpanel');if(dp){const DESK=!!window.HojaDesk,APK=!!window.HojaApp;const head=dp.querySelector('.dhead');
  if(!DESK&&!APK){const b=document.createElement('button');b.type='button';b.className='zWinDl';b.innerHTML='💻 Descargar para Windows <small id="zWinS">(.EXE)</small>';b.onclick=()=>{try{$('drawer').hidden=true}catch(e){}zWinDlg()};head.after(b);zWinInfo().then(w=>{const sm=b.querySelector('#zWinS');if(w&&sm)sm.textContent='v'+w.v+(w.fecha?' · '+w.fecha:'')})}
  if(DESK){const add=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{try{$('drawer').hidden=true}catch(e){}f()};dp.querySelector('.dlic').before(b)};
    add('💾 Respaldos de esta PC',zDeskBkDlg);add('🔄 Buscar versión nueva ('+(window.HojaDesk.version||'?')+')',()=>window.HojaDesk.checkUpdate())}}}
{const st=document.createElement('style');st.textContent='.zWinDl{background:linear-gradient(90deg,rgba(80,140,255,.22),rgba(140,90,255,.22))!important;border:1px solid rgba(120,150,255,.55)!important;font-weight:600}.zWinDl small{font-weight:400;opacity:.8}.zWinV{padding:8px 12px;border-radius:10px;background:rgba(120,150,255,.14);border:1px solid rgba(120,150,255,.4);margin:6px 0}';document.head.appendChild(st)}
/* respaldos automáticos en Documentos\Mesa 5e\Respaldos (solo en el programa de Windows) */
function zDeskSnap(){const o={app:'Mesa 5e',tipo:'respaldo',v:(window.HojaDesk||{}).version,at:new Date().toISOString(),ls:{}};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o.ls[k]=localStorage.getItem(k)}}catch(e){}return JSON.stringify(o)}
let ZBK_SIG='';
async function zDeskBackup(why,force){if(!window.HojaDesk)return null;try{const j=zDeskSnap();let h=0;for(let i=0;i<j.length;i+=97)h=(h*31+j.charCodeAt(i))|0;const sig=j.length+':'+h;if(!force&&sig===ZBK_SIG)return null;const r=await window.HojaDesk.backup(j,why||'');if(r&&r.ok)ZBK_SIG=sig;return r}catch(e){return null}}
if(window.HojaDesk){setTimeout(()=>zDeskBackup('inicio'),30000);setInterval(()=>zDeskBackup('auto'),10*60*1000);document.addEventListener('visibilitychange',()=>{if(document.hidden)zDeskBackup('cierre')});window.addEventListener('beforeunload',()=>{zDeskBackup('cierre')})}
function zDeskBkDlg(){const b=xModal('💾 Respaldos de esta PC',`<p style="margin:0 0 8px">Cada 10 minutos (y al cerrar) se guarda una copia de tus personajes, mapas y configuraciones en <b>Documentos\\Mesa 5e\\Respaldos</b>. Se guardan las últimas 40.</p>
  <div class="cab" style="flex-wrap:wrap"><button type="button" class="go" id="zbkNow">💾 Hacer un respaldo ahora</button><button type="button" class="ghost" id="zbkOpen">📂 Abrir la carpeta</button><label class="btnlike ghost" style="cursor:pointer">♻️ Restaurar uno<input type="file" id="zbkIn" accept=".json,application/json" hidden></label></div><small class="muted" id="zbkSt"></small>`,{});
  b.querySelector('#zbkNow').onclick=async()=>{const r=await zDeskBackup('manual',true);b.querySelector('#zbkSt').textContent=r&&r.ok?'✅ Guardado: '+r.file:'No se pudo guardar el respaldo'};
  b.querySelector('#zbkOpen').onclick=()=>window.HojaDesk.openBackups();
  b.querySelector('#zbkIn').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;let o;try{o=JSON.parse(await f.text())}catch(er){return toast('Ese archivo no es un respaldo de Mesa 5e')}if(!o||o.app!=='Mesa 5e'||!o.ls)return toast('Ese archivo no es un respaldo de Mesa 5e');
    if(!confirm('¿Restaurar el respaldo del '+String(o.at||'').replace('T',' ').slice(0,16)+'? Antes guardo una copia de cómo está todo ahora.'))return;await zDeskBackup('antes de restaurar',true);
    try{Object.entries(o.ls).forEach(([k,v])=>{try{localStorage.setItem(k,v)}catch(er){}})}catch(er){}toast('♻️ Respaldo restaurado: recargando…');setTimeout(()=>location.reload(),900)}}
GD_N.unshift(['💻','Mesa 5e para Windows','En el menú ☰ de la página está 💻 Descargar para Windows: baja el instalador (.EXE). El programa tiene ventana propia e ícono en el escritorio, usa tu misma cuenta (personajes y mapas se sincronizan con el celu y la web) y funciona sin internet con lo que ya bajaste: los cambios se mandan cuando vuelve la conexión. Hace respaldos solos en Documentos\\Mesa 5e\\Respaldos y avisa cuando hay una versión nueva.']);
