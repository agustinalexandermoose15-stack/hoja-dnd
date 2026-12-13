/* ======= ✨ Extras de D&D: CA, estados, concentración, muerte, áreas, salvaciones, oscuridad, trampas, terreno, secretas, encuentros, XP, botín, diario y sonido ======= */
const XS={crit:false,last:null,pre:null,secret:(()=>{try{return localStorage.getItem('xSecret')==='1'}catch(e){return false}})(),secDocs:{},areas:{},placing:null,dtEdit:false,hdSent:new Set(),dsAsk:'',once:new Set(),
  snd:{on:(()=>{try{return localStorage.getItem('xSnd')!=='0'}catch(e){return true}})(),vol:(()=>{try{const v=localStorage.getItem('xVol');return v==null?.6:+v}catch(e){return .6}})(),ctx:null,cur:'',nodes:[],timers:[]}};
const xTk=t=>t.t+':'+(t.key||'')+':'+t.id;
const xAbIdx={str:0,dex:1,con:2,int:3,wis:4,cha:5};
const xAbName={str:'FUE',dex:'DES',con:'CON',int:'INT',wis:'SAB',cha:'CAR'};
const xSvMap={'Fuerza':'str','Destreza':'dex','Constitución':'con','Inteligencia':'int','Sabiduría':'wis','Carisma':'cha'};
function xSave(){try{stampCur();DB.updated=Date.now();localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}try{if(typeof cloudSchedule==='function')cloudSchedule();if(typeof mesaSchedule==='function')mesaSchedule()}catch(e){}}
function xRefreshMine(c){try{if(!VIEW&&S&&c&&S.id===c.id)buildAll()}catch(e){}try{renderTokens()}catch(e){}}
function xMod(score){return Math.floor(((+score||10)-10)/2)}
function xParse(v){const n=String(v==null?'':v).match(/-?\d+/);return n?+n[0]:0}
/* un evento se aplica una sola vez por cuenta, aunque la tengas abierta en el celu y en la compu */
async function xOnce(key){if(XS.once.has(key))return false;XS.once.add(key);if(!MESA.db||!MESA.uid)return true;const mk='tiradasap/'+MESA.uid+'_'+String(key).replace(/[^\w-]/g,'_').slice(0,120);
  try{const s=await MESA.db.doc(mk).get();if(s&&s.exists)return false;await MESA.db.doc(mk).set({at:Date.now()})}catch(e){return false}return true}
function xMyChar(key,id){return key===MESA.uid?DB.chars.find(c=>c.id===id)||null:null}
function xMsg(m,o){try{postRoll(Object.assign({k:'msg',m},o||{}))}catch(e){}}
/* ---------- modal propio ---------- */
function xModal(title,html,opts){opts=opts||{};let m=$('xModal');if(!m){m=document.createElement('div');m.id='xModal';document.body.appendChild(m)}
  m.innerHTML=`<div class="xm${opts.wide?' wide':''}"><div class="xmh"><b>${title}</b><button type="button" class="xmX" aria-label="Cerrar">✕</button></div><div class="xmb">${html}</div></div>`;m.hidden=false;
  const close=()=>{m.hidden=true;m.innerHTML='';if(opts.onClose)try{opts.onClose()}catch(e){}};m.querySelector('.xmX').onclick=close;m.onclick=e=>{if(e.target===m)close()};m._close=close;return m.querySelector('.xmb')}
function xClose(){const m=$('xModal');if(m&&m._close)m._close()}
function xAsk1(title,html,btn){return new Promise(res=>{const b=xModal(title,`<p>${html}</p><div class="cab"><button class="go" data-v="1">${btn}</button></div>`,{onClose:()=>res(false)});b.querySelector('[data-v]').onclick=()=>{const m=$('xModal');m.hidden=true;m.innerHTML='';m._close=null;res(true)}})}

/* =================== 1) Ataque contra CA + crítico =================== */
function xNat(o){if(+o.nat)return +o.nat;const d=(o.dice||[]).find(x=>+x[0]===20);return d?+d[1]:0}
function xAcOf(t){if(t.t==='f'){const f=MAP.fichas[t.id]||{};const fb=kFbf(t.id,'ac');if(+f.ac>0)return +f.ac+fb;const m=f.mon&&monById(f.mon);return m?xParse(m.ac)+fb:0}
  const e=mapChars().find(x=>x.key===t.key&&x.char.id===t.id);return e?xParse(e.char.ac)+kBf('ac',e.char):0}
function xVerdict(o){const nat=xNat(o);const tot=+o.t||0;return(o.g||[]).map(t=>{const ac=xAcOf(t);let r='?';if(nat===20)r='crit';else if(nat===1)r='miss';else if(ac>0)r=tot>=ac?'hit':'miss';return{n:t.n,ac,r,tk:xTk(t)}})}
function xVerdictHtml(d){if(!Array.isArray(d.h)||!d.h.length)return'';return'<br><small>'+d.h.map(h=>(h.r==='crit'?'💥 ¡CRÍTICO a ':h.r==='hit'?'✅ Le pega a ':h.r==='miss'?'❌ Falla a ':'❔ ')+esc(h.n)+(h.ac&&!d.sec?' (CA '+h.ac+')':'')).join(' · ')+'</small>'}
/* =================== 10) Tiradas secretas del master =================== */
function xSecretOn(){return XS.secret&&mapBoss()}
const _xPostRoll=postRoll;
postRoll=function(o){try{if(o&&o.k==='atk'&&Array.isArray(o.g)&&o.g.length){o.h=xVerdict(o);const hit=o.h.filter(h=>h.r==='hit'||h.r==='crit');
      XS.last={at:Date.now(),hit:hit.map(h=>h.tk),cr:o.h.some(h=>h.r==='crit'),h:o.h,t:+o.t||0};
      toast(o.h.map(h=>(h.r==='crit'?'💥 ¡Crítico! ':h.r==='hit'?'✅ Pega a ':h.r==='miss'?'❌ Falla a ':'❔ ')+h.n+(h.ac?' (CA '+h.ac+')':'')).join(' · '))}
    if(o&&o.k==='dmg'&&XS.crit)o.cr=1;
    if(o&&(o.k==='dmg'||o.k==='atk'||o.k==='roll'))xConcFromRoll(o)}catch(e){}
  if(o&&xSecretOn()&&(o.k==='roll'||o.k==='atk')){const id='sec_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const doc=Object.assign({u:MESA.uid,p:myName(),c:(VIEW?'':(S&&S.name)||''),at:Date.now(),sec:1},o);
    XS.secDocs[id]=doc;RLOG.docs[id]=doc;RLOG.seen.add(id);try{renderLog()}catch(e){}
    try{const nw=Date.now();if(!XS.secLast||nw-XS.secLast>4000){XS.secLast=nw;_xPostRoll({k:'msg',m:'🎲 El máster tiró algo en secreto…',secN:1})}}catch(e){}if(o.k==='atk'&&o.g&&o.g.length)setTimeout(()=>toast('🤫 Tirada secreta: solo la ves vos'),1900);return}
  return _xPostRoll(o)};
const _xRollFormula=rollFormula;
rollFormula=function(s,c){return _xRollFormula(s,c||XS.crit)};
/* cuando vas a tirar daño después de un ataque, ya quedan marcados los que le pegaste (y el crítico) */
const _xPick=pickTargets;
pickTargets=function(kind,title,pcFirst){const pr=_xPick(kind,title,pcFirst);let L=null,pre=null;
  try{const list=$('tpList');L=XS.last&&Date.now()-XS.last.at<150e3?XS.last:null;pre=XS.pre&&Date.now()-XS.pre.at<300e3?XS.pre:null;
    const want=new Set([...(kind==='dmg'&&L?L.hit:[]),...(pre?pre.tks:[])]);
    if(want.size)list.querySelectorAll('label[data-t]').forEach(l=>{let t=null;try{t=JSON.parse(l.dataset.t)}catch(e){}if(t&&want.has(xTk(t))){const cb=l.querySelector('input');cb.checked=true;l.classList.add('on')}});
    if(!mapBoss())list.querySelectorAll('label[data-t]').forEach(l=>{let t=null;try{t=JSON.parse(l.dataset.t)}catch(e){}const f=t&&t.t==='f'&&MAP.fichas[t.id];if(f&&f.hd&&!f.hd.rv)l.remove()});
    if(kind==='dmg'){const d=document.createElement('label');d.className='xcrit';d.innerHTML=`<input type="checkbox" id="xCrit"${(L&&L.cr)||XS.xdCr?' checked':''}> 💥 Crítico (duplica los dados)`;list.prepend(d)}
    if(kind==='dmg'&&L&&L.hit.length===0&&L.at)toast('❌ El último ataque falló: si igual tirás daño, elegí a quién')}catch(e){}
  return pr.then(g=>{if(g&&kind==='dmg'){const cb=$('xCrit');XS.crit=!!(cb&&cb.checked);if(XS.crit)setTimeout(()=>{XS.crit=false},0);XS.last=null}if(g&&pre)XS.pre=null;return g})};

/* =================== 2) Estados con duración =================== */
const XCOND=[['cegado','🙈','Cegado','No ve. Falla las pruebas que necesitan vista. Los ataques contra él tienen ventaja y los suyos desventaja.'],
 ['hechizado','💘','Hechizado','No puede atacar ni dañar a quien lo hechizó, y ese tiene ventaja en pruebas sociales con él.'],
 ['ensordecido','🔇','Ensordecido','No oye: falla las pruebas que necesitan oído.'],
 ['asustado','😱','Asustado','Desventaja en pruebas y ataques mientras vea lo que lo asusta. No puede acercarse a eso.'],
 ['agarrado','🤼','Agarrado','Velocidad 0. Se termina si el que lo agarra queda incapacitado o lo separan.'],
 ['incapacitado','💫','Incapacitado','No puede hacer acciones ni reacciones.'],
 ['invisible','👻','Invisible','Nadie lo ve sin magia. Sus ataques tienen ventaja y los ataques contra él, desventaja.'],
 ['paralizado','⚡','Paralizado','Incapacitado, no se mueve ni habla. Falla las salvaciones de FUE y DES. Ataques contra él con ventaja; a 5 pies son críticos.'],
 ['petrificado','🗿','Petrificado','Hecho piedra: incapacitado, resiste todo el daño y falla las salvaciones de FUE y DES.'],
 ['envenenado','🤢','Envenenado','Desventaja en tiradas de ataque y pruebas de característica.'],
 ['derribado','⬇️','Derribado','Solo se arrastra. Desventaja en sus ataques. A 5 pies le pegan con ventaja; a distancia, con desventaja. Pararse cuesta la mitad del movimiento.'],
 ['apresado','⛓️','Apresado','Velocidad 0. Ataques contra él con ventaja y los suyos con desventaja. Desventaja en salvaciones de DES.'],
 ['aturdido','😵','Aturdido','Incapacitado, no se mueve y apenas habla. Falla las salvaciones de FUE y DES. Ataques contra él con ventaja.'],
 ['inconsciente','💤','Inconsciente','Incapacitado y derribado, suelta lo que tiene. Falla solo todas las salvaciones. Ataques contra él con ventaja; a 5 pies son críticos.'],
 ['agotado','🥱','Agotamiento','Desventaja en pruebas (nivel 1), velocidad a la mitad (2), desventaja en ataques y salvaciones (3)…'],
 ['concentrado','🔮','Concentración','Mantiene un conjuro. Si recibe daño, salvación de CON (CD 10 o la mitad del daño, lo que sea mayor).'],
 ['esquivando','🛡️','Esquivando','Los ataques contra él tienen desventaja y tiene ventaja en salvaciones de DES.'],
 ['bendecido','✨','Mejorado','Tiene un efecto mágico a favor (Bendecir, Heroísmo, etc.).'],
 ['estable','🩹','Estable','Está a 0 PG pero estable: no tira salvaciones de muerte.'],
 ['muerto','☠️','Muerto','Fuera de combate.']];
const XC=Object.fromEntries(XCOND.map(c=>[c[0],c]));
function xRound(){const T=cmbT();return T?+T.round||1:0}
function xConds(p){const cn=p&&p.cn;if(!cn||typeof cn!=='object')return[];const R=xRound();return Object.entries(cn).filter(([k,u])=>XC[k]&&(!+u||!R||R<+u)).map(([k,u])=>[k,+u&&R?(+u)-R:0])}
function xHas(p,k){return xConds(p).some(c=>c[0]===k)}
function xCnSet(cn,k,until){const o=Object.assign({},cn||{});if(until===null)delete o[k];else o[k]=until||0;return o}
function xCanEdit(t){return mapBoss()||(t.t==='c'&&t.key===MESA.uid)}
async function xCondEdit(t){if(!xCanEdit(t))return;const p=t.p||{};const cur=Object.fromEntries(xConds(p));const R=xRound();
  const rows=XCOND.map(([k,ic,n,d])=>`<label class="xcr"><input type="checkbox" name="c_${k}"${k in cur?' checked':''}><span>${ic} <b>${n}</b><small>${esc(d)}</small></span><input type="number" name="r_${k}" min="0" max="100" value="${cur[k]>0?cur[k]:''}" placeholder="∞" title="Rondas (vacío = hasta que lo saques)"></label>`).join('');
  const b=xModal('🩹 Estados de '+esc(t.t==='f'?t.f.name||'Ficha':t.c.name||''),`<p class="muted" style="margin:0 0 6px">Marcá los estados. El número es cuántas rondas dura${R?'':' (las rondas cuentan cuando hay combate)'}; vacío = hasta que lo saques.</p><div class="xcl">${rows}</div><div class="cab"><button class="go" id="xCnOk">Guardar</button></div>`,{wide:1});
  b.querySelector('#xCnOk').onclick=()=>{const cn={};XCOND.forEach(([k])=>{if(b.querySelector(`[name="c_${k}"]`).checked){const n=Math.round(+b.querySelector(`[name="r_${k}"]`).value||0);cn[k]=n>0&&R?R+n:0}});
    const o={cn};if(!cn.concentrado)o.co=null;cmbPatch(xTk(t),o);xClose();const L=Object.keys(cn).map(k=>XC[k][1]).join(' ');toast(L?'🩹 Estados: '+L:'🩹 Sin estados');
    const name=t.t==='f'?t.f.name:t.c.name;if(Object.keys(cn).length&&!(t.t==='f'&&t.f.hd&&!t.f.hd.rv))xMsg('🩹 '+name+': '+Object.keys(cn).map(k=>XC[k][1]+' '+XC[k][2]+(cn[k]&&R?' ('+(cn[k]-R)+' r.)':'')).join(', '))}}

