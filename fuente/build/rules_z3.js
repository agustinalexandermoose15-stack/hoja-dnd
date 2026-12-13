/* ================= 🧪 Objetos y hechizos de D&D 5e completos: crear, importar JSON, exportar y buscar ================= */
const Z5={
  dt:[['ácido','acid','A'],['contundente','bludgeoning','B'],['cortante','slashing','S'],['perforante','piercing','P'],['fuego','fire','F'],['frío','cold','C'],['relámpago','lightning','L'],['trueno','thunder','T'],['veneno','poison','I'],['necrótico','necrotic','N'],['radiante','radiant','R'],['fuerza','force','O'],['psíquico','psychic','Y'],['curación','healing','H']],
  sch:[['Abjuración','abj','abjuration','A'],['Adivinación','div','divination','D'],['Conjuración','con','conjuration','C'],['Encantamiento','enc','enchantment','E'],['Evocación','evo','evocation','V'],['Ilusión','ill','illusion','I'],['Nigromancia','nec','necromancy','N'],['Transmutación','trs','transmutation','T']],
  ab:[['Fuerza','str','strength'],['Destreza','dex','dexterity'],['Constitución','con','constitution'],['Inteligencia','int','intelligence'],['Sabiduría','wis','wisdom'],['Carisma','cha','charisma']],
  cls:[['Mecanista Rúnico','artificer'],['Bardo','bard'],['Brujo','warlock'],['Clérigo','cleric'],['Druida','druid'],['Explorador','ranger'],['Hechicero','sorcerer'],['Mago','wizard'],['Paladín','paladin']],
  cond:[['Agarrado','grappled'],['Apresado','restrained'],['Asustado','frightened'],['Aturdido','stunned'],['Cegado','blinded'],['Derribado','prone'],['Ensordecido','deafened'],['Envenenado','poisoned'],['Hechizado','charmed'],['Incapacitado','incapacitated'],['Inconsciente','unconscious'],['Invisible','invisible'],['Paralizado','paralyzed'],['Petrificado','petrified'],['Agotamiento','exhaustion']],
  rar:[['Común','common'],['Poco común','uncommon'],['Rara','rare'],['Muy rara','veryrare'],['Legendaria','legendary'],['Artefacto','artifact']],
  ity:[['arma','⚔️ Arma'],['armadura','🛡️ Armadura'],['escudo','🛡️ Escudo'],['maravilloso','✨ Objeto maravilloso'],['anillo','💍 Anillo'],['varita','🪄 Varita'],['baston','🦯 Bastón'],['vara','📏 Vara'],['pocion','🧪 Poción'],['pergamino','📜 Pergamino'],['municion','🏹 Munición'],['herramienta','🔧 Herramienta'],['equipo','🎒 Equipo de aventura'],['otro','📦 Otro']],
  mat:['','Acero','Hierro','Madera','Hueso','Cuero','Tela','Piedra','Cristal','Plata','Oro','Mithral','Adamantina','Hierro frío','Obsidiana','Escamas de dragón','Otro'],
  slot:['','Una mano','Mano secundaria','Dos manos','Cuerpo (armadura)','Cabeza','Ojos','Cuello','Hombros (capa)','Brazos / muñecas','Manos','Dedo (anillo)','Cintura','Pies','Sin ranura'],
  wp:[['lig','Ligera'],['sut','Sutil'],['arr','Arrojadiza'],['dos','A dos manos'],['ver','Versátil'],['alc','Alcance (+5 pies)'],['pes','Pesada'],['car','Carga (recarga: 1 disparo por acción)'],['mun','Usa munición'],['esp','Especial'],['pla','Plateada'],['ada','De adamantina'],['mag','Mágica'],['foc','Sirve de foco para conjuros'],['ret','Vuelve a tu mano al lanzarla']],
  mast:['','Derribar (Topple)','Empujar (Push)','Hendir (Cleave)','Mellar (Nick)','Rozar (Graze)','Ralentizar (Slow)','Debilitar (Sap)','Molestar (Vex)'],
  rec:[['','No se recargan'],['dawn','Al amanecer'],['dusk','Al anochecer'],['sr','Descanso corto'],['lr','Descanso largo'],['day','Una vez por día'],['turn','Al empezar tu turno'],['d6','Recarga 5–6 (cada ronda)']],
  tt:[['acc','1 acción'],['adic','1 acción adicional'],['reac','1 reacción'],['min','1 minuto'],['m10','10 minutos'],['h1','1 hora'],['h8','8 horas'],['h12','12 horas'],['h24','24 horas'],['otro','Otro…']],
  rk:[['pies','Pies'],['pers','Personal (vos)'],['toque','Toque'],['millas','Millas'],['vista','A la vista'],['ilim','Ilimitado'],['esp','Especial']],
  ash:[['','Sin área'],['cono','Cono'],['cubo','Cubo'],['cilindro','Cilindro'],['línea','Línea'],['esfera','Esfera'],['radio','Radio'],['emanación','Emanación'],['muro','Muro']],
  dk:[['inst','Instantánea'],['asalto','Asaltos'],['min','Minutos'],['hora','Horas'],['dia','Días'],['disip','Hasta que se disipe'],['disipd','Hasta que se disipe o se active'],['esp','Especial'],['otro','Otro…']],
  how:[['','No hace falta tirar'],['at','Ataque de conjuro'],['sv','Salvación del objetivo'],['heal','Curación'],['auto','Daño automático (sin tirar)']]};
const z5q=x=>esc(x==null?'':String(x));
function z5sel(name,opts,cur,attr){return`<select name="${name}" ${attr||''}>${opts.map(o=>{const v=Array.isArray(o)?o[0]:o,t=Array.isArray(o)?o[1]:(o||'—');return`<option value="${z5q(v)}"${String(cur==null?'':cur)===String(v)?' selected':''}>${esc(t)}</option>`}).join('')}</select>`}
function z5chk(name,lab,on){return`<label class="z5c"><input type="checkbox" name="${name}"${on?' checked':''}> ${lab}</label>`}
function z5dice(s){s=String(s||'').trim().replace(/\s+/g,'');return!s||/^(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/i.test(s)}
function z5dtEs(x){if(!x)return'';const k=String(x).toLowerCase().trim();const r=Z5.dt.find(d=>d[1]===k||d[2]===String(x).trim()||norm(d[0])===norm(k));return r?r[0]:String(x)}
function z5abEs(x){if(x==null)return'';const k=String(x).toLowerCase().trim();const r=Z5.ab.find(a=>a[1]===k||a[2]===k||norm(a[0])===norm(k)||a[1]===k.slice(0,3));return r?r[0]:String(x)}
function z5schEs(x){if(!x)return'';const k=String(x).toLowerCase().trim();const r=Z5.sch.find(a=>a[1]===k||a[2]===k||a[3]===String(x).trim()||norm(a[0])===norm(k));return r?r[0]:String(x)}
function z5rarEs(x){if(!x)return'';const k=String(x).toLowerCase().replace(/[\s_-]/g,'');const r=Z5.rar.find(a=>a[1]===k||norm(a[0]).replace(/\s/g,'')===norm(k));return r?r[0]:(k==='none'||k==='mundane'?'':String(x))}
function z5clsEs(x){const k=norm(x);const r=Z5.cls.find(a=>norm(a[0])===k||a[1]===k);return r?r[0]:String(x)}
function z5condEs(x){const k=norm(x);const r=Z5.cond.find(a=>norm(a[0])===k||a[1]===k);return r?r[0]:String(x)}
/* textos en inglés comunes → castellano */
function z5en(s){s=String(s==null?'':s).trim();if(!s)return'';const M=[[/^instantaneous$/i,'Instantánea'],[/^self$/i,'Personal'],[/^touch$/i,'Toque'],[/^sight$/i,'A la vista'],[/^unlimited$/i,'Ilimitado'],[/^special$/i,'Especial'],[/^until dispelled$/i,'Hasta que se disipe'],[/^until dispelled or triggered$/i,'Hasta que se disipe o se active']];
  for(const[a,b]of M)if(a.test(s))return b;
  return s.replace(/up to /gi,'hasta ').replace(/concentration,?\s*/gi,'').replace(/(\d+)\s*(?:feet|foot|ft\.?)/gi,'$1 pies').replace(/(\d+)\s*miles?/gi,'$1 millas').replace(/self\s*\(/i,'Personal (').replace(/(\d+)\s*bonus actions?/gi,'$1 acción adicional').replace(/(\d+)\s*reactions?/gi,'$1 reacción').replace(/(\d+)\s*actions?/gi,'$1 acción')
    .replace(/(\d+)\s*rounds?/gi,(m,n)=>n+(+n>1?' asaltos':' asalto')).replace(/(\d+)\s*minutes?/gi,(m,n)=>n+(+n>1?' minutos':' minuto')).replace(/(\d+)\s*hours?/gi,(m,n)=>n+(+n>1?' horas':' hora')).replace(/(\d+)\s*days?/gi,(m,n)=>n+(+n>1?' días':' día'))
    .replace(/-foot[- ]radius/gi,' pies de radio').replace(/-foot[- ]cone/gi,' pies, cono').replace(/-foot[- ]cube/gi,' pies, cubo').replace(/-foot[- ]sphere/gi,' pies, esfera').replace(/-foot[- ]line/gi,' pies, línea').replace(/\bcone\b/gi,'cono').replace(/\bcube\b/gi,'cubo').replace(/\bsphere\b/gi,'esfera').replace(/\bline\b/gi,'línea').replace(/\bradius\b/gi,'radio').replace(/\bcylinder\b/gi,'cilindro')}
/* HTML de Foundry y entradas de 5etools → texto */
function z5txt(v){if(v==null)return'';if(Array.isArray(v))return v.map(z5txt).filter(Boolean).join('\n');
  if(typeof v==='object'){const p=[];if(v.name&&(v.entries||v.items||v.entry))p.push(v.name+'.');if(v.entry)p.push(z5txt(v.entry));if(v.entries)p.push(z5txt(v.entries));if(v.items)p.push(z5txt(v.items).split('\n').map(x=>'• '+x).join('\n'));
    if(v.rows&&Array.isArray(v.rows))p.push(v.rows.map(r=>(Array.isArray(r)?r:[]).map(z5txt).join(' | ')).join('\n'));if(typeof v.value==='string')p.push(z5txt(v.value));return p.join(' ').trim()}
  let s=String(v);s=s.replace(/\{@\w+\s+([^}|]*)(?:\|[^}]*)?\}/g,'$1').replace(/@UUID\[[^\]]*\]\{([^}]*)\}/g,'$1').replace(/@\w+\[[^\]]*\]\{([^}]*)\}/g,'$1').replace(/@\w+\[([^\]]*)\]/g,'$1').replace(/\[\[\/?\w*\s*([^\]]*)\]\]/g,'$1').replace(/&Reference\[([^\]]*)\]/g,'$1');
  if(/<[a-z][\s\S]*>/i.test(s)){s=s.replace(/<\s*br\s*\/?>/gi,'\n').replace(/<\/(p|div|h\d|li|tr)>/gi,'\n').replace(/<li[^>]*>/gi,'• ').replace(/<[^>]+>/g,'');try{const t=document.createElement('textarea');t.innerHTML=s;s=t.value}catch(e){}}
  return s.replace(/\n{3,}/g,'\n\n').trim()}
function z5atr(s){s=String(s||'').replace(/^(requires attunement\s*)?by\s+/i,'').replace(/^(a|an)\s+/i,'');Z5.cls.forEach(([es,en])=>{s=s.replace(new RegExp('\\b'+en+'\\b','i'),es.toLowerCase())});return'un '+s.replace(/ or /gi,' o ').replace(/ of /gi,' de ').replace(/spellcaster/i,'lanzador de conjuros').replace(/creature/i,'criatura')}
function z5sub(s){const W={any:'cualquier',sword:'espada',axe:'hacha',weapon:'arma',armor:'armadura',light:'ligera',medium:'media',heavy:'pesada',but:'pero',not:'no',hide:'pieles',plate:'placas',ammunition:'munición',mace:'maza',dagger:'daga',scimitar:'cimitarra',longsword:'espada larga',shortsword:'espada corta',greatsword:'mandoble',warhammer:'martillo de guerra',javelin:'jabalina',trident:'tridente',longbow:'arco largo',shield:'escudo',chain:'cota de malla',shirt:'camisote',mail:'cota',or:'o',studded:'tachonado',leather:'cuero',breastplate:'coraza',scale:'escamas',battleaxe:'hacha de batalla',greataxe:'gran hacha',quarterstaff:'bastón',club:'garrote',bow:'arco',crossbow:'ballesta'};
  return String(s||'').replace(/[A-Za-z]+/g,w=>W[w.toLowerCase()]||w)}
