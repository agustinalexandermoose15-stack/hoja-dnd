/* ---------- temas por clase / subclase / raza ---------- */
const P=(bg,card,ink,mut,acc,acc2,line,chip,btn)=>({bg,card,ink,mut,acc,acc2,line,chip,btn});
const FONTS={cinzel:"'Cinzel',Georgia,serif",fell:"'IM Fell English SC',Georgia,serif",med:"'MedievalSharp',Georgia,serif",unc:"'Uncial Antiqua',Georgia,serif"};
const THEMES={
 assassin:{name:'Sombra del Asesino',icon:'🗡️',font:'fell',p:P('#0d0b0c','rgba(26,20,22,.88)','#eadfdf','#9c8a8c','#c0263a','#e04358','#3a2a2e','#2a1d21','#fff'),
   img:'radial-gradient(ellipse at 50% -10%,rgba(120,10,25,.45),transparent 60%)',fx:[['smoke',12,['#3b3437','#2a2326']],['mist',6,['#5a0f1b']]]},
 rogue:{name:'Callejones en penumbra',icon:'🗝️',font:'med',p:P('#14161a','rgba(30,33,38,.88)','#e6e3dc','#9a968c','#c9a227','#e0bb45','#343840','#262a30','#14161a'),
   img:'radial-gradient(ellipse at 80% 0,rgba(201,162,39,.12),transparent 50%)',fx:[['smoke',10,['#4a4f57','#383c43']],['dust',14,['#c9a227','#8c877d']]]},
 psionic:{name:'Filo psíquico',icon:'🔮',font:'fell',p:P('#0c0a1a','rgba(22,18,44,.86)','#ece9ff','#a49dcf','#36e0ff','#7beeff','#2f2860','#221c48','#0c0a1a'),
   img:'radial-gradient(circle at 15% 10%,rgba(181,108,255,.28),transparent 40%),radial-gradient(circle at 85% 85%,rgba(54,224,255,.2),transparent 45%)',fx:[['psi',9,['#36e0ff','#b56cff','#ff5fd2']],['spark',10,['#b9f6ff','#d7b4ff']]]},
 arcaneRogue:{name:'Bribón de las estrellas',icon:'✨',font:'med',p:P('#0e1226','rgba(20,26,52,.88)','#e8ecff','#98a2cc','#a99bff','#c3b9ff','#2c3566','#1f2750','#0e1226'),
   img:'radial-gradient(ellipse at 50% 0,rgba(143,123,255,.25),transparent 60%)',fx:[['star',30,['#ffffff','#c3b9ff']],['smoke',6,['#1c2348']]]},
 phantom:{name:'Ecos del más allá',icon:'👻',font:'fell',p:P('#0f1a1c','rgba(22,36,38,.86)','#e2f3f2','#8fb3b1','#7fe0d6','#a2efe7','#284446','#1c3133','#0f1a1c'),
   img:'radial-gradient(ellipse at 50% 100%,rgba(127,224,214,.15),transparent 60%)',fx:[['mist',9,['#4f8f8a','#2f5e5b']],['star',10,['#bff5ef']]]},
 druid:{name:'Bosque vivo',icon:'🌿',font:'unc',p:P('#e9f1e1','rgba(250,253,245,.88)','#1f2e1a','#5d7052','#3f7d2c','#56993f','#c6d9b5','#dcebd0','#fff'),
   img:'radial-gradient(circle at 0 0,rgba(86,153,63,.22),transparent 40%),radial-gradient(circle at 100% 100%,rgba(63,125,44,.18),transparent 45%)',fx:[['leaf',18,['#3f7d2c','#6aa84f','#8fbf4a','#a3793d']]]},
 moon:{name:'Luz de luna',icon:'🌙',font:'fell',p:P('#0d1424','rgba(22,32,54,.86)','#e9eef8','#9aa8c4','#c9d6f2','#e3eafb','#2b3a5c','#1e2a45','#0d1424'),
   img:'radial-gradient(circle at 85% 8%,rgba(233,240,255,.35),transparent 18%)',fx:[['star',34,['#ffffff','#dfe7ff']],['mist',4,['#2b3a5c']]]},
 spores:{name:'Reino de las esporas',icon:'🍄',font:'unc',p:P('#1a1420','rgba(36,28,42,.88)','#ece4ef','#a596ad','#9ccf5a','#b6e276','#3c3046','#2c2333','#1a1420'),
   img:'radial-gradient(ellipse at 50% 100%,rgba(156,207,90,.15),transparent 60%)',fx:[['spore',30,['#9ccf5a','#c48ee0','#e6d3a0']]]},
 ranger:{name:'Senda del cazador',icon:'🏹',font:'unc',p:P('#1b2418','rgba(32,42,28,.88)','#eef1e6','#a3ad95','#c8963e','#dcae58','#3a4834','#2a3626','#1b2418'),
   img:'radial-gradient(ellipse at 50% 0,rgba(200,150,62,.15),transparent 55%)',fx:[['leaf',10,['#3d5a2c','#5b7a3a','#7a5a2e']],['firefly',12,['#f6e27a']]]},
 barbarian:{name:'Furia ardiente',icon:'🪓',font:'unc',p:P('#2a1610','rgba(48,28,20,.88)','#f4e6dc','#bb9a86','#e0662d','#f08045','#553326','#3e241a','#fff'),
   img:'radial-gradient(ellipse at 50% 110%,rgba(224,102,45,.35),transparent 60%)',fx:[['ember',30,['#ff8a3d','#ffb347','#e0462d']]]},
 bard:{name:'Escenario encantado',icon:'🎻',font:'med',p:P('#f6ecf6','rgba(255,250,255,.88)','#2e1b33','#7d6283','#9b3fb5','#b45ccc','#e4cfe8','#efdff2','#fff'),
   img:'radial-gradient(ellipse at 50% 0,rgba(155,63,181,.15),transparent 60%)',fx:[['note',16,['#9b3fb5','#d0508a','#c9a227']]]},
 warlock:{name:'Pacto sobrenatural',icon:'👁️',font:'fell',p:P('#120d18','rgba(28,20,36,.88)','#eee6f4','#a593b4','#7ddc5a','#9ae87a','#3a2c48','#2a1f35','#120d18'),
   img:'radial-gradient(circle at 50% 30%,rgba(125,220,90,.12),transparent 50%)',fx:[['rune',12,['#7ddc5a','#b38be0']],['smoke',8,['#2e2140']]]},
 cleric:{name:'Luz divina',icon:'☀️',font:'cinzel',p:P('#fbf7ea','rgba(255,254,248,.88)','#2c2614','#7a6d48','#a8821f','#c49a2e','#eadfb8','#f3ead0','#fff'),
   img:'radial-gradient(ellipse at 50% -10%,rgba(255,214,110,.5),transparent 60%)',fx:[['spark',22,['#e8b83a','#ffd766','#fff2c2']]]},
 death:{name:'Más allá del velo',icon:'💀',font:'fell',p:P('#121314','rgba(28,29,30,.88)','#e9e6df','#9a958a','#d8cfb4','#ece4c9','#3a3b3c','#262728','#121314'),
   img:'radial-gradient(ellipse at 50% 100%,rgba(120,160,120,.12),transparent 60%)',fx:[['mist',9,['#4b5a4b','#3a3f3a']],['dust',10,['#d8cfb4']]]},
 fighter:{name:'Acero y honor',icon:'⚔️',font:'cinzel',p:P('#e7e9ec','rgba(250,251,252,.9)','#1d2229','#5c6570','#9e2a2b','#b93a3b','#c9ced5','#dde1e6','#fff'),
   img:'linear-gradient(180deg,rgba(158,42,43,.08),transparent 40%)',fx:[['ember',10,['#ff9a3d','#ffd28a']]]},
 sorcerer:{name:'Magia en la sangre',icon:'🔥',font:'fell',p:P('#1c0d12','rgba(40,18,24,.88)','#f8e8ea','#c4949c','#ff6a3d','#ff8a5e','#4c2530','#381a22','#1c0d12'),
   img:'radial-gradient(ellipse at 50% 110%,rgba(255,106,61,.3),transparent 60%)',fx:[['ember',20,['#ff6a3d','#ffb347']],['spark',8,['#ffd1a6']]]},
 storm:{name:'Furia de la tormenta',icon:'⛈️',font:'cinzel',p:P('#101826','rgba(24,34,52,.88)','#e6eef8','#93a6c0','#5fb7ff','#85caff','#2a3b57','#1d2a40','#101826'),
   img:'linear-gradient(180deg,rgba(95,183,255,.12),transparent 50%)',fx:[['rain',45,['#8fb8e8']],['lightning',1,['#dbeeff']]]},
 wizard:{name:'Biblioteca arcana',icon:'📜',font:'fell',p:P('#0f1630','rgba(22,32,66,.88)','#e9eeff','#9ca8d6','#6aa8ff','#8fbfff','#2b3a72','#1f2b58','#0f1630'),
   img:'radial-gradient(ellipse at 50% 0,rgba(106,168,255,.2),transparent 60%)',fx:[['star',24,['#ffffff','#bcd6ff']],['rune',6,['#6aa8ff']]]},
 fire:{name:'Llama evocada',icon:'🔥',font:'fell',p:P('#1c0d0a','rgba(40,20,14,.88)','#fbe9e2','#c79a8a','#ff7a2f','#ff9a55','#4f2a1e','#3a1e15','#1c0d0a'),
   img:'radial-gradient(ellipse at 50% 110%,rgba(255,122,47,.35),transparent 60%)',fx:[['ember',28,['#ff7a2f','#ffc04d','#ff4b2b']]]},
 monk:{name:'Disciplina interior',icon:'☯️',font:'cinzel',p:P('#f7efe2','rgba(255,251,244,.88)','#2a2118','#7b6a55','#c2601a','#d8742b','#e6d6bd','#f0e3cf','#fff'),
   img:'radial-gradient(circle at 90% 10%,rgba(210,105,30,.15),transparent 35%)',fx:[['leaf',14,['#f4a6c0','#f7c6d6','#e78aa8']]]},
 paladin:{name:'Juramento sagrado',icon:'🛡️',font:'cinzel',p:P('#eef1f7','rgba(253,253,255,.9)','#1c2333','#5e6a82','#a8852a','#c29c3c','#d3dae8','#e3e8f2','#fff'),
   img:'radial-gradient(ellipse at 50% -10%,rgba(255,231,160,.55),transparent 60%)',fx:[['spark',18,['#d4af37','#fff0b8']]]},
 artificer:{name:'Taller de inventos',icon:'⚙️',font:'cinzel',p:P('#1d1914','rgba(40,34,27,.88)','#f1e9dc','#b3a48c','#d39a3a','#e6b45a','#4b4033','#352d24','#1d1914'),
   img:'radial-gradient(ellipse at 50% 100%,rgba(211,154,58,.18),transparent 60%)',fx:[['gear',6,['#6b5a40','#8a744f']],['spark',10,['#ffcf7a']]]}
};
const CLASS_THEME={'Mecanista Rúnico':'artificer','Bárbaro':'barbarian','Bardo':'bard','Brujo':'warlock','Clérigo':'cleric','Druida':'druid','Explorador':'ranger','Guerrero':'fighter','Hechicero':'sorcerer','Mago':'wizard','Monje':'monk','Paladín':'paladin','Pícaro':'rogue'};
const SUB_THEME={'Puñal de Contrato':'assassin','Acero de Ensueño':'psionic','Ladrón de Runas':'arcaneRogue','Ladrón de Ecos':'phantom','Garra Salvaje':'moon','Sangre de Plenilunio':'moon','Cartógrafo del Firmamento':'moon',
 'Podredumbre Viva':'spores','Mano Marchita':'death','Guardián del Umbral':'death','Custodios del Último Aliento':'death','La Sombra Imperecedera':'death','Voz del Vendaval':'storm',
 'Senda del Clima Furioso':'storm','Sangre de Trueno':'storm','Escuela de Evocación':'fire','Linaje Dracónico':'fire','Brasa Renaciente':'fire','Yunque Consagrado':'fire',
 'Voluntad Templada':'psionic','Susurro Insondable':'psionic','El Durmiente entre Estrellas':'psionic','Colegio de la Voz Oculta':'assassin','Senda del Velo Nocturno':'assassin','Cazador sin Sombra':'assassin','Linaje del Crepúsculo':'assassin','Rocío de la Calma':'moon','La Corte de la Bruma':'druid','Caminante del Velo Verde':'druid','Pacto del Bosque Eterno':'druid','Dominio de la Raíz Verde':'druid','Guardia de los Sellos':'wizard','Saeta Hechizada':'wizard','Escriba de Runas Sagradas':'wizard','Danzarines del Acero Arcano':'wizard'};
