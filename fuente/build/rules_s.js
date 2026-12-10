/* ---------- figuras de PNJ: galería para que el master elija cómo se ve cada uno ---------- */
const NPCG={cat:null,p:null,taken:new Set()};
function npcCat(){if(NPCG.cat)return Promise.resolve(NPCG.cat);if(NPCG.p)return NPCG.p;
  NPCG.p=(typeof fetch!=='function'?Promise.resolve([]):fetch('figs/npc.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).catch(()=>[])).then(j=>{NPCG.cat=Array.isArray(j)?j:[];NPCG.p=null;return NPCG.cat});return NPCG.p}
function npcFor(f){let k='';try{k=f?ksyKey(f):''}catch(e){}return k?(NPCG.cat||[]).filter(x=>(x.t||[]).includes(k)):[]}
function npcIsPeople(f){if(!f)return false;if(f.npc)return true;try{return !!ksyKey(f)}catch(e){return false}}
function npcPick(L){const used=new Set(Object.values(MAP.fichas||{}).map(g=>g&&g.figU).filter(Boolean));NPCG.taken.forEach(u=>used.add(u));
  const pool=L.filter(x=>!used.has(x.f));const P=pool.length?pool:L;const x=P[Math.floor(Math.random()*P.length)];if(x)NPCG.taken.add(x.f);setTimeout(()=>x&&NPCG.taken.delete(x.f),8000);return x}
async function npcPut(id,x){const u=await kpData(x.f);if(!MAP.fichas[id])return;setFicha(id,{img:u,fig:1,figU:x.f})}
async function npcImgDlg(id){const f=MAP.fichas[id];if(!f)return;const cat=await npcCat();const mine=npcFor(f);const grp={};
  cat.forEach((x,i)=>{const g=x.g||'Otros';(grp[g]=grp[g]||[]).push(i)});
  const card=i=>{const x=cat[i];return `<button type="button" class="kgF${f.figU===x.f?' on':''}" data-ni="${i}"><img src="${esc(x.f)}" alt="" loading="lazy"><b>${esc(x.n)}</b></button>`};
  const sinFig=Object.entries(MAP.fichas).filter(([k,g])=>g&&npcIsPeople(g)&&!okImg(g.img)&&(g.m||'main')===(MAP.view||'main')&&npcFor(g).length).length;
  const body=`<div class="kpW npcW">${mine.length?`<div class="kgH">Para ${esc(f.oc||f.name||'este PNJ')}</div><div class="kgL">${mine.map(x=>card(cat.indexOf(x))).join('')}</div>`:''}
    <details${mine.length?'':' open'}><summary class="kgH">Ver todas las figuras (${cat.length})</summary>${Object.keys(grp).map(g=>`<div class="kgH npcSub">${esc(g)}</div><div class="kgL">${grp[g].map(card).join('')}</div>`).join('')}</details>
    <div class="kgB">${mine.length?'<button type="button" class="ghost" data-nr>🎲 Una al azar</button>':''}${sinFig?`<button type="button" class="ghost" data-nall>🧍 Ponerle figura a los ${sinFig} PNJ sin imagen</button>`:''}<button type="button" class="ghost" data-kpf>📷 Subir otra imagen</button>${okImg(f.img)?'<button type="button" class="ghost" data-kpx>Quitar imagen</button>':''}</div></div>`;
  const b=xModal('🖼️ Imagen de '+esc(f.name||'la ficha'),body,{wide:true});
  const put=async x=>{if(!x)return;try{toast('⏳ Cargando…');await npcPut(id,x);xClose();toast('🧍 Listo: '+x.n)}catch(e){toast('No se pudo cargar la imagen')}};
  b.querySelectorAll('[data-ni]').forEach(e=>e.onclick=()=>put(cat[+e.dataset.ni]));
  const r=b.querySelector('[data-nr]');if(r)r.onclick=()=>put(npcPick(mine.filter(x=>x.f!==f.figU).length?mine.filter(x=>x.f!==f.figU):mine));
  const al=b.querySelector('[data-nall]');if(al)al.onclick=async()=>{xClose();toast('⏳ Vistiendo a los PNJ…');let n=0;
    for(const [k,g] of Object.entries(MAP.fichas)){if(!g||!npcIsPeople(g)||okImg(g.img)||(g.m||'main')!==(MAP.view||'main'))continue;const L=npcFor(g);if(!L.length)continue;try{await npcPut(k,npcPick(L));n++}catch(e){}}
    toast(n?'🧍 '+n+' PNJ con figura':'No había PNJ para vestir')};
  b.querySelector('[data-kpf]').onclick=()=>{xClose();if(f.fig)setFicha(id,{fig:0,figU:''});TOKIMG_FOR=id;$('tokFile').click()};
  const xx=b.querySelector('[data-kpx]');if(xx)xx.onclick=()=>{setFicha(id,{img:'',fig:0,figU:''});xClose();toast('Imagen quitada')}}
document.addEventListener('click',e=>{if(e.defaultPrevented)return;const b=e.target.closest&&e.target.closest('#mapSel [data-a="img"]');if(!b)return;
  const id=MAP.sel&&MAP.sel.t==='f'&&MAP.sel.id;const f=id&&MAP.fichas[id];if(!f||!mapBoss()||!npcIsPeople(f))return;
  e.stopPropagation();e.preventDefault();npcImgDlg(id)},true);
/* al poner un PNJ nuevo con el armador, ya sale con una figura de su oficio (distinta si ponés varios) */
{const _npK=knPlace;knPlace=function(){const id=_npK.apply(this,arguments);try{if(id&&mapBoss())npcCat().then(()=>{const f=MAP.fichas[id];if(!f||okImg(f.img))return;const L=npcFor(f);if(!L.length)return;return npcPut(id,npcPick(L))}).catch(()=>{})}catch(e){}return id}}
/* fichas con figura de cuerpo entero: se ven paradas como los personajes (y giran igual) */
{const _npR=renderTokens;renderTokens=function(){const r0=_npR.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok.f').forEach(el=>{const t=el._t;if(!t||t.t!=='f')return;
  const on=!!(t.f.fig&&okImg(t.f.img));el.classList.toggle('kfig',on);const kb=el.querySelector(':scope>.kBase');
  if(on){if(!kb)el.insertAdjacentHTML('afterbegin','<span class="kBase"></span>')}else if(kb)kb.remove()})}catch(e){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.npcW details{margin-top:8px}.npcW summary{cursor:pointer;list-style:none}.npcW summary::before{content:'▸ ';}.npcW details[open] summary::before{content:'▾ '}
.npcW .npcSub{font-size:12px;opacity:.8;margin:8px 0 2px}.npcW .kgF img{object-fit:contain;background:radial-gradient(ellipse at 50% 92%,rgba(0,0,0,.35),transparent 60%)}
.tok.f.kfig .tim{width:100%;height:100%}`;(document.body||document.head).appendChild(st)})();
{const _npS=renderSide;renderSide=function(){const r0=_npS.apply(this,arguments);try{document.querySelectorAll('[data-f]>img').forEach(im=>{const f=MAP.fichas[im.parentNode.dataset.f];if(f&&f.fig){im.style.objectFit='cover';im.style.objectPosition='50% 6%'}})}catch(e){}return r0}}
/* ---------- golpes y curas a personajes de otros: se ven al instante en el mapa de todos ----------
   La hoja del personaje la sigue cambiando la cuenta del dueño (cuando tiene la app abierta, o apenas entra).
   Mientras tanto, los demás ven la vida ya descontada. */
const HPP={},HPP_R=new Set();let HPP_T=null,HPP_RUN=false;
function hppU(k){const d=MESA.docs&&MESA.docs[k];return d?(+d.updated||0):-1}
function hppAdd(rid,d,mine){if(!MESA.db||!MESA.uid||!d||!(d.k==='dmg'||d.k==='heal')||!(+d.t>0)||HPP_R.has(rid))return;if(Date.now()-(+d.at||0)>8*3600e3)return;
  if(mine&&d.man)return;/* el ajuste manual del master ya se ve por su lado */
  const T=(d.g||[]).filter(t=>t&&t.t==='c'&&t.key&&t.key!==MESA.uid&&MESA.docs&&MESA.docs[t.key]);if(!T.length)return;HPP_R.add(rid);
  T.forEach((t,i)=>{HPP[rid+'#'+i]={rid,key:t.key,id:t.id,n:t.n||'',v:(d.k==='heal'?1:-1)*(+d.t),at:+d.at||Date.now(),U:hppU(t.key),ok:false,chk:false}});
  hppCheck();if(!HPP_T)HPP_T=setInterval(hppCheck,2500);
  if(mine)setTimeout(()=>{T.forEach((t,i)=>{const e=HPP[rid+'#'+i];if(e&&e.ok)toast('⏳ '+(t.n||'Ese personaje')+': su dueño no tiene la app abierta. En el mapa ya se ve; en su hoja se aplica cuando entre',6000)})},15000)}
async function hppCheck(){if(HPP_RUN||!MESA.db)return;HPP_RUN=true;let ch=false;
  try{for(const [k,e] of Object.entries(HPP)){
      if(Date.now()-e.at>8*3600e3){delete HPP[k];ch=true;continue}
      const u=hppU(e.key);if(e.chk&&u===e.U)continue;
      let done=false;try{const s=await MESA.db.doc('tiradasap/'+e.key+'_'+e.rid).get();done=!!(s&&s.exists)}catch(x){continue}
      if(done){if(e.ok)ch=true;delete HPP[k];continue}
      if(!e.ok||e.U!==u)ch=true;e.ok=true;e.chk=true;e.U=u}}
  finally{HPP_RUN=false}
  if(!Object.keys(HPP).length&&HPP_T){clearInterval(HPP_T);HPP_T=null}
  if(ch)try{if(MAP.open){renderTokens();renderSide()}}catch(x){}}
{const _hpO=onRollDoc;onRollDoc=function(id,d,mine){const r=_hpO.apply(this,arguments);try{hppAdd(id,d,mine)}catch(e){}return r}}
{const _hpM=mesaEntries;mesaEntries=function(){const L=_hpM.apply(this,arguments);try{const E=Object.values(HPP).filter(x=>x.ok);if(!E.length)return L;
  L.forEach(e=>{if(e.mine||e.src!=='mesa'||!e.char)return;const u=+e.updated||0;const P=E.filter(x=>x.key===e.key&&x.id===e.char.id&&x.U===u).sort((a,b)=>a.at-b.at);if(!P.length)return;
    const mx=+e.char.hpMax||0;let h=+e.char.hpCur||0;P.forEach(x=>{h=Math.max(0,Math.min(mx||9999,h+x.v))});e.char.hpCur=h})}catch(err){}return L}}
/* las tiradas pendientes se aplican de a una y en orden (si no, una cura procesada antes que el golpe se perdía) */
{const _apQ=applyRoll;let q=Promise.resolve();applyRoll=function(id,d){const p=q.then(()=>_apQ(id,d)).catch(()=>{});q=p;return p}}
(function(){const st=document.createElement('style');st.textContent=`.knMan .knChk{display:flex;align-items:center;gap:6px;align-self:end;padding-bottom:8px}.knMan .knChk input{width:auto}.knMan textarea{width:100%;box-sizing:border-box}`;(document.body||document.head).appendChild(st)})();
/* ---------- 💬 globito arriba de quien escribe en el chat (personaje, monstruo/PNJ del master, o el master narrando) ---------- */
const CHB={b:{},t:null,as:''};
function chbTokEl(tk){return document.querySelector(`#mapTokens [data-tk="${CSS.escape(tk)}"]`)}
function chbShow(tk,name,txt){if(!MAP.open||!txt)return;const L=ksyBox();let o=CHB.b[tk];
  if(!o){const el=document.createElement('div');el.className='ksyB chb'+(tk==='narr'?' narr':'');L.appendChild(el);o=CHB.b[tk]={el}}
  o.el.innerHTML=`<b>${esc(name||'')}</b>${esc(txt)}`;o.until=Date.now()+Math.min(16000,4500+txt.length*65);o.el.classList.remove('out');chbPos();if(!CHB.t)CHB.t=setInterval(chbPos,120)}
function chbPos(){const now=Date.now();const placed=[];const sc=$('mapScroll');const sr=sc?sc.getBoundingClientRect():{top:0,bottom:innerHeight,left:0,right:innerWidth,width:innerWidth};
  Object.entries(CHB.b).forEach(([tk,o])=>{if(!MAP.open||now>o.until){o.el.remove();delete CHB.b[tk];return}
    const w=o.el.offsetWidth,h=o.el.offsetHeight;let x,y,below=false;
    if(tk==='narr'){x=sr.left+sr.width/2-w/2;y=sr.top+10;o.el.style.display=''}
    else{const tok=chbTokEl(tk);if(!tok||tok.offsetParent===null){o.el.style.display='none';return}const r=tok.getBoundingClientRect();
      if(r.bottom<sr.top||r.top>sr.bottom||r.right<sr.left||r.left>sr.right){o.el.style.display='none';return}o.el.style.display='';
      x=r.left+r.width/2-w/2;y=r.top-h-10;if(y<sr.top+4){y=r.bottom+8;below=true}}
    x=Math.max(6,Math.min(innerWidth-w-6,x));for(let k=0;k<6;k++){const hit=placed.find(p=>x<p.x+p.w+4&&x+w+4>p.x&&y<p.y+p.h+4&&y+h+4>p.y);if(!hit)break;y=below?hit.y+hit.h+6:hit.y-h-6}placed.push({x,y,w,h});o.el.style.left=x+'px';o.el.style.top=y+'px';o.el.classList.toggle('below',below);if(o.until-now<500)o.el.classList.add('out')});
  if(!Object.keys(CHB.b).length){clearInterval(CHB.t);CHB.t=null}}
function chbOnMsg(d){if(!d||d.k!=='msg'||!d.say||!d.m)return;if(Math.abs(Date.now()-(+d.at||0))>90e3)return;
  const a=d.as||{};let tk='narr',nm=d.an||d.p||'';
  if(a.t==='f'&&a.id&&MAP.fichas[a.id]){tk='f::'+a.id;nm=MAP.fichas[a.id].name||nm}
  else if(a.t==='c'&&a.key&&a.id){tk='c:'+a.key+':'+a.id;if(!chbTokEl(tk))tk='narr'}
  if(tk==='narr'&&!a.t&&d.c&&d.c!=='Master'){/* sin ficha en el mapa: igual se lee arriba */}
  chbShow(tk,nm,String(d.m))}
{const _chO=onRollDoc;onRollDoc=function(id,d,mine){const seen=RLOG.seen.has(id);const r=_chO.apply(this,arguments);try{if(!seen)chbOnMsg(d)}catch(e){}return r}}
/* quién habla: el master elige narrador o una ficha del mapa; los jugadores hablan con su personaje */
function chbOpts(){const o=[['','🎙️ Master (narrador)']];try{Object.entries(MAP.fichas).forEach(([id,f])=>{if(f&&!f.ob&&mOf(f)===MAP.view)o.push(['f:'+id,(f.npc?'🧑 ':'👹 ')+(f.name||'Ficha')])})}catch(e){}return o}
function chbSel(){const fm=$('rollLog')&&$('rollLog').querySelector('form');if(!fm)return;let s=$('rlAs');const boss=!!(MESA.db&&mapBoss());
  if(!boss){if(s)s.remove();return}
  if(!s){s=document.createElement('select');s.id='rlAs';s.title='Quién habla';fm.insertBefore(s,fm.firstChild);s.onchange=()=>{CHB.as=s.value}}
  const O=chbOpts();if(CHB.as&&!O.some(x=>x[0]===CHB.as))CHB.as='';const sig=O.map(x=>x.join('=')).join('|');
  if(s._sig!==sig){s._sig=sig;s.innerHTML=O.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}s.value=CHB.as}
{const _chR=renderLog;renderLog=function(){const r=_chR.apply(this,arguments);try{chbSel()}catch(e){}return r}}
/* si el master toca una ficha, el chat pasa a hablar como ella */
{const _chS=renderSel;renderSel=function(){const r=_chS.apply(this,arguments);try{if(MESA.db&&mapBoss()&&MAP.sel&&MAP.sel.t==='f'&&MAP.fichas[MAP.sel.id]&&CHB.lastSel!==MAP.sel.id){CHB.lastSel=MAP.sel.id;CHB.as='f:'+MAP.sel.id;chbSel()}else if(!MAP.sel)CHB.lastSel=''}catch(e){}return r}}
setTimeout(()=>{$('rollLog').querySelector('form').onsubmit=e=>{e.preventDefault();const i=$('rlInput');const m=i.value.trim().slice(0,300);if(!m)return;i.value='';
  const o={k:'msg',m,say:1};const boss=!!(MESA.db&&mapBoss());
  if(boss&&CHB.as.startsWith('f:')&&MAP.fichas[CHB.as.slice(2)]){const id=CHB.as.slice(2);o.as={t:'f',id};o.an=MAP.fichas[id].name||'Ficha'}
  else if(boss&&!CHB.as){o.an='🎙️ Master'}
  else if(!VIEW&&S&&S.id){o.as={t:'c',key:MESA.uid,id:S.id};o.an=S.name||''}
  postRoll(o)}},0);
/* en el historial: el nombre de quien habla (personaje o ficha) */
{const _chR2=renderLog;renderLog=function(){const r=_chR2.apply(this,arguments);try{const list=$('rlList');if(!list)return r;const L=Object.entries(RLOG.docs).sort((a,b)=>(+a[1].at||0)-(+b[1].at||0)).slice(-60);const els=list.children;
  if(els.length===L.length)L.forEach(([id,d],i)=>{if(d.k==='msg'&&d.an){const b=els[i].querySelector('b');if(b)b.textContent=d.an+(d.as&&d.as.t==='c'?' ('+d.p+')':'')+':'}})}catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`.ksyB.chb{border-color:#3a6ea5;background:#f7fbff;z-index:61}.ksyB.chb b{color:#2d5d8f}.ksyB.chb::after{border-top-color:#3a6ea5}.ksyB.chb.below::after{border-bottom-color:#3a6ea5}
.ksyB.chb.narr{border-color:#7a5426;background:#fff6e0;max-width:min(420px,86vw);font-size:14.5px}.ksyB.chb.narr::after{display:none}.ksyB.chb.narr b{color:#8a5a1c}
#rlAs{max-width:38%;min-width:0;font-size:12px;padding:2px 4px;border-radius:6px}`;(document.body||document.head).appendChild(st)})();
/* ---------- 📥 Cargar un personaje escribiendo/pegando JSON ---------- */
const JL_AB={fuerza:'str',fue:'str',str:'str',strength:'str',destreza:'dex',des:'dex',dex:'dex',dexterity:'dex',constitucion:'con',con:'con',constitution:'con',inteligencia:'int',int:'int',intelligence:'int',sabiduria:'wis',sab:'wis',wis:'wis',wisdom:'wis',carisma:'cha',car:'cha',cha:'cha',charisma:'cha'};
const JL_EX={nombre:'Selty',alias:'Vultus',raza:'Changeling',clase:'Pícaro',subclase:'Soulknife',nivel:8,ca:15,velocidad:30,pg:52,pgActual:52,
  atributos:{fuerza:10,destreza:18,constitucion:14,inteligencia:12,sabiduria:13,carisma:14},
  salvaciones:['destreza','inteligencia'],habilidades:['Sigilo','Percepción','Engaño','Acrobacias'],pericia:['Sigilo','Percepción'],
  ataques:[{nombre:'Daga',dano:'1d4',usa:'destreza'},{nombre:'Cuchilla psíquica',dano:'1d6',usa:'destreza',nota:'Daño psíquico'}],
  inventario:[{nombre:'Herramientas de ladrón',cantidad:1},{nombre:'Poción de curación',cantidad:2,nota:'2d4+2'}],
  monedas:{po:120,pp:5,pc:0},
  conjuros:['Mano de mago',{nombre:'Rayo de sombras',nivel:1,tiempo:'1 acción',alcance:'60 pies',duracion:'Instantánea',dados:'2d8',descripcion:'Un rayo oscuro…'}],
  notas:'Texto libre'};
function jlK(s){return kNorm(String(s||'')).replace(/[^a-z0-9]/g,'')}
function jlGet(o,...ks){for(const k of ks){for(const ok of Object.keys(o)){if(jlK(ok)===jlK(k))return o[ok]}}return undefined}
function jlSkill(n){const k=kNorm(n);const s=SKILLS.find(x=>kNorm(x[1])===k||x[0]===k);return s?s[0]:null}
function jlSpell(x){if(typeof x==='string'){const k=kNorm(x);const s=SPELLS.find(s=>kNorm(s.n)===k||kNorm(s.e)===k);return s?{i:s.i,prep:true,note:''}:{i:'custom-'+uid(),custom:true,n:x.slice(0,60),l:1,t:'',r:'',d:'',dmg:'',desc:'',prep:true,note:''}}
  if(x&&x.i&&SPI[x.i])return Object.assign({prep:true,note:''},x);const n=String(jlGet(x,'nombre','name','n')||'Conjuro');const k=kNorm(n);const s=SPELLS.find(s=>kNorm(s.n)===k||kNorm(s.e)===k);if(s)return{i:s.i,prep:true,note:''};
  return{i:'custom-'+uid(),custom:true,n:n.slice(0,60),l:Math.max(0,Math.min(9,+jlGet(x,'nivel','level','l')||0)),t:String(jlGet(x,'tiempo','casting','t')||''),r:String(jlGet(x,'alcance','range','r')||''),d:String(jlGet(x,'duracion','duration','d')||''),dmg:String(jlGet(x,'dados','dano','damage','dmg')||''),desc:String(jlGet(x,'descripcion','description','desc')||'').slice(0,3000),prep:true,note:''}}
function jlFromObj(o){/* acepta el formato de la app (respaldo) o uno simple en castellano */
  if(o&&o.attrs&&!jlGet(o,'atributos','caracteristicas'))return normalize(o);
  const c=blankChar();const g=(...k)=>jlGet(o,...k);const str=v=>v==null?'':String(v);
  c.name=str(g('nombre','name')||'Personaje').slice(0,60);c.alias=str(g('alias','apodo'));c.race=str(g('raza','race','especie'));c.cls=str(g('clase','class','cls'));c.sub=str(g('subclase','subclass','sub','arquetipo'));
  c.level=Math.max(1,Math.min(20,+g('nivel','level','lvl')||1));const ca=g('ca','ac','clasedearmadura','armorclass');if(ca!=null){c.ac=+ca||10;c.acAuto=false}
  const sp=g('velocidad','speed');if(sp!=null){c.speed=+sp||30;c.speedAuto=false}
  const hm=g('pg','pgmax','hp','hpmax','vida','puntosdegolpe');if(hm!=null)c.hpMax=+hm||10;const hc=g('pgactual','hpcur','vidaactual');c.hpCur=hc!=null?+hc||0:c.hpMax;
  const at=g('atributos','caracteristicas','attributes','stats')||{};Object.keys(at).forEach(k=>{const a=JL_AB[jlK(k)];if(a)c.attrs[a]=+at[k]||10});
  Object.keys(o).forEach(k=>{const a=JL_AB[jlK(k)];if(a&&typeof o[k]!=='object')c.attrs[a]=+o[k]||c.attrs[a]});
  [].concat(g('salvaciones','saves','tiradasdesalvacion')||[]).forEach(s=>{const a=JL_AB[jlK(s)];if(a)c.saves[a]=true});
  [].concat(g('habilidades','competencias','skills')||[]).forEach(s=>{const k=jlSkill(s);if(k)c.prof[k]=true});
  [].concat(g('pericia','pericias','expertise')||[]).forEach(s=>{const k=jlSkill(s);if(k){c.prof[k]=true;c.exp[k]=true}});
  c.attacks=[].concat(g('ataques','attacks','armas')||[]).filter(x=>x).map(x=>typeof x==='string'?{name:x,stat:'str',magic:0,dmg:'1d6',extra:'',extraTxt:''}:{name:str(jlGet(x,'nombre','name')||'Ataque'),stat:JL_AB[jlK(jlGet(x,'usa','stat','atributo')||'')]||'str',magic:+jlGet(x,'magico','bono','magic')||0,dmg:str(jlGet(x,'dano','dmg','damage','dados')||'1d6'),extra:str(jlGet(x,'extra','danoextra')||''),extraTxt:str(jlGet(x,'nota','descripcion','txt')||'')});
  c.inv=[].concat(g('inventario','equipo','inv','items','objetos')||[]).filter(x=>x).map(x=>typeof x==='string'?{name:x,qty:1,note:''}:{name:str(jlGet(x,'nombre','name')),qty:+jlGet(x,'cantidad','qty','cant')||1,note:str(jlGet(x,'nota','descripcion','note')||'')});
  const mo=g('monedas','coins','dinero');if(mo&&typeof mo==='object'){Object.keys(mo).forEach(k=>{const kk=jlK(k);const m={po:'po',oro:'po',gp:'po',pp:'pp',plata:'pp',sp:'pp',pc:'pc',cobre:'pc',cp:'pc',pe:'pe',ep:'pe',pt:'pt',platino:'pt'}[kk];if(m)c.coins[m]=+mo[k]||0})}
  c.spells=[].concat(g('conjuros','hechizos','spells')||[]).filter(x=>x).map(jlSpell);
  const cs=g('atributodelanzamiento','castStat','lanzamiento');if(cs)c.castStat=JL_AB[jlK(cs)]||'';c.notes=str(g('notas','notes','historia')||'');
  return normalize(c)}
setTimeout(()=>{try{const dh=document.querySelector('#drawer [data-go="mapa"]');if(dh&&!$('jlDr')){dh.insertAdjacentHTML('beforebegin','<button type="button" id="jlDr">📥 Cargar personaje (JSON)</button>');$('jlDr').onclick=e=>{e.stopPropagation();try{openDrawer(false)}catch(x){}jlOpen()}}
  const ib=$('impBtn');if(ib&&!$('jlBtn')){ib.insertAdjacentHTML('afterend','<button class="ghost" id="jlBtn">📥 Cargar personaje en JSON</button>');$('jlBtn').onclick=jlOpen}}catch(e){}},0);
/* --- Foundry VTT (sistema dnd5e) y D&D Beyond --- */
const JL_CLS={barbarian:'Bárbaro',bard:'Bardo',cleric:'Clérigo',druid:'Druida',fighter:'Guerrero',monk:'Monje',paladin:'Paladín',ranger:'Explorador',rogue:'Pícaro',sorcerer:'Hechicero',warlock:'Brujo',wizard:'Mago',artificer:'Artífice',bloodhunter:'Cazador de sangre'};
const JL_RACE={human:'Humano',varianthuman:'Humano (variante)',humanvariant:'Humano (variante)',highelf:'Elfo alto',woodelf:'Elfo de los bosques',drow:'Elfo drow',darkelf:'Elfo drow',elfdrow:'Elfo drow',seaelf:'Elfo marino',eladrin:'Eladrin',shadarkai:'Shadar-kai',hilldwarf:'Enano de las colinas',mountaindwarf:'Enano de las montañas',duergar:'Duergar',
 lightfoothalfling:'Mediano piesligeros',stouthalfling:'Mediano fornido',halfling:'Mediano (otros)',forestgnome:'Gnomo de los bosques',rockgnome:'Gnomo de las rocas',deepgnome:'Gnomo de las profundidades',halfelf:'Semielfo',halforc:'Semiorco',tiefling:'Tiefling',dragonborn:'Dracónido',aasimar:'Aasimar',firbolg:'Firbolg',goliath:'Goliat',kenku:'Kenku',
 lizardfolk:'Lagartoide (hombre lagarto)',tabaxi:'Tabaxi',triton:'Tritón',tortle:'Tortle',bugbear:'Osgo (bugbear)',goblin:'Goblin',hobgoblin:'Hobgoblin',kobold:'Kobold',orc:'Orco',yuanti:'Yuan-ti',airgenasi:'Genasi de aire',earthgenasi:'Genasi de tierra',firegenasi:'Genasi de fuego',watergenasi:'Genasi de agua',githyanki:'Githyanki',githzerai:'Githzerai',
 centaur:'Centauro',minotaur:'Minotauro',changeling:'Changeling (cambiante)',kalashtar:'Kalashtar',warforged:'Forjado (warforged)',shifter:'Cambiaformas (shifter)',satyr:'Sátiro',fairy:'Hada',harengon:'Harengon',owlin:'Búhonido (owlin)',leonin:'Leonino',loxodon:'Loxodon',vedalken:'Vedalken',simichybrid:'Híbrido Simic',plasmoid:'Plasmoide',thrikreen:'Thri-kreen',autognome:'Autognomo',giff:'Giff',hadozee:'Hadozee'};
const JL_SK_F={acr:'acro',ani:'anim',arc:'arc',ath:'ath',dec:'dec',his:'his',ins:'ins',itm:'intim',inv:'inv',med:'med',nat:'nat',prc:'perc',prf:'perf',per:'pers',rel:'rel',slt:'sle',ste:'ste',sur:'surv'};
const JL_SK_D={acrobatics:'acro',animalhandling:'anim',arcana:'arc',athletics:'ath',deception:'dec',history:'his',insight:'ins',intimidation:'intim',investigation:'inv',medicine:'med',nature:'nat',perception:'perc',performance:'perf',persuasion:'pers',religion:'rel',sleightofhand:'sle',stealth:'ste',survival:'surv'};
const JL_COIN={gp:'po',sp:'pp',cp:'pc',ep:'pe',pp:'pt'};
const JL_DT={slashing:'cortante',piercing:'perforante',bludgeoning:'contundente',fire:'fuego',cold:'frío',lightning:'relámpago',thunder:'trueno',acid:'ácido',poison:'veneno',necrotic:'necrótico',radiant:'radiante',psychic:'psíquico',force:'fuerza'};
function jlTxt(h){return String(h||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/@\w+\[[^\]]*\]\{([^}]*)\}/g,'$1').replace(/\[\[\/?\w*\s*([^\]]*)\]\]/g,'$1').replace(/\n{3,}/g,'\n\n').trim()}
function jlCls(n){return JL_CLS[jlK(n)]||String(n||'')}
function jlRace(n){const k=jlK(n);return JL_RACE[k]||JL_RACE[k.replace(/^(variant)/,'')]||String(n||'')}
function jlSpellFrom(name,lvl,extra){const k=kNorm(name);const s=SPELLS.find(s=>kNorm(s.e)===k||kNorm(s.n)===k);const has=extra&&(extra.mech!=null?extra.mech:(extra.dmg||extra.at||extra.sv||extra.desc));if(extra)delete extra.mech;if(s&&!(JL.keep&&has))return{i:s.i,prep:true,note:''};
  return Object.assign({i:'custom-'+uid(),custom:true,n:String(name).slice(0,60),l:Math.max(0,Math.min(9,+lvl||0)),t:'',r:'',d:'',dmg:'',desc:'',prep:true,note:''},extra||{})}