const Z5WB=[[/longsword|^sword|any sword/i,'1d8','cortante','marcial','ver'],[/scimitar/i,'1d6','cortante','marcial','lig sut'],[/dagger/i,'1d4','perforante','sencilla','sut lig arr'],[/warhammer/i,'1d8','contundente','marcial','ver'],[/mace/i,'1d6','contundente','sencilla',''],[/javelin/i,'1d6','perforante','sencilla','arr'],[/trident/i,'1d6','perforante','marcial','arr ver'],[/battleaxe|any axe|^axe/i,'1d8','cortante','marcial','ver'],[/longbow/i,'1d8','perforante','marcial','mun pes dos'],[/greatsword/i,'2d6','cortante','marcial','pes dos']];
const z5gp=(o)=>{if(o==null)return 0;if(typeof o==='number')return o;if(typeof o==='object'){const v=+o.value||+o.quantity||0;const u=String(o.denomination||o.unit||'gp').toLowerCase();return v*({cp:.01,sp:.1,ep:.5,gp:1,pp:10,pc:.01,pp2:10}[u]||1)}return parseFloat(o)||0};

/* ---------- objetos ---------- */
function z5ItNew(){return{v:2,k:'obj',ty:'maravilloso',name:'',sub:'',rar:'',at:0,atr:'',magic:0,cursed:0,wt:'',cost:'',mat:'',slot:'',wc:'sencilla',wr:'cc',dmg:'1d8',dt:'cortante',ver:'',extra:'',rn:'',rl:'',props:[],amm:'',stat:'auto',ab:0,db:0,crit:20,mast:'',acat:'ligera',ac:'',dexMax:'',fue:'',sig:0,acB:0,svB:0,dc:'',atkS:'',res:'',inm:'',luz:'',ch:'',rec:'',recF:'',dest:'',cons:0,usos:'',spl:'',txt:'',img:''}}
function z5ItFix(h){const o=Object.assign(z5ItNew(),h||{});if(!h||!h.v){/* objetos caseros viejos */if(h&&h.k==='arma'){o.ty='arma';o.stat=h.stat||'str'}else if(h&&h.k==='obj')o.ty='maravilloso'}o.props=Array.isArray(o.props)?o.props:[];o.k=o.ty==='arma'||o.ty==='municion'&&o.dmg?'arma':'obj';return o}
function z5ItTy(h){return(Z5.ity.find(x=>x[0]===h.ty)||['','📦 Objeto'])[1]}
function z5ItLines(h){h=z5ItFix(h);const L=[];const tyTxt=z5ItTy(h).replace(/^\S+\s/,'')+(h.sub?' ('+h.sub+')':'');
  L.push([tyTxt,h.rar,h.at?'requiere sintonización'+(h.atr?' '+h.atr:''):'',h.cursed?'maldito':''].filter(Boolean).join(', '));
  if(h.ty==='arma'||h.ty==='municion'&&h.dmg){const P=h.props.map(k=>(Z5.wp.find(x=>x[0]===k)||[0,k])[1].replace(/ \(.*\)/,''));
    L.push(`⚔️ Arma ${h.wc} ${h.wr==='dist'?'a distancia':'cuerpo a cuerpo'} · Daño ${h.dmg||'—'}${h.db?(+h.db>0?'+':'')+h.db:''} ${h.dt||''}${h.ver?` (versátil ${h.ver})`:''}${h.extra?' + '+h.extra:''}${+h.magic?' · +'+h.magic+' mágica':''}${+h.ab?' · '+(+h.ab>0?'+':'')+h.ab+' al ataque':''}${+h.crit&&+h.crit<20?' · crítico con '+h.crit+'–20':''}`);
    if(h.rn)L.push(`🎯 Alcance ${h.rn}${h.rl?'/'+h.rl:''} pies${h.amm?' · munición: '+h.amm:''}`);if(P.length)L.push('Propiedades: '+P.join(', '));if(h.mast)L.push('Maestría: '+h.mast)}
  if(h.ty==='armadura'||h.ty==='escudo'){L.push(h.ty==='escudo'||h.acat==='escudo'?`🛡️ Escudo: +${h.ac||2} CA${+h.magic?' (+'+h.magic+' mágico)':''}`:`🛡️ Armadura ${h.acat}: CA ${h.ac||'?'}${h.acat==='pesada'?'':h.dexMax===''||h.dexMax==null?' + Des':h.dexMax==='0'?'':' + Des (máx. '+h.dexMax+')'}${+h.magic?' · +'+h.magic+' mágica':''}${h.fue?' · Fuerza '+h.fue:''}${h.sig?' · desventaja en Sigilo':''}`)}
  const B=[+h.acB?(+h.acB>0?'+':'')+h.acB+' a la CA':'',+h.svB?(+h.svB>0?'+':'')+h.svB+' a las salvaciones':'',h.dc?'CD '+h.dc:'',h.atkS?'ataque de conjuro +'+String(h.atkS).replace(/^\+/,''):'',h.res?'resistencia: '+h.res:'',h.inm?'inmunidad: '+h.inm:'',h.luz?'luz: '+h.luz:''].filter(Boolean);if(B.length)L.push('✨ '+B.join(' · '));
  if(h.ch)L.push(`🔋 ${h.ch} cargas${h.rec?' · se recargan: '+(Z5.rec.find(x=>x[0]===h.rec)||[0,h.rec])[1].toLowerCase()+(h.recF?' ('+h.recF+')':''):''}${h.dest?' · '+h.dest:''}`);
  if(h.cons||h.usos)L.push(`🧪 ${h.usos?h.usos+' usos':'1 uso'}${h.cons?', se gasta al usarlo':''}`);
  if(h.spl)L.push('📖 Conjuros: '+String(h.spl).split(/\n+/).filter(Boolean).join('; '));
  const M=[h.mat&&h.mat!=='—'?'material: '+h.mat:'',h.slot?'ranura: '+h.slot:'',h.wt?h.wt+' lb':'',h.cost?h.cost+' po':''].filter(Boolean);if(M.length)L.push(M.join(' · '));return L}
function z5ItFull(h){return z5ItLines(h).join('\n')+(h.txt?'\n\n'+h.txt:'')}
function z5ItForm(h){h=z5ItFix(h);const has=k=>h.props.includes(k);
  return`<form class="kgFm z5F">
  <div class="kgF3"><label>Tipo${z5sel('ty',Z5.ity,h.ty)}</label><label>Subtipo <small>(opcional)</small><input name="sub" maxlength="40" value="${z5q(h.sub)}" placeholder="ej: espada larga, cualquier armadura media"></label></div>
  <label>Nombre<input name="name" maxlength="60" required value="${z5q(h.name)}" placeholder="ej: Hacha de la Brasa"></label>
  <div class="kgF3"><label>Rareza${z5sel('rar',[['','—'],...Z5.rar.map(r=>[r[0],r[0]])],h.rar)}</label><label>Bono mágico${z5sel('magic',[[0,'Ninguno'],[1,'+1'],[2,'+2'],[3,'+3'],[4,'+4'],[5,'+5']],+h.magic||0)}</label></div>
  <div class="kgF3">${z5chk('at','Requiere sintonización',h.at)}<label class="z5at">Sintonización por<input name="atr" maxlength="60" value="${z5q(h.atr)}" placeholder="ej: un mago, un paladín"></label></div>
  <fieldset class="z5S z5W"><legend>⚔️ Arma</legend>
    <div class="kgF3"><label>Categoría${z5sel('wc',[['sencilla','Sencilla'],['marcial','Marcial'],['improvisada','Improvisada'],['natural','Natural'],['asedio','De asedio']],h.wc)}</label><label>Uso${z5sel('wr',[['cc','Cuerpo a cuerpo'],['dist','A distancia']],h.wr)}</label></div>
    <div class="kgF3"><label>Dado de daño<input name="dmg" maxlength="20" value="${z5q(h.dmg)}" placeholder="1d8"></label><label>Tipo de daño${z5sel('dt',Z5.dt.filter(d=>d[1]!=='healing').map(d=>[d[0],d[0]]),h.dt||'cortante')}</label><label>Versátil (a dos manos)<input name="ver" maxlength="20" value="${z5q(h.ver)}" placeholder="1d10"></label></div>
    <div class="kgF3"><label>Daño extra<input name="extra" maxlength="30" value="${z5q(h.extra)}" placeholder="ej: 1d6 fuego"></label><label>Bono extra al ataque<input name="ab" type="number" min="-5" max="10" value="${+h.ab||0}"></label><label>Bono extra al daño<input name="db" type="number" min="-5" max="20" value="${+h.db||0}"></label></div>
    <div class="kgF3"><label>Alcance normal (pies)<input name="rn" type="number" min="0" max="2000" value="${z5q(h.rn)}" placeholder="ej: 80"></label><label>Alcance largo (pies)<input name="rl" type="number" min="0" max="5000" value="${z5q(h.rl)}" placeholder="ej: 320"></label><label>Tipo de munición<input name="amm" maxlength="30" value="${z5q(h.amm)}" placeholder="flechas, virotes…"></label></div>
    <div class="kgF3"><label>Usa la característica${z5sel('stat',[['auto','Automático (Fue, o Des si es sutil o a distancia)'],...Z5.ab.map(a=>[a[1],a[0]])],h.stat)}</label><label>Crítico con${z5sel('crit',[[20,'20'],[19,'19–20'],[18,'18–20'],[17,'17–20']],+h.crit||20)}</label><label>Maestría (reglas 2024)${z5sel('mast',Z5.mast,h.mast)}</label></div>
    <div class="z5P">${Z5.wp.map(([k,t])=>z5chk('p_'+k,t,has(k))).join('')}</div></fieldset>
  <fieldset class="z5S z5A"><legend>🛡️ Armadura o escudo</legend>
    <div class="kgF3"><label>Tipo${z5sel('acat',[['ligera','Ligera'],['media','Media'],['pesada','Pesada'],['escudo','Escudo']],h.ty==='escudo'?'escudo':h.acat)}</label><label>CA base (o + del escudo)<input name="ac" type="number" min="0" max="30" value="${z5q(h.ac)}" placeholder="ej: 14"></label><label>Destreza que suma${z5sel('dexMax',[['','Toda'],['2','Máximo +2'],['3','Máximo +3'],['0','Nada']],h.dexMax)}</label></div>
    <div class="kgF3"><label>Fuerza mínima<input name="fue" type="number" min="0" max="30" value="${z5q(h.fue)}" placeholder="ej: 15"></label>${z5chk('sig','Desventaja en Sigilo',h.sig)}</div></fieldset>
  <fieldset class="z5S"><legend>🔋 Cargas, usos y recarga</legend>
    <div class="kgF3"><label>Cargas máximas<input name="ch" type="number" min="0" max="999" value="${z5q(h.ch)}" placeholder="ej: 7"></label><label>Se recargan${z5sel('rec',Z5.rec,h.rec)}</label><label>Cuántas recupera<input name="recF" maxlength="20" value="${z5q(h.recF)}" placeholder="ej: 1d6+1, todas"></label></div>
    <label>Si se gasta la última carga <small>(opcional)</small><input name="dest" maxlength="120" value="${z5q(h.dest)}" placeholder="ej: tirá un d20; con 1 se hace polvo"></label>
    <div class="kgF3">${z5chk('cons','Se gasta al usarlo (consumible)',h.cons)}<label>Usos<input name="usos" type="number" min="0" max="999" value="${z5q(h.usos)}" placeholder="1"></label></div>
    <label>Conjuros que permite lanzar <small>(uno por línea, con su costo)</small><textarea name="spl" rows="2" maxlength="600" placeholder="Bola de fuego (3 cargas)&#10;Proyectil mágico (1 carga por nivel)">${z5q(h.spl)}</textarea></label></fieldset>
  <fieldset class="z5S"><legend>✨ Bonos y defensas</legend>
    <div class="kgF3"><label>+ a la CA<input name="acB" type="number" min="-5" max="10" value="${+h.acB||0}"></label><label>+ a las salvaciones<input name="svB" type="number" min="-5" max="10" value="${+h.svB||0}"></label><label>CD de salvación del objeto<input name="dc" type="number" min="0" max="30" value="${z5q(h.dc)}" placeholder="ej: 15"></label><label>Bono de ataque de conjuro<input name="atkS" maxlength="6" value="${z5q(h.atkS)}" placeholder="ej: +7"></label></div>
    <div class="kgF3"><label>Resistencias<input name="res" maxlength="80" value="${z5q(h.res)}" placeholder="ej: fuego, frío"></label><label>Inmunidades<input name="inm" maxlength="80" value="${z5q(h.inm)}" placeholder="ej: veneno; asustado"></label><label>Luz<input name="luz" maxlength="60" value="${z5q(h.luz)}" placeholder="ej: brillante 20 pies, tenue 20 más"></label></div></fieldset>
  <fieldset class="z5S"><legend>📦 Detalles</legend>
    <div class="kgF3"><label>Material${z5sel('mat',Z5.mat.map(m=>[m,m||'—']),h.mat)}</label><label>Ranura (dónde se lleva)${z5sel('slot',Z5.slot.map(m=>[m,m||'—']),h.slot)}</label></div>
    <div class="kgF3"><label>Peso (lb)<input name="wt" type="number" min="0" step="0.1" value="${z5q(h.wt)}"></label><label>Precio (po)<input name="cost" type="number" min="0" step="0.01" value="${z5q(h.cost)}"></label>${z5chk('cursed','Maldito',h.cursed)}</div></fieldset>
  <label>Descripción<textarea name="txt" rows="5" maxlength="4000" placeholder="Qué hace, cómo se activa, historia…">${z5q(h.txt)}</textarea></label>
  <div class="kgEd"><button type="submit" class="go">💾 Guardar</button><button type="button" class="ghost" data-z5x="json">📤 Exportar JSON</button><button type="button" class="ghost" data-z5x="back">Volver</button></div></form>`}
