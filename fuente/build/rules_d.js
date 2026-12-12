/* ======= 🎲 dados de golpe · 🧪 usar objetos · 🎒 carga · 📍 marcar · 🐾 invocaciones · 🪽 altura · ⚔️ flanqueo · 🎲 generadores ======= */
function rdLvl(c){return Math.max(1,Math.min(20,+(c||S).level||1))}
function rdHdDie(c){const cl=CLASSES[(c||S).cls];return cl&&cl.hd?+cl.hd:8}
function rdHdLeft(c){c=c||S;return Math.max(0,rdLvl(c)-(+c.hdUsed||0))}
function rdCon(c){return Math.floor(((+((c||S).attrs||{}).con||10)-10)/2)}

/* ---------- 🎲 dados de golpe ---------- */
async function rdHdAsk(auto){if(VIEW||!S)return;const left=rdHdLeft(),die=rdHdDie(),con=rdCon();
  if(!left){if(!auto)toast('No te quedan dados de golpe: se recuperan con un descanso largo');return}
  if(auto&&+S.hpCur>=+S.hpMax)return;
  const falta=Math.max(0,(+S.hpMax||0)-(+S.hpCur||0));const sug=Math.max(1,Math.min(left,Math.ceil(falta/Math.max(1,die/2+1+con))));
  const v=await cmbForm('🎲 Dados de golpe',`<p class="muted" style="font-size:.88em;margin-top:0">Te quedan <b>${left}</b> de ${rdLvl()} (d${die}${con?' '+sg(con)+' CON':''} cada uno). Te faltan ${falta} PG.</p>
    <label>¿Cuántos gastás?<input name="n" type="number" min="0" max="${left}" value="${auto?sug:1}"></label>`,'🎲 Tirar y curarme');
  if(!v)return;const n=Math.max(0,Math.min(left,Math.round(+v.n||0)));if(!n)return;
  const rolls=[];let tot=0;for(let i=0;i<n;i++){const x=r(die);rolls.push(x);tot+=Math.max(0,x+con)}
  const before=+S.hpCur||0;S.hpCur=Math.min(+S.hpMax||0,before+tot);S.hdUsed=(+S.hdUsed||0)+n;save();buildAll();
  const d=`${n}d${die}[${rolls.join(', ')}]${con?' '+(con>0?'+ ':'- ')+Math.abs(con*n):''}`;
  try{postRoll({k:'roll',l:'🎲 Dados de golpe ('+n+')',t:tot,d,dice:rolls.map(x=>[die,x]),c:S.name||''})}catch(e){}
  toast('❤️ +'+(S.hpCur-before)+' PG con '+n+' dado'+(n>1?'s':'')+' de golpe ('+S.hpCur+'/'+S.hpMax+')')}
function rdRestHooks(){const sr=$('shortRest'),lr=$('longRest');if(sr&&!sr._rd){const o=sr.onclick;sr._rd=1;sr.onclick=e=>{if(o)o(e);setTimeout(()=>rdHdAsk(true),300)}}
  if(lr&&!lr._rd){const o=lr.onclick;lr._rd=1;lr.onclick=e=>{if(!VIEW&&S)S.hdUsed=Math.max(0,(+S.hdUsed||0)-Math.max(1,Math.floor(rdLvl()/2)));if(o)o(e)}}
  const tr=sr&&sr.parentNode;if(tr&&!$('rdHdBtn'))tr.insertAdjacentHTML('beforeend','<button class="ghost" id="rdHdBtn" data-locked type="button"></button>');
  const b=$('rdHdBtn');if(b&&S){b.textContent='🎲 Dados de golpe ('+rdHdLeft()+'/'+rdLvl()+' d'+rdHdDie()+')';b.onclick=()=>rdHdAsk(false)}}
const _rdRestApply=rcRestApply;rcRestApply=function(R){_rdRestApply(R);try{if(R&&R.k==='short'&&S&&!VIEW&&(R.tg||[]).some(t=>t.key===MESA.uid&&t.id===S.id))setTimeout(()=>rdHdAsk(true),1500)}catch(e){}};

/* ---------- 🧪 usar objetos del inventario ---------- */
const RD_USE=[[/poci[oó]n de curaci[oó]n suprema/i,{h:'10d4+20',v:'Beber'}],[/poci[oó]n de curaci[oó]n superior/i,{h:'8d4+8',v:'Beber'}],[/poci[oó]n de curaci[oó]n mayor/i,{h:'4d4+4',v:'Beber'}],[/poci[oó]n de curaci[oó]n|healing potion/i,{h:'2d4+2',v:'Beber'}],
  [/antitoxina|ant[ií]doto/i,{v:'Tomar',m:'ventaja en salvaciones contra veneno durante 1 hora'}],[/pergamino/i,{v:'Leer',m:'lee el pergamino y lanza el conjuro (el pergamino se consume)'}],[/(^|[^a-záéíóúñ])raci[oó]n(es)?\b/i,{v:'Comer',m:'come una ración'}],
  [/poci[oó]n/i,{v:'Beber',m:'bebe la poción'}],[/fuego de alquimista/i,{v:'Lanzar',m:'arroja fuego de alquimista (ataque a distancia; 1d4 de fuego por turno)'}],[/agua bendita/i,{v:'Lanzar',m:'arroja agua bendita (2d6 radiante a infernales y no muertos)'}],
  [/kit de sanador|equipo de sanador/i,{v:'Usar',m:'usa el kit de sanador para estabilizar a alguien a 0 PG'}],[/\bbayas?\b/i,{h:'1',v:'Comer'}]];