const RACE_ACCENT=[
 [/Muchos Rostros/i,{label:'cambiaformas',fx:[['shimmer',8,[]]]}],
 [/drow|Elfo de Penumbra/i,{label:'telarañas de la Infraoscuridad',fx:[['web',1,['#b8a6d9']],['spark',6,['#c9a8ff']]]}],
 [/elfo alto|Elfo de Cuatro Ciclos|Elfo Ceniciento|Ala de Rocío/i,{label:'chispas feéricas',fx:[['spark',8,['#e9f7ff','#c8f0d8','#ffd6f2']]]}],
 [/bosques|Elfo de Ramaje|Gnomo de Musgo|Coloso Manso/i,{label:'hojas del bosque',fx:[['leaf',8,['#4f8a33','#7fb24a']]]}],
 [/marino|agua|Elfo de Marea|Guardián de Arrecife|Gente de Caparazón|Hijo de la Marea/i,{label:'burbujas',fx:[['bubble',10,['#9fd8ff']]]}],
 [/Elfo Ceniciento/i,{label:'niebla sombría',fx:[['mist',5,['#555a60']]]}],
 [/enano|duergar|profundidades|tierra|Gnomo Piedrasombra|Corazón de Cantera/i,{label:'polvo de piedra',fx:[['dust',12,['#b9a58a','#8c7b66']]]}],
 [/gnomo|Armazón Despierto|Pequeños de Engranaje/i,{label:'engranajes',fx:[['gear',3,['#9a8a6a']]]}],
 [/tiefling|fuego|dracónido|Brasa Viva/i,{label:'brasas',fx:[['ember',10,['#ff7a2f','#ffb347']]]}],
 [/Portador del Alba/i,{label:'resplandor celestial',fx:[['spark',10,['#ffe28a','#ffffff']]]}],
 [/Errante del Vacío|Mente Quieta|Doble Alma/i,{label:'ondas psíquicas',fx:[['psi',4,['#b56cff','#36e0ff']]]}],
 [/aire|Pico de Eco|Soplo Errante|Pezuña Festiva|Brincapastos|Vigías Emplumados/i,{label:'plumas al viento',fx:[['feather',7,['#f2efe9','#cfc6b8']]]}]
];
let FX_ON=true;try{FX_ON=localStorage.getItem('dndFx')!=='off'}catch(e){}
let curThemeKey=null;
function themeFor(c){const tk=SUB_THEME[c.sub]||CLASS_THEME[c.cls]||null;const ra=(RACE_ACCENT.find(([re])=>re.test(c.race||''))||[])[1]||null;return{tk,th:tk?THEMES[tk]:null,ra}}
function applyTheme(){const {tk,th,ra}=themeFor(S);const key=(tk||'-')+'|'+(ra?ra.label:'-')+'|'+FX_ON;
  const bar=$('themeBar');
  bar.innerHTML=`<span>${th?th.icon+' Tema: <b>'+esc(th.name)+'</b>':'🎲 Elegí una clase para darle estilo a la hoja'}${ra?' · acento de raza: '+esc(ra.label):''}</span><button class="ghost" id="fxBtn">${FX_ON?'✨ Efectos: sí':'Efectos: no'}</button>`;
  $('fxBtn').onclick=()=>{FX_ON=!FX_ON;try{localStorage.setItem('dndFx',FX_ON?'on':'off')}catch(e){}curThemeKey=null;applyTheme()};
  if(key===curThemeKey)return;curThemeKey=key;
  const root=document.documentElement.style;const vars=['bg','card','ink','mut','acc','acc2','line','chip','btn'];
  if(th){vars.forEach(v=>root.setProperty('--'+v,th.p[v]));root.setProperty('--bgimg',th.img||'none');root.setProperty('--hfont',FONTS[th.font]||'inherit')}
  else{vars.forEach(v=>root.removeProperty('--'+v));root.removeProperty('--bgimg');root.removeProperty('--hfont')}
  FX.start(FX_ON?[...(th?th.fx:[]),...(ra?ra.fx:[])]:[]);
}