function z5ItBind(f){const up=()=>{const t=f.ty.value;f.querySelector('.z5W').style.display=t==='arma'||t==='municion'?'':'none';f.querySelector('.z5A').style.display=t==='armadura'||t==='escudo'?'':'none';
    if(t==='escudo')f.acat.value='escudo';else if(f.acat.value==='escudo'&&t==='armadura')f.acat.value='ligera';f.querySelector('.z5at').style.display=f.at.checked?'':'none'};
  f.ty.onchange=up;f.at.onchange=up;up()}
function z5ItRead(f,old){const g=n=>f[n]?String(f[n].value||'').trim():'';const name=g('name').slice(0,60);if(!name)return null;
  const o={v:2,id:(old&&old.id)||'hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),upd:Date.now(),ty:g('ty'),name,sub:g('sub').slice(0,40),rar:g('rar'),at:f.at.checked?1:0,atr:g('atr').slice(0,60),magic:Math.max(0,Math.min(5,+g('magic')||0)),cursed:f.cursed.checked?1:0,
    wt:g('wt'),cost:g('cost'),mat:g('mat'),slot:g('slot'),acB:+g('acB')||0,svB:+g('svB')||0,dc:g('dc'),atkS:g('atkS'),res:g('res'),inm:g('inm'),luz:g('luz'),ch:g('ch'),rec:g('rec'),recF:g('recF'),dest:g('dest'),cons:f.cons.checked?1:0,usos:g('usos'),spl:g('spl').slice(0,600),txt:g('txt').slice(0,4000),img:(old&&old.img)||''};
  if(o.ty==='arma'||o.ty==='municion'){Object.assign(o,{wc:g('wc'),wr:g('wr'),dmg:g('dmg').replace(/\s+/g,''),dt:g('dt'),ver:g('ver').replace(/\s+/g,''),extra:g('extra'),ab:+g('ab')||0,db:+g('db')||0,rn:g('rn'),rl:g('rl'),amm:g('amm'),stat:g('stat')||'auto',crit:+g('crit')||20,mast:g('mast'),props:Z5.wp.map(x=>x[0]).filter(k=>f['p_'+k]&&f['p_'+k].checked)});
    if(o.ty==='arma'&&!o.dmg)o.dmg='1d6';if(o.dmg&&!z5dice(o.dmg))throw new Error('El daño va así: 1d8, 2d6, 1d10+2');if(o.ver&&!z5dice(o.ver))throw new Error('El daño versátil va así: 1d10')}
  if(o.ty==='armadura'||o.ty==='escudo')Object.assign(o,{acat:o.ty==='escudo'?'escudo':g('acat'),ac:g('ac'),dexMax:g('dexMax'),fue:g('fue'),sig:f.sig.checked?1:0});
  o.k=o.ty==='arma'||(o.ty==='municion'&&o.dmg)?'arma':'obj';
  /* compatibles con lo de antes: la hoja del jugador usa estos */
  if(o.k==='arma'){o.stat=o.stat||'auto';o.magic=o.magic||0}return o}
function z5ItEdit(h,onSave,back){h=z5ItFix(h||z5ItNew());const b=xModal(h.name?'✏️ '+esc(h.name):'🧪 Nuevo objeto',z5ItForm(h),{wide:true});const f=b.querySelector('form');z5ItBind(f);
  f.querySelector('[data-z5x="back"]').onclick=()=>{if(back)back();else xClose()};
  f.querySelector('[data-z5x="json"]').onclick=()=>{try{const o=z5ItRead(f,h);if(!o)return toast('Ponele un nombre');z5Export(o)}catch(e){toast(e.message)}};
  f.onsubmit=ev=>{ev.preventDefault();let o;try{o=z5ItRead(f,h)}catch(e){return toast(e.message)}if(!o)return toast('Ponele un nombre');onSave(o)}}

/* ---------- hechizos ---------- */
function z5SpNew(){return{v:2,n:'',l:1,sc:'Evocación',ri:0,co:0,tt:'acc',tx:'',trg:'',rk:'pies',rv:60,ash:'',asz:'',cV:1,cS:1,cM:0,mat:'',mcost:'',mcons:0,dk:'inst',dv:'',how:'',atk:'dist',sv:'Destreza',half:1,eff:'',dm:[['','']],hd:'',up:'',upd:'',cond:[],tg:'',cl:'',desc:'',hl:''}}
function z5SpT(o){const x=Z5.tt.find(t=>t[0]===o.tt);let t=o.tt==='otro'?(o.tx||''):(x?x[1]:o.t||'');if(o.tt==='reac'&&o.trg)t+=', que tomás cuando '+o.trg;return t}
function z5SpR(o){let r=o.rk==='pies'?(+o.rv||0)+' pies':o.rk==='millas'?(+o.rv||1)+' milla'+(+o.rv>1?'s':''):(Z5.rk.find(x=>x[0]===o.rk)||[0,o.r||''])[1].replace(' (vos)','');
  if(o.ash&&o.asz)r+=` (${o.ash} de ${o.asz} pies)`;else if(o.ash)r+=` (${o.ash})`;return r}
function z5SpD(o){const n=+o.dv||1;switch(o.dk){case'inst':return'Instantánea';case'asalto':return n+(n>1?' asaltos':' asalto');case'min':return n+(n>1?' minutos':' minuto');case'hora':return n+(n>1?' horas':' hora');case'dia':return n+(n>1?' días':' día');case'disip':return'Hasta que se disipe';case'disipd':return'Hasta que se disipe o se active';case'esp':return'Especial';default:return o.dv||o.d||''}}
function z5SpC(o){return[o.cV?'V':'',o.cS?'S':'',o.cM?'M'+(o.mat?' ('+o.mat+(o.mcost?', vale '+o.mcost+' po':'')+(o.mcons?', se consume':'')+')':''):''].filter(Boolean).join(', ')}
/* de los textos viejos (t, r, d, c) a los campos */
function z5SpFix(v){const o=Object.assign(z5SpNew(),v||{});if(v&&!v.v){const tt=Z5.tt.find(x=>norm(x[1])===norm(v.t||''));if(tt)o.tt=tt[0];else if(/reacci/i.test(v.t||'')){o.tt='reac';o.trg=String(v.t).replace(/^1 reacci[oó]n,?\s*(que tom[aá]s cuando)?\s*/i,'')}else if(v.t){o.tt='otro';o.tx=v.t}
    const r=String(v.r||'');let m=r.match(/^(\d+)\s*pies/i);if(m){o.rk='pies';o.rv=+m[1]}else if(/^toque/i.test(r))o.rk='toque';else if(/^personal/i.test(r))o.rk='pers';else if(/^(\d+)\s*milla/i.test(r)){o.rk='millas';o.rv=parseInt(r)}else if(/vista/i.test(r))o.rk='vista';else if(/ilimitad/i.test(r))o.rk='ilim';else if(r)o.rk='esp';
    m=r.match(/\((cono|cubo|cilindro|l[ií]nea|esfera|radio|emanaci[oó]n|muro)[^\d]*(\d+)/i)||r.match(/(\d+)\s*pies[^,)]*?(?:de\s+)?(cono|cubo|cilindro|l[ií]nea|esfera|radio)/i);if(m){const sh=isNaN(+m[1])?m[1]:m[2],sz=isNaN(+m[1])?m[2]:m[1];o.ash=norm(sh)==='linea'?'línea':norm(sh)==='emanacion'?'emanación':sh.toLowerCase();o.asz=+sz}
    const d=String(v.d||'').replace(/^(concentraci[oó]n,?\s*)?(hasta\s+)?/i,'');m=d.match(/^(\d+)\s*(asalto|minuto|hora|d[ií]a)/i);if(/^instant/i.test(d))o.dk='inst';else if(m){o.dk={asalto:'asalto',minuto:'min',hora:'hora'}[m[2].toLowerCase()]||'dia';o.dv=+m[1]}else if(/disipe o se active/i.test(d))o.dk='disipd';else if(/disipe/i.test(d))o.dk='disip';else if(d){o.dk='otro';o.dv=v.d}
    if(v.c!=null){const c=String(v.c);o.cV=/\bV\b/.test(c)?1:0;o.cS=/\bS\b/.test(c)?1:0;o.cM=/\bM\b/.test(c)?1:0}
    if(v.dmg&&!v.dm)o.dm=[[v.dmg,v.dt||'']];if(v.how==='heal'&&v.dmg){o.hd=v.dmg;o.dm=[['','']]}}
  if(!Array.isArray(o.dm)||!o.dm.length)o.dm=[['','']];o.cond=Array.isArray(o.cond)?o.cond:[];return o}