function rdUseOf(it){if(!it||!it.name)return null;const nt=String(it.note||'');const hm=nt.match(/cura\s*(\d+d\d+(?:\s*\+\s*\d+)?|\d+)/i);if(hm)return{h:hm[1].replace(/\s+/g,''),v:'Usar'};const x=RD_USE.find(([re])=>re.test(it.name));return x?x[1]:null}
function rdUse(i){if(VIEW||!S)return;const it=S.inv[i];const u=rdUseOf(it);if(!it||!u)return;if(!(+it.qty>0))return toast('No te queda '+it.name);
  it.qty=(+it.qty||1)-1;let msg='';
  if(u.h){const R=rollFormula(u.h);const before=+S.hpCur||0;S.hpCur=Math.min(+S.hpMax||0,before+R.t);msg=(S.name||'')+' '+u.v.toLowerCase()+' '+it.name+': +'+(S.hpCur-before)+' PG';
    try{postRoll({k:'roll',l:'🧪 '+it.name,t:R.t,d:R.txt,dice:diceFromDetail(R.txt),c:S.name||''})}catch(e){}toast('❤️ '+msg+' ('+S.hpCur+'/'+S.hpMax+')')}
  else{msg=(S.name||'')+' '+u.m;try{xMsg('🧪 '+msg)}catch(e){}toast('🧪 '+msg)}
  if(+it.qty<=0&&!/m[aá]gic|recarga/i.test(it.note||''))S.inv.splice(i,1);save();buildAll()}

/* ---------- 🎒 peso y carga (kg, como el Manual en castellano) ---------- */
const RD_W=[[/paquete de explorador/i,29.5],[/paquete de mazmorre/i,30.5],[/paquete de sacerdote/i,12],[/paquete de erudito/i,5],[/paquete de ladr[oó]n/i,22],[/paquete de diplom/i,18],[/paquete de artista|paquete de animador/i,19],
  [/armadura de placas|^placas/i,32.5],[/bandas/i,30],[/cota de mallas/i,27.5],[/cota de anillas/i,20],[/semiplacas|media armadura/i,20],[/cota de escamas/i,22.5],[/coraza/i,10],[/camisote/i,10],[/pieles/i,6],[/cuero tachonado|tachonad/i,6.5],[/acolchad/i,4],[/armadura de cuero|^cuero/i,5],[/escudo/i,3],
  [/ballesta pesada/i,9],[/ballesta ligera/i,2.5],[/ballesta de mano/i,1.5],[/gran garrote/i,5],[/hacha a dos manos|gran hacha/i,3.5],[/mandoble|espad[oó]n/i,3],[/alabarda|guja|pica/i,3],[/hacha de (batalla|guerra)/i,2],[/martillo de guerra|martillo de batalla/i,1],[/martillo ligero/i,1],
  [/espada larga/i,1.5],[/cimitarra/i,1.5],[/espada corta/i,1],[/estoque/i,1],[/lucero del alba/i,2],[/maza/i,2],[/lanza de caballer/i,3],[/lanza/i,1.5],[/jabalina/i,1],[/tridente/i,2],[/l[aá]tigo/i,1.5],[/mangual/i,1],[/pico de guerra/i,1],[/hacha de mano|hacha/i,1],
  [/bast[oó]n/i,2],[/garrote/i,1],[/arco largo/i,1],[/arco corto|arco/i,1],[/daga|pu[ñn]al/i,.5],[/hoz/i,1],[/red\b/i,1.5],[/honda/i,0],
  [/flecha/i,.025],[/virote/i,.04],[/bala/i,.035],[/dardo/i,.125],[/cuerda/i,5],[/raci[oó]n|raciones/i,1],[/odre/i,2.5],[/cantimplora/i,1],[/antorcha/i,.5],[/saco de dormir|petate/i,3.5],[/manta/i,1.5],[/mochila/i,2.5],[/yesquero/i,.5],
  [/palanca|barreta/i,2.5],[/martillo/i,1.5],[/pit[oó]n|clavo/i,.125],[/farol|linterna/i,1],[/l[aá]mpara/i,.5],[/aceite/i,.5],[/frasco|botella/i,.5],[/poci[oó]n|antitoxina|ant[ií]doto|agua bendita|fuego de alquimista/i,.5],
  [/kit de sanador|equipo de sanador/i,1.5],[/herramientas de ladr[oó]n/i,.5],[/herramientas de/i,2.5],[/libro de conjuros/i,1.5],[/libro/i,2.5],[/tienda/i,10],[/caldero|olla/i,5],[/cadena/i,5],[/espejo/i,.25],[/candado|cerradura/i,.5],[/cofre/i,12.5],
  [/bolsa de componentes|canalizador|foco arcano|orbe|vara|varita/i,1],[/s[ií]mbolo sagrado|amuleto/i,.5],[/la[uú]d|viola|lira/i,1],[/flauta|zampo[ñn]a/i,.5],[/tambor/i,1.5],[/catalejo/i,.5],[/pala/i,2.5],[/pico de minero/i,5],[/garfio de escalada|garfio/i,2],[/silla de montar/i,12.5],
  [/ropa|ropas|traje|capa|t[uú]nica/i,1.5],[/pergamino|gema|anillo|carta|mapa|llave|tiza|vela/i,0]];