/* =================== 3) Concentración =================== */
function xMyTokOfName(name){const c=DB.chars.find(x=>x.name===name)||(!VIEW&&S?S:null);if(!c)return null;const p=posOf(MESA.uid,c.id);return p?{tk:'c:'+MESA.uid+':'+c.id,p,c}:null}
function xConcFromRoll(o){let sp=null;try{sp=sfxSpell(o)}catch(e){}if(!sp||!sp.co)return;const t=xMyTokOfName(o.c||(VIEW?'':S&&S.name)||'');if(!t)return;if(t.p.co===sp.n)return;
  const had=t.p.co;cmbPatch(t.tk,{co:sp.n,cn:xCnSet(t.p.cn,'concentrado',0)});toast('🔮 Concentrado en '+sp.n+(had?' (soltaste '+had+')':''))}
function xConcSave(tk,c,dmg){const p=cmbP(tk);if(!p)return;const dc=Math.max(10,Math.floor(dmg/2));const sp=p.co||'tu conjuro';
  xAsk1('🔮 Concentración',`${esc(c.name||'')} recibió ${dmg} de daño. Tirá salvación de CON (CD ${dc}) para mantener <b>${esc(sp)}</b>.`,'🎲 Tirar salvación').then(()=>{
    const b=withChar(normalize(Object.assign({},c)),()=>mod('con')+(S.saves.con?pb():0));const n=r(20),t=n+b;const ok=n!==1&&t>=dc;
    try{postRoll({k:'roll',l:'Salvación de CON (concentración)',t,d:`[${n}] ${sg(b)} vs CD ${dc}`,g:[],dice:[[20,n]],c:c.name||''})}catch(e){}
    if(ok)toast('🔮 Mantenés '+sp+' ('+t+')');else{const q=cmbP(tk)||p;cmbPatch(tk,{co:null,cn:xCnSet(q.cn,'concentrado',null)});toast('💨 Perdiste la concentración en '+sp);xMsg('💨 '+(c.name||'')+' pierde la concentración en '+sp)}})}

/* =================== 6) Salvaciones de muerte =================== */
function xHurt(t,c,delta,d,prev){const tk='c:'+t.key+':'+t.id;const p=cmbP(tk);if(!p)return;
  if(delta<0){const dmg=-delta;
    if(prev>0&&+c.hpCur<=0){const over=dmg-prev;const o={co:null};let cn=xCnSet(p.cn,'concentrado',null);
      if(+c.hpMax>0&&over>=+c.hpMax){cn=xCnSet(cn,'muerto',0);o.cn=cn;o.dsv=null;cmbPatch(tk,o);toast('☠️ '+c.name+' murió en el acto (daño masivo)');xMsg('☠️ '+c.name+' murió por daño masivo');return}
      cn=xCnSet(cn,'inconsciente',0);o.cn=cn;o.dsv={s:0,f:0};cmbPatch(tk,o);toast('💤 '+c.name+' cayó a 0 PG: en tu turno tirás salvación de muerte');xMsg('💤 '+c.name+' cae inconsciente');return}
    if(prev<=0&&+c.hpCur<=0&&!xHas(p,'muerto')){const ds=Object.assign({s:0,f:0},p.dsv||{});ds.f+=d&&d.cr?2:1;let cn=xCnSet(p.cn,'estable',null);
      if(ds.f>=3){cn=xCnSet(cn,'muerto',0);toast('☠️ '+c.name+' murió');xMsg('☠️ '+c.name+' murió')}else toast('💀 '+c.name+' suma '+(d&&d.cr?2:1)+' fallo(s) de muerte ('+ds.f+'/3)');
      cmbPatch(tk,{dsv:ds,cn});return}
    if(+c.hpCur>0&&(p.co||xHas(p,'concentrado')))xConcSave(tk,c,dmg)}
  else if(delta>0&&+c.hpCur>0&&(p.dsv||xHas(p,'inconsciente')||xHas(p,'estable')||xHas(p,'muerto'))){let cn=xCnSet(p.cn,'inconsciente',null);cn=xCnSet(cn,'estable',null);cn=xCnSet(cn,'muerto',null);cmbPatch(tk,{dsv:null,cn});toast('💚 '+c.name+' vuelve a estar en pie')}}
function xDeathSave(tk){const a=cmbSplit(tk);const c=xMyChar(a.key,a.id);const p=cmbP(tk);if(!c||!p)return;if(+c.hpCur>0){toast('Tiene PG: no hace falta');return}
  if(xHas(p,'muerto')||xHas(p,'estable')){toast(xHas(p,'muerto')?'☠️ Está muerto':'🩹 Ya está estable');return}
  const n=r(20);const ds=Object.assign({s:0,f:0},p.dsv||{});let txt='',cn=p.cn;
  if(n===20){c.hpCur=1;xSave();xRefreshMine(c);cn=xCnSet(xCnSet(cn,'inconsciente',null),'estable',null);cmbPatch(tk,{dsv:null,cn});txt='¡20 natural! Se levanta con 1 PG'}
  else{if(n===1)ds.f+=2;else if(n>=10)ds.s++;else ds.f++;
    if(ds.f>=3){cn=xCnSet(cn,'muerto',0);txt='Murió ☠️'}else if(ds.s>=3){cn=xCnSet(cn,'estable',0);txt='Queda estable 🩹'}else txt=`Éxitos ${ds.s}/3 · Fallos ${ds.f}/3`;cmbPatch(tk,{dsv:ds,cn})}
  try{postRoll({k:'roll',l:'Salvación de muerte',t:n,d:`[${n}] ${n>=10?'éxito':'fallo'}${n===1?' doble':''} · ${txt}`,g:[],dice:[[20,n]],c:c.name||''})}catch(e){}
  toast('☠️ '+n+': '+txt)}
const _xOnMeta=cmbOnMeta;
cmbOnMeta=function(){_xOnMeta();try{const T=cmbT();if(T){const e=cmbCurE(T);const key=T.cid+':'+cmbTN(T);if(e&&cmbMine(e.tk)&&XS.dsAsk!==key){XS.dsAsk=key;const a=cmbSplit(e.tk);const c=xMyChar(a.key,a.id);const p=cmbP(e.tk);
      if(c&&p&&+c.hpMax>0&&+c.hpCur<=0&&!xHas(p,'muerto')&&!xHas(p,'estable'))xAsk1('☠️ Salvación de muerte',`${esc(c.name||'')} está a 0 PG. Tirá tu salvación de muerte: 10 o más es éxito, 20 te levanta con 1 PG, 1 cuenta como dos fallos.`,'🎲 Tirar').then(ok=>{if(ok)xDeathSave(e.tk)})}}}catch(e){}
  try{xSndSync()}catch(e){}try{xDiarioRefresh()}catch(e){}};

/* =================== 4) Plantillas de área =================== */
const XSH={esf:['⚪','Esfera / radio'],cubo:['⬛','Cubo'],cono:['🔺','Cono'],linea:['➖','Línea']};
function xAreaFromSpell(sp){const m=String(sp&&sp.r||'').match(/(esfera|cubo|cono|l[ií]nea|cilindro|radio)[^\d]*(\d+)\s*pies/i)||String(sp&&sp.r||'').match(/(\d+)\s*pies de (radio)/i);if(!m)return null;
  let sh,ft;if(/^\d+$/.test(m[1])){sh='esf';ft=+m[1]}else{const w=m[1].toLowerCase();sh=w.startsWith('cono')?'cono':w.startsWith('cubo')?'cubo':w.startsWith('l')?'linea':'esf';ft=+m[2]}return{sh,ft}}
function xAreaCells(A){const g=cmbGrid();const ox=A.x*g.gw*5,oy=A.y*g.gh*5;const L=+A.ft||5;const dl=Math.hypot(A.dx||0,A.dy||0)||1,ux=(A.dx||1)/dl,uy=(A.dy||0)/dl;
  const inside=(px,py)=>{const dx=px-ox,dy=py-oy;if(A.sh==='esf')return Math.hypot(dx,dy)<=L+.01;if(A.sh==='cubo')return Math.abs(dx)<=L/2+.01&&Math.abs(dy)<=L/2+.01;
    const along=dx*ux+dy*uy,perp=Math.abs(-dx*uy+dy*ux);if(A.sh==='linea')return along>=0&&along<=L+.01&&perp<=2.5+.01;
    if(A.sh==='cono'){const d=Math.hypot(dx,dy);return d>0.01&&along<=L+.01&&along>0&&perp<=along/2+.01}return false};
  return{g,inside,feet:(x,y)=>[x*g.gw*5,y*g.gh*5]}}
function xAreaToks(A){const C=xAreaCells(A);return tokList().filter(t=>{if(t.t==='f'&&(t.f.hs||t.f.li))return false;if(!mapBoss()&&t.t==='f'&&t.f.hd&&!t.f.hd.rv)return false;if(A.self&&xTk(t)===A.self)return false;const[px,py]=C.feet(t.p.x,t.p.y);return C.inside(px,py)})}
function xMySpellsWithArea(){if(VIEW||!S)return[];return(S.spells||[]).map(x=>SPI[x.i]).filter(Boolean).map(s=>({s,a:xAreaFromSpell(s)})).filter(o=>o.a)}
async function xAreaStart(){if(!MAP.open){toast('Abrí el mapa primero');return}const ops=xMySpellsWithArea();
  const v=await cmbForm('📐 Plantilla de área',`${ops.length?`<label>Desde un conjuro<select name="sp"><option value="">— elegir —</option>${ops.map((o,i)=>`<option value="${i}">${esc(o.s.n)} (${XSH[o.a.sh][1].toLowerCase()} ${o.a.ft} pies)</option>`).join('')}</select></label>`:''}
    <label>Forma<select name="sh">${Object.entries(XSH).map(([k,v])=>`<option value="${k}">${v[0]} ${v[1]}</option>`).join('')}</select></label>
    <label>Tamaño (pies)<input name="ft" type="number" min="5" max="300" step="5" value="20"></label>
    <p class="muted" style="font-size:.85em;margin:4px 0">Esfera: el número es el radio. Cono y línea salen de tu ficha elegida (o de donde toques) hacia donde arrastres.</p>`,'Marcar en el mapa',f=>{const s=f.querySelector('[name=sp]');if(s&&s.value!==''&&s._v!==s.value){s._v=s.value;const o=ops[+s.value];f.querySelector('[name=sh]').value=o.a.sh;f.querySelector('[name=ft]').value=o.a.ft}});
  if(!v)return;const sp=v.sp!==''&&v.sp!=null?ops[+v.sp]:null;XS.placing={sh:v.sh,ft:Math.max(5,Math.min(300,+v.ft||20)),sp:sp?sp.s.n:'',sv:sp?sp.s.sv:'',ds:sp?sp.s:null};
  const pad=$('xPad');pad.hidden=false;pad.dataset.m='area';toast(v.sh==='cono'||v.sh==='linea'?'👆 Arrastrá hacia donde apunta':'👆 Tocá el centro del área')}
function xAreaPadEv(){const pad=$('xPad');let op=null;
  const src=()=>{const t=curSelTok();return t&&(t.mine||mapBoss())?t:null};
  pad.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{pad.setPointerCapture(e.pointerId)}catch(x){}const p=stageXY(e);
    if(pad.dataset.m==='dt'){op={t:'dt',seen:new Set()};xDtToggle(p,op);return}
    const P=XS.placing;if(!P)return;const s=(P.sh==='cono'||P.sh==='linea')?src():null;const o=s?{x:s.p.x,y:s.p.y,self:xTk(s)}:{x:p.x,y:p.y};
    op={t:'a',A:Object.assign({sh:P.sh,ft:P.ft,sp:P.sp,by:MESA.uid,n:myName(),at:Date.now(),dx:1,dy:0},o)};if(s){const g=cmbGrid();op.A.dx=(p.x-o.x)*g.gw;op.A.dy=(p.y-o.y)*g.gh}XS.areas._me=op.A;xDraw()});
  pad.addEventListener('pointermove',e=>{if(!op)return;const p=stageXY(e);if(op.t==='dt'){xDtToggle(p,op);return}const A=op.A;const g=cmbGrid();
    if(A.sh==='cono'||A.sh==='linea'){const dx=(p.x-A.x)*g.gw,dy=(p.y-A.y)*g.gh;if(Math.hypot(dx,dy)>.2){A.dx=dx;A.dy=dy}}else{A.x=p.x;A.y=p.y}xDraw()});
  const up=e=>{const o=op;op=null;if(!o)return;if(o.t==='dt'){xDtSave();return}pad.hidden=true;const A=o.A;const P=XS.placing;XS.placing=null;
    A.m=MAP.view||'main';XS.areas._me=A;xDraw();const toks=xAreaToks(A);
    xMsg('📐 '+(A.sp||XSH[A.sh][1])+' de '+A.ft+' pies'+(toks.length?': '+toks.map(t=>t.t==='f'?t.f.name:t.c.name).join(', '):''),{ev:'area',A});
    if(P&&P.cb){P.cb(A,toks);return}xAreaMenu(A,toks,P)};
  pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up)}
function xAreaMenu(A,toks,P){const names=toks.map(t=>esc(t.t==='f'?t.f.name||'Ficha':t.c.name||'')).join(', ')||'nadie';
  const b=xModal('📐 '+esc(A.sp||XSH[A.sh][1])+' · '+A.ft+' pies',`<p>Quedan adentro: <b>${names}</b></p><div class="xbtns">
    <button data-x="tg">🎯 Usarlos de objetivo en la próxima tirada</button><button data-x="sv">🛡️ Pedirles una salvación</button><button data-x="clr">🧹 Borrar el área</button></div>`,{});
  b.querySelector('[data-x="tg"]').onclick=()=>{XS.pre={at:Date.now(),tks:toks.map(xTk)};xClose();toast('🎯 Listo: cuando tires ataque o daño ya quedan marcados')};
  b.querySelector('[data-x="sv"]').onclick=()=>{xClose();xGroupSave(toks.map(t=>({t:t.t,key:t.key,id:t.id,n:t.t==='f'?t.f.name||'Ficha':t.c.name||''})),P)};
  b.querySelector('[data-x="clr"]').onclick=()=>{xClose();xAreaClear()}}
function xAreaClear(){delete XS.areas._me;xDraw();xMsg('🧹 '+myName()+' borró su área',{ev:'areaX'})}