function jlFoundry(a){const sy=a.system||a.data||{};const it=(a.items||[]).map(i=>Object.assign({},i,{sy:i.system||i.data||{}}));const c=blankChar();
  c.name=String(a.name||'Personaje').slice(0,60);
  const ab=sy.abilities||{};Object.keys(c.attrs).forEach(k=>{if(ab[k]){c.attrs[k]=+ab[k].value||10;if(+ab[k].proficient)c.saves[k]=true}});
  const cl=it.filter(i=>i.type==='class').sort((x,y)=>(+y.sy.levels||0)-(+x.sy.levels||0));const sb=it.filter(i=>i.type==='subclass');
  const subOf=k=>{const ci=cl[k];if(!ci)return'';const id=ci.sy.identifier||jlK(ci.name);const s=sb.find(x=>(x.sy.classIdentifier||'')===id)||(k===0&&sb.length===1?sb[0]:null);return s?s.name:String(ci.sy.subclass||'')};
  if(cl.length){c.cls=jlCls(cl[0].name);c.level=Math.max(1,+cl[0].sy.levels||1);c.sub=subOf(0);c.mc=cl.slice(1).map((x,i)=>({cls:jlCls(x.name),level:+x.sy.levels||1,sub:subOf(i+1)}))}
  const rc=it.find(i=>i.type==='race'||i.type==='species');c.race=jlRace(rc?rc.name:(typeof (sy.details||{}).race==='string'?sy.details.race:''));
  const at=sy.attributes||{};if(at.hp){c.hpMax=+at.hp.max||+at.hp.value||10;c.hpCur=at.hp.value!=null?+at.hp.value:c.hpMax}
  if(at.ac&&(at.ac.calc==='flat'||at.ac.flat!=null)&&+at.ac.flat>0){c.ac=+at.ac.flat;c.acAuto=false}
  if(at.movement&&+at.movement.walk>0){c.speed=+at.movement.walk;c.speedAuto=false}if(at.spellcasting)c.castStat=at.spellcasting;
  const sk=sy.skills||{};Object.entries(sk).forEach(([k,v])=>{const m=JL_SK_F[k];const p=+(v&&(v.value!=null?v.value:v.proficient))||0;if(m&&p>=1){c.prof[m]=true;if(p>=2)c.exp[m]=true}});
  const cu=sy.currency||{};Object.entries(JL_COIN).forEach(([f,t])=>{if(+cu[f])c.coins[t]=+cu[f]});
  it.filter(i=>i.type==='weapon').forEach(w=>{const s=w.sy;let dmg='1d6',ty='';const b=(s.damage||{}).base;if(b&&+b.denomination){dmg=(+b.number||1)+'d'+b.denomination;ty=[].concat(b.types||[])[0]||''}
      else{const p=((s.damage||{}).parts||[])[0];if(p){dmg=String(p[0]||'1d6').replace(/\s*\+\s*@mod/g,'').trim()||'1d6';ty=p[1]||''}}
      const pr=[].concat(s.properties||[]);const props=Array.isArray(s.properties)?s.properties:Object.keys(s.properties||{}).filter(k=>s.properties[k]);const rng=/R$/.test(String((s.type||{}).value||s.weaponType||''));
      const fin=props.includes('fin');const st=rng?'dex':fin&&c.attrs.dex>c.attrs.str?'dex':'str';const mg=+s.magicalBonus||+((s.attackBonus||'').match&&String(s.attackBonus).match(/\d+/)||[0])[0]||0;
      c.attacks.push({name:w.name,stat:st,magic:mg,dmg,extra:'',extraTxt:JL_DT[ty]?'Daño '+JL_DT[ty]:''});void pr});
  it.filter(i=>['weapon','equipment','consumable','tool','loot','container','backpack'].includes(i.type)).forEach(i=>c.inv.push({name:i.name,qty:+i.sy.quantity||1,note:''}));
  it.filter(i=>i.type==='spell').forEach(i=>{try{c.spells.push(jlFSpell(i,c))}catch(e){c.spells.push(jlSpellFrom(i.name,i.sy.level))}});
  const ft=it.filter(i=>i.type==='feat').map(i=>i.name);const bio=jlTxt(((sy.details||{}).biography||{}).value);
  c.notes=[ft.length?'Rasgos y dotes: '+ft.join(', '):'',bio].filter(Boolean).join('\n\n');c.fromF=1;return normalize(c)}