function rdWOf(it){const nt=String(it.note||'');const m=nt.match(/(\d+(?:[.,]\d+)?)\s*kg/i);if(m)return{w:+m[1].replace(',','.'),k:1};const lb=nt.match(/(\d+(?:[.,]\d+)?)\s*(lb|libras?)/i);if(lb)return{w:+lb[1].replace(',','.')*.45,k:1};
  const x=RD_W.find(([re])=>re.test(String(it.name||'')));return x?{w:x[1],k:1}:{w:0,k:0}}
function rdLoad(c){c=c||S;let kg=0,unk=0;(c.inv||[]).forEach(it=>{if(!it||!it.name)return;const q=Math.max(0,+it.qty||0);const w=rdWOf(it);if(!w.k){unk++;return}kg+=w.w*q});
  const coins=Object.values(c.coins||{}).reduce((a,b)=>a+(+b||0),0);kg+=coins*.01;const str=+((c.attrs||{}).str)||10;return{kg:Math.round(kg*10)/10,cap:str*7.5,str,unk}}
function rdLoadHtml(){if(!S)return'';const L=rdLoad();const f=n=>String(n).replace('.',',');let st='',cls='';
  if(L.kg>L.cap){st='⚠️ Sobrecargado: casi no puede moverse (5 pies)';cls='bad'}else if(L.kg>L.str*5){st='Muy cargado: −20 pies y desventaja en FUE, DES y CON (regla opcional)';cls='warn'}else if(L.kg>L.str*2.5){st='Cargado: −10 pies (regla opcional)';cls='warn'}
  return`<div class="rdLoad ${cls}">🎒 Carga: <b>${f(L.kg)} kg</b> de ${f(L.cap)} kg${st?` · ${st}`:''}${L.unk?`<small> · ${L.unk} objeto${L.unk>1?'s':''} sin peso conocido (poné “2 kg” en la nota)</small>`:''}</div>`}
const _rdBuildInv=buildInv;buildInv=function(){_rdBuildInv.apply(this,arguments);try{if(!S)return;const list=$('invList');
    list.querySelectorAll('.invrow').forEach((row,i)=>{const it=S.inv[i];const u=rdUseOf(it);if(u&&!row.querySelector('[data-rduse]')){const del=row.querySelector('[data-invdel]');const b=document.createElement('button');b.type='button';b.className='ghost rdUse';b.dataset.rduse=i;b.dataset.locked='';b.textContent=(u.h?'🧪 ':'✋ ')+u.v;if(del)row.insertBefore(b,del);else row.appendChild(b)}});
    let box=$('rdLoadBox');if(!box){list.insertAdjacentHTML('beforebegin','<div id="rdLoadBox"></div>');box=$('rdLoadBox')}box.innerHTML=rdLoadHtml()}catch(e){}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rduse]');if(!b)return;e.preventDefault();rdUse(+b.dataset.rduse)});
document.addEventListener('input',e=>{const d=e.target&&e.target.dataset;if(!d||VIEW)return;if(d.inv||d.coin||d.attr){clearTimeout(RD_T.l);RD_T.l=setTimeout(()=>{const b=$('rdLoadBox');if(b)b.innerHTML=rdLoadHtml()},400)}
  if(d.inv&&/:(name|note)$/.test(d.inv)){clearTimeout(RD_T.u);RD_T.u=setTimeout(()=>{if(!document.activeElement||!document.activeElement.dataset.inv)buildInv()},1500)}});
const RD_T={};
document.addEventListener('focusout',e=>{const d=e.target&&e.target.dataset;if(d&&d.inv&&/:(name|note)$/.test(d.inv))setTimeout(()=>{if(!(document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.inv))buildInv()},50)});

/* ---------- 🪽 altura y vuelo ---------- */
function rdAlt(p){return Math.max(0,+((p||{}).alt)||0)}
function rdFt(a,b){if(!a||!b)return 0;const g=cmbGrid();const gr=Math.round(Math.max(Math.abs(a.x-b.x)*g.gw,Math.abs(a.y-b.y)*g.gh))*5;const v=Math.abs(rdAlt(a)-rdAlt(b));return v?Math.round(Math.hypot(gr,v)/5)*5:gr}
function rdAdj(a,b){const g=cmbGrid();return Math.max(Math.abs(a.x-b.x)*g.gw,Math.abs(a.y-b.y)*g.gh)<=1.25&&Math.abs(rdAlt(a)-rdAlt(b))<=5}
rxAllyNear=function(tg,meId){try{const p=cmbP(xTk(tg));if(!p)return false;return tokList().some(t=>((t.t==='c'&&!(+t.c.hpCur<=0))||(t.t==='f'&&t.f.own&&+t.f.hp>0))&&t.id!==meId&&xTk(t)!==xTk(tg)&&mOf(t.p)===mOf(p)&&rdAdj(t.p,p))}catch(e){return false}};
function rdSetAlt(t,v){v=Math.max(0,Math.min(5000,Math.round((+v||0)/5)*5));if(t.t==='c'){const p=posOf(t.key,t.id);if(p)setPos(t.key,t.id,Object.assign({},p,{alt:v}))}else setFicha(t.id,{alt:v});if(v)toast('🪽 '+(t.t==='f'?(t.f.name||'Ficha'):(t.c.name||''))+' a '+v+' pies de altura');else toast('🦶 En el suelo')}