/* =================== 5) Salvación grupal =================== */
function xMySpellDC(){if(VIEW||!S)return 13;return 8+pb()+castMod()}
async function xGroupSave(tg,P){if(!tg){tg=await pickTargets('dmg','🛡️ ¿Quiénes tiran la salvación?',false);if(!tg)return}if(!tg.length){toast('No elegiste a nadie');return}
  const sp=P&&P.ds;const ab=sp&&xSvMap[sp.sv]||'dex';const lvl=sp&&sp.ds?Object.keys(sp.ds)[0]:'';const dmg=sp&&sp.ds?sp.ds[lvl]:'';const half=!sp||/mitad/.test(sp.ss||'')||!sp.ss;
  const v=await cmbForm('🛡️ Salvación para '+tg.length,`<p class="muted" style="margin:0 0 6px;font-size:.9em">${tg.map(t=>esc(t.n)).join(', ')}</p>
    <label>Salvación de<select name="ab">${Object.entries(xAbName).map(([k,n])=>`<option value="${k}"${k===ab?' selected':''}>${n}</option>`).join('')}</select></label>
    <label>CD<input name="dc" type="number" min="1" max="40" value="${xMySpellDC()}"></label>
    <label>Daño (opcional)<input name="dmg" value="${esc(dmg||'')}" placeholder="ej: 8d6"></label>
    <label>Si la supera<select name="half"><option value="1"${half?' selected':''}>Recibe la mitad</option><option value="0"${half?'':' selected'}>No recibe nada</option></select></label>
    <label>Motivo<input name="why" maxlength="40" value="${esc(P&&P.sp||'')}" placeholder="ej: Bola de fuego, trampa…"></label>`,'Pedir salvación');
  if(!v)return;const dc=Math.max(1,Math.round(+v.dc||13));let total=0,txt='';if(String(v.dmg||'').trim()){const o=rollFormula(String(v.dmg).replace(/\s+/g,''));total=o.t;txt=o.txt}
  const id='sv'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  const S1={id,ab:v.ab,dc,dmg:total,dtx:txt,half:v.half==='1',why:String(v.why||'').slice(0,40),tg,by:myName()};
  xMsg(`🛡️ Salvación de ${xAbName[v.ab]} CD ${dc}${S1.why?' ('+S1.why+')':''} para ${tg.map(t=>t.n).join(', ')}${total?' · daño '+total:''}`,{ev:'sv',S:S1});xSvResolve(S1,true)}
function xSvResolve(S1,mine){if(!S1||!Array.isArray(S1.tg))return;
  /* fichas: las resuelve el master */
  const fT=S1.tg.filter(t=>t.t==='f'&&MAP.fichas[t.id]);if(fT.length&&mapBoss()){const go=()=>{const res=[];fT.forEach(t=>{const f=MAP.fichas[t.id];if(!f)return;const ap=Array.isArray(f.ap)?f.ap:[];if(ap.includes(S1.id))return;
      const m=f.mon&&monById(f.mon);const sc=m&&Array.isArray(m.ab)?m.ab[xAbIdx[S1.ab]]:10;const b=kSvB(m,t.id,S1.ab,xMod(sc))+kFbf(t.id,'sv');const n=r(20),tot=n+b;const ok=n!==1&&(n===20||tot>=S1.dc);
      const dmg=S1.dmg?(ok?(S1.half?Math.floor(S1.dmg/2):0):S1.dmg):0;const o={ap:ap.concat(S1.id).slice(-20)};const fx=dmg?fHpFix(f):null;if(fx){Object.assign(o,fx);Object.assign(f,fx)}if(dmg){if(+f.hpMax>0)o.hp=Math.max(0,(+f.hp||0)-dmg);else o.dt=(+f.dt||0)+dmg}setFicha(t.id,o);
      res.push(`${f.name||'Ficha'} ${ok?'✅':'❌'} ${tot}${dmg?' (−'+dmg+(+f.hpMax>0?' → '+o.hp+'/'+f.hpMax:' · sin PG cargados')+')':''}`)});if(res.length)xMsg('🛡️ '+xAbName[S1.ab]+' CD '+S1.dc+': '+res.join(' · '))};
    let prim=true;try{prim=cmbPrimary()}catch(e){}if(prim)go();else setTimeout(go,6000)}
  /* personajes: cada dueño tira la suya */
  S1.tg.filter(t=>t.t==='c'&&t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(S1.id+'_'+t.id)))return;
    await xAsk1('🛡️ Salvación de '+xAbName[S1.ab],`${esc(S1.by||'')} te pide a <b>${esc(c.name||'')}</b> una salvación de ${xAbName[S1.ab]} CD ${S1.dc}${S1.why?' por '+esc(S1.why):''}.${S1.dmg?` Daño: <b>${S1.dmg}</b>${S1.half?' (mitad si la superás)':' (nada si la superás)'}.`:''}`,'🎲 Tirar salvación');
    const b=withChar(normalize(Object.assign({},c)),()=>mod(S1.ab)+(S.saves[S1.ab]?pb():0)+kSvx(S1.ab)+kBf('sv'));const n=r(20),tot=n+b;const ok=n!==1&&(n===20||tot>=S1.dc);
    try{postRoll({k:'roll',l:'Salvación de '+xAbName[S1.ab]+(S1.why?' ('+S1.why+')':''),t:tot,d:`[${n}] ${sg(b)} vs CD ${S1.dc} · ${ok?'la supera':'falla'}`,g:[],dice:[[20,n]],c:c.name||''})}catch(e){}
    const dmg=S1.dmg?(ok?(S1.half?Math.floor(S1.dmg/2):0):S1.dmg):0;if(dmg){const prev=+c.hpCur||0;c.hpCur=Math.max(0,prev-dmg);xSave();xRefreshMine(c);try{xHurt(t,c,-dmg,{},prev)}catch(e){}
      xMsg(`${ok?'✅':'❌'} ${c.name} ${ok?'supera':'falla'} la salvación y recibe ${dmg} (${c.hpCur}/${+c.hpMax||0})`)}else xMsg(`${ok?'✅':'❌'} ${c.name} ${ok?'supera':'falla'} la salvación de ${xAbName[S1.ab]}`);
    toast(ok?'✅ ¡La superaste!':'❌ Fallaste')})}

/* =================== 7) Visión en la oscuridad y luces =================== */
function xDarkv(c){const r=String(c&&c.race||'').toLowerCase();if(!r)return 0;if(/drow|duergar|profundidades|elfo de penumbra|enano de hollín|gnomo piedrasombra/.test(r))return 120;
  if(/elf|(?!enano de hollín)enano|gnomo|semiorco|tiefling|orco|goblin|hobgoblin|kobold|bugbear|s[aá]tiro|b[uú]honido|trit[oó]n|portador del alba|coloso manso|zarpa curiosa|guardián de arrecife|gente de caparazón|zancudo hirsuto|rapaz menudo|soldado ceniciento|cavador escamoso|sangre de colmillo|sangre de áspid|soplo errante|corazón de cantera|brasa viva|hijo de la marea|errante del vacío|mente quieta|corredor de estepa|astado bravo|muchos rostros|doble alma|armazón despierto|garra dormida|pezuña festiva|brincapastos|vigías emplumados|rugientes del llano|gigantes mansos|limo pensante|mantis errantes|pequeños de engranaje|moles del río|planeadores de copa/.test(r))return 60;return 0}
function xVisRange(c,p){const dv=xDarkv(c);const li=+p.li||0;const base=p.v!=null?+p.v:(dv?0:30);return Math.max(base,dv,li?li*2:0)}
function xLights(){const out=[];const view=MAP.view||'main';Object.values(MAP.fichas).forEach(f=>{if(+f.li>0&&typeof f.x==='number'&&mOf(f)===view)out.push({x:f.x,y:f.y,ft:+f.li})});
  mapChars().forEach(e=>{const p=posOf(e.key,e.char.id);if(p&&+p.li>0&&mOf(p)===view)out.push({x:p.x,y:p.y,ft:+p.li,c:1})});return out}
async function xAddLight(){if(!mapBoss()||!MESA.db)return;const v=await cmbForm('🔥 Fuente de luz',`<label>Qué es<select name="k"><option value="🔥|Antorcha|20">🔥 Antorcha (20 pies)</option><option value="🏮|Farol|30">🏮 Farol (30 pies)</option><option value="🕯️|Vela|5">🕯️ Vela (5 pies)</option><option value="🔥|Fogata|30">🔥 Fogata (30 pies)</option><option value="✨|Luz mágica|20">✨ Luz mágica (20 pies)</option></select></label>`,'Poner en el mapa');
  if(!v)return;const[em,name,ft]=v.k.split('|');const id='l'+Date.now().toString(36);const T=MAP.view||'main';setFicha(id,{x:.5,y:.5,s:.035,m:T,name,em,li:+ft});toast(em+' Arrastrála adonde va. Ilumina '+ft+' pies brillante y '+ft+' más tenue de noche')}

/* =================== 8) Trampas y cosas escondidas =================== */
async function xAddHidden(){if(!mapBoss()||!MESA.db)return;const v=await cmbForm('🪤 Trampa u objeto escondido',`<label>Tipo<select name="ty"><option value="tr">🪤 Trampa</option><option value="pu">🚪 Puerta secreta</option><option value="ob">💎 Objeto escondido</option><option value="ot">❓ Otra cosa</option></select></label>
    <label>Nombre<input name="n" maxlength="40" placeholder="ej: Placa de presión"></label><label>CD para encontrarla<input name="dc" type="number" min="1" max="30" value="15"></label>
    <label>Qué pasa si la pisan (solo trampas)<input name="tx" maxlength="80" placeholder="ej: dardos 2d10, salvación DES 13"></label>
    <p class="muted" style="font-size:.85em;margin:4px 0">Los jugadores no la ven. Si un personaje pasa a 15 pies con Percepción pasiva suficiente, la descubre solo; también con 🔍 Buscar (Investigación).</p>`,'Esconder en el mapa');
  if(!v)return;const ic={tr:'🪤',pu:'🚪',ob:'💎',ot:'❓'}[v.ty]||'❓';const id='h'+Date.now().toString(36);
  setFicha(id,{x:.5,y:.5,s:.04,m:MAP.view||'main',name:String(v.n||'').trim()||{tr:'Trampa',pu:'Puerta secreta',ob:'Objeto escondido',ot:'Algo escondido'}[v.ty],em:ic,hd:{dc:Math.max(1,+v.dc||15),ty:v.ty,tx:String(v.tx||'').slice(0,80),rv:0,sp:0}});toast(ic+' Escondida: arrastrála a su lugar. Solo vos la ves (punteada)')}
function xPassive(c,sk){return withChar(normalize(Object.assign({},c)),()=>{const s=SKILLS.find(x=>x[0]===sk);return 10+(s?skillTot(s):0)})}
function xHdScan(){if(!MAP.open||!MESA.db)return;const view=MAP.view||'main';const g=cmbGrid();const hid=Object.entries(MAP.fichas).filter(([id,f])=>f.hd&&!f.hd.rv&&typeof f.x==='number'&&mOf(f)===view);if(!hid.length)return;
  const segs=visSegs();const A=visAspect();
  mapChars().filter(e=>e.key===MESA.uid).forEach(e=>{const p=posOf(e.key,e.char.id);if(!p||mOf(p)!==view)return;const pp=xPassive(e.char,'perc');
    hid.forEach(([id,f])=>{if(XS.hdSent.has(id))return;const d=Math.hypot((f.x-p.x)*g.gw,(f.y-p.y)*g.gh);if(d>3.2)return;if(!visSees({x:p.x*A,y:p.y,r:0},f.x*A,f.y,segs))return;
      if(pp>=+f.hd.dc){XS.hdSent.add(id);xReveal(id,e.char.name,'Percepción pasiva '+pp)}})})}
function xReveal(id,who,how){const f=MAP.fichas[id];if(!f)return;toast('👀 '+who+' descubre '+(f.name||'algo')+'!');xMsg('👀 '+who+' descubre '+(f.name||'algo escondido')+(how?' ('+how+')':''),{ev:'hd',fid:id});if(mapBoss())setFicha(id,{hd:Object.assign({},f.hd,{rv:1})})}
function xSearch(t){const c=xMyChar(t.key,t.id);if(!c)return;const s=SKILLS.find(x=>x[0]==='inv');const b=withChar(normalize(Object.assign({},c)),()=>skillTot(s));const n=r(20),tot=n+b;
  try{postRoll({k:'roll',l:'Investigación (buscar)',t:tot,d:`[${n}] ${sg(b)}`,g:[],dice:[[20,n]],c:c.name||''})}catch(e){}
  const g=cmbGrid();let found=0;Object.entries(MAP.fichas).forEach(([id,f])=>{if(!f.hd||f.hd.rv||mOf(f)!==mOf(t.p))return;const d=Math.hypot((f.x-t.p.x)*g.gw,(f.y-t.p.y)*g.gh);if(d<=2.5&&tot>=+f.hd.dc){found++;XS.hdSent.add(id);xReveal(id,c.name,'Investigación '+tot)}});
  if(!found)toast('🔍 '+tot+': no encontrás nada a 10 pies')}
function xTrapCheck(){if(!mapBoss()||!MAP.open)return;let prim=true;try{prim=cmbPrimary()}catch(e){}if(!prim)return;const g=cmbGrid();
  Object.entries(MAP.fichas).forEach(([id,f])=>{if(!f.hd||f.hd.ty!=='tr'||f.hd.sp||typeof f.x!=='number')return;const cell=cmbCell(g,f.x,f.y).join();
    const who=mapChars().find(e=>{const p=posOf(e.key,e.char.id);return p&&mOf(p)===mOf(f)&&cmbCell(g,p.x,p.y).join()===cell});
    if(who){setFicha(id,{hd:Object.assign({},f.hd,{sp:1,rv:1})});toast('⚠️ '+who.char.name+' activó '+(f.name||'la trampa'));xMsg('⚠️ ¡'+who.char.name+' activó '+(f.name||'una trampa')+'!'+(f.hd.tx?' '+f.hd.tx:''),{ev:'trap'});try{navigator.vibrate&&navigator.vibrate([200,80,200])}catch(e){}}})}

/* =================== 9) Terreno difícil =================== */
function xDtSet(){const m=visMeta();return new Set(Array.isArray(m.dtc)?m.dtc:[])}
function xDtStart(){if(!mapBoss())return;XS.dtEdit=!XS.dtEdit;const pad=$('xPad');pad.hidden=!XS.dtEdit;pad.dataset.m='dt';XS.dtWork=xDtSet();xDraw();xDtBar();toast(XS.dtEdit?'🪨 Tocá o arrastrá sobre las casillas para marcar terreno difícil (cuesta el doble)':'🪨 Listo')}
function xDtBar(){let b=$('xDtBar');if(!XS.dtEdit){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='xDtBar';$('mapStage').parentElement.appendChild(b)}
  b.innerHTML='🪨 Terreno difícil <button type="button" data-x="clr">Borrar todo</button><button type="button" data-x="ok" class="go">✔ Listo</button>';b.querySelector('[data-x="ok"]').onclick=xDtStart;b.querySelector('[data-x="clr"]').onclick=()=>{XS.dtWork=new Set();xDtSave();xDraw()}}