/* ---------- motor de partículas ---------- */
const FX=(()=>{const cv=$('fx'),ctx=cv.getContext('2d');let W=0,H=0,dpr=1,parts=[],specs=[],raf=null,t0=0,flash=0;
 const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
 function size(){if(!ctx)return;dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
 const RUNES='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
 function spawn(k,cols,init){const p={k,c:pick(cols.length?cols:['#fff']),age:0};
  switch(k){
   case'leaf':case'feather':Object.assign(p,{x:rnd(0,W),y:init?rnd(0,H):-20,vy:rnd(.35,.9),vx:rnd(-.3,.3),r:rnd(5,9),rot:rnd(0,6.28),vr:rnd(-.02,.02),ph:rnd(0,6.28)});break;
   case'ember':case'spark':Object.assign(p,{x:rnd(0,W),y:init?rnd(0,H):H+10,vy:-rnd(.3,1.1),vx:rnd(-.2,.2),r:rnd(1,2.6),ph:rnd(0,6.28)});break;
   case'firefly':Object.assign(p,{x:rnd(0,W),y:rnd(H*.3,H),vx:rnd(-.3,.3),vy:rnd(-.3,.3),r:rnd(1.5,2.5),ph:rnd(0,6.28)});break;
   case'star':Object.assign(p,{x:rnd(0,W),y:rnd(0,H),r:rnd(.6,1.8),ph:rnd(0,6.28),sp:rnd(.01,.04)});break;
   case'note':Object.assign(p,{x:rnd(0,W),y:init?rnd(0,H):H+20,vy:-rnd(.3,.7),ph:rnd(0,6.28),r:rnd(14,22),ch:pick(['♪','♫','♩','♬'])});break;
   case'smoke':case'mist':Object.assign(p,{x:rnd(-100,W+100),y:rnd(0,H),vx:rnd(-.25,.25)||.1,vy:rnd(-.08,.08),r:rnd(80,180),a:k==='mist'?rnd(.08,.16):rnd(.05,.12)});break;
   case'psi':case'shimmer':Object.assign(p,{x:rnd(0,W),y:rnd(0,H),r:0,max:rnd(30,90),life:init?rnd(0,1):0,sp:rnd(.004,.009),hue:rnd(0,360)});break;
   case'gear':Object.assign(p,{x:rnd(0,W),y:rnd(0,H),r:rnd(30,70),rot:rnd(0,6.28),vr:rnd(-.004,.004)||.002,vx:rnd(-.1,.1)});break;
   case'rune':Object.assign(p,{x:rnd(10,W-10),y:rnd(10,H-10),ch:pick([...RUNES]),life:init?rnd(0,1):0,sp:rnd(.003,.008),r:rnd(14,26)});break;
   case'spore':Object.assign(p,{x:rnd(0,W),y:rnd(0,H),vx:rnd(-.15,.15),vy:-rnd(.05,.3),r:rnd(1,3),ph:rnd(0,6.28)});break;
   case'bubble':Object.assign(p,{x:rnd(0,W),y:init?rnd(0,H):H+10,vy:-rnd(.3,.9),r:rnd(3,9),ph:rnd(0,6.28)});break;
   case'dust':Object.assign(p,{x:rnd(0,W),y:rnd(0,H),vx:rnd(-.12,.12),vy:rnd(-.06,.1),r:rnd(.6,1.6),ph:rnd(0,6.28)});break;
   case'rain':Object.assign(p,{x:rnd(-50,W),y:init?rnd(0,H):-20,vy:rnd(7,11),vx:1.6,r:rnd(10,18)});break;
   case'lightning':case'web':break;
  }return p}
 function start(list){if(!ctx)return;specs=list;parts=[];size();const scale=Math.max(.5,Math.min(1.3,(W*H)/(900*800)));
  list.forEach(([k,n,cols])=>{const m=(k==='web'||k==='lightning')?1:Math.max(1,Math.round(n*scale));for(let i=0;i<m;i++)parts.push(spawn(k,cols,true))});
  if(raf)cancelAnimationFrame(raf);raf=null;ctx.clearRect(0,0,W,H);if(!parts.length)return;
  if(reduce){draw(0);return}loop()}
 function out(p){return p.y<-40||p.y>H+40||p.x<-220||p.x>W+220}
 function draw(t){ctx.clearRect(0,0,W,H);
  for(let i=0;i<parts.length;i++){let p=parts[i];p.age++;const spec=specs.find(s=>s[0]===p.k);
   switch(p.k){
    case'leaf':case'feather':p.y+=p.vy;p.x+=p.vx+Math.sin(t/900+p.ph)*.5;p.rot+=p.vr;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot+Math.sin(t/700+p.ph)*.4);ctx.globalAlpha=.75;ctx.fillStyle=p.c;
      ctx.beginPath();ctx.ellipse(0,0,p.r*(p.k==='feather'?1.6:1),p.r*(p.k==='feather'?.35:.5),0,0,6.283);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-p.r,0);ctx.lineTo(p.r,0);ctx.stroke();ctx.restore();break;
    case'ember':case'spark':{p.y+=p.vy;p.x+=p.vx+Math.sin(t/600+p.ph)*.25;const a=.45+.45*Math.sin(t/(p.k==='spark'?250:180)+p.ph);ctx.globalAlpha=Math.max(0,a);
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,p.c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*4,0,6.283);ctx.fill();
      if(p.k==='spark'&&a>.75){ctx.strokeStyle=p.c;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p.x-p.r*4,p.y);ctx.lineTo(p.x+p.r*4,p.y);ctx.moveTo(p.x,p.y-p.r*4);ctx.lineTo(p.x,p.y+p.r*4);ctx.stroke()}break}
    case'firefly':{p.x+=p.vx+Math.sin(t/1300+p.ph)*.3;p.y+=p.vy+Math.cos(t/1100+p.ph)*.3;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const a=Math.max(0,Math.sin(t/700+p.ph));ctx.globalAlpha=a*.9;
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);g.addColorStop(0,p.c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*5,0,6.283);ctx.fill();break}
    case'star':{const a=.35+.6*Math.abs(Math.sin(t*p.sp/16+p.ph));ctx.globalAlpha=a;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();
      if(p.r>1.3&&a>.85){ctx.strokeStyle=p.c;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(p.x-p.r*3,p.y);ctx.lineTo(p.x+p.r*3,p.y);ctx.moveTo(p.x,p.y-p.r*3);ctx.lineTo(p.x,p.y+p.r*3);ctx.stroke()}break}
    case'note':p.y+=p.vy;p.x+=Math.sin(t/800+p.ph)*.6;ctx.globalAlpha=Math.min(1,Math.max(0,p.y/H))*.6;ctx.fillStyle=p.c;ctx.font=p.r+'px serif';ctx.fillText(p.ch,p.x,p.y);break;
    case'smoke':case'mist':{p.x+=p.vx;p.y+=p.vy;if(p.x<-220)p.x=W+200;if(p.x>W+220)p.x=-200;ctx.globalAlpha=p.a;const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,p.c);g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();break}
    case'psi':case'shimmer':{p.life+=p.sp;if(p.life>=1){parts[i]=spawn(p.k,spec?spec[2]:[],false);continue}const r=p.max*p.life;ctx.globalAlpha=(1-p.life)*.7;
      ctx.strokeStyle=p.k==='shimmer'?`hsl(${(p.hue+t/20)%360},85%,65%)`:p.c;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(p.x,p.y,r,0,6.283);ctx.stroke();
      if(p.life<.6){ctx.globalAlpha=(.6-p.life)*.5;ctx.beginPath();ctx.arc(p.x,p.y,r*.55,0,6.283);ctx.stroke()}break}
    case'gear':{p.rot+=p.vr;p.x+=p.vx;if(p.x<-80)p.x=W+70;if(p.x>W+80)p.x=-70;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=.16;ctx.fillStyle=p.c;
      const n=10,R=p.r,r2=R*.78;ctx.beginPath();for(let k=0;k<n*2;k++){const ang=k*Math.PI/n;const rr=k%2?r2:R;ctx.lineTo(Math.cos(ang)*rr,Math.sin(ang)*rr)}ctx.closePath();
      ctx.moveTo(R*.3,0);ctx.arc(0,0,R*.3,0,6.283,true);ctx.fill('evenodd');ctx.restore();break}
    case'rune':{p.life+=p.sp;if(p.life>=1){parts[i]=spawn('rune',spec?spec[2]:[],false);continue}ctx.globalAlpha=Math.sin(p.life*Math.PI)*.45;ctx.fillStyle=p.c;ctx.font=p.r+'px serif';ctx.fillText(p.ch,p.x,p.y);break}
    case'spore':p.x+=p.vx+Math.sin(t/1500+p.ph)*.2;p.y+=p.vy;if(p.y<-10){p.y=H+10;p.x=rnd(0,W)}ctx.globalAlpha=.4+.3*Math.sin(t/500+p.ph);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();break;
    case'bubble':p.y+=p.vy;p.x+=Math.sin(t/500+p.ph)*.4;ctx.globalAlpha=.55;ctx.strokeStyle=p.c;ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.stroke();
      ctx.globalAlpha=.4;ctx.beginPath();ctx.arc(p.x-p.r*.35,p.y-p.r*.35,p.r*.25,0,6.283);ctx.fillStyle=p.c;ctx.fill();break;
    case'dust':p.x+=p.vx+Math.sin(t/2000+p.ph)*.1;p.y+=p.vy;if(p.y>H+5)p.y=-5;if(p.y<-5)p.y=H+5;if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;ctx.globalAlpha=.25+.25*Math.sin(t/900+p.ph);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();break;
    case'rain':p.y+=p.vy;p.x+=p.vx;ctx.globalAlpha=.35;ctx.strokeStyle=p.c;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2,p.y-p.r);ctx.stroke();break;
    case'lightning':if(flash<=0&&Math.random()<.0025)flash=1;if(flash>0){ctx.globalAlpha=flash*.25;ctx.fillStyle=p.c;ctx.fillRect(0,0,W,H);flash-=.06}break;
    case'web':{ctx.save();ctx.globalAlpha=.32;ctx.strokeStyle=p.c;ctx.lineWidth=.8;const cx=W,cy=0,R=Math.min(220,W*.45),n=7;
      for(let k=0;k<=n;k++){const a=Math.PI/2+k*(Math.PI/2)/n;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);ctx.stroke()}
      for(let ring=1;ring<=6;ring++){const rr=R*ring/6;ctx.beginPath();for(let k=0;k<=n;k++){const a=Math.PI/2+k*(Math.PI/2)/n;const sag=k%2?rr*.94:rr;ctx.lineTo(cx+Math.cos(a)*sag,cy+Math.sin(a)*sag)}ctx.stroke()}
      const sy=R*.55+Math.sin(t/1200)*12;ctx.beginPath();ctx.moveTo(W-R*.4,0);ctx.lineTo(W-R*.4,sy);ctx.stroke();ctx.globalAlpha=.55;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(W-R*.4,sy+4,4,0,6.283);ctx.fill();ctx.restore();break}
   }
   if(out(p)&&!['star','web','lightning','psi','shimmer','rune','gear','smoke','mist','dust','firefly','spore'].includes(p.k))parts[i]=spawn(p.k,spec?spec[2]:[],false);
  }ctx.globalAlpha=1}
 function loop(t){if(!document.hidden)draw(t||0);raf=requestAnimationFrame(loop)}
 addEventListener('resize',()=>{if(specs.length)start(specs)});
 return{start}})();