function jlDdb(o){const d=o.data&&o.data.stats?o.data:o;const c=blankChar();c.name=String(d.name||'Personaje').slice(0,60);
  const M=Object.values(d.modifiers||{}).flat().filter(Boolean);const ABK=['str','dex','con','int','wis','cha'],ABN=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
  ABK.forEach((k,i)=>{const id=i+1;const base=+((d.stats||[]).find(s=>s.id===id)||{}).value||10;const bon=+((d.bonusStats||[]).find(s=>s.id===id)||{}).value||0;const ov=((d.overrideStats||[]).find(s=>s.id===id)||{}).value;
    const mod=M.filter(m=>m.type==='bonus'&&m.subType===ABN[i]+'-score').reduce((a,m)=>a+(+m.value||0),0);c.attrs[k]=ov?+ov:base+bon+mod;
    if(M.some(m=>m.type==='proficiency'&&m.subType===ABN[i]+'-saving-throws'))c.saves[k]=true});
  const C=(d.classes||[]).slice().sort((a,b)=>(+b.level||0)-(+a.level||0));const cn=x=>jlCls(((x||{}).definition||{}).name);const sn=x=>((x||{}).subclassDefinition||{}).name||'';
  if(C.length){c.cls=cn(C[0]);c.level=+C[0].level||1;c.sub=sn(C[0]);c.mc=C.slice(1).map(x=>({cls:cn(x),level:+x.level||1,sub:sn(x)}))}
  const r=d.race||{};c.race=jlRace(r.baseRaceName&&r.subRaceShortName?r.subRaceShortName+' '+r.baseRaceName:r.fullName||r.baseName||'')||String(r.fullName||'');
  const lv=C.reduce((a,x)=>a+(+x.level||0),0)||1;const cm=Math.floor((c.attrs.con-10)/2);
  c.hpMax=+d.overrideHitPoints||((+d.baseHitPoints||0)+(+d.bonusHitPoints||0)+cm*lv)||10;c.hpCur=Math.max(0,c.hpMax-(+d.removedHitPoints||0));
  M.forEach(m=>{const k=JL_SK_D[jlK(m.subType)];if(!k)return;if(m.type==='proficiency')c.prof[k]=true;if(m.type==='expertise'){c.prof[k]=true;c.exp[k]=true}});
  const cu=d.currencies||{};Object.entries(JL_COIN).forEach(([f,t])=>{if(+cu[f])c.coins[t]=+cu[f]});
  (d.inventory||[]).forEach(i=>{const df=i.definition||{};c.inv.push({name:df.name||'Objeto',qty:+i.quantity||1,note:''});
    if(df.filterType==='Weapon'||df.damage){const fin=(df.properties||[]).some(p=>/finesse/i.test(p.name||''));const rng=+df.attackType===2;const mg=(df.grantedModifiers||[]).filter(m=>m.type==='bonus'&&m.subType==='magic').reduce((a,m)=>a+(+m.value||0),0);
      const ty=String(df.damageType||'').toLowerCase();c.attacks.push({name:df.name,stat:rng||fin&&c.attrs.dex>c.attrs.str?'dex':'str',magic:mg,dmg:(df.damage||{}).diceString||'1d6',extra:'',extraTxt:JL_DT[ty]?'Daño '+JL_DT[ty]:''})}});
  const SP=[];(d.classSpells||[]).forEach(g=>(g.spells||[]).forEach(s=>SP.push(s)));Object.values(d.spells||{}).forEach(L=>(L||[]).forEach(s=>SP.push(s)));const seen=new Set();
  SP.forEach(s=>{const df=s.definition||{};if(!df.name||seen.has(df.name))return;seen.add(df.name);try{c.spells.push(jlDSpell(df,c))}catch(e){c.spells.push(jlSpellFrom(df.name,df.level))}});
  const ft=[].concat(...((d.classes||[]).map(x=>(x.classFeatures||[]).filter(f=>(+((f.definition||{}).requiredLevel)||1)<=(+x.level||1)).map(f=>(f.definition||{}).name))),(d.feats||[]).map(f=>(f.definition||{}).name)).filter(Boolean);
  const nt=d.notes||{};c.notes=[ft.length?'Rasgos y dotes: '+[...new Set(ft)].join(', '):'',jlTxt((d.traits||{}).personalityTraits),jlTxt(nt.backstory)].filter(Boolean).join('\n\n');return normalize(c)}
{const _jlF=jlFromObj;jlFromObj=function(o){if(o&&(o.system||o.data&&o.data.abilities)&&Array.isArray(o.items)&&(o.type==='character'||o.type==='npc'||!o.type))return jlFoundry(o);
  if(o&&((o.data&&o.data.stats&&o.data.classes)||(o.stats&&o.classes&&o.baseHitPoints!=null)))return jlDdb(o);return _jlF(o)}}
{const _chSd=renderSide;renderSide=function(){const r=_chSd.apply(this,arguments);try{chbSel()}catch(e){}return r}}