function xDtToggle(p,op){const g=cmbGrid();const k=cmbCell(g,p.x,p.y).join();if(op.seen.has(k))return;if(op.mode==null)op.mode=!XS.dtWork.has(k);op.seen.add(k);if(op.mode)XS.dtWork.add(k);else XS.dtWork.delete(k);xDraw()}
function xDtSave(){const id=MAP.view||'main';const dtc=[...XS.dtWork].slice(0,4000);MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{dtc});CMB.drawK='';if(MESA.db)MESA.db.doc('mapameta/'+id).set({dtc},{merge:true}).catch(()=>toast('No se pudo guardar el terreno'));xDraw()}

/* ---------- capa de dibujo: terreno, áreas y trampas ---------- */
function xDraw(){const cv=$('xCv');if(!cv)return;const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;if(!MAP.open||!W||!H){cv.hidden=true;return}
  const view=MAP.view||'main';const now=Date.now();const areas=Object.entries(XS.areas).filter(([k,A])=>A&&(A.m||view)===view&&now-(+A.at||0)<180e3);
  const dt=XS.dtEdit?XS.dtWork:xDtSet();if(!areas.length&&!dt.size){cv.hidden=true;return}
  const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}cv.hidden=false;
  const cx=cv.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);const g=cmbGrid();const cw=W/g.gw,ch=H/g.gh;
  dt.forEach(k=>{const[i,j]=k.split(',').map(Number);cx.fillStyle=XS.dtEdit?'rgba(160,110,50,.42)':'rgba(140,95,45,.24)';cx.fillRect(i*cw,j*ch,cw,ch);cx.strokeStyle='rgba(90,60,25,.55)';cx.lineWidth=1;cx.beginPath();
    for(let q=-1;q<=1;q+=.5){cx.moveTo(i*cw+Math.max(0,q)*cw,j*ch+Math.max(0,-q)*ch);cx.lineTo(i*cw+Math.min(1,1+q)*cw,j*ch+Math.min(1,1-q)*ch)}cx.stroke()});
  if(XS.dtEdit){cx.strokeStyle='rgba(255,255,255,.12)';cx.beginPath();for(let i=0;i<=g.gw;i++){cx.moveTo(i*cw,0);cx.lineTo(i*cw,H)}for(let j=0;j<=g.gh;j++){cx.moveTo(0,j*ch);cx.lineTo(W,j*ch)}cx.stroke()}
  areas.forEach(([k,A])=>{const C=xAreaCells(A);const mine=k==='_me'||!!A.mine;const col=A.au?(mine?'185,110,255':'150,125,235'):mine?'255,120,60':'120,170,255';
    for(let i=0;i<g.gw;i++)for(let j=0;j<g.gh;j++)if(C.inside((i+.5)*5,(j+.5)*5)){cx.fillStyle=`rgba(${col},${A.au?.2:.30})`;cx.fillRect(i*cw+.5,j*ch+.5,cw-1,ch-1)}
    const ox=A.x*W,oy=A.y*H;const fx=W/(g.gw*5),fy=H/(g.gh*5);cx.strokeStyle=`rgba(${col},.95)`;cx.lineWidth=2;cx.setLineDash([6,4]);cx.beginPath();
    const dl=Math.hypot(A.dx||1,A.dy||0)||1,ux=(A.dx||1)/dl,uy=(A.dy||0)/dl,L=+A.ft;
    if(A.sh==='esf')cx.ellipse(ox,oy,L*fx,L*fy,0,0,7);else if(A.sh==='cubo')cx.rect(ox-L/2*fx,oy-L/2*fy,L*fx,L*fy);
    else if(A.sh==='linea'){const px=-uy,py=ux;const pts=[[2.5*px,2.5*py],[L*ux+2.5*px,L*uy+2.5*py],[L*ux-2.5*px,L*uy-2.5*py],[-2.5*px,-2.5*py]];pts.forEach((q,i)=>i?cx.lineTo(ox+q[0]*fx,oy+q[1]*fy):cx.moveTo(ox+q[0]*fx,oy+q[1]*fy));cx.closePath()}
    else if(A.sh==='cono'){const px=-uy,py=ux;cx.moveTo(ox,oy);cx.lineTo(ox+(L*ux+L/2*px)*fx,oy+(L*uy+L/2*py)*fy);cx.lineTo(ox+(L*ux-L/2*px)*fx,oy+(L*uy-L/2*py)*fy);cx.closePath()}
    cx.stroke();cx.setLineDash([]);cx.font='600 12px system-ui';cx.fillStyle='#fff';cx.strokeStyle='rgba(0,0,0,.7)';cx.lineWidth=3;const lab=(A.sp||XSH[A.sh][1])+' '+A.ft+'′'+(mine?'':' · '+(A.n||''));cx.strokeText(lab,ox+6,oy-6);cx.fillText(lab,ox+6,oy-6)})}

/* ---------- token: iconitos de estado, escondidas, luz ---------- */
function xDecorate(){const box=$('mapTokens');if(!box)return;const boss=mapBoss();
  box.querySelectorAll('.tok').forEach(el=>{const t=el._t;if(!t)return;const p=t.t==='f'?t.f:t.p;const hidden=t.t==='f'&&t.f.hd&&!t.f.hd.rv;
    el.classList.toggle('xhid',!!(hidden&&boss));el.style.display=hidden&&!boss?'none':'';el.classList.toggle('xlit',!!(+p.li>0));
    const cs=xConds(p);const ds=t.t==='c'&&p.dsv&&+t.c.hpCur<=0?p.dsv:null;
    const html=cs.map(([k,n])=>`<i title="${XC[k][2]}">${XC[k][1]}${n>0?'<sub>'+n+'</sub>':''}</i>`).join('')+(ds&&!xHas(p,'estable')&&!xHas(p,'muerto')?`<i class="ds">✔${ds.s}✖${ds.f}</i>`:'');
    let s=el.querySelector('.xcn');if(!html){if(s)s.remove();return}if(!s){s=document.createElement('span');s.className='xcn';el.appendChild(s)}if(s._h!==html){s._h=html;s.innerHTML=html}})}
const _xRenderTokens=renderTokens;
renderTokens=function(){_xRenderTokens.apply(this,arguments);try{xDecorate()}catch(e){}try{xDraw()}catch(e){}};
/* panel del token elegido: botones extra */
const _xRenderSel=renderSel;
renderSel=function(){_xRenderSel.apply(this,arguments);try{xSelExtra()}catch(e){}};
function xSelExtra(){const box=$('mapSel');const t=curSelTok();if(box.hidden||!t)return;let ex=box.querySelector('.xsel');const p=t.t==='f'?t.f:t.p;const mineC=t.t==='c'&&t.key===MESA.uid;
  let h='';const cs=xConds(p);if(cs.length)h+=cs.map(([k,n])=>`<button type="button" class="xchip" data-xc="${k}">${XC[k][1]} ${XC[k][2]}${n>0?' · '+n+' r.':''}${k==='concentrado'&&p.co?': '+esc(p.co):''}</button>`).join('');
  if(xCanEdit(t))h+=`<button type="button" data-xa="cn">🩹 Estados</button>`;
  if(mineC&&+t.c.hpMax>0&&+t.c.hpCur<=0&&!xHas(p,'muerto')&&!xHas(p,'estable'))h+=`<button type="button" data-xa="ds">☠️ Salvación de muerte${p.dsv?' ('+(+p.dsv.s||0)+'✔ '+(+p.dsv.f||0)+'✖)':''}</button>`;
  if(mineC)h+=`<button type="button" data-xa="srch">🔍 Buscar</button><button type="button" data-xa="li">${+p.li>0?'🔦 Apagar luz':'🔦 Antorcha'}</button>`;
  if(t.t==='f'&&mapBoss()&&t.f.hd)h+=`<button type="button" data-xa="rv">${t.f.hd.rv?'🙈 Volver a esconder':'👁️ Revelar'}</button>`;
  if(t.t==='f'&&mapBoss()&&+t.f.li>0)h+=`<span style="white-space:nowrap">💡 <input data-xa="lift" type="number" min="5" max="120" step="5" value="${+t.f.li}" style="width:54px"> pies</span>`;
  if(t.t==='f'&&mapBoss()&&t.f.mon)h+=`<span style="white-space:nowrap" title="Clase de armadura">🛡️ CA <input data-xa="ac" type="number" min="1" max="40" value="${xAcOf({t:'f',id:t.id})||''}" style="width:48px"></span>`;
  if(!h){if(ex)ex.remove();return}if(!ex){ex=document.createElement('div');ex.className='xsel';box.insertBefore(ex,box.lastElementChild)}if(ex._h===h)return;ex._h=h;ex.innerHTML=h;
  ex.querySelectorAll('[data-xc]').forEach(b=>b.onclick=e=>{e.stopPropagation();const c=XC[b.dataset.xc];toast(c[1]+' '+c[2]+': '+c[3])});
  ex.querySelectorAll('[data-xa]').forEach(b=>{const a=b.dataset.xa;
    if(a==='lift'||a==='ac'){b.onchange=()=>{const cur=curSelTok();if(!cur)return;const v=Math.max(1,Math.round(+b.value||0));setFicha(cur.id,a==='lift'?{li:v}:{ac:v});toast(a==='ac'?'🛡️ CA '+v:'💡 '+v+' pies')};return}
    b.onclick=e=>{e.stopPropagation();const cur=curSelTok();if(!cur)return;const tk=xTk(cur);
    if(a==='cn')xCondEdit(cur);else if(a==='ds')xDeathSave(tk);else if(a==='srch')xSearch(cur);
    else if(a==='li'){const on=!(+cur.p.li>0);cmbPatch(tk,{li:on?20:0});toast(on?'🔦 Prendiste una antorcha (20 pies)':'🔦 Luz apagada')}
    else if(a==='rv'){const f=MAP.fichas[cur.id];setFicha(cur.id,{hd:Object.assign({},f.hd,{rv:f.hd.rv?0:1,sp:f.hd.rv?0:f.hd.sp})})}}})}

/* =================== 11) Dificultad del encuentro =================== */
const XCRXP={'0':10,'1/8':25,'1/4':50,'1/2':100,'1':200,'2':450,'3':700,'4':1100,'5':1800,'6':2300,'7':2900,'8':3900,'9':5000,'10':5900,'11':7200,'12':8400,'13':10000,'14':11500,'15':13000,'16':15000,'17':18000,'18':20000,'19':22000,'20':25000,'21':33000,'22':41000,'23':50000,'24':62000,'25':75000,'26':90000,'27':105000,'28':120000,'29':135000,'30':155000};
const XTH=[[25,50,75,100],[50,100,150,200],[75,150,225,400],[125,250,375,500],[250,500,750,1100],[300,600,900,1400],[350,750,1100,1700],[450,900,1400,2100],[550,1100,1600,2400],[600,1200,1900,2800],[800,1600,2400,3600],[1000,2000,3000,4500],[1100,2200,3400,5100],[1250,2500,3800,5700],[1400,2800,4300,6400],[1600,3200,4800,7200],[2000,3900,5900,8800],[2100,4200,6300,9500],[2400,4900,7300,10900],[2800,5700,8500,12700]];
const XLVL=[0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
function xMonXp(f){const m=f.mon&&monById(f.mon);return m?XCRXP[String(m.cr)]||0:0}
function xParty(){const view=MAP.view||'main';let L=mapChars().filter(e=>{const p=posOf(e.key,e.char.id);return p&&mOf(p)===view});if(!L.length)L=mapChars();return L.filter(e=>!isBlankChar(e.char))}
function xMult(n,ps){const st=[1,1.5,2,2.5,3,4];let i=n<=1?0:n===2?1:n<=6?2:n<=10?3:n<=14?4:5;if(ps<3)i=Math.min(5,i+1);else if(ps>=6)i=Math.max(0,i-1);return i===0&&ps>=6?.5:st[i]}
function xEncounter(){const view=MAP.view||'main';const party=xParty();const mons=Object.values(MAP.fichas).filter(f=>f.mon&&typeof f.x==='number'&&mOf(f)===view&&!(+f.hpMax>0&&+f.hp<=0));
  const th=[0,0,0,0];party.forEach(e=>{const l=totLvl(e.char);XTH[l-1].forEach((v,i)=>th[i]+=v)});
  const base=mons.reduce((a,f)=>a+xMonXp(f),0);const mult=xMult(mons.length,party.length);const adj=Math.round(base*mult);
  const lab=['Fácil','Media','Difícil','Mortal'];let k=-1;th.forEach((v,i)=>{if(adj>=v)k=i});const col=['#3fb950','#e3b341','#f0883e','#e5534b'];
  const per=party.length?Math.floor(base/party.length):0;
  xModal('⚖️ Dificultad del encuentro',`<p>${party.length} personaje(s): ${party.map(e=>esc(e.char.name)+' ('+(+e.char.level||1)+')').join(', ')||'nadie'}</p>
    <p>${mons.length} monstruo(s) vivos en este mapa: ${mons.map(f=>esc(f.name||'')).join(', ')||'ninguno'}</p>
    <p>XP base <b>${base}</b> × ${mult} = <b>${adj}</b> ajustada</p>
    <div class="xdif">${lab.map((l,i)=>`<span style="${i===k?'background:'+col[i]+';color:#000;font-weight:700':''}">${l}<small>${th[i]}</small></span>`).join('')}</div>
    <p style="font-size:1.15em">Resultado: <b style="color:${k<0?'var(--mut)':col[k]}">${k<0?'Trivial':lab[k]}</b></p>
    <p class="muted" style="font-size:.85em">Al ganar, cada uno se lleva ${per} XP (base ÷ personajes). Podés darla con 🏆 Dar XP.</p>`,{})}

/* =================== 12) XP y subir de nivel =================== */
function xNextLvl(c){const l=totLvl(c);return l>=20?null:XLVL[l]}
async function xGiveXp(){if(!mapBoss())return;const view=MAP.view||'main';const party=xParty();const dead=Object.values(MAP.fichas).filter(f=>f.mon&&mOf(f)===view&&+f.hpMax>0&&+f.hp<=0);const base=dead.reduce((a,f)=>a+xMonXp(f),0);
  const per=party.length?Math.floor(base/party.length):0;
  const v=await cmbForm('🏆 Dar experiencia',`<label>XP para cada uno<input name="xp" type="number" min="0" value="${per||''}" placeholder="ej: 150"></label>
    ${dead.length?`<p class="muted" style="font-size:.85em;margin:2px 0 6px">Sugerido por ${dead.length} monstruo(s) derrotado(s): ${base} XP ÷ ${party.length}</p>`:''}
    <div class="xcl">${party.map((e,i)=>`<label class="xcr"><input type="checkbox" name="p${i}" value="1" checked><span>${esc(e.char.name)} <small>nivel ${totLvl(e.char)} · ${+e.char.xp||0} XP</small></span></label>`).join('')}</div>`,'Dar XP');
  if(!v)return;const xp=Math.max(0,Math.round(+v.xp||0));if(!xp)return;
  const tg=party.filter((e,i)=>{const cb=document.querySelector(`#cmbAsk [name="p${i}"]`);return cb?cb.checked:true}).map(e=>({key:e.key,id:e.char.id,n:e.char.name}));
  const id='xp'+Date.now().toString(36);xMsg('🏆 '+xp+' XP para '+tg.map(t=>t.n).join(', '),{ev:'xp',X:{id,xp,tg}});xXpApply({id,xp,tg})}
function xXpApply(X){(X.tg||[]).filter(t=>t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(X.id+'_'+t.id)))return;
  const before=+c.xp||0;c.xp=before+(+X.xp||0);xSave();xRefreshMine(c);const nx=xNextLvl(c);toast('🏆 '+c.name+' gana '+X.xp+' XP ('+c.xp+')');
  if(nx&&c.xp>=nx)setTimeout(()=>xAsk1('⬆️ ¡Podés subir de nivel!',`${esc(c.name)} llegó a ${c.xp} XP: ya puede pasar a nivel ${totLvl(c)+1}.`,'Ver guía para subir').then(ok=>{if(ok)xLevelGuide(c)}),1200)})}