function z5SpForm(v,opts){v=z5SpFix(v);const dm=v.dm.slice(0,3);while(dm.length<3)dm.push(['','']);
  return`<form class="kgFm z5F">
  <label>Nombre<input name="n" maxlength="60" required value="${z5q(v.n)}" placeholder="ej: Rayo de sombras"></label>
  <div class="kgF3"><label>Nivel${z5sel('l',LV.map((t,i)=>[i,i?t:'Truco']),+v.l||0)}</label><label>Escuela${z5sel('sc',Z5.sch.map(s=>[s[0],s[0]]),v.sc||'Evocación')}</label></div>
  <div class="kgF3">${z5chk('ri','Ritual',v.ri)}${z5chk('co','Concentración',v.co)}</div>
  <fieldset class="z5S"><legend>⏱️ Tiempo de lanzamiento</legend><div class="kgF3"><label>Tiempo${z5sel('tt',Z5.tt,v.tt)}</label><label class="z5tx">¿Cuánto?<input name="tx" maxlength="40" value="${z5q(v.tx)}" placeholder="ej: 2 acciones"></label></div>
    <label class="z5trg">Reacción: cuándo se usa<input name="trg" maxlength="120" value="${z5q(v.trg)}" placeholder="ej: te pega un ataque"></label></fieldset>
  <fieldset class="z5S"><legend>🎯 Alcance y área</legend><div class="kgF3"><label>Alcance${z5sel('rk',Z5.rk,v.rk)}</label><label class="z5rv">Distancia<input name="rv" type="number" min="0" max="99999" value="${z5q(v.rv)}"></label></div>
    <div class="kgF3"><label>Área${z5sel('ash',Z5.ash,v.ash)}</label><label class="z5as">Tamaño (pies)<input name="asz" type="number" min="0" max="9999" value="${z5q(v.asz)}" placeholder="ej: 20"></label><label>Objetivos <small>(opcional)</small><input name="tg" maxlength="80" value="${z5q(v.tg)}" placeholder="ej: hasta 3 criaturas"></label></div></fieldset>
  <fieldset class="z5S"><legend>🧩 Componentes</legend><div class="kgF3">${z5chk('cV','Verbal (V)',v.cV)}${z5chk('cS','Somático (S)',v.cS)}${z5chk('cM','Material (M)',v.cM)}</div>
    <div class="z5M"><label>Material<input name="mat" maxlength="160" value="${z5q(v.mat)}" placeholder="ej: una pizca de azufre"></label><div class="kgF3"><label>Vale (po)<input name="mcost" type="number" min="0" step="0.01" value="${z5q(v.mcost)}"></label>${z5chk('mcons','Se consume',v.mcons)}</div></div></fieldset>
  <fieldset class="z5S"><legend>⌛ Duración</legend><div class="kgF3"><label>Duración${z5sel('dk',Z5.dk,v.dk)}</label><label class="z5dv">¿Cuánto?<input name="dv" maxlength="40" value="${z5q(v.dv)}"></label></div></fieldset>
  <fieldset class="z5S"><legend>🎲 Cómo se resuelve</legend><div class="kgF3"><label>Resolución${z5sel('how',Z5.how,v.how)}</label><label class="z5at2">Tipo de ataque${z5sel('atk',[['dist','A distancia'],['cc','Cuerpo a cuerpo']],v.atk)}</label><label class="z5sv">Salvación de${z5sel('sv',Z5.ab.map(a=>[a[0],a[0]]),z5abEs(v.sv)||'Destreza')}</label></div>
    <div class="z5sv">${z5chk('half','Si la supera: mitad del daño',v.half)}<label>Otro efecto si la supera <small>(opcional)</small><input name="eff" maxlength="120" value="${z5q(v.eff)}" placeholder="ej: no queda asustado"></label></div>
    <div class="z5dm">${dm.map((d,i)=>`<div class="kgF3"><label>Daño ${i+1}<input name="dm${i}" maxlength="30" value="${z5q(d[0])}" placeholder="${i?'(opcional)':'ej: 8d6'}"></label><label>Tipo${z5sel('dt'+i,[['','—'],...Z5.dt.filter(x=>x[1]!=='healing').map(x=>[x[0],x[0]])],z5dtEs(d[1]))}</label></div>`).join('')}</div>
    <label class="z5hd">Curación<input name="hd" maxlength="30" value="${z5q(v.hd)}" placeholder="ej: 1d8+MOD"></label>
    <div class="kgF3"><label>Sube de poder${z5sel('up',[['','No'],['slot','Con espacio de conjuro más alto'],['cantrip','Truco: con tu nivel (5, 11, 17)']],v.up)}</label><label class="z5up">Suma por cada nivel<input name="upd" maxlength="20" value="${z5q(v.upd)}" placeholder="ej: 1d6"></label></div>
    <div class="z5P"><small style="width:100%;opacity:.8">Estados que puede causar:</small>${Z5.cond.map(([c])=>z5chk('c_'+norm(c),c,v.cond.includes(c))).join('')}</div></fieldset>
  <label>Clases que lo pueden aprender</label><div class="z5P">${Z5.cls.map(([c])=>z5chk('k_'+norm(c),c,String(v.cl||'').split(/\s*,\s*/).map(norm).includes(norm(c)))).join('')}</div>
  <label>Descripción<textarea name="desc" rows="5" maxlength="4000" placeholder="Qué hace el hechizo">${z5q(v.desc)}</textarea></label>
  <label>A niveles superiores <small>(opcional)</small><textarea name="hl" rows="2" maxlength="800">${z5q(v.hl)}</textarea></label>
  <div class="kgEd"><button type="submit" class="go">${opts&&opts.saveLbl||'💾 Guardar'}</button><button type="button" class="ghost" data-z5x="json">📤 Exportar JSON</button><button type="button" class="ghost" data-z5x="back">Volver</button></div></form>`}
function z5SpBind(f){const up=()=>{const sh=(s,on)=>f.querySelectorAll(s).forEach(e=>e.style.display=on?'':'none');sh('.z5tx',f.tt.value==='otro');sh('.z5trg',f.tt.value==='reac');sh('.z5rv',f.rk.value==='pies'||f.rk.value==='millas');sh('.z5as',!!f.ash.value);
    sh('.z5M',f.cM.checked);sh('.z5dv',f.dk.value!=='inst'&&f.dk.value!=='disip'&&f.dk.value!=='disipd'&&f.dk.value!=='esp');const h=f.how.value;sh('.z5at2',h==='at');sh('.z5sv',h==='sv');sh('.z5hd',h==='heal');sh('.z5dm',h!=='heal');sh('.z5up',!!f.up.value)};
  ['tt','rk','ash','cM','dk','how','up'].forEach(n=>{if(f[n])f[n].onchange=up});up()}
function z5SpRead(f){const g=n=>f[n]?String(f[n].value||'').trim():'';const n=g('n').slice(0,60);if(!n)return null;
  const o={v:2,n,l:+g('l')||0,sc:g('sc'),ri:f.ri.checked?1:0,co:f.co.checked?1:0,tt:g('tt'),tx:g('tx'),trg:g('trg'),rk:g('rk'),rv:+g('rv')||0,ash:g('ash'),asz:+g('asz')||'',tg:g('tg'),cV:f.cV.checked?1:0,cS:f.cS.checked?1:0,cM:f.cM.checked?1:0,mat:g('mat'),mcost:g('mcost'),mcons:f.mcons.checked?1:0,
    dk:g('dk'),dv:g('dv'),how:g('how'),atk:g('atk'),sv:g('how')==='sv'?g('sv'):'',half:g('how')==='sv'&&f.half.checked?1:0,eff:g('eff'),dm:[0,1,2].map(i=>[g('dm'+i).replace(/\s+/g,''),g('dt'+i)]).filter(d=>d[0]),hd:g('hd'),up:g('up'),upd:g('upd'),
    cond:Z5.cond.map(c=>c[0]).filter(c=>f['c_'+norm(c)]&&f['c_'+norm(c)].checked),cl:Z5.cls.map(c=>c[0]).filter(c=>f['k_'+norm(c)]&&f['k_'+norm(c)].checked).join(', '),desc:g('desc').slice(0,4000),hl:g('hl').slice(0,800)};
  for(const d of o.dm)if(!z5dice(d[0]))throw new Error('Los dados van así: 2d6, 3d8+2, 1d10+1d6');if(o.hd&&!z5dice(o.hd.replace(/\+?MOD/i,'')))throw new Error('La curación va así: 1d8+MOD o 2d4+2');
  return z5SpDer(o)}
/* textos que usan la hoja y el grimorio */
function z5SpDer(o){o.t=z5SpT(o);o.r=z5SpR(o);o.d=z5SpD(o);o.c=z5SpC(o);const d0=(o.dm||[])[0];o.dmg=o.how==='heal'?String(o.hd||'').replace(/\+?MOD/i,''):d0?d0[0]:'';o.dt=o.how==='heal'?'':d0?d0[1]:'';return o}
function z5SpLines(o){o=z5SpFix(o);if(!o.t)z5SpDer(o);const L=[];L.push(`${+o.l?'Nivel '+o.l:'Truco'} · ${o.sc||''}${o.ri?' (ritual)':''}`);
  L.push(`⏱️ ${o.t} · 🎯 ${o.r} · 🧩 ${o.c||'—'} · ⌛ ${o.co?'Concentración, hasta ':''}${o.d}`);if(o.tg)L.push('Objetivos: '+o.tg);
  if(o.how==='at')L.push(`Ataque de conjuro ${o.atk==='cc'?'cuerpo a cuerpo':'a distancia'}.`);if(o.how==='sv')L.push(`Salvación de ${o.sv}${o.half?': mitad del daño si la supera':''}${o.eff?'; si la supera: '+o.eff:''}.`);
  const D=(o.dm||[]).filter(d=>d[0]).map(d=>d[0]+(d[1]?' '+d[1]:''));if(o.how!=='heal'&&D.length)L.push('💥 Daño: '+D.join(' + '));if(o.how==='heal'&&o.hd)L.push('💚 Cura '+o.hd.replace(/MOD/i,'tu modificador'));
  if(o.up&&o.upd)L.push(o.up==='cantrip'?`Sube con tu nivel: +${o.upd} a los niveles 5, 11 y 17.`:`Con un espacio más alto: +${o.upd} por cada nivel por encima de ${o.l}.`);
  if(o.cond&&o.cond.length)L.push('Estados: '+o.cond.join(', '));if(o.cl)L.push('Clases: '+o.cl);return L}
function z5SpFull(o){return z5SpLines(o).join('\n')+(o.desc?'\n\n'+o.desc:'')+(o.hl?'\n\nA niveles superiores. '+o.hl:'')}
function z5SpEdit(v,opts){opts=opts||{};const b=xModal(opts.title||(v&&v.n?'✏️ '+esc(v.n):'✨ Nuevo hechizo'),z5SpForm(v||z5SpNew(),opts),{wide:true});const f=b.querySelector('form');z5SpBind(f);
  f.querySelector('[data-z5x="back"]').onclick=()=>{if(opts.back)opts.back();else xClose()};
  f.querySelector('[data-z5x="json"]').onclick=()=>{try{const o=z5SpRead(f);if(!o)return toast('Ponele un nombre');z5Export(Object.assign({k:'conj'},o))}catch(e){toast(e.message)}};
  f.onsubmit=ev=>{ev.preventDefault();let o;try{o=z5SpRead(f)}catch(e){return toast(e.message)}if(!o)return toast('Ponele un nombre');opts.onSave(o)}}

/* ---------- exportar ---------- */
function z5Export(o){const sp=o.k==='conj'||o.n&&o.l!=null&&!o.name;const out=Object.assign({mesa5e:sp?'hechizo':'objeto',version:2},o);delete out.img;if(o.img)out.img=o.img;
  zDl(String(o.name||o.n||'objeto').replace(/[^\w áéíóúñÁÉÍÓÚÑ-]/g,'').trim().slice(0,40)+'.json',JSON.stringify(out,null,1));toast('📤 Exportado: '+(o.name||o.n))}

/* ---------- importar JSON: Foundry VTT, 5etools, Open5e, API del SRD o de esta app ---------- */
function z5ImpList(j){if(Array.isArray(j))return j.flatMap(z5ImpList);if(!j||typeof j!=='object')return[];
  for(const k of['item','items','spell','spells','results','magicitem','baseitem']){if(Array.isArray(j[k])&&j[k].length&&typeof j[k][0]==='object'&&(k!=='items'||!j.system||j.type==='npc'||j.type==='character'))return j[k].flatMap(z5ImpList)}
  if(j.type==='npc'||j.type==='character')return(j.items||[]).flatMap(z5ImpList);return[j]}
function z5IsSpell(o){if(!o||typeof o!=='object')return false;if(o.mesa5e)return o.mesa5e==='hechizo'||o.k==='conj';if(o.type==='spell')return true;const s=o.system||o.data;if(s&&s.school!=null&&s.level!=null)return true;
  if(o.school!=null&&(o.level!=null||o.spell_level!=null||o.level_int!=null)&&(o.casting_time!=null||o.time!=null||o.components!=null))return true;return false}
function z5Imp(txt){let j;try{j=JSON.parse(txt)}catch(e){throw new Error('Ese texto no es un JSON válido')}const L=z5ImpList(j);const it=[],sp=[];let bad=0;
  L.forEach(o=>{try{if(z5IsSpell(o)){const s=z5ImpSp(o);if(s)sp.push(s);else bad++}else{const i=z5ImpIt(o);if(i)it.push(i);else bad++}}catch(e){bad++}});return{it,sp,bad}}