/* ---------- ⚔️ flanqueo (regla opcional del master) ---------- */
function rdRules(){return(MAP.metas&&MAP.metas._rules)||{}}
function rdSide(t){return t.t==='c'||(t.t==='f'&&!!t.f.own)?'pj':'mon'}
function rdFlankBy(s,tg){if(!s||!tg)return null;const sp=s.p,tp=tg.p;if(!rdAdj(sp,tp))return null;const g=cmbGrid();const side=rdSide(s);const va=[(sp.x-tp.x)*g.gw,(sp.y-tp.y)*g.gh];const la=Math.hypot(...va)||1;
  return tokList().find(t=>{if(xTk(t)===xTk(s)||xTk(t)===xTk(tg)||rdSide(t)!==side||mOf(t.p)!==mOf(tp))return false;if(t.t==='c'?+t.c.hpCur<=0:!(+t.f.hp>0))return false;if(!rdAdj(t.p,tp))return false;
    const vb=[(t.p.x-tp.x)*g.gw,(t.p.y-tp.y)*g.gh];const lb=Math.hypot(...vb)||1;return(va[0]*vb[0]+va[1]*vb[1])/(la*lb)<=-.7})||null}
function rdFlankApply(o){if(!o||o.k!=='atk'||o.flk||(o.u&&o.u!==MESA.uid)||!Array.isArray(o.g)||o.g.length!==1)return;o.flk=1;if(!rdRules().flank)return;
  const s=rxSrcTok(o);if(!s)return;const tg=tokList().find(t=>xTk(t)===xTk(o.g[0]));if(!tg)return;const ally=rdFlankBy(s,tg);if(!ally)return;
  const m=String(o.d||'').match(/^\[(\d+)(?:,\s*(\d+))?\]\s*(ventaja|desventaja)?/);if(!m)return;const a=+m[1],b=m[2]?+m[2]:null,mode=m[3]||'';const an=ally.t==='c'?ally.c.name:ally.f.name;
  if(mode==='ventaja')return;const rest=String(o.d).slice(m[0].length);
  if(mode==='desventaja'){const used=Math.min(a,b);o.t=(+o.t||0)+(a-used);o.nat=a;o.d=`[${a}] (flanqueo anula la desventaja) ${rest}`;o.dice=[[20,a]]}
  else{const n2=r(20);const best=Math.max(a,n2);o.t=(+o.t||0)+(best-a);o.nat=best;o.d=`[${a}, ${n2}] ventaja por flanqueo ${rest}`;o.dice=[[20,a],[20,n2]]}
  o.l=String(o.l||'')+' ⚔️';setTimeout(()=>toast('⚔️ Flanqueo con '+(an||'un aliado')+': ventaja'),300)}
const _rdVer=xVerdict;xVerdict=function(o){try{rdFlankApply(o)}catch(e){}return _rdVer(o)};

/* ---------- 📍 marcar un punto (mantené apretado el mapa) ---------- */
function rdPingDraw(P){if(!P||(P.m||'main')!==(MAP.view||'main'))return;const st=$('mapStage');if(!st)return;const d=document.createElement('div');d.className='rdPing';d.style.left=(P.x*100)+'%';d.style.top=(P.y*100)+'%';
  d.innerHTML=`<i></i><i></i><b>${esc(P.n||'')}</b>`;st.appendChild(d);setTimeout(()=>d.remove(),4200)}
function rdPingSend(x,y){const n=(!VIEW&&S&&S.name)||myName();const P={x:+x.toFixed(4),y:+y.toFixed(4),m:MAP.view||'main',n};rdPingDraw(P);try{xMsg('📍 '+n+' marca un lugar en el mapa',{ev:'ping',Pg:P})}catch(e){}if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}}
(function rdPingEv(){const st=$('mapStage');if(!st)return;let T=null,sx=0,sy=0;const stop=()=>{clearTimeout(T);T=null};
  st.addEventListener('pointerdown',e=>{if(e.button>0)return;const tg=e.target;if(tg.closest('[data-tk],button,input,select,textarea,.lkD,#mapMini'))return;const pad=$('xPad');if(pad&&!pad.hidden&&pad.dataset.m)return;try{if(VIS.edit||XS.dtEdit||(typeof RE!=='undefined'&&RE.fog.edit))return}catch(x){}
    sx=e.clientX;sy=e.clientY;stop();T=setTimeout(()=>{T=null;const R=st.getBoundingClientRect();if(!R.width)return;rdPingSend(Math.min(1,Math.max(0,(sx-R.left)/R.width)),Math.min(1,Math.max(0,(sy-R.top)/R.height)));st._rdNoCtx=Date.now()},550)},true);
  st.addEventListener('pointermove',e=>{if(T&&Math.hypot(e.clientX-sx,e.clientY-sy)>10)stop()},true);['pointerup','pointercancel','pointerleave'].forEach(k=>st.addEventListener(k,stop,true));
  st.addEventListener('contextmenu',e=>{if(st._rdNoCtx&&Date.now()-st._rdNoCtx<1500)e.preventDefault()})})();