const XASI={'Guerrero':[4,6,8,12,14,16,19],'Pícaro':[4,8,10,12,16,19]};
function xLevelGuide(c){c=c||(!VIEW?S:null);if(!c)return;const l=Math.max(1,+c.level||1);if(l>=20){toast('Ya está en nivel 20');return}const nl=l+1;const cl=CLASSES[c.cls];const hd=cl?cl.hd:8;
  const con=xMod((c.attrs||{}).con);const avg=Math.max(1,hd/2+1+con);const pbNow=2+Math.floor((l-1)/4),pbNew=2+Math.floor((nl-1)/4);const asi=(XASI[c.cls]||[4,8,12,16,19]).includes(nl);
  const tips=[`❤️ PG: +${avg} (promedio d${hd}${con?' '+sg(con)+' CON':''}) o tirás 1d${hd}${con?sg(con):''}`,pbNew>pbNow?`🎯 Tu bono de competencia sube a +${pbNew}`:'',asi?'⭐ Mejora de característica: +2 a una o +1 a dos (o una dote)':'',
    cl&&cl.cast?'✨ Revisá tus espacios de conjuro y si aprendés conjuros o trucos nuevos':'',c.sub?'':(nl===3?'🧭 En nivel 3 la mayoría de las clases eligen subclase':''),'📖 Mirá qué rasgos de clase nuevos ganás en este nivel'].filter(Boolean);
  const b=xModal('⬆️ '+esc(c.name)+': nivel '+l+' → '+nl,`<ul class="xlg">${tips.map(x=>'<li>'+x+'</li>').join('')}</ul><div class="xbtns"><button data-x="avg" class="go">Subir con PG promedio (+${avg})</button><button data-x="roll">🎲 Subir tirando 1d${hd}</button></div>`,{});
  const up=gain=>{c.level=nl;c.hpMax=(+c.hpMax||0)+gain;c.hpCur=(+c.hpCur||0)+gain;xSave();xRefreshMine(c);xClose();toast('⬆️ '+c.name+' ahora es nivel '+nl+' (+'+gain+' PG)');xMsg('⬆️ '+c.name+' sube a nivel '+nl+'!')};
  b.querySelector('[data-x="avg"]').onclick=()=>up(avg);b.querySelector('[data-x="roll"]').onclick=()=>{const n=r(hd);toast('🎲 d'+hd+': '+n);up(Math.max(1,n+con))}}
function xXpHint(){const el=$('xpHint');if(!el)return;if(VIEW||!S){el.innerHTML='';return}const nx=xNextLvl(S);const xp=+S.xp||0;
  el.innerHTML=nx?(xp>=nx?`<button type="button" class="ghost" id="xLvlUp">⬆️ Subir a nivel ${(+S.level||1)+1}</button>`:`<small>Faltan ${nx-xp} XP para nivel ${(+S.level||1)+1}</small>`):'';const b=$('xLvlUp');if(b)b.onclick=()=>xLevelGuide(S)}
document.addEventListener('input',e=>{if(e.target&&e.target.dataset&&(e.target.dataset.f==='xp'||e.target.dataset.f==='level'))setTimeout(xXpHint,50)});
const _xBuildAll=buildAll;buildAll=function(){_xBuildAll.apply(this,arguments);try{xXpHint()}catch(e){}};

/* =================== 13) Botín =================== */
async function xLoot(){if(!mapBoss())return;const party=xParty();
  const v=await cmbForm('💰 Repartir botín',`<div class="xcoins">${COINS.map(([k,n])=>`<label>${n.split(' ')[0]}<input name="co_${k}" type="number" min="0" value=""></label>`).join('')}</div>
    <p class="muted" style="font-size:.85em;margin:2px 0 6px">Las monedas se reparten parejo entre los elegidos (el resto va al primero).</p>
    <label>Objetos (uno por renglón, ej: "2x Poción de curación")<textarea name="it" rows="3" placeholder="Espada larga +1&#10;2x Poción de curación"></textarea></label>
    <label>Los objetos van a<select name="to">${party.map((e,i)=>`<option value="${i}">${esc(e.char.name)}</option>`).join('')}</select></label>
    <div class="xcl">${party.map((e,i)=>`<label class="xcr"><input type="checkbox" name="p${i}" value="1" checked><span>${esc(e.char.name)}</span></label>`).join('')}</div>`,'Repartir');
  if(!v)return;const sel=party.filter((e,i)=>{const cb=document.querySelector(`#cmbAsk [name="p${i}"]`);return cb?cb.checked:true});const to=party[+v.to]||sel[0];if(!sel.length&&!to)return;
  const items=String(v.it||'').split('\n').map(s=>s.trim()).filter(Boolean).slice(0,30).map(s=>{const m=s.match(/^(\d+)\s*x\s*(.+)$/i);return m?{name:m[2].slice(0,60),qty:+m[1]}:{name:s.slice(0,60),qty:1}});
  const tg=sel.map(e=>({key:e.key,id:e.char.id,n:e.char.name,co:{},it:[]}));COINS.forEach(([k])=>{const n=Math.max(0,Math.round(+v['co_'+k]||0));if(!n||!tg.length)return;const each=Math.floor(n/tg.length),rest=n-each*tg.length;tg.forEach((t,i)=>{const q=each+(i===0?rest:0);if(q)t.co[k]=q})});
  if(items.length&&to){let t=tg.find(x=>x.id===to.char.id);if(!t){t={key:to.key,id:to.char.id,n:to.char.name,co:{},it:[]};tg.push(t)}t.it=items}
  const id='lt'+Date.now().toString(36);const desc=tg.map(t=>t.n+': '+[...Object.entries(t.co).map(([k,n])=>n+' '+k.toUpperCase()),...t.it.map(i=>(i.qty>1?i.qty+'x ':'')+i.name)].join(', ')).filter(s=>!/: $/.test(s)).join(' · ');
  if(!desc){toast('No pusiste nada');return}xMsg('💰 Botín → '+desc,{ev:'loot',L:{id,tg}});xLootApply({id,tg})}
function xLootApply(L){(L.tg||[]).filter(t=>t.key===MESA.uid).forEach(async t=>{const c=xMyChar(t.key,t.id);if(!c)return;if(!(await xOnce(L.id+'_'+t.id)))return;c.coins=c.coins||{};c.inv=c.inv||[];
  Object.entries(t.co||{}).forEach(([k,n])=>c.coins[k]=(+c.coins[k]||0)+(+n||0));(t.it||[]).forEach(it=>{const ex=c.inv.find(x=>String(x.name).toLowerCase()===String(it.name).toLowerCase());if(ex)ex.qty=(+ex.qty||0)+(+it.qty||1);else c.inv.push({name:it.name,qty:+it.qty||1,note:'botín'})});
  xSave();xRefreshMine(c);toast('💰 '+c.name+' recibe botín: '+[...Object.entries(t.co||{}).map(([k,n])=>n+' '+k.toUpperCase()),...(t.it||[]).map(i=>i.name)].join(', '))})}

/* =================== 14) Diario compartido =================== */
const XDT={s:['📜','Crónicas'],q:['📌','Misiones'],r:['🗺️','Mapas de región'],n:['🧑','PNJ'],l:['🏰','Lugares'],x:['📝','Notas']};
const XQST={d:['🟢','Disponibles'],c:['🟡','En curso'],h:['✅','Completadas']};
let XDTAB=(()=>{try{return localStorage.getItem('djTab')||'s'}catch(e){return's'}})();if(!XDT[XDTAB])XDTAB='s';
const XDJ={ed:null,open:{}};
function xDiario(){return((MAP.metas&&MAP.metas._diario)||{}).e||[]}
function xDiarioSave(list){const v={e:list.slice(-400),at:Date.now()};MAP.metas._diario=v;if(MESA.db)MESA.db.doc('mapameta/_diario').set(v).catch(()=>toast('No se pudo guardar el diario'));xDiarioRefresh(true)}
function xDiarioOp(op){if(mapBoss()){let L=xDiario().slice();if(op.op==='add')L.push(op.e);else if(op.op==='upd')L=L.map(x=>x.id===op.e.id?Object.assign({},x,op.e):x);else if(op.op==='del')L=L.filter(x=>x.id!==op.id);xDiarioSave(L)}
  else{xMsg(op.op==='add'?'📜 '+myName()+' anotó en las crónicas: '+op.e.ti:'📜 '+myName()+' actualizó las crónicas',{ev:'dj',op});toast('📜 Enviado: aparece cuando el master esté conectado')}}
function xDiarioOpen(){if(!MESA.db)return toast('🏰 Entrá a una sala para ver las crónicas del grupo');try{mapSub()}catch(e){}XS.djOpen=true;xDiarioRender()}
const xQs=x=>x.st||(x.ok?'h':'d');
const xRegs=()=>Object.entries(MAP.metas||{}).filter(([k,v])=>k.startsWith('_reg_')&&v&&v.img).map(([k,v])=>Object.assign({id:k},v)).sort((a,b)=>(+a.order||0)-(+b.order||0)||(+a.at||0)-(+b.at||0));
function xDjItem(x){const canEd=mapBoss()||x.by===MESA.uid;const ed=canEd?`<button type="button" data-xd="ed" title="Editar">✏️</button><button type="button" data-xd="del" title="Borrar">🗑️</button>`:'';
  if(x.ty==='s'){const op=!!XDJ.open[x.id],tx=String(x.tx||'');return `<div class="xdj xses${op?' op':''}" data-id="${esc(x.id)}"><div><button type="button" class="xsh" data-xd="tg"><b>Sesión ${esc(x.n||'?')}${x.fe?' · '+esc(x.fe):''}</b>${x.ti?` — ${esc(x.ti)}`:''}</button>
    <p>${op?esc(tx).replace(/\n/g,'<br>'):esc(tx.slice(0,180))+(tx.length>180?'… <a href="#" data-xd="tg">leer más</a>':'')}</p><small>${esc(x.bn||'')}</small></div>${ed}</div>`}
  if(x.ty==='q'){const st=xQs(x);return `<div class="xdj xq q${st}" data-id="${esc(x.id)}"><div><b>${esc(x.ti||'')}</b>${x.tx?`<p>${esc(x.tx).replace(/\n/g,'<br>')}</p>`:''}${x.rw?`<p class="xrw">💰 ${esc(x.rw)}</p>`:''}${x.qn?`<small>Encargo de ${esc(x.qn)} · </small>`:''}<small>${esc(x.bn||'')}</small>
    ${mapBoss()?`<select data-xd="st">${[['d','🟢 Disponible'],['c','🟡 En curso'],['h','✅ Completada']].map(([k,v])=>`<option value="${k}"${k===st?' selected':''}>${v}</option>`).join('')}</select>`:''}</div>${ed}</div>`}
  return `<div class="xdj" data-id="${esc(x.id)}"><div><b>${esc(x.ti||'')}</b>${x.tx?`<p>${esc(x.tx).replace(/\n/g,'<br>')}</p>`:''}<small>${esc(x.bn||'')}</small></div>${ed}</div>`}
function xDjForm(){const e=XDJ.ed||{};const L=xDiario();const T=XDTAB;if(T==='r')return mapBoss()?`<div class="xdjf"><button type="button" class="go" data-xd="regup">🖼️ Subir mapa de región</button><small class="muted">Se ve en grande; los jugadores pueden acercar y alejar.</small></div>`:'';
  const ttl=e.id?'✏️ Editando':'➕ Agregar';
  if(T==='s'){const nx=e.n||(Math.max(0,...L.filter(x=>x.ty==='s').map(x=>+x.n||0))+1);const today=new Date().toLocaleDateString('es-AR');
    return `<form class="xdjf"><b>${ttl} crónica</b><div class="xrow"><label>Sesión Nº <input name="n" type="number" min="0" value="${esc(nx)}"></label><label>Fecha <input name="fe" value="${esc(e.fe||today)}" maxlength="20"></label></div>
      <input name="ti" maxlength="80" placeholder="Título (ej: El asalto a la torre)" value="${esc(e.ti||'')}"><textarea name="tx" rows="7" maxlength="6000" placeholder="¿Qué pasó en la sesión? Lugares, peleas, pistas, botín, decisiones…" required>${esc(e.tx||'')}</textarea>
      <div class="cab">${e.id?'<button type="button" data-xd="cancel">Cancelar</button>':''}<button class="go">${e.id?'💾 Guardar':'➕ Agregar crónica'}</button></div></form>`}
  if(T==='q')return `<form class="xdjf"><b>${ttl} misión</b><input name="ti" maxlength="80" placeholder="Nombre de la misión" value="${esc(e.ti||'')}" required><textarea name="tx" rows="3" maxlength="1500" placeholder="Qué hay que hacer, dónde, pistas…">${esc(e.tx||'')}</textarea>
      <div class="xrow"><input name="qn" maxlength="60" placeholder="¿Quién la da?" value="${esc(e.qn||'')}"><input name="rw" maxlength="80" placeholder="Recompensa" value="${esc(e.rw||'')}"></div>
      <div class="cab">${e.id?'<button type="button" data-xd="cancel">Cancelar</button>':''}<button class="go">${e.id?'💾 Guardar':'➕ Agregar misión'}</button></div></form>`;
  return `<form class="xdjf"><b>${ttl}</b><input name="ti" maxlength="80" placeholder="${T==='n'?'Nombre del PNJ':T==='l'?'Lugar':'Título'}" value="${esc(e.ti||'')}" required><textarea name="tx" rows="3" maxlength="1500" placeholder="Detalles (opcional)">${esc(e.tx||'')}</textarea>
      <div class="cab">${e.id?'<button type="button" data-xd="cancel">Cancelar</button>':''}<button class="go">${e.id?'💾 Guardar':'➕ Agregar'}</button></div></form>`}
