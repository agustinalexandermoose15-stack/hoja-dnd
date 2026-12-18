/* rules_z32: 🌌 aspecto «Arcano futurista» (capa aparte: se puede volver al clásico), portada del personaje, secciones agrupadas, barra de abajo en el celular y nombres en la barra del mapa */
const ZUI={on:true,grp:null};
try{ZUI.on=localStorage.getItem('zSkin')!=='clas'}catch(e){}
(function(){try{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Exo+2:wght@400;600;700;800&family=Orbitron:wght@600;800&display=swap';document.head.appendChild(l)}catch(e){}})();
function zuiApply(){document.body.classList.toggle('zFut',ZUI.on);try{zuiHero()}catch(e){}try{zuiNav()}catch(e){}}
function zuiToggle(){ZUI.on=!ZUI.on;try{localStorage.setItem('zSkin',ZUI.on?'fut':'clas')}catch(e){}zuiApply();try{curThemeKey=null;applyTheme()}catch(e){}toast(ZUI.on?'🌌 Aspecto futurista':'📜 Aspecto clásico')}
/* botón en la barra del tema, al lado de 🎨 Mi estilo */
{const _at=applyTheme;applyTheme=function(){const r=_at.apply(this,arguments);try{const bar=$('themeBar');if(bar&&!bar.querySelector('#zSkinB')){const b=document.createElement('button');b.className='ghost';b.id='zSkinB';b.type='button';b.onclick=zuiToggle;bar.appendChild(b)}const b=$('zSkinB');if(b)b.textContent=ZUI.on?'📜 Aspecto clásico':'🌌 Aspecto futurista'}catch(e){}return r}}
/* ---------- portada del personaje ---------- */
function zuiMod(v){return Math.floor(((+v||10)-10)/2)}
function zuiSg(n){return (n>=0?'+':'')+n}
function zuiHero(){let h=$('zHero');const first=$('kJump')||(typeof secCards==='function'&&secCards()[0]);if(!S||!first||!first.parentElement){if(h)h.remove();return}
  if(!h){h=document.createElement('section');h.id='zHero';h.setAttribute('aria-label','Tu personaje');first.parentElement.insertBefore(h,first)}
  const hp=Math.max(0,+S.hpCur||0),mx=Math.max(1,+S.hpMax||1),tmp=Math.max(0,+S.hpTmp||0);const pc=Math.max(0,Math.min(100,hp/mx*100));
  let ac='—';try{const a=calcAC(S);ac=Array.isArray(a)?a[0]:a}catch(e){ac=S.ac||'—'}
  let th=null;try{th=themeFor(S).th}catch(e){}const ico=(th&&th.icon)||'🎲';
  const img=S.portrait&&okImg(S.portrait)?`<img src="${esc(S.portrait)}" alt="">`:`<span>${ico}</span>`;
  let pbv=2;try{pbv=pb()}catch(e){}const ini=zuiMod((S.attrs||{}).dex);
  const sub=[S.race,[S.cls,S.sub].filter(Boolean).join(' · '),S.level?'Nv '+S.level:''].filter(Boolean).join(' · ');
  const col=pc>60?'#3ddc97':pc>30?'#ffc24a':'#ff5a6e';
  const sig=[S.id,S.name,sub,hp,mx,tmp,ac,pbv,ini,S.speed,S.portrait&&S.portrait.length,ico,VIEW?1:0].join('|');if(h.dataset.sig===sig)return;h.dataset.sig=sig;
  h.innerHTML=`<div class="zhP">${img}</div><div class="zhI"><div class="zhN">${esc(S.name||'Tu personaje')}</div><div class="zhS">${esc(sub||'Elegí raza y clase en Básico')}</div>
    <div class="zhHp" role="meter" aria-label="Puntos de golpe" aria-valuemin="0" aria-valuemax="${mx}" aria-valuenow="${hp}"><i style="width:${pc}%;--c:${col}"></i>${tmp?`<b class="zhT" style="width:${Math.min(100,tmp/mx*100)}%"></b>`:''}<span>❤️ ${hp} / ${mx}${tmp?' · +'+tmp+' temp':''}</span></div>
    <div class="zhC"><span><small>CA</small>${esc(String(ac))}</span><span><small>Inic.</small>${zuiSg(ini)}</span><span><small>Comp.</small>+${pbv}</span><span><small>Vel.</small>${+S.speed||30}</span></div></div>
    ${VIEW?'':`<div class="zhB"><button type="button" data-zh="map">🗺️ Mapa</button><button type="button" data-zh="dice">🎲 Dados</button><button type="button" data-zh="short">☕ Corto</button><button type="button" data-zh="long">🛌 Largo</button></div>`}`;
  h.querySelectorAll('[data-zh]').forEach(b=>b.onclick=()=>zuiDo(b.dataset.zh,b))}
function zuiSec(k){try{return secCards().find(s=>secKey(s).startsWith(k))}catch(e){return null}}
function zuiGo(k){const s=zuiSec(k);if(!s)return;try{secFold(s,false)}catch(e){}setTimeout(()=>s.scrollIntoView({behavior:'smooth',block:'start'}),40)}
function zuiDo(a,b){if(a==='map'){try{openMap()}catch(e){}return}if(a==='dice')return zuiGo('tirada');if(a==='chat'){try{if(!MAP.open)openMap();setTimeout(()=>{const x=$('mapLogBtn');if(x)x.click()},250)}catch(e){}return}
  if(a==='more'){try{openDrawer(true)}catch(e){}return}if(a==='top'){try{if(MAP.open)closeMap()}catch(e){}window.scrollTo({top:0,behavior:'smooth'});return}
  if(a==='short'){const x=$('shortRest');if(x)x.click();return}
  if(a==='long'){if(b&&!b.dataset.arm){b.dataset.arm='1';const t=b.textContent;b.textContent='🛌 ¿Seguro?';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent=t}},3500);return}const x=$('longRest');if(x)x.click()}}