/* ---------- 🐾 invocaciones y compañeros del jugador ---------- */
const _rdTokList=tokList;tokList=function(){const L=_rdTokList.apply(this,arguments);try{L.forEach(t=>{if(t.t==='f'&&t.f.own&&t.f.own===MESA.uid){t.mv=true;t.own=1}})}catch(e){}return L};
function rdSummon(){if(!MESA.db)return toast('Entrá a una sala para usar el mapa');if(!MAP.open)return toast('Abrí el mapa primero');const me=!VIEW&&S&&!isBlankChar(S)?S:null;
  const p=me?posOf(MESA.uid,me.id):null;if(!mapBoss()&&(!p||mOf(p)!==MAP.view))return toast('Poné a tu personaje en este mapa primero');
  const b=xModal('🐾 Invocación o compañero',`<p class="muted" style="font-size:.88em;margin-top:0">Elegí la criatura (familiar, compañero animal, bestia invocada…). Aparece al lado de ${me?esc(me.name):'tu personaje'} y la movés vos.</p>
    <input id="rdSmQ" type="search" placeholder="Buscar: lobo, búho, oso, elemental…" style="width:100%"><label style="display:flex;gap:6px;align-items:center;margin:6px 0">Nombre <input id="rdSmN" maxlength="30" placeholder="(opcional) ej: Sombra" style="flex:1"></label><div id="rdSmL" class="rdSmL"></div>`,{});
  const draw=()=>{const q=($('rdSmQ').value||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');const L=MONS.filter(m=>{const t=(m.n+' '+m.t+' '+(m.e||'')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');return q?t.includes(q):/Bestia|Feérico|Celestial|Elemental|Infernal/.test(m.t)&&crNum(m.cr)<=2})
      .sort((a,b)=>crNum(a.cr)-crNum(b.cr)||a.n.localeCompare(b.n)).slice(0,60);
    $('rdSmL').innerHTML=L.map(m=>`<button type="button" data-sm="${esc(m.i)}"><span>${MON_EM[m.t]||'👹'}</span><span>${esc(m.n)}<small>${esc(m.t)} · VD ${crTxt(m.cr)} · CA ${m.ac} · ${m.hp} PG</small></span></button>`).join('')||'<p class="muted">No encontré ninguna.</p>';
    $('rdSmL').querySelectorAll('[data-sm]').forEach(x=>x.onclick=()=>{const m=monById(x.dataset.sm);if(!m)return;const nm=($('rdSmN').value||'').trim().slice(0,30)||m.n;xClose();(typeof zSumEdit==='function'?zSumEdit:rdSummonPlace)(m,nm,p,me)})};
  $('rdSmQ').oninput=draw;draw()}
function rdSummonPlace(m,nm,p,me){const g=cmbGrid();const base=p||{x:.5,y:.5};const id='sm_'+MESA.uid.slice(0,8)+'_'+Date.now().toString(36);const sz={T:.5,S:1,M:1,L:2,H:3,G:4}[m.sz]||1;
  const occ=tokList().map(t=>t.p);let best=null;for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1],[2,0],[0,2]]){const x=base.x+dx/g.gw,y=base.y+dy/g.gh;if(x<0||y<0||x>1||y>1)continue;if(!occ.some(q=>Math.abs(q.x-x)*g.gw<.6&&Math.abs(q.y-y)*g.gh<.6)){best={x,y};break}}best=best||{x:Math.min(.98,base.x+1/g.gw),y:base.y};
  setFicha(id,{img:(MAP.metas._monimg||{})[m.i]||'',em:MON_EM[m.t]||'🐾',mon:m.i,name:nm,ac:m.ac,hp:m.hp,hpMax:m.hp,x:best.x,y:best.y,s:Math.max(.02,sz*1.05/g.gw),m:MAP.view||'main',at:Date.now(),own:MESA.uid,ownN:me?me.name:myName()});
  MAP.sel={t:'f',id};renderTokens();try{xMsg('🐾 '+(me?me.name:myName())+' invoca a '+nm+(nm!==m.n?' ('+m.n+')':''))}catch(e){}toast('🐾 '+nm+' está en el mapa: arrastrala para moverla')}

/* ---------- barra de la ficha: altura, stats de tu invocación ---------- */
const _rdSelHtml=cmbSelHtml;cmbSelHtml=function(t){let h='';try{h=_rdSelHtml(t)||''}catch(e){}try{if(t&&t.mv){const a=rdAlt(t.p);h=`<span style="white-space:nowrap" title="Altura (volando, en un balcón…)">🪽 <input type="number" data-rdalt="${esc(tkey(t))}" min="0" step="5" value="${a||''}" placeholder="0" style="width:58px"> pies</span>`+h}
    if(t&&t.t==='f'&&t.own&&!mapBoss()&&(t.f.mon||t.f.cat))h=`<button data-a="stats">📖 Stats</button>`+h}catch(e){}return h};
document.addEventListener('change',e=>{const i=e.target;if(!i||!i.dataset||i.dataset.rdalt==null)return;const t=tokList().find(x=>tkey(x)===i.dataset.rdalt);if(t)rdSetAlt(t,i.value)});
const _rdRenderTok=renderTokens;renderTokens=function(){_rdRenderTok.apply(this,arguments);try{const box=$('mapTokens');if(!box)return;tokList().forEach(t=>{const el=box.querySelector(`[data-tk="${CSS.escape(tkey(t))}"]`);if(!el)return;const a=rdAlt(t.p);let b=el.querySelector('.rdAltB');
    if(a){if(!b){b=document.createElement('span');b.className='rdAltB';el.appendChild(b)}if(b.textContent!=='🪽'+a)b.textContent='🪽'+a}else if(b)b.remove();
    let o=el.querySelector('.rdOwnB');if(t.t==='f'&&t.f.own){if(!o){o=document.createElement('span');o.className='rdOwnB';o.textContent='🐾';el.appendChild(o)}}else if(o)o.remove()})}catch(e){}};