function xDiarioRender(){const L=xDiario();const regs=xRegs();
  const cnt=k=>k==='r'?regs.length:L.filter(x=>x.ty===k).length;
  const tabs=Object.entries(XDT).map(([k,v])=>`<button type="button" data-tab="${k}" class="${k===XDTAB?'on':''}">${v[0]} ${v[1]} <small>${cnt(k)}</small></button>`).join('');
  let list='';
  if(XDTAB==='r')list=regs.length?`<div class="xregs">${regs.map(r=>`<div class="xreg" data-rid="${esc(r.id)}"><img src="${r.img}" alt="" loading="lazy"><b>${esc(r.name||'Mapa')}</b>${r.tx?`<small>${esc(r.tx)}</small>`:''}${mapBoss()?'<button type="button" data-xd="regdel" title="Borrar">🗑️</button>':''}</div>`).join('')}</div>`:'<p class="muted">Todavía no hay mapas de región.'+(mapBoss()?' Subí uno con el botón de abajo.':' El master los sube acá.')+'</p>';
  else if(XDTAB==='s'){const it=L.filter(x=>x.ty==='s').sort((a,b)=>(+b.n||0)-(+a.n||0)||(+b.at||0)-(+a.at||0));list=it.map(xDjItem).join('')||'<p class="muted">Todavía no hay crónicas. Al terminar cada sesión, anotá un resumen de lo que pasó.</p>'}
  else if(XDTAB==='q'){const it=L.filter(x=>x.ty==='q');list=Object.entries(XQST).map(([k,v])=>{const g=it.filter(x=>xQs(x)===k).sort((a,b)=>(+b.at||0)-(+a.at||0));return g.length?`<h4 class="xqh">${v[0]} ${v[1]} <small>${g.length}</small></h4>`+g.map(xDjItem).join(''):''}).join('')||'<p class="muted">No hay misiones todavía.</p>'}
  else list=L.filter(x=>x.ty===XDTAB).sort((a,b)=>(+b.at||0)-(+a.at||0)).map(xDjItem).join('')||`<p class="muted">Todavía no hay nada en ${XDT[XDTAB][1].toLowerCase()}.</p>`;
  const b=xModal('📖 Crónicas de la campaña',`<div class="xtabs">${tabs}</div><div class="xdjl">${list}</div>${xDjForm()}`,{wide:1,onClose:()=>{XS.djOpen=false;XDJ.ed=null}});
  b.closest('.xm').classList.add('xchron');
  b.querySelectorAll('[data-tab]').forEach(t=>t.onclick=()=>{XDTAB=t.dataset.tab;XDJ.ed=null;try{localStorage.setItem('djTab',XDTAB)}catch(e){}xDiarioRender()});
  const f=b.querySelector('form.xdjf');if(f)f.onsubmit=e=>{e.preventDefault();const g=n=>f[n]?f[n].value.trim():'';const o={ti:g('ti'),tx:g('tx')};
    if(XDTAB==='s'){o.n=g('n');o.fe=g('fe');if(!o.tx)return}else if(!o.ti)return;if(XDTAB==='q'){o.qn=g('qn');o.rw=g('rw')}
    if(XDJ.ed&&XDJ.ed.id){xDiarioOp({op:'upd',e:Object.assign({id:XDJ.ed.id},o)});XDJ.ed=null}
    else xDiarioOp({op:'add',e:Object.assign({id:'d'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),ty:XDTAB,ok:0,st:XDTAB==='q'?'d':undefined,by:MESA.uid,bn:myName(),at:Date.now()},o)});
    if(!mapBoss())xDiarioRender()};
  b.querySelectorAll('[data-xd]').forEach(el=>{const a=el.dataset.xd,box=el.closest('[data-id]'),id=box&&box.dataset.id;
    if(a==='st')el.onchange=()=>xDiarioOp({op:'upd',e:{id,st:el.value,ok:el.value==='h'?1:0}});
    else el.onclick=ev=>{ev.preventDefault();if(a==='tg'){XDJ.open[id]=!XDJ.open[id];xDiarioRender()}else if(a==='del'){if(confirm('¿Borrar esta entrada?'))xDiarioOp({op:'del',id})}
      else if(a==='ed'){XDJ.ed=xDiario().find(x=>x.id===id)||null;xDiarioRender();setTimeout(()=>{const t=$('xModal').querySelector('form.xdjf textarea');if(t){t.scrollIntoView({block:'center'});t.focus()}},50)}
      else if(a==='cancel'){XDJ.ed=null;xDiarioRender()}else if(a==='regup')xRegUp();
      else if(a==='regdel'){const rid=el.closest('[data-rid]').dataset.rid;if(confirm('¿Borrar este mapa de región?')){delete MAP.metas[rid];MESA.db.doc('mapameta/'+rid).delete().catch(()=>{});xDiarioRender()}}}});
  b.querySelectorAll('.xreg img').forEach(im=>im.onclick=()=>xRegView(im.closest('[data-rid]').dataset.rid))}
function xRegUp(){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;toast('🖼️ Preparando el mapa…');
  try{const img=await new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const M=2200,k=Math.min(1,M/Math.max(im.width,im.height));const w=Math.round(im.width*k),h=Math.round(im.height*k);
      const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,w,h);cx.drawImage(im,0,0,w,h);res(cv.toDataURL('image/jpeg',.82))};im.src=fr.result};fr.readAsDataURL(f)});
    const name=(prompt('Nombre del mapa (ej: Reino de Vultaria, Costa Norte):',String(f.name||'').replace(/\.[a-z0-9]+$/i,'').replace(/[_-]+/g,' ').slice(0,40))||'Mapa de región').slice(0,50);
    const tx=(prompt('Nota corta (opcional):','')||'').slice(0,200);const id='_reg_'+Date.now().toString(36);const v={name,tx,img,order:xRegs().length,at:Date.now()};MAP.metas[id]=v;
    await MESA.db.doc('mapameta/'+id).set(v);toast('🗺️ Mapa de región guardado');xDiarioRender()}catch(e){console.error(e);toast('No se pudo subir el mapa')}};i.click()}
function xRegView(id){const r=(MAP.metas||{})[id];if(!r)return;let v=$('xRegV');if(!v){v=document.createElement('div');v.id='xRegV';document.body.appendChild(v)}let z=1;
  v.innerHTML=`<div class="xrvb"><b>🗺️ ${esc(r.name||'Mapa')}</b><span></span><button data-z="-">−</button><button data-z="0">⤢</button><button data-z="+">+</button><button data-z="x">✕</button></div><div class="xrvs"><img src="${r.img}" alt=""></div>`;v.hidden=false;
  const im=v.querySelector('img'),sc=v.querySelector('.xrvs');const ap=()=>{im.style.width=(z*100)+'%'};ap();
  v.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const k=b.dataset.z;if(k==='x'){v.hidden=true;v.innerHTML='';return}const cx=sc.scrollLeft+sc.clientWidth/2,cy=sc.scrollTop+sc.clientHeight/2,oz=z;z=k==='+'?Math.min(6,z*1.5):k==='-'?Math.max(1,z/1.5):1;ap();sc.scrollLeft=cx*z/oz-sc.clientWidth/2;sc.scrollTop=cy*z/oz-sc.clientHeight/2})}
function xDiarioRefresh(force){const k=JSON.stringify(xDiario());if(!force&&XS.djK===k)return;XS.djK=k;if(XS.djOpen&&$('xModal')&&!$('xModal').hidden&&!$('xModal').contains(document.activeElement))xDiarioRender()}

/* =================== 15) Sonido ambiente (generado, sin archivos) =================== */
const XSND={'':'🔇 Nada',lluvia:'🌧️ Lluvia',tormenta:'⛈️ Tormenta',viento:'🌬️ Viento',fuego:'🔥 Fogata',bosque:'🌲 Bosque',cueva:'🦇 Cueva',taberna:'🍺 Taberna',mazmorra:'💀 Mazmorra (tensión)',mar:'🌊 Mar'};
function xCtx(){const S0=XS.snd;if(!S0.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;try{S0.ctx=new AC();S0.master=S0.ctx.createGain();S0.master.gain.value=S0.vol;S0.master.connect(S0.ctx.destination)}catch(e){return null}}
  if(S0.ctx.state==='suspended')S0.ctx.resume().catch(()=>{});return S0.ctx}
function xNoise(ctx,kind){const n=ctx.sampleRate*3,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let l=0,b0=0,b1=0,b2=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;if(kind==='brown'){l=(l+.02*w)/1.02;d[i]=l*3.5}else if(kind==='pink'){b0=.997*b0+w*.029591;b1=.985*b1+w*.032534;b2=.95*b2+w*.048056;d[i]=(b0+b1+b2+w*.1848)*.45}else d[i]=w*.5}
  const s=ctx.createBufferSource();s.buffer=b;s.loop=true;return s}
function xChain(ctx,nodes){for(let i=0;i<nodes.length-1;i++)nodes[i].connect(nodes[i+1]);return nodes[nodes.length-1]}
function xFilt(ctx,type,f,q){const x=ctx.createBiquadFilter();x.type=type;x.frequency.value=f;if(q)x.Q.value=q;return x}
function xGain(ctx,v){const g=ctx.createGain();g.gain.value=v;return g}
function xLfo(ctx,param,rate,depth,base){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g);g.connect(param);if(base!=null)param.value=base;o.start();return o}
function xSndStop(){const S0=XS.snd;S0.timers.forEach(t=>clearTimeout(t));S0.timers=[];const ctx=S0.ctx;S0.nodes.forEach(n=>{try{if(n.gain&&ctx){n.gain.setTargetAtTime(0,ctx.currentTime,.4)}}catch(e){}});
  const old=S0.nodes;S0.nodes=[];setTimeout(()=>old.forEach(n=>{try{n.stop&&n.stop()}catch(e){}try{n.disconnect()}catch(e){}}),1500);S0.cur=''}
function xSndPlay(k){const S0=XS.snd;if(S0.cur===k)return;xSndStop();if(!k||!S0.on)return;const ctx=xCtx();if(!ctx)return;S0.cur=k;const out=xGain(ctx,0);out.connect(S0.master);out.gain.setTargetAtTime(1,ctx.currentTime,.8);S0.nodes.push(out);
  const keep=(...n)=>{S0.nodes.push(...n);return n[0]};
  const bed=(kind,ft,f,v,q)=>{const s=xNoise(ctx,kind),fl=xFilt(ctx,ft,f,q),g=xGain(ctx,v);xChain(ctx,[s,fl,g,out]);s.start();keep(s,fl,g);return{s,fl,g}};
  const every=(min,max,fn)=>{const loop=()=>{if(S0.cur!==k)return;try{fn()}catch(e){}S0.timers.push(setTimeout(loop,min+Math.random()*(max-min)))};S0.timers.push(setTimeout(loop,min*Math.random()))};
  const burst=(f,type,dur,v,q)=>{const s=xNoise(ctx,'white'),fl=xFilt(ctx,type,f,q),g=xGain(ctx,0);xChain(ctx,[s,fl,g,out]);const t=ctx.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.start(t);s.stop(t+dur+.05)};
  const tone=(f0,f1,dur,v,type)=>{const o=ctx.createOscillator(),g=xGain(ctx,0);o.type=type||'sine';o.connect(g);g.connect(out);const t=ctx.currentTime;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.start(t);o.stop(t+dur+.05)};
  if(k==='lluvia'||k==='tormenta'){bed('pink','highpass',500,.55);bed('white','lowpass',7000,.08);every(40,160,()=>burst(2500+Math.random()*4000,'bandpass',.04,.12,4))}
  if(k==='tormenta')every(9000,24000,()=>{const s=xNoise(ctx,'brown'),fl=xFilt(ctx,'lowpass',160),g=xGain(ctx,0);xChain(ctx,[s,fl,g,out]);const t=ctx.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.6,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+4.5);s.start(t);s.stop(t+4.7)});
  if(k==='viento'||k==='bosque'||k==='mar'){const w=bed('brown','bandpass',k==='mar'?400:600,k==='bosque'?.25:.7,.8);keep(xLfo(ctx,w.fl.frequency,.07,250,k==='mar'?400:600),xLfo(ctx,w.g.gain,k==='mar'?.11:.13,k==='bosque'?.12:.35,k==='bosque'?.25:.6))}
  if(k==='mar')every(5000,9000,()=>{const s=xNoise(ctx,'pink'),fl=xFilt(ctx,'lowpass',900),g=xGain(ctx,0);xChain(ctx,[s,fl,g,out]);const t=ctx.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.7,t+2);g.gain.linearRampToValueAtTime(0,t+5.5);s.start(t);s.stop(t+5.6)});
  if(k==='bosque')every(900,4000,()=>{const f=2000+Math.random()*2500,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++)S0.timers.push(setTimeout(()=>tone(f*(1+Math.random()*.1),f*(1.2+Math.random()*.3),.12,.05),i*140))});
  if(k==='fuego'){bed('brown','lowpass',420,.8);every(30,260,()=>burst(1800+Math.random()*3000,'highpass',.02+Math.random()*.04,.25+Math.random()*.3))}
  if(k==='cueva'){bed('brown','lowpass',220,.35);const dl=ctx.createDelay(1),fb=xGain(ctx,.35);dl.delayTime.value=.33;dl.connect(fb);fb.connect(dl);dl.connect(out);keep(dl,fb);
    every(1500,5000,()=>{const o=ctx.createOscillator(),g=xGain(ctx,0);o.connect(g);g.connect(out);g.connect(dl);const t=ctx.currentTime,f=900+Math.random()*900;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.start(t);o.stop(t+.2)})}
  if(k==='taberna'){const m=bed('pink','bandpass',500,.5,1.2);keep(xLfo(ctx,m.g.gain,.6,.18,.45),xLfo(ctx,m.fl.frequency,.23,150,500));every(1500,6000,()=>{const f=2400+Math.random()*1800;tone(f,f*.98,.5,.04,'triangle');tone(f*1.5,f*1.48,.4,.02,'sine')});bed('brown','lowpass',300,.2)}
  if(k==='mazmorra'){[55,82.4,110.3].forEach((f,i)=>{const o=ctx.createOscillator();o.type=i?'sawtooth':'sine';o.frequency.value=f;o.detune.value=(i-1)*6;const fl=xFilt(ctx,'lowpass',260),g=xGain(ctx,i?.05:.18);xChain(ctx,[o,fl,g,out]);o.start();keep(o,fl,g);keep(xLfo(ctx,fl.frequency,.05+i*.03,120,260))});
    bed('brown','lowpass',150,.25);every(6000,15000,()=>tone(40+Math.random()*20,30,2.5,.25,'sine'))}}