/* --- hechizos "como vienen programados" de Foundry / D&D Beyond --- */
const JL={keep:true};
const JL_ABN={str:'Fuerza',dex:'Destreza',con:'Constitución',int:'Inteligencia',wis:'Sabiduría',cha:'Carisma'};
const JL_SCH={abj:'Abjuración',con:'Conjuración',div:'Adivinación',enc:'Encantamiento',evo:'Evocación',ill:'Ilusión',nec:'Nigromancia',trs:'Transmutación'};
const JL_DU={inst:'Instantánea',round:'ronda',minute:'minuto',hour:'hora',day:'día',perm:'Permanente',spec:'Especial',turn:'turno'};
const JL_ACT={action:'acción',bonus:'acción adicional',reaction:'reacción',minute:'minuto',hour:'hora'};
function jlFormula(f,mod){let x=String(f||'').replace(/@mod/g,String(mod)).replace(/@[\w.]+/g,'0').replace(/\s+/g,'');x=x.replace(/\+-/g,'-').replace(/[+-]0(?![\dd])/g,'');return /^\d*d\d+|^\d+/.test(x)?x:''}
function jlPl(n,w){return(+n||1)+' '+w+((+n||1)>1?(/[aeiou]$/.test(w)?'s':'es'):'')}
function jlSpHead(o){return[o.at?'Ataque de conjuro.':'',o.sv?'Salvación de '+o.sv+'.':'',o.heal&&o.dmg?'Cura '+o.dmg+'.':'',o.co?'Concentración.':''].filter(Boolean).join(' ')}
function jlFSpell(i,c){const s=i.sy;const mod=c.castStat?Math.floor(((+c.attrs[c.castStat]||10)-10)/2):0;let at=false,sv='',dmg='',dt='',heal=false;
  if(s.actionType){at=/^(msak|rsak)$/.test(s.actionType);heal=s.actionType==='heal';if(s.actionType==='save'&&s.save)sv=JL_ABN[s.save.ability]||'';const p=((s.damage||{}).parts||[])[0];if(p){dmg=jlFormula(p[0],mod);dt=p[1]||''}}
  Object.values(s.activities||{}).forEach(a=>{if(!a)return;if(a.type==='attack')at=true;if(a.type==='save'&&a.save&&!sv)sv=JL_ABN[[].concat(a.save.ability||[])[0]]||'';
    const pt=((a.damage||{}).parts||[])[0];if(pt&&!dmg){dmg=pt.custom&&pt.custom.enabled?jlFormula(pt.custom.formula,mod):((+pt.number||1)+'d'+(+pt.denomination||6)+(pt.bonus?'+'+jlFormula(pt.bonus,mod):''));dt=[].concat(pt.types||[])[0]||''}
    if(a.type==='heal'&&a.healing&&!dmg){const h=a.healing;heal=true;dmg=h.custom&&h.custom.enabled?jlFormula(h.custom.formula,mod):((+h.number||1)+'d'+(+h.denomination||8)+(h.bonus?'+'+jlFormula(h.bonus,mod):''))}});
  if(/^(healing|temphp)$/.test(dt)){heal=true;dt=''}dmg=dmg.replace(/[+-]$/,'');
  const pr=Array.isArray(s.properties)?s.properties:Object.keys(s.properties||{}).filter(k=>s.properties[k]);const cm=s.components||{};const co=pr.includes('concentration')||!!cm.concentration;
  const ac=s.activation||{};const du=s.duration||{};const rg=s.range||{};
  const o={t:ac.type?(JL_ACT[ac.type]?(+ac.value>1?ac.value+' ':'1 ')+JL_ACT[ac.type]:ac.type):'',r:rg.units==='self'?'Personal':rg.units==='touch'?'Toque':rg.value?rg.value+' '+(rg.units==='ft'?'pies':rg.units==='mi'?'millas':rg.units||''):'',
    d:du.units?(['inst','perm','spec'].includes(du.units)?JL_DU[du.units]:jlPl(du.value,JL_DU[du.units]||du.units)):'',dmg,dt:JL_DT[dt]||dt,at,sv,heal,co,sc:JL_SCH[s.school]||''};
  const fd=jlTxt((s.description||{}).value);o.mech=!!(dmg||at||sv||fd);o.desc=[jlSpHead(o),fd].filter(Boolean).join('\n').slice(0,3000);if(co&&o.d&&!/conc/i.test(o.d))o.d='Concentración, '+o.d;
  return jlSpellFrom(i.name,s.level,o)}