/* ---------- 🎲 generadores para el master ---------- */
const RD_NOM={humano:[['Aldric','Bram','Cedric','Dorian','Edgar','Fabián','Gael','Hugo','Ivo','Joran','Lucan','Marcus','Nicanor','Osric','Rodrigo','Silas','Tobías','Ulric','Valerio','Wendel'],['Alina','Brisa','Celia','Delfina','Elena','Fiora','Gema','Helena','Inés','Jimena','Lucía','Marta','Nerea','Olivia','Rosa','Sabina','Tamara','Úrsula','Vera','Yara'],['Ashford','Blackwood','Cuervo','del Valle','Fuentes','Granados','Hierro','Lobo','Montes','Navarro','Piedrafría','Quintana','Roble','Salazar','Torres','Vega']],
  elfo:[['Aelar','Berrian','Carric','Erevan','Galinndan','Hadarai','Ivellios','Laucian','Mindartis','Paelias','Quarion','Riardon','Soveliss','Thamior','Varis'],['Adrie','Birel','Caelynn','Drusilia','Enna','Felosial','Ielenia','Keyleth','Leshanna','Lia','Meriele','Naivara','Quelenna','Sariel','Valanthe'],['Amakiir','Galanodel','Holimion','Ilphelkiir','Liadon','Meliamne','Naïlo','Siannodel','Xiloscient']],
  enano:[['Adrik','Baern','Bruenor','Dain','Eberk','Flint','Gardain','Harbek','Kildrak','Morgran','Orsik','Rurik','Thorin','Tordek','Vondal'],['Amber','Bardryn','Dagnal','Eldeth','Falkrunn','Gunnloda','Helja','Hlin','Kathra','Mardred','Riswynn','Torbera','Vistra'],['Balderk','Barbadura','Fireforge','Gorunn','Hachapiedra','Ironfist','Martillo Hondo','Rumnaheim','Yunquenegro']],
  mediano:[['Alton','Cade','Eldon','Garret','Lyle','Merric','Milo','Osborn','Perrin','Reed','Roscoe','Wellby'],['Andry','Bree','Callie','Cora','Euphemia','Jillian','Kithri','Lavinia','Merla','Nedda','Paela','Seraphina','Verna'],['Brushgather','Buenbarril','Colinaverde','Hojatierna','Tealeaf','Thorngage','Tosscobble','Underbough']],
  orco:[['Dench','Feng','Gell','Henk','Holg','Imsh','Keth','Krusk','Mhurren','Ront','Shump','Thokk','Grommash','Urzug'],['Baggi','Emen','Engong','Kansif','Myev','Neega','Ovak','Ownka','Shautha','Sutha','Vola','Yevelda'],['del Colmillo Roto','Sangrenegra','Rompecráneos','del Clan Ceniza','Mataosos','Ojo de Piedra']],
  gnomo:[['Alston','Boddynock','Dimble','Eldon','Fonkin','Frug','Gerbo','Gimble','Glim','Jebeddo','Orryn','Roondar','Seebo','Zook'],['Bimpnottin','Breena','Caramip','Carlin','Donella','Ellyjobell','Lilli','Loopmottin','Nissa','Nyx','Orla','Roywyn','Tana','Zanna'],['Beren','Daergel','Folkor','Garrick','Nackle','Murnig','Ningel','Raulnor','Scheppen','Timbers','Turen']],
  tiefling:[['Akmenos','Amnon','Barakas','Damakos','Ekemon','Iados','Kairon','Leucis','Melech','Mordai','Morthos','Pelaios','Skamos','Therai'],['Akta','Anakis','Bryseis','Criella','Damaia','Ea','Kallista','Lerissa','Makaria','Nemeia','Orianna','Phelaia','Rieta'],['Esperanza','Gloria','Penitencia','Tormento','Canción','Temor','Ruina','Duda','Desdicha']],
  dracónido:[['Arjhan','Balasar','Bharash','Donaar','Ghesh','Heskan','Kriv','Medrash','Mehen','Nadarr','Pandjed','Patrin','Rhogar','Shamash','Torinn'],['Akra','Biri','Daar','Farideh','Harann','Havilar','Jheri','Kava','Korinn','Mishann','Nala','Perra','Raiann','Sora','Surina','Thava'],['Clethtinthiallor','Daardendrian','Delmirev','Drachedandion','Kepeshkmolik','Kimbatuul','Linxakasendalor','Myastan','Nemmonis','Yarjerit']]};
const RD_OFI=['herrero','tabernera','guardia de la ciudad','sacerdote del templo','mercader de especias','ladronzuela','cazador','pescadora','escriba','boticario','granjero','mercenaria','bardo ambulante','noble venido a menos','contrabandista','sepulturero','cartógrafa','alquimista','herbolaria','capitán de barco'];
const RD_RAS=['habla muy rápido y no termina las frases','desconfía de todo el que lleve armas','se ríe de sus propios chistes','tiene una cicatriz y cuenta una historia distinta cada vez','colecciona algo raro (dientes, llaves, botones)','es amable pero miente fatal','debe plata a alguien peligroso','quiere salir del pueblo a toda costa','siempre está comiendo algo','repite lo último que le dicen','es muy religioso y lo menciona todo el tiempo','anota todo en una libreta','tartamudea cuando está nervioso','trata a todos de “jefe”','está enamorado de alguien del grupo a primera vista','sabe un secreto del lugar y lo vende caro'];
const RD_TAB=[[['Dragón','m'],['Grifo','m'],['Jabalí','m'],['Cuervo','m'],['Ciervo','m'],['Lobo','m'],['Barril','m'],['Caldero','m'],['Yunque','m'],['Pony','m'],['Trasgo','m'],['Unicornio','m'],['Jarra','f'],['Sirena','f'],['Cabra','f'],['Doncella','f'],['Linterna','f'],['Espada','f'],['Corona','f'],['Rana','f'],['Hidra','f'],['Mantícora','f']],
  [['Dormido','Dormida'],['Borracho','Borracha'],['Tuerto','Tuerta'],['Dorado','Dorada'],['Sonriente','Sonriente'],['Cojo','Coja'],['Ahogado','Ahogada'],['Bailarín','Bailarina'],['Oxidado','Oxidada'],['Risueño','Risueña'],['Gordo','Gorda'],['Errante','Errante'],['Rojo','Roja'],['Plateado','Plateada'],['Hambriento','Hambrienta'],['Silencioso','Silenciosa']]];