function z5ImpSp(o){if(o.mesa5e){const v=z5SpFix(o);delete v.mesa5e;delete v.version;delete v.k;return z5SpDer(v)}
  const v=z5SpNew();v.n=String(o.name||'Hechizo').slice(0,60);const s=o.system||o.data;
  if(s){/* Foundry */v.l=+s.level||0;v.sc=z5schEs(s.school);const P=Array.isArray(s.properties)?s.properties:s.properties&&typeof s.properties==='object'?Object.keys(s.properties).filter(k=>s.properties[k]):[];const C=s.components||{};
    v.cV=(P.includes('vocal')||C.vocal)?1:0;v.cS=(P.includes('somatic')||C.somatic)?1:0;v.cM=(P.includes('material')||C.material)?1:0;v.co=(P.includes('concentration')||C.concentration)?1:0;v.ri=(P.includes('ritual')||C.ritual)?1:0;
    const M=s.materials||{};v.mat=M.value||'';v.mcost=M.cost||'';v.mcons=M.consumed?1:0;
    const A=s.activation||{};const at={action:'acc',bonus:'adic',reaction:'reac'}[A.type];if(at&&(+A.value||+A.cost||1)===1)v.tt=at;else if(A.type==='minute'){v.tt=(+A.value||+A.cost)===10?'m10':(+A.value||+A.cost||1)===1?'min':'otro';v.tx=(A.value||A.cost)+' minutos'}else if(A.type==='hour'){const n=+A.value||+A.cost||1;v.tt={1:'h1',8:'h8',12:'h12',24:'h24'}[n]||'otro';v.tx=n+' horas'}else if(A.type){v.tt='otro';v.tx=z5en((A.value||A.cost||'')+' '+A.type)}
    if(A.condition)v.trg=z5txt(A.condition).replace(/^which you take when\s*/i,'');
    const R=s.range||{};const ru=R.units;if(ru==='self')v.rk='pers';else if(ru==='touch')v.rk='toque';else if(ru==='ft'){v.rk='pies';v.rv=+R.value||0}else if(ru==='mi'){v.rk='millas';v.rv=+R.value||1}else if(ru==='any')v.rk='ilim';else if(ru)v.rk='esp';
    const tg=s.target||{};const tp=tg.template||tg;const shm={cone:'cono',cube:'cubo',cylinder:'cilindro',line:'línea',radius:'radio',sphere:'esfera',square:'cubo',wall:'muro'};if(shm[tp.type]){v.ash=shm[tp.type];v.asz=+tp.size||+tp.value||''}
    if(tg.affects&&tg.affects.count)v.tg=tg.affects.count+' '+(tg.affects.type||'');else if(tg.value&&!shm[tg.type]&&tg.type)v.tg=tg.value+' '+tg.type;
    const D=s.duration||{};const du={inst:'inst',round:'asalto',turn:'asalto',minute:'min',hour:'hora',day:'dia',perm:'disip',disp:'disip',spec:'esp'}[D.units];if(du){v.dk=du;v.dv=+D.value||1}
    let how='',atk='dist',sv='',half=1;const dm=[];let hd='';
    const acts=s.activities&&typeof s.activities==='object'?Object.values(s.activities):[];
    if(acts.length){acts.forEach(a=>{if(a.type==='attack'&&!how){how='at';const t=a.attack&&a.attack.type&&a.attack.type.value;if(t==='melee')atk='cc'}if(a.type==='save'&&!how){how='sv';const ab=a.save&&a.save.ability;sv=z5abEs(Array.isArray(ab)?ab[0]:ab&&ab.size?[...ab][0]:ab);half=a.damage&&a.damage.onSave==='none'?0:1}
        if(a.type==='heal'&&!how){how='heal';const h=a.healing||{};hd=(h.number?h.number+'d'+h.denomination:'')+(h.bonus?'+'+String(h.bonus).replace(/@mod/i,'MOD'):'')||h.custom&&h.custom.formula||''}
        ((a.damage&&a.damage.parts)||[]).forEach(p=>{const f=p.custom&&p.custom.enabled&&p.custom.formula?p.custom.formula:(p.number?p.number+'d'+p.denomination:'')+(p.bonus?'+'+p.bonus:'');if(f)dm.push([String(f).replace(/@mod/gi,'MOD'),z5dtEs((p.types||[])[0])])})})}
    else{const T=s.actionType;if(T==='rsak'||T==='msak'){how='at';atk=T==='msak'?'cc':'dist'}else if(T==='save'){how='sv';sv=z5abEs(s.save&&s.save.ability)}else if(T==='heal')how='heal';
      ((s.damage&&s.damage.parts)||[]).forEach(p=>{if(Array.isArray(p)&&p[0]){if(p[1]==='healing')hd=String(p[0]).replace(/@mod/gi,'MOD');else dm.push([String(p[0]).replace(/@mod/gi,'MOD'),z5dtEs(p[1])])}})}
    v.how=how||(dm.length?'auto':'');v.atk=atk;v.sv=sv||'Destreza';v.half=half;v.hd=hd;v.dm=dm.length?dm.slice(0,3):[['','']];
    if(s.scaling&&s.scaling.mode&&s.scaling.mode!=='none'){v.up=s.scaling.mode==='cantrip'?'cantrip':'slot';v.upd=s.scaling.formula||''}
    v.desc=z5txt(s.description&&s.description.value||s.description||'');v.cl=(s.sourceClass?z5clsEs(s.sourceClass):'')}
  else if(o.time||o.entries){/* 5etools */v.l=+o.level||0;v.sc=z5schEs(o.school);const t=(o.time||[])[0]||{};const un={action:'acc',bonus:'adic',reaction:'reac'}[t.unit];if(un&&(+t.number||1)===1)v.tt=un;else if(t.unit==='minute'){v.tt=+t.number===10?'m10':+t.number===1?'min':'otro';v.tx=t.number+' minutos'}else if(t.unit==='hour'){v.tt={1:'h1',8:'h8',12:'h12',24:'h24'}[+t.number]||'otro';v.tx=t.number+' horas'}if(t.condition)v.trg=z5txt(t.condition).replace(/^which you take when\s*/i,'');
    const R=o.range||{};const di=R.distance||{};if(di.type==='self')v.rk='pers';else if(di.type==='touch')v.rk='toque';else if(di.type==='feet'){v.rk='pies';v.rv=+di.amount||0}else if(di.type==='miles'){v.rk='millas';v.rv=+di.amount||1}else if(di.type==='sight')v.rk='vista';else if(di.type==='unlimited')v.rk='ilim';else v.rk='esp';
    const shm={cone:'cono',cube:'cubo',line:'línea',radius:'radio',sphere:'esfera',hemisphere:'esfera',cylinder:'cilindro'};if(shm[R.type]){v.ash=shm[R.type];v.asz=+di.amount||'';v.rk='pers'}
    const C=o.components||{};v.cV=C.v?1:0;v.cS=C.s?1:0;v.cM=C.m?1:0;if(C.m){if(typeof C.m==='string')v.mat=C.m;else{v.mat=C.m.text||'';v.mcost=C.m.cost?C.m.cost/100:'';v.mcons=C.m.consume?1:0}}
    const D=(o.duration||[])[0]||{};if(D.type==='instant')v.dk='inst';else if(D.type==='timed'&&D.duration){v.dk={round:'asalto',minute:'min',hour:'hora',day:'dia'}[D.duration.type]||'otro';v.dv=+D.duration.amount||1;v.co=D.concentration?1:0}else if(D.type==='permanent')v.dk=(D.ends||[]).includes('trigger')?'disipd':'disip';else v.dk='esp';
    v.ri=o.meta&&o.meta.ritual?1:0;if(o.spellAttack&&o.spellAttack.length){v.how='at';v.atk=o.spellAttack[0]==='M'?'cc':'dist'}else if(o.savingThrow&&o.savingThrow.length){v.how='sv';v.sv=z5abEs(o.savingThrow[0])}
    const dt=(o.damageInflict||[]).map(z5dtEs);v.desc=z5txt(o.entries);v.hl=z5txt((o.entriesHigherLevel||[]).map(e=>e.entries||e));
    const m=v.desc.match(/(\d+d\d+(?:\s*[+-]\s*\d+)?)\s+([a-z]+)\s+damage/i);if(m)v.dm=[[m[1].replace(/\s+/g,''),z5dtEs(m[2])]];else if(dt.length)v.dm=[['',dt[0]]];
    if(o.scalingLevelDice){v.up='cantrip';const sc=Array.isArray(o.scalingLevelDice)?o.scalingLevelDice[0]:o.scalingLevelDice;const e=sc&&sc.scaling?Object.values(sc.scaling):[];if(e[0]){v.dm[0][0]=v.dm[0][0]||e[0];v.upd=e[0]}}
    v.cond=(o.conditionInflict||[]).map(z5condEs);const cl=o.classes&&o.classes.fromClassList;if(cl)v.cl=cl.map(c=>z5clsEs(c.name)).join(', ')}
  else{/* Open5e / API del SRD */v.l=o.level_int!=null?+o.level_int:o.spell_level!=null?+o.spell_level:typeof o.level==='number'?o.level:(/cantrip/i.test(o.level||'')?0:parseInt(o.level)||0);v.sc=z5schEs(o.school&&o.school.name||o.school);
    const sp=Object.assign({},v,{t:z5en(o.casting_time),r:z5en(o.range),d:z5en(o.duration),c:Array.isArray(o.components)?o.components.join(' '):String(o.components||'')});const fx=z5SpFix({t:sp.t,r:sp.r,d:sp.d,c:sp.c});['tt','tx','trg','rk','rv','ash','asz','dk','dv','cV','cS','cM'].forEach(k=>v[k]=fx[k]);
    v.mat=String(o.material||'').replace(/^A |^An /,m=>m);v.ri=o.ritual===true||o.ritual==='yes'||o.can_be_cast_as_ritual?1:0;v.co=o.concentration===true||o.concentration==='yes'||o.requires_concentration?1:0;
    if(o.area_of_effect){const shm={cone:'cono',cube:'cubo',line:'línea',sphere:'esfera',cylinder:'cilindro'};v.ash=shm[o.area_of_effect.type]||'';v.asz=+o.area_of_effect.size||''}
    if(o.attack_type){v.how='at';v.atk=/melee/i.test(o.attack_type)?'cc':'dist'}else if(o.dc&&o.dc.dc_type){v.how='sv';v.sv=z5abEs(o.dc.dc_type.name||o.dc.dc_type.index);v.half=/half/i.test(o.dc.dc_success||'')?1:0}else if(o.heal_at_slot_level)v.how='heal';
    const dmg=o.damage||{};const dsl=dmg.damage_at_slot_level||dmg.damage_at_character_level||{};const first=Object.values(dsl)[0];if(first)v.dm=[[String(first).replace(/\s+/g,'').replace(/\+MOD/i,''),z5dtEs(dmg.damage_type&&dmg.damage_type.name)]];if(dmg.damage_at_character_level){v.up='cantrip'}else if(Object.keys(dsl).length>1)v.up='slot';
    if(o.heal_at_slot_level){v.hd=String(Object.values(o.heal_at_slot_level)[0]||'').replace(/\s+/g,'')}
    v.desc=z5txt(o.desc);v.hl=z5txt(o.higher_level);const cl=o.classes?o.classes.map(c=>c.name||c):o.dnd_class?String(o.dnd_class).split(/\s*,\s*/):[];v.cl=cl.map(z5clsEs).join(', ')}
  if(!v.how&&v.dm.some(d=>d[0]))v.how='auto';v.dm=v.dm.filter(d=>z5dice(d[0]));if(!v.dm.length)v.dm=[['','']];if(v.hd&&!z5dice(String(v.hd).replace(/\+?MOD/i,'')))v.hd='';v.desc=String(v.desc||'').slice(0,4000);v.hl=String(v.hl||'').slice(0,800);return z5SpDer(v)}