function jlDSpell(df,c){const ABI=['','Fuerza','Destreza','Constitución','Inteligencia','Sabiduría','Carisma'];const M=df.modifiers||[];const dm=M.find(m=>m.type==='damage'&&m.die);const hm=M.find(m=>m.subType==='hit-points'&&m.die);
  const o={at:!!df.requiresAttackRoll,sv:df.requiresSavingThrow?ABI[+df.saveDcAbilityId]||'':'',dmg:dm?(dm.die.diceString||''):hm?(hm.die.diceString||''):'',dt:dm?(JL_DT[String(dm.subType||'').toLowerCase()]||dm.friendlySubtypeName||''):'',heal:!dm&&!!hm,co:!!df.concentration,sc:df.school||''};
  const a=df.activation||{};o.t=a.activationType===1?(a.activationTime||1)+' acción':a.activationType===3?'1 acción adicional':a.activationType===4?'1 reacción':a.activationType===6?jlPl(a.activationTime,'minuto'):a.activationType===7?jlPl(a.activationTime,'hora'):'';
  const r=df.range||{};o.r=r.origin==='Self'?'Personal':r.origin==='Touch'?'Toque':r.rangeValue?r.rangeValue+' pies':'';const d=df.duration||{};o.d=d.durationType==='Instantaneous'?'Instantánea':d.durationInterval&&d.durationUnit?d.durationInterval+' '+String(d.durationUnit).toLowerCase():'';
  if(o.co&&o.d)o.d='Concentración, '+o.d;o.mech=!!(o.dmg||o.at||o.sv||df.description);o.desc=[jlSpHead(o),jlTxt(df.description)].filter(Boolean).join('\n').slice(0,3000);return jlSpellFrom(df.name,df.level,o)}