let zuiT=null;function zuiLater(){clearTimeout(zuiT);zuiT=setTimeout(()=>{try{zuiHero()}catch(e){}},250)}
{const _ba=buildAll;buildAll=function(){const r=_ba.apply(this,arguments);zuiLater();return r}}
{const _sv=save;save=function(){const r=_sv.apply(this,arguments);zuiLater();return r}}
/* ---------- las secciones en 5 grupos ---------- */
const ZGRP=[['pj','🧙 Personaje',['informaci','atributos','habilidades']],['cmb','⚔️ Combate',['ataques','acciones','recursos','conjuros','tirada']],['inv','🎒 Inventario',['inventario']],['his','📜 Historia',['apariencia','notas','compañeros']],['mesa','🏰 Mesa',['personajes','la mesa','respaldo']]];
function zuiGrpOf(s){let k='';try{k=secKey(s)}catch(e){}const g=ZGRP.find(([,,ps])=>ps.some(p=>k.startsWith(p)));return g?g[0]:'pj'}
function zuiGrpBuild(){const bar=$('kJump');if(!bar||!kJump.L||!kJump.L.length)return;let g=$('zGrp');if(!g){g=document.createElement('div');g.id='zGrp';g.setAttribute('role','tablist');bar.insertBefore(g,bar.firstChild);
    g.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;e.stopPropagation();const id=b.dataset.g;const s=kJump.L.find(x=>zuiGrpOf(x)===id);ZUI.grp=id;ZUI.grpT=Date.now();zuiGrpMark();if(s){try{secFold(s,false)}catch(er){}setTimeout(()=>s.scrollIntoView({behavior:'smooth',block:'start'}),40)}})}
  const ord=[];kJump.L.forEach(x=>{const id=zuiGrpOf(x);if(!ord.includes(id))ord.push(id)});g.innerHTML=ZGRP.filter(([id])=>ord.includes(id)).sort((a,b)=>ord.indexOf(a[0])-ord.indexOf(b[0])).map(([id,t])=>`<button type="button" role="tab" data-g="${id}">${t}</button>`).join('');
  [...bar.querySelectorAll(':scope>button[data-i]')].forEach(b=>{const s=kJump.L[+b.dataset.i];b.dataset.zg=s?zuiGrpOf(s):''});zuiGrpMark()}