function z5ImpIt(o){if(o.mesa5e){const v=z5ItFix(o);delete v.mesa5e;delete v.version;v.id='hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);return v}
  const v=z5ItNew();v.name=String(o.name||'Objeto').slice(0,60);const s=o.system||o.data;const wpm={fin:'sut',lgt:'lig',thr:'arr',two:'dos',ver:'ver',rch:'alc',hvy:'pes',lod:'car',amm:'mun',spc:'esp',sil:'pla',ada:'ada',mgc:'mag',foc:'foc',ret:'ret'};
  if(s){/* Foundry */const ty=o.type;const tv=s.type&&s.type.value||s.weaponType||s.armor&&s.armor.type||s.consumableType||'';
    if(ty==='weapon'){v.ty='arma';v.wc=/martial/.test(tv)?'marcial':/simple/.test(tv)?'sencilla':tv==='natural'?'natural':tv==='improv'?'improvisada':tv==='siege'?'asedio':'sencilla';v.wr=/R$/.test(tv)?'dist':'cc'}
    else if(ty==='equipment'){v.ty=tv==='shield'?'escudo':/light|medium|heavy/.test(tv)?'armadura':tv==='ring'?'anillo':tv==='rod'?'vara':tv==='wand'?'varita':'maravilloso';if(v.ty==='armadura')v.acat={light:'ligera',medium:'media',heavy:'pesada'}[tv]}
    else if(ty==='consumable'){v.ty=tv==='potion'?'pocion':tv==='scroll'?'pergamino':tv==='ammo'?'municion':tv==='wand'?'varita':tv==='rod'?'vara':'equipo';v.cons=1}
    else if(ty==='tool')v.ty='herramienta';else if(ty==='container'||ty==='backpack'||ty==='loot')v.ty='equipo';
    v.rar=z5rarEs(s.rarity);const atn=s.attunement;v.at=atn==='required'||atn===1||atn===true?1:0;v.wt=+(s.weight&&s.weight.value!=null?s.weight.value:s.weight)||'';v.cost=z5gp(s.price)||'';
    const P=Array.isArray(s.properties)?s.properties:s.properties&&typeof s.properties==='object'?Object.keys(s.properties).filter(k=>s.properties[k]):[];v.props=P.map(p=>wpm[p]).filter(Boolean);if(P.includes('stealthDisadvantage')||s.stealth)v.sig=1;
    const D=s.damage||{};if(D.base&&(D.base.number||D.base.denomination)){v.dmg=(D.base.number||1)+'d'+D.base.denomination+(D.base.bonus&&!/@mod/i.test(D.base.bonus)?'+'+D.base.bonus:'');v.dt=z5dtEs((D.base.types||[])[0])||v.dt;if(D.versatile&&D.versatile.denomination)v.ver=(D.versatile.number||1)+'d'+D.versatile.denomination}
    else if(Array.isArray(D.parts)&&D.parts[0]){v.dmg=String(D.parts[0][0]||'').replace(/\s*\+\s*@mod/i,'').replace(/\s+/g,'');v.dt=z5dtEs(D.parts[0][1])||v.dt;if(D.parts[1])v.extra=String(D.parts[1][0]).replace(/\s+/g,'')+' '+z5dtEs(D.parts[1][1]);if(D.versatile)v.ver=String(D.versatile).replace(/\s*\+\s*@mod/i,'').replace(/\s+/g,'')}
    const R=s.range||{};if(R.value)v.rn=+R.value;if(R.long)v.rl=+R.long;if(R.reach&&!R.value)v.rn='';v.magic=+s.magicalBonus||+(s.armor&&s.armor.magicalBonus)||0;
    if(s.armor&&s.armor.value){v.ac=+s.armor.value;v.dexMax=s.armor.dex==null||s.armor.dex===''?(v.acat==='pesada'?'0':''):String(s.armor.dex)}if(s.strength)v.fue=+s.strength;
    const U=s.uses||{};if(+U.max||U.max&&String(U.max).trim()){v.ch=String(U.max);const r=Array.isArray(U.recovery)?U.recovery[0]:null;const per=r?r.period:U.per;v.rec={dawn:'dawn',dusk:'dusk',sr:'sr',lr:'lr',day:'day',turnStart:'turn',recharge:'d6'}[per]||'';v.recF=r?(r.type==='recoverAll'?'todas':r.formula||''):(U.recovery||'')}
    if(v.ty==='arma')v.stat=v.props.includes('sut')?'auto':v.wr==='dist'?'dex':'auto';v.txt=z5txt(s.description&&s.description.value||s.description||'').slice(0,4000);if(typeof o.img==='string'&&/^data:image\//.test(o.img))v.img=o.img}
  else if(o.entries||o.reqAttune!=null||o.dmg1||o.bonusWeapon){/* 5etools */const ty=String(o.type||'').split('|')[0];
    v.ty=({M:'arma',R:'arma',A:'municion',AF:'municion',LA:'armadura',MA:'armadura',HA:'armadura',S:'escudo',P:'pocion',SC:'pergamino',WD:'varita',RD:'vara',RG:'anillo',G:'equipo',AT:'herramienta',T:'herramienta',INS:'herramienta',SCF:'maravilloso'}[ty])||(o.weapon?'arma':'maravilloso');if(o.wondrous&&!/^(M|R|A|LA|MA|HA|S|RG|WD|RD|P|SC)$/.test(ty))v.ty='maravilloso';
    if(v.ty==='armadura')v.acat={LA:'ligera',MA:'media',HA:'pesada'}[ty];v.rar=z5rarEs(o.rarity);v.at=o.reqAttune?1:0;if(typeof o.reqAttune==='string')v.atr=z5atr(o.reqAttune);v.wt=o.weight||'';v.cost=o.value?o.value/100:'';
    if(o.dmg1){v.dmg=o.dmg1;v.dt=z5dtEs(o.dmgType)||v.dt;v.ver=o.dmg2||''}if(o.weaponCategory)v.wc=o.weaponCategory==='martial'?'marcial':'sencilla';if(ty==='R')v.wr='dist';
    if(o.range){const p=String(o.range).split('/');v.rn=+p[0]||'';v.rl=+p[1]||''}const pm={F:'sut',L:'lig',T:'arr','2H':'dos',V:'ver',R:'alc',H:'pes',LD:'car',RLD:'car',A:'mun',S:'esp'};v.props=(o.property||[]).map(p=>pm[String(p).split('|')[0]]).filter(Boolean);
    v.magic=parseInt(o.bonusWeapon||o.bonusAc||0)||0;if(o.ac)v.ac=+o.ac;if(o.strength)v.fue=+o.strength;if(o.stealth)v.sig=1;if(v.acat==='media')v.dexMax='2';if(v.acat==='pesada')v.dexMax='0';
    if(o.charges)v.ch=String(o.charges);if(o.recharge)v.rec={dawn:'dawn',dusk:'dusk',midnight:'day',restShort:'sr',restLong:'lr'}[o.recharge]||'';if(o.rechargeAmount)v.recF=z5txt(String(o.rechargeAmount));
    if(o.bonusSavingThrow)v.svB=parseInt(o.bonusSavingThrow)||0;if(o.bonusAc&&v.ty!=='armadura'&&v.ty!=='escudo')v.acB=parseInt(o.bonusAc)||0;if(o.resist)v.res=(o.resist||[]).map(z5dtEs).join(', ');if(o.immune)v.inm=(o.immune||[]).map(z5dtEs).join(', ');v.txt=z5txt(o.entries).slice(0,4000);if(v.ty==='pocion'||v.ty==='pergamino')v.cons=1}
  else{/* Open5e / API del SRD */const cat=String(o.equipment_category&&o.equipment_category.name||o.type||o.category||'').toLowerCase();
    v.ty=/weapon/.test(cat)||o.weapon_category?'arma':/armor/.test(cat)||o.armor_category?(/shield/i.test(o.armor_category||'')?'escudo':'armadura'):/ring/.test(cat)?'anillo':/wand/.test(cat)?'varita':/staff/.test(cat)?'baston':/rod/.test(cat)?'vara':/potion/.test(cat)?'pocion':/scroll/.test(cat)?'pergamino':/ammunition/.test(cat)?'municion':/tool/.test(cat)?'herramienta':/gear/.test(cat)?'equipo':'maravilloso';
    v.rar=z5rarEs(o.rarity&&o.rarity.name||o.rarity);const d0=Array.isArray(o.desc)?o.desc:[o.desc||''];v.at=/requires attunement/i.test(d0[0]||'')||o.requires_attunement?1:0;
    if(o.weapon_category)v.wc=/martial/i.test(o.weapon_category)?'marcial':'sencilla';if(/ranged/i.test(o.weapon_range||o.category_range||''))v.wr='dist';
    if(o.damage){v.dmg=o.damage.damage_dice||v.dmg;v.dt=z5dtEs(o.damage.damage_type&&o.damage.damage_type.name)||v.dt}if(o.two_handed_damage)v.ver=o.two_handed_damage.damage_dice;if(o.range){v.rn=+o.range.normal||'';v.rl=+o.range.long||''}
    const pm={finesse:'sut',light:'lig',thrown:'arr','two-handed':'dos',versatile:'ver',reach:'alc',heavy:'pes',loading:'car',ammunition:'mun',special:'esp',monk:''};v.props=(o.properties||[]).map(p=>pm[String(p.index||p.name||p).toLowerCase()]).filter(Boolean);
    if(o.armor_class){v.ac=+o.armor_class.base||'';v.dexMax=o.armor_class.dex_bonus===false?'0':o.armor_class.max_bonus!=null?String(o.armor_class.max_bonus):''}if(o.armor_category){const a=String(o.armor_category).toLowerCase();v.acat=/light/.test(a)?'ligera':/medium/.test(a)?'media':/heavy/.test(a)?'pesada':'escudo'}
    if(o.str_minimum)v.fue=+o.str_minimum;if(o.stealth_disadvantage)v.sig=1;if(o.weight)v.wt=+o.weight;if(o.cost)v.cost=z5gp(o.cost);v.txt=z5txt(d0.slice(/requires attunement|^(wondrous|weapon|armor|ring|potion|wand|staff|rod|scroll)/i.test(d0[0]||'')?1:0)).slice(0,4000);
    if(v.ty==='pocion'||v.ty==='pergamino')v.cons=1}
  v.id='hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);v.upd=Date.now();v.k=v.ty==='arma'?'arma':'obj';if(v.ty==='arma'&&!z5dice(v.dmg))v.dmg='1d6';return v}
function z5ImpDlg(onOk,what){const b=xModal('📥 Importar '+(what||'objetos y hechizos'),`<p style="font-size:.9em;margin:0 0 6px">Sirve el <b>.json</b> que exporta <b>Foundry VTT</b> (clic derecho → <i>Export Data</i>), uno de <b>5etools</b>, de <b>Open5e</b>, de la <b>API del SRD</b> o uno exportado desde esta app. Puede traer varios juntos.</p>
  <div class="xbtns"><label class="btnlike go" style="cursor:pointer">📂 Elegir archivo JSON<input type="file" accept=".json,application/json" hidden data-z5f></label></div><textarea id="z5T" rows="6" style="width:100%;font:12px monospace" placeholder="…o pegá el JSON acá"></textarea><div class="cab"><button type="button" class="go" data-z5p>Usar lo pegado</button></div>`,{});
  const go=txt=>{let r;try{r=z5Imp(txt)}catch(e){return toast(e.message)}if(!r.it.length&&!r.sp.length)return toast('No encontré objetos ni hechizos en ese JSON');onOk(r)};
  b.querySelector('[data-z5f]').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(f)go(await f.text())};
  b.querySelector('[data-z5p]').onclick=()=>{const t=(b.querySelector('#z5T').value||'').trim();if(!t)return toast('Pegá el JSON primero');go(t)}}

/* ---------- objetos y hechizos caseros del máster (también en la nube de tu cuenta) ---------- */
const ZHB={db:null,sent:new Map(),ready:false};
function zHbPush(){if(!MESA.db||!MESA.uid||!ZHB.ready)return;const L=jHbList();const now=new Map();
  L.forEach(h=>{if(!h.id)h.id='hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const j=JSON.stringify(h);now.set(h.id,j);if(ZHB.sent.get(h.id)!==j){ZHB.sent.set(h.id,j);MESA.db.doc(`data/users/${MESA.uid}/hb/${h.id}`).set({json:j,at:+h.upd||Date.now()}).catch(()=>{})}});
  [...ZHB.sent.keys()].forEach(id=>{if(!now.has(id)){ZHB.sent.delete(id);MESA.db.doc(`data/users/${MESA.uid}/hb/${id}`).set({gone:1,at:Date.now()}).catch(()=>{})}})}
{const _hs=jHbSave;jHbSave=function(){const r=_hs.apply(this,arguments);try{zHbPush()}catch(e){}return r}}
function zHbSub(){if(!MESA.db||!MESA.uid||ZHB.db===MESA.db)return;ZHB.db=MESA.db;try{if(ZHB.un)ZHB.un()}catch(e){}
  try{ZHB.un=MESA.db.collection(`data/users/${MESA.uid}/hb`).onSnapshot(s=>{const L=jHbList();let ch=false;
    s.docs.forEach(d=>{const v=d.data()||{};const id=d.id;const i=L.findIndex(h=>h.id===id);
      if(v.gone){ZHB.sent.delete(id);if(i>=0&&(+L[i].upd||0)<=(+v.at||0)){L.splice(i,1);ch=true}return}let h=null;try{h=JSON.parse(v.json)}catch(e){}if(!h)return;ZHB.sent.set(id,v.json);
      if(i<0){L.push(h);ch=true}else if((+L[i].upd||0)<(+h.upd||0)){L[i]=h;ch=true}});
    if(!ZHB.ready){ZHB.ready=true;setTimeout(zHbPush,50)}if(ch){L.sort((a,b)=>(+b.upd||0)-(+a.upd||0));try{localStorage.setItem('hojaHB',JSON.stringify(L))}catch(e){}}},()=>{})}catch(e){}}
setInterval(()=>{try{zHbSub()}catch(e){}},3000);
/* lo que le das a un jugador lleva todos los datos escritos */
{const _ha=jHbApply;jHbApply=function(H){try{if(H&&H.it&&H.it.v===2){const h=H.it;const c=H.to===MESA.uid?xMyChar(H.to,H.cid):null;
    const it=Object.assign({},h);if(h.k==='conj')it.txt=z5SpFull(h);else it.txt=z5ItFull(h);
    if(h.k==='arma'){let st=h.stat;if(!st||st==='auto'){const a=c&&c.attrs||{};st=h.wr==='dist'?'dex':h.props&&h.props.includes('sut')&&(+a.dex||10)>(+a.str||10)?'dex':'str'}it.stat=st;
      it.extra=[h.extra,+h.db?String(h.db):''].filter(Boolean).join(' + ');it.magic=(+h.magic||0)}
    return _ha.call(this,Object.assign({},H,{it}))}}catch(e){}return _ha.apply(this,arguments)}}
function zHbOpen(tab){if(!jBoss())return toast('Solo el máster o el dueño crean cosas caseras');const L=jHbList();ZHS.tab=tab||ZHS.tab||'mine';
  const b=xModal('🧪 Objetos y hechizos',`<div class="kgV z5Tabs">${[['mine','🧪 Mis creaciones'],['find','🔎 Buscar por nombre']].map(([k,t])=>`<button type="button" data-z5t="${k}" class="${ZHS.tab===k?'on':''}">${t}</button>`).join('')}</div><div class="z5Body"></div>`,{wide:true});
  b.querySelectorAll('[data-z5t]').forEach(x=>x.onclick=()=>zHbOpen(x.dataset.z5t));const box=b.querySelector('.z5Body');
  if(ZHS.tab==='find')return zFind(box);
  const q=norm(ZHS.q||'');const F=L.map((h,i)=>({h,i})).filter(({h})=>(ZHS.f==='all'||!ZHS.f||(ZHS.f==='conj')===(h.k==='conj'))&&(!q||norm(h.name||h.n||'').includes(q)));
  box.innerHTML=`<p class="muted" style="margin:0 0 6px;font-size:.88em">Lo que creás queda guardado en tu cuenta (también en la compu y en el celu). Con 🎁 se lo das a un jugador y le aparece en su hoja.</p>
    <div class="xbtns"><button type="button" class="go" data-z5n="obj">➕ Crear arma u objeto</button><button type="button" class="go" data-z5n="conj">✨ Crear hechizo</button><button type="button" class="ghost" data-z5n="imp">📥 Importar JSON</button></div>
    <input class="z5Q" placeholder="Filtrar mis creaciones por nombre…" value="${z5q(ZHS.q||'')}"><div class="kgV z5Fl">${[['all','Todo'],['obj','⚔️ Objetos'],['conj','✨ Hechizos']].map(([k,t])=>`<button type="button" data-z5f="${k}" class="${(ZHS.f||'all')===k?'on':''}">${t}</button>`).join('')}</div>
    <div class="hbList">${F.length?F.map(({h,i})=>`<div class="hbIt"><b>${h.k==='conj'?'✨':h.k==='arma'?'⚔️':'💎'} ${esc(h.name)}</b><small>${esc(h.v===2?(h.k==='conj'?z5SpLines(h).slice(0,3).join(' · '):z5ItLines(h).slice(0,2).join(' · ')):jHbDesc(h))}</small>
      <div class="hbB"><button type="button" class="go" data-hbg="${i}">🎁 Dar</button><button type="button" class="ghost" data-hbe="${i}">✏️</button><button type="button" class="ghost" data-hbc="${i}" title="Duplicar">📋</button><button type="button" class="ghost" data-hbx="${i}" title="Exportar JSON">📤</button><button type="button" class="ghost" data-hbd="${i}">🗑️</button></div></div>`).join(''):`<p class="muted">${L.length?'No hay nada con ese nombre.':'Todavía no creaste nada.'}</p>`}</div>`;
  const qi=box.querySelector('.z5Q');qi.oninput=()=>{ZHS.q=qi.value;const p=qi.selectionStart;zHbOpen('mine');const n=document.querySelector('#xModal .z5Q');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}};
  box.querySelectorAll('[data-z5f]').forEach(x=>x.onclick=()=>{ZHS.f=x.dataset.z5f;zHbOpen('mine')});
  box.querySelector('[data-z5n="obj"]').onclick=()=>zHbEditIt(-1);box.querySelector('[data-z5n="conj"]').onclick=()=>zHbEditSp(-1);
  box.querySelector('[data-z5n="imp"]').onclick=()=>z5ImpDlg(r=>zHbImport(r));
  box.querySelectorAll('[data-hbe]').forEach(x=>x.onclick=()=>{const i=+x.dataset.hbe;if(L[i].k==='conj')zHbEditSp(i);else zHbEditIt(i)});
  box.querySelectorAll('[data-hbc]').forEach(x=>x.onclick=()=>{const h=Object.assign({},L[+x.dataset.hbc]);h.id='hb'+Date.now().toString(36);h.name=(h.name||'')+' (copia)';if(h.n)h.n=h.name;h.upd=Date.now();L.unshift(h);jHbSave();toast('📋 Duplicado');zHbOpen('mine')});
  box.querySelectorAll('[data-hbx]').forEach(x=>x.onclick=()=>{const h=L[+x.dataset.hbx];z5Export(h.k==='conj'?Object.assign({},z5SpFix(Object.assign({n:h.name},h)),{k:'conj',name:h.name}):z5ItFix(h))});
  box.querySelectorAll('[data-hbg]').forEach(x=>x.onclick=()=>{xClose();jHbGive(+x.dataset.hbg)});
  box.querySelectorAll('[data-hbd]').forEach(x=>x.onclick=()=>{const i=+x.dataset.hbd;if(!confirm('¿Borrar '+L[i].name+'? A quien ya se lo diste le queda.'))return;L.splice(i,1);jHbSave();zHbOpen('mine')})}
const ZHS={tab:'mine',q:'',f:'all',fq:'',fk:'all',open:''};
function zHbPut(i,o){const L=jHbList();if(i>=0)L[i]=o;else L.unshift(o);jHbSave();toast('💾 Guardado: '+(o.name||o.n));ZHS.tab='mine';zHbOpen('mine')}
function zHbEditIt(i,pre){const L=jHbList();const h=i>=0?L[i]:pre||null;z5ItEdit(h,o=>zHbPut(i,o),()=>zHbOpen())}
function zHbEditSp(i,pre){const L=jHbList();const h=i>=0?L[i]:pre||null;const v=h?Object.assign({},h,{n:h.n||h.name,desc:h.v===2?h.desc:(h.desc||h.txt||'')}):null;
  z5SpEdit(v,{title:h&&i>=0?'✏️ '+esc(h.name):'✨ Nuevo hechizo casero',back:()=>zHbOpen(),onSave:o=>{const s=Object.assign({},o,{id:h&&i>=0&&h.id||'hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),k:'conj',name:o.n,upd:Date.now(),txt:z5SpFull(o)});zHbPut(i,s)}})}
function zHbImport(r){const L=jHbList();if(r.it.length+r.sp.length===1){if(r.it[0])return zHbEditIt(-1,r.it[0]);return zHbEditSp(-1,r.sp[0])}
  r.it.forEach(o=>L.unshift(o));r.sp.forEach(o=>L.unshift(Object.assign({},o,{id:'hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),k:'conj',name:o.n,upd:Date.now(),txt:z5SpFull(o)})));jHbSave();
  toast(`📥 Importados: ${r.it.length?r.it.length+' objeto'+(r.it.length>1?'s':''):''}${r.it.length&&r.sp.length?' y ':''}${r.sp.length?r.sp.length+' hechizo'+(r.sp.length>1?'s':''):''}${r.bad?' ('+r.bad+' no los entendí)':''}`);zHbOpen('mine')}
jHbOpen=function(){zHbOpen()};jHbEdit=function(i){const L=jHbList();if(i>=0&&L[i]&&L[i].k==='conj')zHbEditSp(i);else zHbEditIt(i)};
{const _jd=jHbDesc;jHbDesc=function(h){try{if(h&&h.v===2)return h.k==='conj'?z5SpLines(h).join(' · '):z5ItLines(h).join(' · ')}catch(e){}return _jd.apply(this,arguments)}}

/* ---------- 🔎 buscar hechizos y objetos mágicos por nombre ---------- */
const ZMI={L:null,p:null};
function zMiLoad(){if(ZMI.L)return Promise.resolve(ZMI.L);if(ZMI.p)return ZMI.p;ZMI.p=fetch('objmag.json',{cache:'force-cache'}).then(r=>r.ok?r.json():[]).then(L=>{ZMI.L=Array.isArray(L)?L:[];return ZMI.L}).catch(()=>{ZMI.p=null;return[]});return ZMI.p}
function zMiToIt(m){const v=z5ItNew();v.name=m.n;v.rar=m.r==='Varía'?'':m.r;v.at=m.at?1:0;v.atr=m.atr?z5atr(m.atr):'';v.sub=m.sub?z5sub(m.sub):'';
  v.ty={'Arma':'arma','Armadura':'armadura','Anillo':'anillo','Poción':'pocion','Varita':'varita','Bastón':'baston','Vara':'vara','Munición':'municion','Pergamino':'pergamino'}[m.c]||'maravilloso';if(/shield/i.test(m.e))v.ty='escudo';
  if(v.ty==='pocion'||v.ty==='pergamino')v.cons=1;const t=(m.d||[]).join('\n');v.txt=t.slice(0,4000);const ch=t.match(/has (\d+) charges/i);if(ch){v.ch=ch[1];v.rec=/dawn/i.test(t)?'dawn':/dusk/i.test(t)?'dusk':'';const rf=t.match(/regains (\d+d\d+(?: ?\+ ?\d+)?)/i);if(rf)v.recF=rf[1].replace(/\s/g,'')}
  if(v.ty==='arma'){const w=Z5WB.find(x=>x[0].test(m.sub||'')||x[0].test(m.e));if(w){v.dmg=w[1];v.dt=w[2];v.wc=w[3];v.props=w[4]?w[4].split(' '):[];if(/bow/i.test(m.sub||m.e))v.wr='dist'}const ex=t.match(/extra (\d+d\d+) (\w+) damage/i);if(ex)v.extra=ex[1]+' '+z5dtEs(ex[2])}
  const mb=m.e.match(/\+(\d)/);if(/^(Weapon|Armor|Ammunition), \+1/.test(m.e))v.magic=1;else if(mb)v.magic=+mb[1];v.id='hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);v.upd=Date.now();v.k=v.ty==='arma'?'arma':'obj';return v}
function zSrdToSp(s){const v=z5SpFix({t:s.t,r:s.r,d:s.d,c:s.c});Object.assign(v,{n:s.n,l:s.l,sc:s.sc,ri:s.ri?1:0,co:s.co?1:0,mat:s.m||'',desc:(s.desc||[]).join('\n'),hl:(s.hl||[]).join(' '),cl:(s.cl||[]).join(', ')});
  if(s.at){v.how='at';v.atk=/distancia/.test(s.at)?'dist':'cc'}else if(s.sv){v.how='sv';v.sv=s.sv;v.half=/mitad/.test(s.ss||'')?1:0}else if(s.hs)v.how='heal';
  const d=s.dc?s.dc['1']:s.ds?(s.ds[s.l]||Object.values(s.ds)[0]):'';if(d&&s.how!=='heal')v.dm=[[String(d).replace(/\s+/g,''),s.dt||'']];if(s.dc){v.up='cantrip';const a=String(s.dc['1']||''),b2=String(s.dc['5']||'');const ma=a.match(/^(\d+)d(\d+)/),mb=b2.match(/^(\d+)d(\d+)/);if(ma&&mb&&ma[2]===mb[2]&&+mb[1]>+ma[1])v.upd=(+mb[1]-+ma[1])+'d'+ma[2]}else if(s.ds&&Object.keys(s.ds).length>1){v.up='slot';const a=String(s.ds[s.l]||''),b2=String(s.ds[s.l+1]||'');const ma=a.match(/^(\d+)d(\d+)/),mb=b2.match(/^(\d+)d(\d+)/);if(ma&&mb&&ma[2]===mb[2]&&+mb[1]>+ma[1])v.upd=(+mb[1]-+ma[1])+'d'+ma[2]}
  if(s.hs){v.hd=String(s.hs[s.l]||Object.values(s.hs)[0]).replace(/\s+/g,'');const ma=v.hd.match(/^(\d+)d(\d+)/),mb=String(s.hs[s.l+1]||'').replace(/\s+/g,'').match(/^(\d+)d(\d+)/);if(ma&&mb&&ma[2]===mb[2]&&+mb[1]>+ma[1]){v.up='slot';v.upd=(+mb[1]-+ma[1])+'d'+ma[2]}}if(!v.dm.every(x=>z5dice(x[0])))v.dm=[['','']];return z5SpDer(v)}
function zFind(box){box.innerHTML=`<input class="z5Q" id="z5FQ" placeholder="Nombre del hechizo u objeto mágico (castellano o inglés)…" value="${z5q(ZHS.fq)}"><div class="kgV z5Fl">${[['all','Todo'],['sp','✨ Hechizos'],['it','💎 Objetos mágicos']].map(([k,t])=>`<button type="button" data-zfk="${k}" class="${ZHS.fk===k?'on':''}">${t}</button>`).join('')}</div><div class="z5R"><p class="muted">Escribí al menos 2 letras.</p></div>`;
  const R=box.querySelector('.z5R');const qi=box.querySelector('#z5FQ');
  const draw=async()=>{const q=norm(ZHS.fq.trim());if(q.length<2){R.innerHTML='<p class="muted">Escribí al menos 2 letras. Busca en los hechizos del SRD, los de la mesa, los objetos mágicos del SRD, la tienda y tus creaciones.</p>';return}
    const out=[];const hit=(...s)=>s.some(x=>x&&norm(x).includes(q));
    if(ZHS.fk!=='it'){SPELLS.forEach(s=>{if(hit(s.n,s.e))out.push({k:'sp',src:'SRD',n:s.n,e:s.e,sub:(s.l?'Nivel '+s.l:'Truco')+' · '+s.sc,get:()=>zSrdToSp(s),txt:()=>[`${s.t} · ${s.r} · ${s.c} · ${s.co?'Concentración, ':''}${s.d}`,(s.cl||[]).join(', '),(s.desc||[]).join('\n'),s.hl&&s.hl.length?'A niveles superiores. '+s.hl.join(' '):'',s.m?'Material: '+s.m:''].filter(Boolean).join('\n\n')})});
      Object.entries((typeof KG!=='undefined'&&KG.sh)||{}).forEach(([id,o])=>{if(o&&hit(o.n))out.push({k:'sp',src:'De la mesa',n:o.n,sub:(+o.l?'Nivel '+o.l:'Truco')+(o.sc?' · '+o.sc:''),get:()=>z5SpFix(o),txt:()=>z5SpFull(o)})})}
    jHbList().forEach(h=>{if(hit(h.name)&&(ZHS.fk==='all'||(ZHS.fk==='sp')===(h.k==='conj')))out.push({k:h.k==='conj'?'sp':'it',src:'🧪 Tuyo',n:h.name,sub:h.k==='conj'?'Hechizo casero':z5ItTy(z5ItFix(h)),get:()=>h.k==='conj'?z5SpFix(Object.assign({n:h.name},h)):z5ItFix(h),txt:()=>h.v===2?(h.k==='conj'?z5SpFull(h):z5ItFull(h)):jHbDesc(h)})});
    if(ZHS.fk!=='sp'){const M=await zMiLoad();M.forEach(m=>{if(hit(m.n,m.e))out.push({k:'it',src:'SRD',n:m.n,e:m.e,sub:[m.c,m.sub?z5en(m.sub):'',m.r,m.at?'sintonización':''].filter(Boolean).join(' · '),get:()=>zMiToIt(m),txt:()=>[m.t,...(m.d||[])].join('\n\n')})});
      try{knCat().forEach(([c,L])=>{if(!/mágic|Pociones|Pergaminos/i.test(c))return;L.forEach(i=>{if(hit(i.n)&&!out.some(o=>o.k==='it'&&norm(o.n)===norm(i.n)))out.push({k:'it',src:'Tienda',n:i.n,sub:c+(i.p?' · '+(i.p/100)+' po':''),get:()=>Object.assign(z5ItNew(),{name:i.n,ty:/Poci/.test(c)?'pocion':/Pergam/.test(c)?'pergamino':'maravilloso',txt:i.d||'',cost:i.p?i.p/100:'',cons:/Poci|Pergam/.test(c)?1:0}),txt:()=>i.d||''})})})}catch(e){}}
    out.sort((a,b)=>{const x=norm(a.n).startsWith(q)?0:1,y=norm(b.n).startsWith(q)?0:1;return x-y||a.n.localeCompare(b.n)});ZHS.res=out;
    R.innerHTML=out.length?`<p class="kgI">${out.length} resultado${out.length>1?'s':''}${out.length>80?' (muestro 80)':''}</p>`+out.slice(0,80).map((o,i)=>{const op=ZHS.open===o.k+o.src+o.n;return`<div class="kgC${op?' op':''}"><div class="kgH" data-zfo="${i}"><div class="kgN"><b>${o.k==='sp'?'✨':'💎'} ${esc(o.n)}</b><small>${esc(o.src)} · ${esc(o.sub||'')}${o.e&&o.e!==o.n?' · '+esc(o.e):''}</small></div></div>
      ${op?`<div class="kgB"><div class="kgT" style="white-space:pre-wrap">${esc((typeof zTxtEs==='function'&&zTxtEs(o))||o.txt()).slice(0,6000)}</div><div class="kgEd"><button type="button" class="go" data-zfc="${i}">📋 Copiar y editar</button>${o.k==='it'?`<button type="button" class="ghost" data-zfg="${i}">🎁 Guardar y dar</button>`:''}</div></div>`:''}</div>`}).join(''):'<p class="muted">No encontré nada con ese nombre.</p>';
    R.querySelectorAll('[data-zfo]').forEach(x=>x.onclick=()=>{const o=ZHS.res[+x.dataset.zfo];const k=o.k+o.src+o.n;ZHS.open=ZHS.open===k?'':k;draw()});
    R.querySelectorAll('[data-zfc]').forEach(x=>x.onclick=()=>{const o=ZHS.res[+x.dataset.zfc];const v=o.get();if(o.k==='sp')zHbEditSp(-1,v);else zHbEditIt(-1,v)});
    R.querySelectorAll('[data-zfg]').forEach(x=>x.onclick=()=>{const o=ZHS.res[+x.dataset.zfg];const v=o.get();v.id='hb'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);v.upd=Date.now();jHbList().unshift(v);jHbSave();xClose();jHbGive(0)})};
  let t;qi.oninput=()=>{ZHS.fq=qi.value;clearTimeout(t);t=setTimeout(draw,180)};box.querySelectorAll('[data-zfk]').forEach(x=>x.onclick=()=>{ZHS.fk=x.dataset.zfk;box.querySelectorAll('[data-zfk]').forEach(y=>y.classList.toggle('on',y===x));draw()});
  draw();setTimeout(()=>{try{qi.focus()}catch(e){}},60)}

/* ---------- grimorio: crear hechizo para la mesa con todos los datos, importar y buscar ---------- */
kgShEdit=function(id){if(!MESA.db){toast('Entrá a una sala para crear hechizos para la mesa');return}const o=id?KG.sh[id]:null;if(id&&!o)return;
  if(o&&!(o.by===MESA.uid||mapBoss())){toast('Solo lo puede editar quien lo creó o el master');return}
  z5SpEdit(o||null,{title:id?'✏️ Editar hechizo':'✨ Nuevo hechizo para la mesa',saveLbl:'💾 Guardar para toda la mesa',back:()=>kGrim(),onSave:d=>zGrimSave(id,o,d)})};
async function zGrimSave(id,o,d){d=Object.assign({},d,{at:Date.now()});if(!o){d.by=MESA.uid||'';d.byN=(S&&S.name?S.name+' · ':'')+myName()}
  const nid=id||('h'+Date.now().toString(36)+Math.random().toString(36).slice(2,5));
  try{await MESA.db.doc('grimorio/'+nid).set(d,{merge:true});KG.sh[nid]=Object.assign({},o||{},d);toast(id?'✏️ Hechizo actualizado para toda la mesa':'✨ Hechizo creado: ya lo ve toda la mesa');
    try{const me=kgMine();if(me&&!isBlankChar(me)&&(!id||(me.spells||[]).some(x=>x.src===nid)))kgAddSh(nid,KG.sh[nid])}catch(e){}KG.v='mesa';KG.q='';KG.l='';KG.open='sh'+nid;kGrim()}catch(e){toast('No se pudo guardar el hechizo')}}
kgShDesc=function(o){try{if(o&&o.v===2)return z5SpFull(o)}catch(e){}const t=kgShTxt(o);return(t?t+'\n':'')+String(o.desc||'')};
{const _kc=kgShCard;kgShCard=function(id,o,me){let h=_kc.apply(this,arguments);try{if(o&&o.v===2&&KG.open==='sh'+id){const ex=z5SpLines(o).slice(2).filter(l=>!/^(Salvación|Ataque de conjuro|💥|💚|Clases)/.test(l));if(o.ri)ex.unshift('Se puede lanzar como ritual.');
      if(o.c)h=h.replace(/(<div><span>Duración<\/span>[^<]*<\/div>)/,`$1<div><span>Componentes</span>${esc(o.c)}</div>`);
      let add=ex.length?`<p style="white-space:pre-wrap">${esc(ex.join('\n'))}</p>`:'';if(o.hl)add+=`<p><b>A niveles superiores.</b> ${esc(o.hl)}</p>`;
      if(add){const k=h.indexOf('<div class="kgEd">')>=0?h.indexOf('<div class="kgEd">'):h.indexOf('<p class="kgI">');if(k>=0)h=h.slice(0,k)+add+h.slice(k)}}}catch(e){}return h}}
{const _kg=kGrim;kGrim=function(){const r=_kg.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const nb=b&&b.querySelector('#kgNew');if(nb&&!b.querySelector('#kgImp')){const d=document.createElement('div');d.className='xbtns';d.style.margin='4px 0';
    d.innerHTML='<button type="button" class="ghost" id="kgImp">📥 Importar hechizos (JSON)</button>';nb.after(d);d.querySelector('#kgImp').onclick=()=>{if(!MESA.db)return toast('Entrá a una sala para agregar hechizos a la mesa');
      z5ImpDlg(async r=>{if(!r.sp.length)return toast('Ese JSON no trae hechizos');if(r.sp.length===1)return z5SpEdit(r.sp[0],{title:'📥 Revisá el hechizo importado',saveLbl:'💾 Guardar para toda la mesa',back:()=>kGrim(),onSave:d=>zGrimSave('',null,d)});
        let n=0;for(const s of r.sp.slice(0,60)){try{const d=Object.assign({},s,{at:Date.now(),by:MESA.uid||'',byN:(S&&S.name?S.name+' · ':'')+myName()});const nid='h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await MESA.db.doc('grimorio/'+nid).set(d);KG.sh[nid]=d;n++}catch(e){}}
        toast('📥 '+n+' hechizo'+(n>1?'s':'')+' agregado'+(n>1?'s':'')+' a la mesa');KG.v='mesa';kGrim()},'hechizos')}}}catch(e){}return r}}
/* el máster llega también desde el menú ☰ */
{const dp=document.querySelector('#drawer .dpanel');if(dp&&!$('z5Dr')){const kd=$('kgDr');const bt=document.createElement('button');bt.type='button';bt.id='z5Dr';bt.textContent='🧪 Objetos y hechizos (crear, importar, buscar)';bt.hidden=true;bt.onclick=e=>{e.stopPropagation();try{openDrawer(false)}catch(x){}zHbOpen()};if(kd)kd.after(bt);else dp.appendChild(bt);
  setInterval(()=>{try{bt.hidden=!jBoss()}catch(e){}},2500)}}
{const st=document.createElement('style');st.textContent=`.z5F fieldset.z5S{border:1px solid var(--line,rgba(140,90,30,.35));border-radius:10px;padding:6px 10px 10px;margin:2px 0;display:flex;flex-direction:column;gap:8px}.z5F legend{font-weight:700;font-size:.9em;padding:0 4px}
.z5F .z5c{flex-direction:row!important;align-items:center;gap:6px!important;font-size:.86em}.z5P{display:flex;flex-wrap:wrap;gap:4px 12px}.z5P .z5c{flex:0 0 auto}.z5Q{width:100%;box-sizing:border-box;padding:8px 10px;margin:6px 0}.z5Tabs button,.z5Fl button{font-size:.88em}
div.kgEd{position:static!important;width:auto!important;height:auto!important;border-radius:0!important;background:none!important;display:flex!important;gap:6px;flex-wrap:wrap;font-size:inherit!important;margin-top:8px}div.kgEd>button{flex:1 1 auto}
.z5Body .xbtns{display:flex;gap:6px;flex-wrap:wrap}.z5R .kgC{margin-bottom:6px}`;document.head.appendChild(st)}
GD_N.unshift(['🧪','Objetos y hechizos completos','El máster, en ☰ → 🧪 Objetos y hechizos (o 🎲 La mesa → 🧪): crea armas, armaduras y objetos mágicos con todo lo de 5.ª edición (rareza, sintonización, propiedades, recarga, munición, cargas, material, ranura, bonos) y hechizos completos (nivel, escuela, ritual, componentes, área, salvación, daños, estados, a niveles superiores). 📥 Importar JSON acepta Foundry VTT, 5etools, Open5e y la API del SRD; 📤 los exporta. 🔎 Buscar por nombre encuentra hechizos y objetos mágicos del SRD, los de la mesa y los tuyos, y con 📋 los copiás para editarlos. En el 📖 Grimorio también se pueden importar hechizos para toda la mesa.']);