/* los hechizos propios con ataque/salvación/curación ahora se tiran como los de la lista */
{const _jlD=spData;spData=function(x){const r=_jlD.apply(this,arguments);if(x&&x.custom&&x.sv)return Object.assign({},r,{sv:x.sv});return r}}
/* ---------- la sección: elegir de dónde viene y qué hacer con ella ---------- */
const JL_SRC={fvtt:['🎲 Foundry VTT','En Foundry (sistema D&amp;D 5e): clic derecho en tu personaje → <b>Export Data</b>. Se baja un .json: elegilo acá abajo o abrilo y pegá todo el texto.'],
  ddb:['🐉 D&amp;D Beyond','Poné tu personaje en <b>público</b> (Settings del personaje → Character Privacy → Public). Después abrí <i>character-service.dndbeyond.com/character/v5/character/</i> seguido del número de tu personaje (el número que aparece en su link) y copiá todo el texto.'],
  app:['📱 Esta app','El respaldo de esta app (Descargar respaldo o 📋 Copiar el de mi personaje), o un formato simple en castellano: tocá <b>Ver ejemplo</b>.']};
function jlKind(o){const one=Array.isArray(o)?o[0]:o;if(!one||typeof one!=='object')return'';if((one.system||one.data&&one.data.abilities)&&Array.isArray(one.items))return'fvtt';if((one.data&&one.data.stats&&one.data.classes)||(one.stats&&one.classes))return'ddb';return'app'}
function jlLoad(txt,opt){opt=opt||{};let o;try{o=JSON.parse(txt)}catch(e){toast('El JSON tiene un error: '+String(e.message||'').slice(0,80));return false}
  const kind=jlKind(o);if(opt.src&&kind&&opt.src!==kind&&!(opt.src==='app'&&kind==='app'))toast('Ojo: ese archivo parece de '+JL_SRC[kind][0].replace(/&amp;/g,'&')+'. Lo cargo igual.',5000);
  JL.keep=opt.keep!==false;const dest=opt.dest||'new';
  if(o&&(o.app==='hoja-dnd'||o.app==='hoja-dnd-mesa')&&dest==='new')return importText(txt);
  let L=(o&&o.app==='hoja-dnd'&&Array.isArray(o.chars))?o.chars:(Array.isArray(o)?o:o&&Array.isArray(o.personajes)?o.personajes:[o]);L=L.filter(x=>x&&typeof x==='object');if(!L.length){toast('No encontré ningún personaje en ese JSON');return false}
  const out=L.map(jlFromObj);
  if(dest!=='new'){if(VIEW||!S){toast('Abrí tu personaje primero');return false}const c=out[0];
    if(dest==='spells'){S.spells=S.spells||[];S.attacks=S.attacks||[];let ns=0,na=0;const hasSp=x=>S.spells.some(y=>x.custom?(y.custom&&kNorm(y.n)===kNorm(x.n))||(!y.custom&&SPI[y.i]&&(kNorm(SPI[y.i].e)===kNorm(x.n)||kNorm(SPI[y.i].n)===kNorm(x.n))):y.i===x.i);
      c.spells.forEach(x=>{if(!hasSp(x)){S.spells.push(x);ns++}});c.attacks.forEach(a=>{if(!S.attacks.some(y=>kNorm(y.name)===kNorm(a.name))){S.attacks.push(a);na++}});
      if(!S.castStat&&c.castStat)S.castStat=c.castStat;save();try{buildAll()}catch(e){}toast(`✨ ${S.name}: +${ns} hechizo${ns===1?'':'s'}, +${na} ataque${na===1?'':'s'}`);return true}
    if(!confirm('¿Reemplazo la hoja de '+(S.name||'tu personaje')+' con lo que trae el archivo? (se queda su imagen y su lugar en el mapa)'))return false;
    Object.keys(c).forEach(k=>{if(k==='id')return;if(/^(portrait|fig|figOf|forma|formaUrl|tokR)$/.test(k)&&!c[k])return;S[k]=c[k]});save();try{buildAll()}catch(e){}toast('🔄 '+S.name+' actualizado');return true}
  let nw=0,up=0;out.forEach(c=>{const k=DB.chars.findIndex(x=>x.id===c.id);if(k>=0){DB.chars[k]=c;up++}else{DB.chars.push(c);nw++}});
  try{switchTo(out[0].id)}catch(e){}save();toast('📥 '+[nw?nw+' personaje'+(nw>1?'s':'')+' cargado'+(nw>1?'s':''):'',up?up+' actualizado'+(up>1?'s':''):''].filter(Boolean).join(' · '));return true}