const RD_TABX=['Se sirve un guiso que nadie sabe de qué es.','El dueño es un exaventurero que no para de contar batallitas.','Hay apuestas de pulseadas en el fondo.','Tiene habitaciones baratas pero los colchones tienen pulgas.','Un bardo desafinado toca toda la noche.','La cerveza es aguada pero el vino es excelente.','Hay un tablón con trabajos y recompensas.','Un grupo de mercenarios mira mal a los forasteros.','Se rumorea que en el sótano hay un pasadizo.','La dueña sabe todos los chismes del pueblo.'];
const RD_CLI={pri:['templado y soleado','nublado y fresco','lluvia suave','chaparrones de tarde','ventoso','niebla por la mañana'],ver:['caluroso y despejado','calor agobiante','tormenta eléctrica a la tarde','húmedo y nublado','brisa fresca','calor seco'],oto:['fresco y nublado','lluvia constante','viento fuerte','niebla espesa','días soleados y noches frías','llovizna'],inv:['helada','nevada ligera','tormenta de nieve','frío seco y despejado','aguanieve','viento helado']};
const RD_CLIE={'lluvia':'Lluvia: desventaja en Percepción por vista y oído; apaga llamas expuestas.','constante':'Lluvia: desventaja en Percepción por vista y oído; apaga llamas expuestas.','tormenta':'Tormenta: muy oscurecido a distancia, desventaja en ataques a distancia y en Percepción.','niebla':'Niebla: zona ligeramente oscurecida (o muy, si es espesa).','viento':'Viento fuerte: desventaja en ataques con armas a distancia; dispersa nieblas y gases; apaga llamas.','nevada':'Nieve: terreno difícil donde se acumula; desventaja en Percepción por vista.','nieve':'Nieve: terreno difícil donde se acumula; desventaja en Percepción por vista.','helada':'Frío extremo: salvación de CON CD 10 por hora sin abrigo o un nivel de agotamiento.','agobiante':'Calor extremo: salvación de CON por hora sin agua o un nivel de agotamiento (desventaja con armadura media o pesada).'};
const rdPick=a=>a[Math.floor(Math.random()*a.length)];
function rdNpc(race){const k=race&&RD_NOM[race]?race:rdPick(Object.keys(RD_NOM));const R=RD_NOM[k];const f=Math.random()<.5;return{n:rdPick(f?R[1]:R[0])+' '+rdPick(R[2]),r:k,s:f?'mujer':'hombre',o:rdPick(RD_OFI),t:rdPick(RD_RAS)}}
function rdTavern(){const[n,g]=rdPick(RD_TAB[0]);const a=rdPick(RD_TAB[1]);return{n:(g==='m'?'El ':'La ')+n+' '+(g==='m'?a[0]:a[1]),x:rdPick(RD_TABX),p:rdPick(['barata (2 pp la noche)','modesta (5 pp la noche)','cómoda (8 pp la noche)','cara (2 po la noche)'])}}
function rdWeather(se){const s=se&&RD_CLI[se]?se:rdPick(Object.keys(RD_CLI));const w=rdPick(RD_CLI[s]);const fx=Object.entries(RD_CLIE).find(([k])=>w.includes(k));return{w,s,fx:fx?fx[1]:'Sin efectos de juego.'}}
function rdGen(tab){tab=tab||RD_T.gen||'npc';RD_T.gen=tab;const raceSel=RD_T.race||'';const se=RD_T.se||'';
  const tabs=`<div class="rxTabs">${[['npc','🧑 PNJ'],['tab','🍺 Taberna'],['cli','🌦️ Clima']].map(([k,n])=>`<button type="button" data-rg="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}</div>`;
  let body='',say='';
  if(tab==='npc'){const L=[0,1,2].map(()=>rdNpc(raceSel));body=`<label>Raza<select id="rdRace"><option value="">Cualquiera</option>${Object.keys(RD_NOM).map(k=>`<option${k===raceSel?' selected':''}>${k}</option>`).join('')}</select></label>`+L.map(p=>`<div class="rcPm"><b>${esc(p.n)}</b> <small class="muted">${p.r}, ${p.s}</small><br>${esc(p.o[0].toUpperCase()+p.o.slice(1))}: ${esc(p.t)}.</div>`).join('');say=L[0].n}
  if(tab==='tab'){const L=[0,1,2].map(rdTavern);body=L.map(t=>`<div class="rcPm"><b>🍺 ${esc(t.n)}</b> <small class="muted">· ${t.p}</small><br>${esc(t.x)}</div>`).join('');say='🍺 '+L[0].n}
  if(tab==='cli'){const W=rdWeather(se);body=`<label>Estación<select id="rdSe"><option value="">Cualquiera</option>${[['pri','Primavera'],['ver','Verano'],['oto','Otoño'],['inv','Invierno']].map(([k,n])=>`<option value="${k}"${k===se?' selected':''}>${n}</option>`).join('')}</select></label><div class="rcPm"><b>🌦️ ${esc(W.w[0].toUpperCase()+W.w.slice(1))}</b><br><small>${esc(W.fx)}</small></div>`;say='🌦️ Clima de hoy: '+W.w+'. '+W.fx}
  const b=xModal('🎲 Generadores',tabs+body+`<div class="xbtns"><button type="button" class="go" data-rg="again">🎲 Otra vez</button>${tab==='cli'?'<button type="button" data-rg="say">📢 Contárselo a la mesa</button>':''}</div>`,{});
  b.querySelectorAll('[data-rg]').forEach(x=>x.onclick=()=>{const a=x.dataset.rg;if(a==='say'){try{xMsg(say)}catch(e){}toast('📢 Enviado');return}rdGen(a==='again'?tab:a)});
  const rs=b.querySelector('#rdRace');if(rs)rs.onchange=()=>{RD_T.race=rs.value;rdGen('npc')};const ss=b.querySelector('#rdSe');if(ss)ss.onchange=()=>{RD_T.se=ss.value;rdGen('cli')}}