function zuiGrpMark(){const bar=$('kJump');if(!bar)return;if(!ZUI.inB&&(!$('zGrp')||bar.querySelector(':scope>button[data-i]:not([data-zg])'))){ZUI.inB=true;try{zuiGrpBuild()}finally{ZUI.inB=false}return}const on=bar.querySelector(':scope>button.on');let cur=(ZUI.grp&&Date.now()-(ZUI.grpT||0)<1500)?ZUI.grp:((on&&on.dataset.zg)||ZUI.grp||'pj');
  bar.querySelectorAll('#zGrp [data-g]').forEach(b=>{b.classList.toggle('on',b.dataset.g===cur);b.setAttribute('aria-selected',b.dataset.g===cur)});
  bar.querySelectorAll(':scope>button[data-i]').forEach(b=>b.classList.toggle('zgOff',ZUI.on&&b.dataset.zg!==cur))}
{const _kb=kJumpBuild;kJumpBuild=function(){const r=_kb.apply(this,arguments);try{zuiGrpBuild()}catch(e){}try{zuiHero()}catch(e){}return r}}
{const _ko=kJumpOn;kJumpOn=function(){const r=_ko.apply(this,arguments);try{zuiGrpMark()}catch(e){}return r}}
/* ---------- barra de abajo en el celular ---------- */
function zuiNav(){let n=$('zNav');if(!n){n=document.createElement('nav');n.id='zNav';n.setAttribute('aria-label','Navegación');
    n.innerHTML=[['top','📄','Hoja'],['map','🗺️','Mapa'],['dice','🎲','Dados'],['chat','💬','Chat'],['more','☰','Más']].map(([a,i,t])=>`<button type="button" data-zn="${a}"><span>${i}</span><small>${t}</small></button>`).join('');
    n.addEventListener('click',e=>{const b=e.target.closest('[data-zn]');if(b)zuiDo(b.dataset.zn,b)});document.body.appendChild(n)}
  let mapOpen=false;try{mapOpen=!!MAP.open}catch(e){}document.body.classList.toggle('zNavOn',ZUI.on&&!mapOpen&&!!S)}
{const _om=openMap;openMap=function(){const r=_om.apply(this,arguments);try{zuiNav()}catch(e){}return r}}
{const _cm=closeMap;closeMap=function(){const r=_cm.apply(this,arguments);try{zuiNav()}catch(e){}return r}}
/* ---------- nombres en la barra del mapa (en pantallas anchas) ---------- */
const ZMBL={mapLogBtn:'Chat',mapDice:'Dados',rxGridBtn:'Grilla',rxRulerBtn:'Regla',z3Btn:'3D',mapMore:'Más',mapZoomOut:'Alejar',mapZoomIn:'Acercar',kFullB:'Pantalla'};
function zuiMapLbl(){Object.entries(ZMBL).forEach(([id,t])=>{const b=$(id);if(b&&!b.dataset.lbl)b.dataset.lbl=t})}
setTimeout(()=>{try{zuiMapLbl();zuiApply()}catch(e){}},600);setInterval(()=>{try{zuiMapLbl();zuiNav()}catch(e){}},3000);
/* ---------- estilos ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#zNewV{width:max-content!important;max-width:calc(100vw - 20px)!important;box-sizing:border-box}#zNewV>span{flex:1 1 auto;min-width:0}
#zHero,#zNav{display:none}
body:has(#mapView:not([hidden])) #zNav{display:none!important}
body.zFut{--bg:#060a17;--card:rgba(16,22,46,.66);--ink:#e9edff;--mut:#9aa6d6;--line:rgba(125,160,255,.2);--chip:rgba(38,50,98,.55);font-family:'Exo 2',system-ui,-apple-system,Segoe UI,Arial,sans-serif;min-height:100vh;
  background:radial-gradient(1100px 600px at 8% -12%,rgba(98,70,230,.28),transparent 60%),radial-gradient(900px 520px at 105% 0,rgba(0,190,255,.16),transparent 62%),radial-gradient(700px 500px at 50% 110%,rgba(40,90,255,.12),transparent 60%),#060a17;background-attachment:fixed}
body.zFut h1,body.zFut h2{font-family:'Orbitron','Exo 2',sans-serif;letter-spacing:.08em}
body.zFut h1{font-size:18px;text-shadow:0 0 18px color-mix(in srgb,var(--acc) 60%,transparent)}
body.zFut .card{border-radius:18px;border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,0) 40%),var(--card);-webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25);box-shadow:0 12px 34px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.07)}
body.zFut .card>h2{font-size:13.5px;color:var(--acc);text-shadow:0 0 14px color-mix(in srgb,var(--acc) 55%,transparent)}
body.zFut input,body.zFut select,body.zFut textarea{background:rgba(6,10,26,.55);border-color:var(--line);border-radius:10px;transition:border-color .2s,box-shadow .2s}
body.zFut input:focus,body.zFut select:focus,body.zFut textarea:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 25%,transparent)}
body.zFut button{border-radius:12px;transition:box-shadow .2s,transform .08s,background-color .2s}
body.zFut button:hover:not(:disabled){box-shadow:0 0 0 1px color-mix(in srgb,var(--acc) 70%,transparent),0 0 16px color-mix(in srgb,var(--acc) 35%,transparent)}
body.zFut button:active:not(:disabled){transform:scale(.97)}
body.zFut #kJump{background:rgba(6,10,23,.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);flex-wrap:wrap;row-gap:6px}
body.zFut #kJump>button{background:rgba(30,40,80,.5);border-color:var(--line)}
body.zFut #kJump>button.on{background:color-mix(in srgb,var(--acc) 85%,transparent);color:#071022;box-shadow:0 0 14px color-mix(in srgb,var(--acc) 50%,transparent)}
body.zFut #kJump>button.zgOff{display:none}
#zGrp{display:none}
body.zFut #zGrp{display:flex;gap:6px;flex:1 0 100%;overflow-x:auto;scrollbar-width:none}
body.zFut #zGrp::-webkit-scrollbar{display:none}
body.zFut #zGrp button{flex:none;padding:8px 14px;border-radius:14px;border:1px solid var(--line);background:rgba(14,20,42,.7);color:var(--ink);font:700 13px 'Exo 2',sans-serif;letter-spacing:.02em;cursor:pointer}
body.zFut #zGrp button.on{border-color:var(--acc);background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 35%,transparent),rgba(14,20,42,.7));box-shadow:0 0 18px color-mix(in srgb,var(--acc) 35%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--acc) 60%,transparent)}
body.zFut #themeBar{font-size:12px}
body.zFut #hamb,body.zFut #drawer .dpanel{background:rgba(12,18,40,.82);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-color:var(--line)}
body.zFut #mapView .mbar,body.zFut #mapTabs{background:rgba(8,12,28,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-color:var(--line)}
@media (min-width:1150px){body.zFut #mapView .mbar button[data-lbl]::after{content:attr(data-lbl);margin-left:5px;font-size:.82em;opacity:.85}}
body.zFut #zHero{display:grid;grid-template-columns:auto 1fr;gap:12px 16px;align-items:center;margin:0 0 12px;padding:14px 16px;border-radius:20px;border:1px solid color-mix(in srgb,var(--acc) 35%,var(--line));
  background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 16%,transparent),rgba(14,20,44,.7) 45%),var(--card);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 14px 40px rgba(0,0,0,.45),0 0 30px color-mix(in srgb,var(--acc) 14%,transparent)}
.zhP{width:84px;height:84px;border-radius:50%;padding:3px;background:conic-gradient(from 0deg,var(--acc),#7b5cff,#2fd3ff,var(--acc));animation:zhSpin 9s linear infinite;box-shadow:0 0 22px color-mix(in srgb,var(--acc) 45%,transparent)}
.zhP>img,.zhP>span{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#0b1024;font-size:38px;animation:zhSpin 9s linear infinite reverse}
@keyframes zhSpin{to{transform:rotate(360deg)}}
.zhI{min-width:0}.zhN{font:800 19px/1.15 'Orbitron','Exo 2',sans-serif;letter-spacing:.04em;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zhS{color:var(--mut);font-size:13px;margin:2px 0 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.zhHp{position:relative;height:22px;border-radius:11px;background:rgba(0,0,0,.45);border:1px solid var(--line);overflow:hidden}
.zhHp>i{position:absolute;left:0;top:0;bottom:0;border-radius:11px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 70%,#000),var(--c));box-shadow:0 0 14px var(--c);transition:width .7s cubic-bezier(.2,.8,.2,1)}
.zhHp>i::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%);background-size:220% 100%;animation:zhShine 2.8s linear infinite}
@keyframes zhShine{from{background-position:120% 0}to{background-position:-120% 0}}
.zhHp>.zhT{position:absolute;right:0;top:0;bottom:0;background:repeating-linear-gradient(45deg,rgba(120,200,255,.55) 0 6px,rgba(120,200,255,.25) 6px 12px)}
.zhHp>span{position:relative;display:block;text-align:center;font:700 12.5px/22px 'Exo 2',sans-serif;text-shadow:0 1px 3px #000}
.zhC{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.zhC>span{flex:1 1 60px;display:flex;flex-direction:column;align-items:center;padding:5px 4px;border-radius:12px;background:rgba(10,15,34,.6);border:1px solid var(--line);font:800 16px 'Orbitron','Exo 2',sans-serif}
.zhC small{font:600 10px 'Exo 2',sans-serif;color:var(--mut);letter-spacing:.06em;text-transform:uppercase}
.zhB{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.zhB button{padding:9px 4px;font-weight:700;border:1px solid var(--line);background:rgba(20,30,64,.65);color:var(--ink);cursor:pointer}
.zhB button:first-child{background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 80%,#fff 0%),color-mix(in srgb,var(--acc) 55%,#4b2cff));color:#071022;border-color:transparent}
@media (max-width:760px){
  body.zFut.zNavOn #zNav{display:flex;position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:70;justify-content:space-around;gap:2px;padding:6px 4px;border-radius:20px;background:rgba(8,12,30,.86);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid var(--line);box-shadow:0 10px 30px rgba(0,0,0,.55),0 0 22px color-mix(in srgb,var(--acc) 15%,transparent)}
  body.zFut.zNavOn{padding-bottom:84px}
  body.zFut.zNavOn #hojaAuth{bottom:84px!important}
  #zNav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 2px;border:0;background:transparent;color:var(--ink);font:inherit;cursor:pointer;border-radius:14px}
  #zNav button span{font-size:20px;line-height:1}#zNav button small{font:700 10.5px 'Exo 2',sans-serif;letter-spacing:.03em;color:var(--mut)}
  #zNav button:active{background:color-mix(in srgb,var(--acc) 22%,transparent)}
  .zhP{width:68px;height:68px}.zhN{font-size:16px}
  body.zFut #zHero{padding:12px}
}
@media (prefers-reduced-motion:reduce){.zhP,.zhP>img,.zhP>span,.zhHp>i::after{animation:none}}`;document.head.appendChild(st)})();
/* 🔍 − y + de la barra del mapa también acercan y alejan la cámara en 3D */
document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#mapZoomIn,#mapZoomOut');if(!b||typeof Z3==='undefined'||!Z3.on)return;e.preventDefault();e.stopImmediatePropagation();
  const k=b.id==='mapZoomIn'?1.25:1/1.25;Z3.zT=Math.max(.25,Math.min(Z3.zmax||16,(Z3.zT??Z3.zoom??1)*k))}catch(er){}},true);