function jlOpen(){let src='fvtt',dest='new',keep=true;const cur=!VIEW&&S&&!isBlankChar(S)?S:null;
  const b=xModal('📥 Cargar personaje en JSON',`<div class="kgFm jlW"><div class="kgV jlSrc">${Object.entries(JL_SRC).map(([k,v])=>`<button type="button" data-jls="${k}">${v[0]}</button>`).join('')}</div>
  <p class="kgI" id="jlHow"></p>
  <textarea id="jlTx" rows="9" spellcheck="false" style="font-family:monospace;font-size:12px" placeholder="Pegá acá el JSON…"></textarea>
  <div class="jlBtns"><label class="ghost jlFile">📂 Elegir archivo<input type="file" id="jlF" accept=".json,application/json,text/plain" style="display:none"></label><button type="button" class="ghost" id="jlEx">📄 Ver ejemplo</button><button type="button" class="ghost" id="jlCp">📋 Copiar el de mi personaje</button></div>
  <div class="jlOpt"><b>¿Qué hago con esta hoja?</b>
    <label><input type="radio" name="jlD" value="new" checked> ➕ Crear un personaje nuevo</label>
    <label${cur?'':' class="off"'}><input type="radio" name="jlD" value="upd"${cur?'':' disabled'}> 🔄 Actualizar ${cur?'<b>'+esc(cur.name)+'</b>':'mi personaje'} (reemplaza su hoja)</label>
    <label${cur?'':' class="off"'}><input type="radio" name="jlD" value="spells"${cur?'':' disabled'}> ✨ Solo sumarle a ${cur?'<b>'+esc(cur.name)+'</b>':'mi personaje'} los hechizos y ataques</label></div>
  <div class="jlOpt" id="jlKeepBox"><b>Hechizos</b>
    <label><input type="radio" name="jlK" value="1" checked> Como vienen programados (ataque, salvación, daño y curación de allá)</label>
    <label><input type="radio" name="jlK" value="0"> Usar los de la lista de la app (en castellano) cuando coincidan</label></div>
  <button type="button" class="go" id="jlGo">📥 Cargar</button></div>`,{wide:true});
  const tx=b.querySelector('#jlTx');
  const draw=()=>{b.querySelectorAll('[data-jls]').forEach(x=>x.classList.toggle('on',x.dataset.jls===src));b.querySelector('#jlHow').innerHTML=JL_SRC[src][1];b.querySelector('#jlEx').style.display=src==='app'?'':'none';b.querySelector('#jlCp').style.display=src==='app'?'':'none';b.querySelector('#jlKeepBox').style.display=src==='app'?'none':''};
  b.querySelectorAll('[data-jls]').forEach(x=>x.onclick=()=>{src=x.dataset.jls;draw()});draw();
  b.querySelectorAll('[name=jlD]').forEach(x=>x.onchange=()=>{dest=x.value});b.querySelectorAll('[name=jlK]').forEach(x=>x.onchange=()=>{keep=x.value==='1'});
  b.querySelector('#jlEx').onclick=()=>{tx.value=JSON.stringify(JL_EX,null,2)};
  b.querySelector('#jlF').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{tx.value=String(rd.result||'');try{const k=jlKind(JSON.parse(tx.value));if(k&&k!==src){src=k;draw()}}catch(x){}};rd.readAsText(f);e.target.value=''};
  tx.addEventListener('input',()=>{try{const k=jlKind(JSON.parse(tx.value));if(k&&k!==src){src=k;draw()}}catch(x){}});
  b.querySelector('#jlGo').onclick=()=>{if(!tx.value.trim())return toast('Primero pegá el JSON o elegí el archivo');if(jlLoad(tx.value,{src,dest,keep}))xClose()};
  b.querySelector('#jlCp').onclick=async()=>{if(!S)return;const t=JSON.stringify(S,null,1);tx.value=t;try{await navigator.clipboard.writeText(t);toast('📋 Copiado')}catch(e){tx.select();toast('Copialo del cuadro')}}}
(function(){const st=document.createElement('style');st.textContent=`.jlW .jlSrc{display:flex;gap:6px;flex-wrap:wrap}.jlW .jlSrc button{flex:1 1 30%}.jlW .jlBtns{position:static;display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;width:auto;height:auto;background:none;border-radius:0}.jlW .jlFile{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:8px;padding:6px 10px;cursor:pointer;color:var(--acc)}
.jlW .jlOpt{display:flex;flex-direction:column;gap:4px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}.jlW .jlOpt label{flex-direction:row;align-items:flex-start;gap:6px;font-size:.92em}.jlW .jlOpt input{width:auto;margin-top:3px}.jlW .jlOpt .off{opacity:.5}`;(document.body||document.head).appendChild(st)})();