/* ---------- avisos y menú ---------- */
const _rdOnMsg=cmbOnMsg;cmbOnMsg=function(d){try{if(d.ev==='ping'&&d.Pg){rdPingDraw(d.Pg);if((d.Pg.m||'main')!==(MAP.view||'main'))toast('📍 '+(d.Pg.n||'Alguien')+' marcó un lugar en otro mapa');else try{xChime()}catch(e){}return}}catch(e){}return _rdOnMsg(d)};
const _rdXMenu=xMenu;xMenu=function(){_rdXMenu.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m)return;const boss=mapBoss();const R=rdRules();
    const it=(x,ic,t,sub)=>`<button type="button" data-rdm="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;
    m.insertAdjacentHTML('afterbegin',it('sum','🐾','Invocación o compañero','Familiar, compañero animal o bestia invocada que movés vos')+it('ping','📍','Marcar un lugar','Mantené apretado el mapa para que todos lo vean'));
    if(boss)m.insertAdjacentHTML('beforeend',it('gen','🎲','Generadores','Nombres de PNJ, tabernas y clima')+it('flank','⚔️','Flanqueo: '+(R.flank?'SÍ':'NO'),'Regla opcional: dos aliados enfrentados dan ventaja'));
    m.querySelectorAll('[data-rdm]').forEach(x=>x.onclick=async()=>{const a=x.dataset.rdm;xClose();
      if(a==='sum')return rdSummon();if(a==='gen')return rdGen();if(a==='ping')return toast('📍 Mantené apretado un lugar del mapa (medio segundo) y a todos les aparece la marca');
      if(a==='flank'){const n=Object.assign({},rdRules(),{flank:R.flank?0:1});MAP.metas._rules=n;try{await MESA.db.doc('mapameta/_rules').set(n)}catch(e){}toast(n.flank?'⚔️ Flanqueo activado: si un aliado está del otro lado del enemigo, ventaja':'⚔️ Flanqueo desactivado');try{xMsg(n.flank?'⚔️ El master activó la regla de flanqueo':'⚔️ El master desactivó la regla de flanqueo')}catch(e){}}})}catch(e){}};
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}
const _rdBuildAll=buildAll;buildAll=function(){_rdBuildAll.apply(this,arguments);try{rdRestHooks()}catch(e){}};
try{rdRestHooks()}catch(e){}
/* ---- ajuste manual de vida del master sobre un personaje ajeno: se ve al instante ---- */
(function(){const _mh=manualHp;
manualHp=function(e,v){if(!e||e.mine||!mapBoss()||!MESA.db)return _mh(e,v);
  const mx=+e.char.hpMax||0,prev=+e.char.hpCur||0,nv=Math.max(0,Math.min(mx||9999,prev+v));const t0=Date.now();
  postRoll({k:v>0?'heal':'dmg',man:1,l:'Ajuste de vida del master',t:Math.abs(v),d:(v>0?'+':'−')+Math.abs(v)+' PV',c:'Master',g:[{t:'c',key:e.key,id:e.char.id,n:e.char.name||''}],dice:[]});
  try{const d=MESA.docs[e.key];const str=typeof d.chars==='string';const cs=parseJ(d.chars)||[];const c=cs.find(x=>x&&x.id===e.char.id);if(c){c.hpCur=nv;d.chars=str?JSON.stringify(cs):cs}}catch(x){}
  e.char.hpCur=nv;toast((v>0?'💚 +':'💥 −')+Math.abs(v)+' PV → '+(e.char.name||'')+' '+nv+'/'+mx);
  const roll=($('msRoll')||{}).innerHTML||'';try{openMini(e.key,e.char.id);if($('msRoll'))$('msRoll').innerHTML=roll}catch(x){}try{renderTokens()}catch(x){}
  const k=e.key,pl=e.player||'el jugador';clearTimeout((window.RD_HPW||{})[k]);window.RD_HPW=window.RD_HPW||{};
  RD_HPW[k]=setTimeout(()=>{const d=MESA.docs[k];if(!d||(+d.updated||0)<t0)toast('⏳ '+pl+' no tiene la app abierta ahora: el cambio de vida se le aplica solo cuando entre',6000)},15000)}})();