function xSndSync(){const s=(MAP.metas&&MAP.metas._snd)||{};const k=XSND[s.k]!=null?s.k:'';if(!MESA.db){xSndPlay('');return}xSndPlay(XS.snd.on?k:'');const b=$('mapMore');if(b)b.classList.toggle('snd',!!k&&XS.snd.on)}
async function xSndSet(k){if(!mapBoss()||!MESA.db)return;const v={k,at:Date.now()};MAP.metas._snd=v;try{await MESA.db.doc('mapameta/_snd').set(v)}catch(e){toast('No se pudo cambiar el sonido')}xSndSync();xMsg(k?'🎵 Ambiente: '+XSND[k]:'🔇 Sin sonido ambiente')}
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{if(XS.snd.on&&XS.snd.cur===''){const s=(MAP.metas&&MAP.metas._snd)||{};if(s.k){XS.snd.cur='x';xSndPlay(s.k)}}else if(XS.snd.ctx&&XS.snd.ctx.state==='suspended')XS.snd.ctx.resume().catch(()=>{})},{passive:true}));

/* =================== menú ✨ =================== */
function xMenu(){const boss=mapBoss();const s=(MAP.metas&&MAP.metas._snd)||{};
  const it=(x,ic,t,sub)=>`<button type="button" data-xm="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;
  let h=`<div class="xmenu">${it('au','🌀','Auras, áreas e invocaciones','Espíritus guardianes, Rayo de luna, guardianes con vida… a mano o desde un hechizo')}${it('area','📐','Plantilla de área','Esfera, cono, línea o cubo: marca a quién agarra')}${it('sv','🛡️','Pedir salvación','Varios tiran a la vez; daño completo o la mitad')}${it('dj','📖','Crónicas y misiones','Resumen de sesiones, mapas de región, misiones, PNJ y lugares')}`;
  if(boss)h+=it('enc','⚖️','Dificultad del encuentro','Fácil, media, difícil o mortal')+it('xp','🏆','Dar XP','A todos o a algunos; avisa si suben de nivel')+it('loot','💰','Botín','Monedas y objetos directo al inventario')+it('hid','🪤','Trampa u objeto escondido','Se descubre con Percepción o Investigación')+it('light','🔥','Fuente de luz','Antorcha, farol, fogata… para la noche')+it('dt','🪨','Terreno difícil'+(XS.dtEdit?' (editando)':''),'Casillas que cuestan el doble de movimiento')+it('sec','🤫','Tiradas secretas: '+(XS.secret?'SÍ':'NO'),'Tus pruebas y ataques solo los ves vos');
  h+=`</div><div class="xsnd"><b>🎵 Sonido ambiente</b>${boss?`<select id="xSndSel">${Object.entries(XSND).map(([k,v])=>`<option value="${k}"${(s.k||'')===k?' selected':''}>${v}</option>`).join('')}</select>`:`<span>${XSND[s.k||'']||'🔇 Nada'}</span>`}
    <label><input type="checkbox" id="xSndOn"${XS.snd.on?' checked':''}> Escuchar en este aparato</label><label>Volumen <input type="range" id="xVol" min="0" max="1" step=".05" value="${XS.snd.vol}"></label><label><input type="checkbox" id="xTurnAl"${xTurnOn()?' checked':''}> 🔔 Avisarme con sonido cuando me toca</label><label><input type="checkbox" id="xAutoD"${XA.on?' checked':''}> ⚔️ Tirar el daño solo, si el ataque pega</label></div>`;
  const b=xModal('✨ Más herramientas',h,{});
  {const ad=b.querySelector('#xAutoD');if(ad)ad.onchange=()=>{XA.on=ad.checked;try{localStorage.setItem('autoDmg',ad.checked?'1':'0')}catch(e){}toast(ad.checked?'⚔️ Si el ataque pega, el daño se tira solo':'⚔️ El daño lo tirás vos con su botón')}}
  {const ta=b.querySelector('#xTurnAl');if(ta)ta.onchange=()=>{try{localStorage.setItem('turnAlert',ta.checked?'1':'0')}catch(e){}if(ta.checked)xChime()}}
  b.querySelectorAll('[data-xm]').forEach(x=>x.onclick=()=>{const a=x.dataset.xm;xClose();
    ({au:()=>auHub(),area:xAreaStart,sv:()=>xGroupSave(null,null),dj:xDiarioOpen,enc:xEncounter,xp:xGiveXp,loot:xLoot,hid:xAddHidden,light:xAddLight,dt:xDtStart,
      sec:()=>{XS.secret=!XS.secret;try{localStorage.setItem('xSecret',XS.secret?'1':'0')}catch(e){}toast(XS.secret?'🤫 Tiradas secretas: tus pruebas y ataques ya no los ven los jugadores':'📢 Tiradas a la vista de todos');xMoreBadge()}})[a]()});
  const ss=b.querySelector('#xSndSel');if(ss)ss.onchange=()=>xSndSet(ss.value);
  b.querySelector('#xSndOn').onchange=e=>{XS.snd.on=e.target.checked;try{localStorage.setItem('xSnd',XS.snd.on?'1':'0')}catch(x){}XS.snd.cur='-';xSndSync()};
  b.querySelector('#xVol').oninput=e=>{XS.snd.vol=+e.target.value;try{localStorage.setItem('xVol',String(XS.snd.vol))}catch(x){}if(XS.snd.master)XS.snd.master.gain.value=XS.snd.vol}}
function xMoreBadge(){const b=$('mapMore');if(b)b.classList.toggle('sec',xSecretOn())}

/* =================== mensajes de los otros =================== */
function xOnMsg(d){const ev=d.ev;
  if(ev==='area'&&d.A){XS.areas[d.u||'?']=Object.assign({},d.A,{at:Date.now()});xDraw();return true}
  if(ev==='areaX'){delete XS.areas[d.u||'?'];xDraw();return true}
  if(ev==='sv'&&d.S){xSvResolve(d.S,false);return true}
  if(ev==='hd'&&d.fid){const f=MAP.fichas[d.fid];if(f&&f.hd&&!f.hd.rv){toast(d.m||'👀 Descubrieron algo');if(mapBoss()){let prim=true;try{prim=cmbPrimary()}catch(e){}const go=()=>{const g=MAP.fichas[d.fid];if(g&&g.hd&&!g.hd.rv)setFicha(d.fid,{hd:Object.assign({},g.hd,{rv:1})})};if(prim)go();else setTimeout(go,5000)}}return true}
  if(ev==='xp'&&d.X){xXpApply(d.X);return true}
  if(ev==='loot'&&d.L){xLootApply(d.L);return true}
  if(ev==='dj'&&d.op){if(mapBoss()){let prim=true;try{prim=cmbPrimary()}catch(e){}if(prim){const op=d.op;if(op.op==='add'&&op.e)op.e.by=d.u;if(op.op!=='add'){const x=xDiario().find(y=>y.id===(op.e?op.e.id:op.id));if(!x||x.by!==d.u)return true}xDiarioOp(op)}}return true}
  if(ev==='trap'){return true}
  return false}
const _xOnMsg=cmbOnMsg;cmbOnMsg=function(d){try{if(xOnMsg(d))return}catch(e){}return _xOnMsg(d)};
/* lo que pasó mientras no estabas (XP y botín) */
function xStale(id,d){if(d.k!=='msg'||!d.ev||Date.now()-(+d.at||0)>3*86400e3)return;if(d.ev==='xp'&&d.X)xXpApply(d.X);if(d.ev==='loot'&&d.L)xLootApply(d.L)}

/* =================== arranque =================== */
(function xInit(){const pad=$('xPad');if(pad)xAreaPadEv();const mb=$('mapMore');if(mb)mb.onclick=xMenu;xMoreBadge();
  setInterval(()=>{try{if(MAP.open){xHdScan();xTrapCheck();xDraw();xDecorate()}}catch(e){}},2500);
  window.addEventListener('resize',()=>{try{xDraw()}catch(e){}})})();

/* =================== aviso de turno =================== */
const XT={k:null,nx:null,tt:null,title:document.title};
const xTurnOn=()=>{try{return localStorage.getItem('turnAlert')!=='0'}catch(e){return true}};
function xChime(){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const a=XT.ac||(XT.ac=new A());if(a.state==='suspended')a.resume();const t0=a.currentTime;
  [[660,0],[880,.16],[1320,.32]].forEach(([f,d])=>{const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(.22,t0+d+.02);g.gain.exponentialRampToValueAtTime(.001,t0+d+.45);o.connect(g).connect(a.destination);o.start(t0+d);o.stop(t0+d+.5)})}catch(e){}}
function xTurnFlash(n){let o=$('xTurnFx');if(!o){o=document.createElement('div');o.id='xTurnFx';o.onclick=()=>o.classList.remove('on');document.body.appendChild(o)}
  o.innerHTML=`<div><b>🔔 ¡Te toca!</b><span>${esc(n||'')}</span><small>Tocá para cerrar</small></div>`;o.classList.remove('on');void o.offsetWidth;o.classList.add('on');clearTimeout(XT.ft);XT.ft=setTimeout(()=>o.classList.remove('on'),3200)}
function xTitleBlink(on){clearInterval(XT.tt);document.title=XT.title;if(!on)return;let i=0;XT.tt=setInterval(()=>{document.title=(i++%2)?XT.title:'🔔 ¡Te toca!';if(!document.hidden){clearInterval(XT.tt);document.title=XT.title}},1000)}
function xTurnCheck(){const T=cmbT();if(!T){XT.k=null;XT.nx=null;return}const e=cmbCurE(T);if(!e)return;const k=T.cid+':'+cmbTN(T);
  const first=XT.k===null;if(k===XT.k)return;XT.k=k;if(first)return;
  if(cmbMine(e.tk)){if(!xTurnOn())return;xChime();xTurnFlash(e.n);xTitleBlink(document.hidden);try{navigator.vibrate&&navigator.vibrate([200,100,200,100,300])}catch(x){}return}
  const nx=T.order[(cmbCurI(T)+1)%T.order.length];if(nx&&cmbMine(nx.tk)&&xTurnOn()&&T.order.length>2){toast('⏳ Preparate: después de '+e.n+' te toca a vos ('+nx.n+')');try{navigator.vibrate&&navigator.vibrate(60)}catch(x){}}}
const _xOnMeta2=cmbOnMeta;cmbOnMeta=function(){_xOnMeta2();try{xTurnCheck()}catch(e){}};

/* =================== ⚔️ Ataque contra la CA → daño solo si pega =================== */
const XA={g:null,cr:false,on:(()=>{try{return localStorage.getItem('autoDmg')!=='0'}catch(e){return true}})()};
const _xGate=cmbGate;cmbGate=function(tk){if(XA.g)return Promise.resolve(true);return _xGate(tk)};
const _xPick3=pickTargets;
pickTargets=function(kind,title,pcFirst){if(XA.g&&kind!=='roll'){const g=XA.g;XA.g=null;XS.crit=!!XA.cr;XS.last=null;if(XS.crit)setTimeout(()=>{XS.crit=false},0);return Promise.resolve(g)}return _xPick3(kind,title,pcFirst)};
async function xAutoDmg(g,fire){if(!XA.on||!Array.isArray(g)||!g.length||!MESA.db)return;const L=XS.last;if(!L||Date.now()-L.at>5000||!Array.isArray(L.h))return;
  const H=L.h,vOf=t=>H.find(x=>x.tk===xTk(t));const hit=g.filter(t=>{const h=vOf(t);return h&&(h.r==='hit'||h.r==='crit')});
  const unk=g.filter(t=>{const h=vOf(t);return!h||h.r==='?'});
  for(const t of unk){await new Promise(r=>setTimeout(r,900));if(await xAsk1('❔ ¿Le pegó?',`No tengo cargada la CA de <b>${esc(t.n||'')}</b>.<br>El ataque sacó <b>${L.t}</b>. ¿Le pega?`,'💥 Sí, le pegó'))hit.push(t)}
  if(!hit.length)return;await new Promise(r=>setTimeout(r,unk.length?150:1700));
  XA.g=hit;XA.cr=!!L.cr;let ok=false;try{ok=!!fire(XA.cr)}catch(e){}setTimeout(()=>{XA.g=null},60);if(!ok){XA.g=null;toast('✅ Pegó: ahora tirá el daño')}}

/* =================== 🎲 Dados a mano =================== */
const XDK=[['atk','🎯','Ataque','Tirás 1d20 + tu bono de ataque. Si iguala o supera la CA del objetivo, le pegás. Con 20 natural es crítico; con 1 natural fallás seguro.'],
  ['dmg','💥','Daño','Tirás los dados de daño de tu arma o conjuro + tu bono. En un crítico se duplican los dados (no el bono). Si el objetivo se salvó, marcá Mitad y recibe la mitad (redondeando para abajo).'],
  ['heal','💚','Curación','Tirás los dados de la poción, conjuro o habilidad. Lo que sale se le suma a la vida del objetivo.'],
  ['sv','🛡️','Salvación','Tirás 1d20 + tu bono de salvación de esa característica para resistir un efecto. Si iguala o supera la CD, te salvás.'],
  ['chk','🧠','Prueba','Tirás 1d20 + tu bono en esa habilidad o característica. Si iguala o supera la CD que pide el master, lo lográs.'],
  ['ini','⚡','Iniciativa','Tirás 1d20 + tu Destreza. El que saca más actúa primero en el combate.'],
  ['free','🎲','Libre','Cualquier otra tirada: elegís los dados y el bono.']];
const XD={k:'atk',pool:{},g:[],cr:false};
function xDMine(){return!VIEW&&S&&S.name?S:null}
function xDDef(k){return k==='atk'||k==='sv'||k==='chk'||k==='ini'?{20:1}:{}}
function xDiceOpen(k){XD.k=k||XD.k||'atk';XD.pool=xDDef(XD.k);XD.cr=false;XD.hf=false;if(!k)XD.g=[];xDRender()}
function xDPoolTxt(){const e=Object.entries(XD.pool).filter(([,n])=>n>0).sort((a,b)=>b[0]-a[0]);return e.length?e.map(([f,n])=>n+'d'+f).join(' + '):''}
function xDRender(){const k=XD.k,info=XDK.find(x=>x[0]===k),me=xDMine(),boss=mapBoss();
  let chips='';
  if(me){if(k==='atk')chips=(me.attacks||[]).map((a,i)=>`<button type="button" data-xq="a${i}">${esc(a.name||'Ataque')} ${sg(atkBonus(a))}</button>`).join('');
    else if(k==='dmg')chips=(me.attacks||[]).map((a,i)=>`<button type="button" data-xq="d${i}">${esc(a.name||'Ataque')} ${esc(a.dmg||'')}${sg(dmgBonus(a))}</button>`).join('');
    else if(k==='sv')chips=ATTRS.map(([id,n])=>`<button type="button" data-xq="s${id}">${n} ${sg(mod(id)+(S.saves[id]?pb():0))}</button>`).join('');
    else if(k==='chk')chips=ATTRS.map(([id,n])=>`<button type="button" data-xq="c${id}">${n} ${sg(mod(id))}</button>`).join('')+SKILLS.map(s=>`<button type="button" data-xq="k${s[0]}">${s[1]} ${sg(skillTot(s))}</button>`).join('');
    else if(k==='ini')chips=`<button type="button" data-xq="i">${esc(me.name)} ${sg(mod('dex'))}</button>`}
  const fichas=boss?Object.entries(MAP.fichas||{}).filter(([,f])=>typeof f.x==='number'):[];
  const useTg=k==='atk'||k==='dmg'||k==='heal';const svTg=k==='sv'&&MESA.db&&!VIEW;
  const h=`<div class="xdice"><div class="xdk">${XDK.map(x=>`<button type="button" data-xk="${x[0]}" class="${x[0]===k?'on':''}">${x[1]} ${x[2]}</button>`).join('')}</div>
    <p class="xdh">${info[3]}</p>
    ${chips?`<div class="xdq"><small>${me?'Con los datos de '+esc(me.name)+' (tocá uno para completar):':''}</small><div>${chips}</div></div>`:''}
    <div class="xdr"><label>Nombre <input id="xdN" placeholder="${k==='atk'||k==='dmg'?'Ej: Espada larga':k==='heal'?'Ej: Poción de curación':k==='sv'?'Ej: Destreza':'Opcional'}" maxlength="40" value="${esc(XD.n||'')}"></label>
    ${boss&&fichas.length?`<label>Tira <select id="xdW"><option value="">${esc(me?me.name:'Master')}</option>${fichas.map(([id,f])=>`<option value="${esc(id)}"${XD.w===id?' selected':''}>${esc(f.name||'Ficha')}</option>`).join('')}</select></label>`:''}</div>
    <div class="xdb">${[4,6,8,10,12,20,100].map(f=>`<button type="button" data-xf="${f}">d${f}${XD.pool[f]?`<i>${XD.pool[f]}</i>`:''}</button>`).join('')}</div>
    <div class="xdp"><span>Dados: <b id="xdPool">${xDPoolTxt()||'tocá un dado para agregarlo'}</b></span><button type="button" class="ghost" id="xdClr">Borrar</button></div>
    <div class="xdr"><label>Bono <input id="xdB" type="number" value="${+XD.b||0}" style="width:70px"></label>
    ${k==='atk'||k==='sv'||k==='chk'||k==='ini'?`<label><select id="xdM"><option value="">Normal</option><option value="adv"${XD.m==='adv'?' selected':''}>Ventaja</option><option value="dis"${XD.m==='dis'?' selected':''}>Desventaja</option></select></label>`:''}
    ${k==='sv'||k==='chk'?`<label>CD <input id="xdCD" type="number" placeholder="?" value="${XD.cd||''}" style="width:60px"></label>`:''}
    </div>${k==='dmg'?`<div class="xdmd"><button type="button" data-xdm=""${!XD.cr&&!XD.hf?' class="on"':''}>Normal</button><button type="button" data-xdm="cr"${XD.cr?' class="on"':''}>💥 Crítico<small>duplica los dados</small></button><button type="button" data-xdm="hf"${XD.hf?' class="on"':''}>🛡️ Mitad<small>se salvó: la mitad del daño</small></button></div>`:''}
    ${useTg&&MESA.db?`<div class="xdt"><span>${k==='heal'?'💚 A quién':'🎯 A quién'}: <b>${XD.g.length?esc(tgNames(XD.g)):'nadie todavía'}</b></span><button type="button" id="xdTg">Elegir</button></div>`:''}
    ${svTg?`<div class="xdt"><span>🛡️ ¿Quiénes la tiran?: <b>${XD.sg&&XD.sg.length?esc(tgNames(XD.sg)):'nadie: la tirás vos'}</b></span><button type="button" id="xdSg">Elegir</button>${XD.sg&&XD.sg.length?'<button type="button" class="ghost" id="xdSgX">✕</button>':''}</div>`:''}
    ${svTg&&XD.sg&&XD.sg.length?'<button type="button" class="go xdgo" id="xdAsk">🛡️ Pedir la salvación a '+XD.sg.length+'</button>':''}
    <button type="button" class="go xdgo" id="xdGo"${svTg&&XD.sg&&XD.sg.length?' style="opacity:.65"':''}>🎲 ${svTg&&XD.sg&&XD.sg.length?'Tirar yo también':'Tirar'}</button><div id="xdOut" class="xdo">${XD.out||''}</div></div>`;
  XD.out='';const b=xModal('🎲 Dados a mano',h,{});const keep=()=>{XD.n=b.querySelector('#xdN').value;XD.b=+b.querySelector('#xdB').value||0;const m=b.querySelector('#xdM');XD.m=m?m.value:'';const c=b.querySelector('#xdCD');if(c)XD.cd=c.value;const w=b.querySelector('#xdW');XD.w=w?w.value:''};
  b.querySelectorAll('[data-xk]').forEach(x=>x.onclick=()=>{keep();if(x.dataset.xk!==XD.k){XD.k=x.dataset.xk;XD.pool=xDDef(XD.k);XD.b=0;XD.cr=false;XD.hf=false;XD.cd='';XD.sg=[]}xDRender()});
  b.querySelectorAll('[data-xf]').forEach(x=>x.onclick=()=>{keep();const f=+x.dataset.xf;XD.pool[f]=Math.min(20,(XD.pool[f]||0)+1);xDRender()});
  b.querySelectorAll('[data-xdm]').forEach(x=>x.onclick=()=>{keep();XD.cr=x.dataset.xdm==='cr';XD.hf=x.dataset.xdm==='hf';xDRender()});
  b.querySelector('#xdClr').onclick=()=>{keep();XD.pool={};xDRender()};
  b.querySelectorAll('[data-xq]').forEach(x=>x.onclick=()=>{keep();const q=x.dataset.xq,t=q[0],v=q.slice(1);
    if(t==='a'){const a=me.attacks[+v];XD.n=a.name||'';XD.b=atkBonus(a);XD.pool={20:1}}
    else if(t==='d'){const a=me.attacks[+v];XD.n=a.name||'';XD.b=dmgBonus(a);XD.pool={};let fix=0;String(a.dmg||'')+'+'+String(a.extra||'');(String(a.dmg||'')+'+'+String(a.extra||'')).replace(/\s+/g,'').replace(/[-−]/g,'+-').split('+').map(s=>s.trim()).forEach(p=>{const m=p.match(/^(\d*)d(\d+)$/i);if(m)XD.pool[+m[2]]=(XD.pool[+m[2]]||0)+(+(m[1]||1));else if(/^-?\d+$/.test(p))fix+=+p});XD.b+=fix}
    else if(t==='s'){XD.n=(ATTRS.find(a=>a[0]===v)||['',''])[1];XD.b=mod(v)+(S.saves[v]?pb():0)+kSvx(v)+kBf('sv')}
    else if(t==='c'){XD.n=(ATTRS.find(a=>a[0]===v)||['',''])[1];XD.b=mod(v)+kBf('chk')}
    else if(t==='k'){const s=SKILLS.find(s=>s[0]===v);XD.n=s[1];XD.b=skillTot(s)}
    else if(t==='i'){XD.n='Iniciativa';XD.b=mod('dex')+kBf('ini')}
    xDRender()});
  const tb=b.querySelector('#xdTg');if(tb)tb.onclick=async()=>{keep();const m=$('xModal');m.hidden=true;XS.xdCr=XD.k==='dmg'&&XD.cr;const g=await pickTargets(XD.k==='heal'?'heal':XD.k==='dmg'?'dmg':'atk');XS.xdCr=false;if(g&&XD.k==='dmg'){XD.cr=!!XS.crit;if(XD.cr)XD.hf=false}XS.crit=false;if(g)XD.g=g;xDRender()};
  const sgb=b.querySelector('#xdSg');if(sgb)sgb.onclick=async()=>{keep();const m=$('xModal');m.hidden=true;const g=await pickTargets('dmg','🛡️ ¿Quiénes tiran la salvación?',false);if(g)XD.sg=g;xDRender()};
  const sgx=b.querySelector('#xdSgX');if(sgx)sgx.onclick=()=>{keep();XD.sg=[];xDRender()};
  const ask=b.querySelector('#xdAsk');if(ask)ask.onclick=()=>{keep();const nm=String(XD.n||'').trim().toLowerCase();const ab=xSvMap[Object.keys(xSvMap).find(k=>k.toLowerCase()===nm)||''];const g=XD.sg.slice();XD.sg=[];xClose();xGroupSave(g,{ab,dc:+XD.cd||0,sp:''})};
  b.querySelector('#xdGo').onclick=()=>{keep();xDRoll()}}
function xDRoll(){const k=XD.k,info=XDK.find(x=>x[0]===k);const pool=Object.entries(XD.pool).filter(([,n])=>n>0).map(([f,n])=>[+f,+n]).sort((a,b)=>b[0]-a[0]);
  if(!pool.length){toast('Elegí al menos un dado');return}if((k==='atk'||k==='dmg'||k==='heal')&&MESA.db&&!XD.g.length&&k!=='heal'){}
  const cr=k==='dmg'&&XD.cr,hf=k==='dmg'&&!cr&&XD.hf,bonus=+XD.b||0,dice=[],parts=[];let tot=0,nat=0;
  const solo20=pool.length===1&&pool[0][0]===20&&pool[0][1]===1;
  if(solo20&&XD.m&&k!=='dmg'&&k!=='heal'){const a=r(20),b2=r(20);nat=XD.m==='adv'?Math.max(a,b2):Math.min(a,b2);tot=nat;dice.push([20,nat]);parts.push(`1d20[${a}, ${b2}] ${XD.m==='adv'?'ventaja':'desventaja'}`)}
  else pool.forEach(([f,n])=>{const N=n*(cr?2:1),l=[];for(let i=0;i<N;i++){const v=r(f);l.push(v);if(dice.length<8)dice.push([f,v])}tot+=l.reduce((x,y)=>x+y,0);parts.push(`${N}d${f}[${l.join(', ')}]`);if(f===20&&N===1)nat=l[0]});
  tot+=bonus;let det=parts.join(' + ')+(bonus?' '+sg(bonus):'');if(hf){det+=' = '+tot+' → mitad '+Math.floor(tot/2);tot=Math.floor(tot/2)}
  const nm=String(XD.n||'').trim();
  const label=k==='atk'?(nm||'Ataque a mano')+' (ataque)':k==='dmg'?(nm||'Daño')+(cr?' (crítico)':hf?' (mitad, se salvó)':' (daño)'):k==='heal'?(nm||'Curación')+' (curación)':k==='sv'?'Salvación'+(nm?' de '+nm:''):k==='chk'?'Prueba'+(nm?' de '+nm:''):k==='ini'?'Iniciativa':(nm||'Tirada');
  const useTg=k==='atk'||k==='dmg'||k==='heal';const g=useTg?XD.g.slice():[];
  const o={k:k==='atk'?'atk':k==='dmg'?'dmg':k==='heal'?'heal':'roll',l:label.slice(0,80),t:tot,d:det.slice(0,160),g,dice,nat:solo20||nat?nat:0};if(cr)o.cr=1;
  if(mapBoss()&&XD.w&&MAP.fichas[XD.w])o.c=MAP.fichas[XD.w].name||'';
  XS.last=null;
  if(MESA.db)postRoll(o);else{try{_showLocal(label,tot,det,nat)}catch(e){}}
  let out=`<div class="xdres"><b>${tot}</b><span>${esc(label)}<small>${esc(det)}${nat===20&&(k==='atk'||k==='sv'||k==='chk')?' · ¡20 natural!':nat===1&&(k==='atk'||k==='sv'||k==='chk')?' · 1 natural':''}</small></span></div>`;
  if(k==='atk'){const L=XS.last;const H=L&&Array.isArray(L.h)?L.h:[];
    if(!g.length)out+=`<p class="xdtip">Elegí a quién atacás para saber si le pega contra su CA.</p>`;
    else{out+='<p class="xdtip">'+H.map(h=>(h.r==='crit'?'💥 ¡CRÍTICO a ':h.r==='hit'?'✅ Le pega a ':h.r==='miss'?'❌ No le pega a ':'❔ No sé la CA de ')+esc(h.n)+(h.ac?' (CA '+h.ac+')':'')).join('<br>')+'</p>';
      const hit=g.filter(t=>H.some(h=>h.tk===xTk(t)&&(h.r==='hit'||h.r==='crit')));
      if(hit.length){const c=H.some(h=>h.r==='crit');out+=`<p class="xdtip good">👉 Ahora tirá el <b>daño</b>${c?' (crítico: los dados se duplican solos)':''}. Ya te dejé elegido a quién.</p>`;XD.out=out;XD.k='dmg';XD.g=hit;XD.cr=c;XD.pool={};XD.b=0;
        const me=xDMine();const a=me&&nm&&(me.attacks||[]).find(x=>(x.name||'')===nm);if(a){XD.b=dmgBonus(a);let fix=0;(String(a.dmg||'')+'+'+String(a.extra||'')).replace(/\s+/g,'').replace(/[-−]/g,'+-').split('+').map(s=>s.trim()).forEach(p=>{const m=p.match(/^(\d*)d(\d+)$/i);if(m)XD.pool[+m[2]]=(XD.pool[+m[2]]||0)+(+(m[1]||1));else if(/^-?\d+$/.test(p))fix+=+p});XD.b+=fix}
        xDRender();return}
      else if(H.every(h=>h.r==='miss'))out+=`<p class="xdtip">No hace falta tirar daño.</p>`}}
  if((k==='sv'||k==='chk')&&+XD.cd>0)out+=`<p class="xdtip ${tot>=+XD.cd?'good':''}">${tot>=+XD.cd?'✅ ¡Lo lográs! ('+tot+' contra CD '+XD.cd+')':'❌ No alcanza ('+tot+' contra CD '+XD.cd+')'}</p>`;
  if(k==='dmg'||k==='heal'){if(g.length)out+=`<p class="xdtip">${k==='heal'?'💚 Se le suma a':'💥 Se le resta a'} ${esc(tgNames(g))}${hf?' (la mitad)':''}.</p>`;XD.cr=false;XD.hf=false}
  XD.out=out;xDRender()}
(function(){const a=$('mapDice');if(a)a.onclick=()=>xDiceOpen();const b=$('xDiceBtn');if(b)b.onclick=()=>xDiceOpen()})();
