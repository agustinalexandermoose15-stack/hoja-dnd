/* rules_z17: 🧪 editor de objetos del master con conjuros armados (lista desplegable, nivel, cargas, cómo sube), y los cambios del master llegan solos a los objetos que ya repartió */
function zspOpts(){if(ZSPO.h)return ZSPO.h;ZSPO.h=(SPELLS||[]).slice().sort((a,b)=>String(a.n).localeCompare(String(b.n))).map(s=>`<option value="${esc(s.n)}">${s.l?'Nv '+s.l:'Truco'}</option>`).join('');return ZSPO.h}
const ZSPO={};
function zspLoose(n){return norm(String(n||'')).replace(/\b(el|la|los|las)\b/g,' ').replace(/[()]/g,' ').replace(/\s+/g,' ').trim()}
function zspBase(name){const s=(SPELLS||[]).find(x=>norm(x.n)===norm(name)||norm(x.e)===norm(name))||(SPELLS||[]).find(x=>zspLoose(x.n)===zspLoose(name)||zspLoose(x.e)===zspLoose(name));return s?{l:+s.l||0,n:s.n,sc:s.sc||''}:null}
function zspRow(o,k){const b=zspBase(o.name);const base=b?b.l:0;const lv=[];for(let L=Math.max(1,base);L<=9;L++)lv.push(L);
  return`<div class="zspR" data-k="${k}">
    <label class="zspN">Conjuro<input list="zspDL" data-f="name" value="${esc(o.name||'')}" placeholder="Elegí o escribí el conjuro"><small>${b?(b.l?'Nivel '+b.l:'Truco')+(b.sc?' · '+esc(b.sc):''):(o.name?'Conjuro casero (no está en la lista)':'')}</small></label>
    <label>Cargas<input type="number" data-f="cost" min="1" max="50" value="${+o.cost||1}"></label>
    <label>Nivel al lanzarlo<select data-f="nv"><option value="0"${!o.nv?' selected':''}>${base?'El suyo (nv '+base+')':'El suyo'}</option>${lv.map(L=>`<option value="${L}"${+o.nv===L?' selected':''}>Nv ${L}</option>`).join('')}</select></label>
    <label>Si lo sube de nivel<select data-f="inc"><option value="1"${o.inc!==false?' selected':''}>+1 carga por nivel</option><option value="0"${o.inc===false?' selected':''}>Mismo costo</option></select></label>
    <button type="button" class="ghost zspX" data-zspx="${k}" title="Quitar">🗑️</button></div>`}
function zspMount(f){const ta=f.querySelector('textarea[name="spl"]');if(!ta||f.querySelector('.zspB'))return;const lab=ta.closest('label');if(lab)lab.style.display='none';
  let L=zeqSplParse(ta.value).map(o=>({name:o.name,cost:o.cost,nv:o.nv,inc:o.inc}));
  const box=document.createElement('div');box.className='zspB';(lab||ta).insertAdjacentElement('afterend',box);
  const dl=document.getElementById('zspDL')||Object.assign(document.createElement('datalist'),{id:'zspDL'});if(!dl.isConnected){dl.innerHTML=zspOpts();document.body.appendChild(dl)}
  const sync=()=>{ta.value=L.filter(o=>o.name&&o.name.trim()).map(o=>zeqSplLine({name:o.name.trim(),cost:Math.max(1,+o.cost||1),nv:+o.nv||0,inc:o.inc!==false})).join('\n')};
  const draw=()=>{box.innerHTML=`<div class="zspH">📖 <b>Conjuros que permite lanzar</b> <small class="muted">— cada uno con sus cargas y su nivel</small></div>`+(L.length?L.map(zspRow).join(''):'<p class="muted" style="margin:4px 0">Sin conjuros. Tocá «+ Agregar conjuro».</p>')+
      `<button type="button" class="ghost" data-zspadd>+ Agregar conjuro</button>`;
    box.querySelectorAll('.zspR').forEach(row=>{const k=+row.dataset.k;row.querySelectorAll('[data-f]').forEach(inp=>{const ev=inp.tagName==='SELECT'?'change':'input';inp.addEventListener(ev,()=>{const v=inp.value;const fk=inp.dataset.f;
        if(fk==='name'){L[k].name=v;const b=zspBase(v);const sm=row.querySelector('.zspN small');if(sm)sm.textContent=b?(b.l?'Nivel '+b.l:'Truco')+(b.sc?' · '+b.sc:''):(v?'Conjuro casero (no está en la lista)':'')}
        else if(fk==='cost')L[k].cost=Math.max(1,Math.min(50,+v||1));else if(fk==='nv')L[k].nv=+v||0;else if(fk==='inc')L[k].inc=v==='1';sync()});
        if(inp.dataset.f==='name')inp.addEventListener('change',()=>{const b=zspBase(inp.value);if(b){L[k].name=b.n;sync();draw()}})})});
    box.querySelectorAll('[data-zspx]').forEach(x=>x.onclick=()=>{L.splice(+x.dataset.zspx,1);sync();draw()});
    box.querySelector('[data-zspadd]').onclick=()=>{L.push({name:'',cost:1,nv:0,inc:true});sync();draw();const r=box.querySelectorAll('.zspR [data-f="name"]');if(r.length)r[r.length-1].focus()}};
  draw()}
{const _bd=z5ItBind;z5ItBind=function(f){const r=_bd.apply(this,arguments);try{zspMount(f)}catch(e){console.warn(e)}return r}}
{const _rd=z5ItRead;z5ItRead=function(f,old){const o=_rd.apply(this,arguments);try{if(o&&f.spl)o.spl=String(f.spl.value||'').slice(0,1500)}catch(e){}return o}}
/* 📡 cuando el master guarda un objeto, la versión nueva queda en la mesa para los que ya lo tienen */
function zObjPub(o){try{if(!o||!o.id||!MESA.db)return;const it=Object.assign({},o);delete it.img;const v=Date.now();MESA.db.doc('mesa/obj_'+o.id).set({it:JSON.stringify(it),v,by:MESA.uid||''}).catch(()=>{});
    (DB.chars||[]).forEach(c=>{let ch=false;(c.inv||[]).forEach(x=>{if(x&&x.it&&x.it.id===o.id){x.it=Object.assign({},it,{_v:v});x.name=it.name||x.name;try{x.note=z5ItLines(it).slice(0,2).join(' · ').slice(0,200)}catch(e){}ch=true}});
      if(ch){try{zInvSync(c)}catch(e){}try{xSave();xRefreshMine(c)}catch(e){}}});try{if(!VIEW&&S)buildAll()}catch(e){}}catch(e){console.warn(e)}}
{const _hp=zHbPut;zHbPut=function(i,o){const r=_hp.apply(this,arguments);try{if(o&&o.v===2&&o.k!=='conj')zObjPub(o)}catch(e){}return r}}
/* 🔄 el jugador: si el master cambió un objeto que tengo, lo actualizo (conjuros, cargas, todo) */
function zObjPull(){try{if(!MESA.db||!MESA.docs||!DB||!DB.chars)return;let any=false;
  DB.chars.forEach(c=>{let ch=false,names=[];(c.inv||[]).forEach(x=>{if(!x||!x.it||!x.it.id)return;const d=MESA.docs['obj_'+x.it.id];if(!d||!d.it)return;const v=+d.v||0;if(!(v>(+x.it._v||0)&&v>(+x.it.upd||0)))return;
      let nh=null;try{nh=JSON.parse(d.it)}catch(e){}if(!nh)return;nh._v=v;x.it=nh;x.name=nh.name||x.name;try{x.note=z5ItLines(nh).slice(0,2).join(' · ').slice(0,200)}catch(e){}ch=true;names.push(nh.name)});
    if(ch){any=true;try{zInvSync(c)}catch(e){}try{xSave();xRefreshMine(c)}catch(e){}if(names.length)toast('🔄 El master actualizó: '+names.slice(0,3).join(', '))}});
  if(any){try{if(!VIEW&&S)buildAll()}catch(e){}}}catch(e){console.warn(e)}}
setInterval(zObjPull,4000);
(function(){const st=document.createElement('style');st.textContent=`.zspB{margin:6px 0}.zspH{margin:2px 0 6px}
.zspR{display:grid;grid-template-columns:minmax(160px,2fr) 80px minmax(120px,1fr) minmax(130px,1fr) auto;gap:6px;align-items:end;padding:8px;margin:0 0 6px;border:1px solid var(--line,#d8c9b2);border-radius:10px}
.zspR label{display:flex;flex-direction:column;font-size:.85em;gap:2px;margin:0}.zspR small{font-size:.75em;opacity:.75;min-height:1em}.zspR input,.zspR select{width:100%}
.zspX{align-self:center}
@media(max-width:620px){.zspR{grid-template-columns:1fr 1fr}.zspR .zspN{grid-column:1/-1}.zspX{grid-column:1/-1;justify-self:end}}`;document.head.appendChild(st)})();

/* 🧹 mejoras del informe: diseño, accesibilidad e historial de tiradas (no tocan reglas ni jugabilidad) */
(function(){
  /* cartel "Te falta completar": solo lo que importa para jugar */
  try{for(let i=MISS_F.length-1;i>=0;i--){if(!['name','player','race','cls'].includes(MISS_F[i][0]))MISS_F.splice(i,1)}}catch(e){}
  const st=document.createElement('style');st.textContent=`
@media (hover:hover) and (pointer:fine){#kJump{scrollbar-width:thin;padding-bottom:4px}#kJump::-webkit-scrollbar{display:block;height:6px}#kJump::-webkit-scrollbar-thumb{background:var(--line);border-radius:3px}}
@media (max-width:640px){#hojaAuth.out.zMini span{display:none}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
#zRlDl{font-size:.95em!important;padding:0 6px;opacity:.85}#rollLog.min #zRlDl{display:none}`;document.head.appendChild(st);
  /* barra de secciones en la PC: la ruedita del mouse la corre de costado */
  document.addEventListener('wheel',e=>{try{const b=e.target.closest&&e.target.closest('#kJump');if(!b||e.ctrlKey||b.scrollWidth<=b.clientWidth+2||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;const x=b.scrollLeft;b.scrollLeft+=e.deltaY;if(b.scrollLeft!==x)e.preventDefault()}catch(x){}},{passive:false});
  /* estados: la explicación queda más tiempo en pantalla para poder leerla */
  document.addEventListener('click',e=>{try{if(!(e.target.closest&&e.target.closest('[data-xc]')))return;setTimeout(()=>{const el=$('toast');if(!el||!el.classList.contains('on'))return;clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),6000)},0)}catch(x){}},true);
  /* botones con solo un emoji: el lector de pantalla dice lo mismo que el cartelito */
  let mini=false;try{mini=localStorage.getItem('zAuthMini')==='1'}catch(e){}
  const scan=()=>{try{document.querySelectorAll('button[title]').forEach(b=>{if((b.hasAttribute('aria-label')&&b.dataset.zal!=='1')||/\p{L}/u.test(b.textContent||''))return;if(b.getAttribute('aria-label')!==b.title){b.setAttribute('aria-label',b.title);b.dataset.zal='1'}})}catch(e){}
    try{const a=document.getElementById('hojaAuth');if(a&&a.classList.contains('out')){if(mini)a.classList.add('zMini');const x=a.querySelector('.x');if(x&&!x._zm){x._zm=1;x.addEventListener('click',()=>{try{localStorage.setItem('zAuthMini','1')}catch(e){}})}}}catch(e){}};
  let tm=0;try{new MutationObserver(()=>{if(tm)return;tm=setTimeout(()=>{tm=0;scan()},700)}).observe(document.body,{childList:true,subtree:true})}catch(e){}scan();
  /* 💬 historial de tiradas: se puede descargar como texto */
  try{const mn=$('rlMin');if(mn&&!$('zRlDl')){const b=document.createElement('button');b.id='zRlDl';b.type='button';b.textContent='⬇️';b.title='Descargar el historial de tiradas';b.setAttribute('aria-label',b.title);
    b.onclick=e=>{e.stopPropagation();try{const L=Object.values(RLOG.docs||{}).sort((a,c)=>(+a.at||0)-(+c.at||0));if(!L.length)return toast('Todavía no hay tiradas para descargar');
      const p2=n=>String(n).padStart(2,'0');const f=t=>{const d=new Date(+t||0);return p2(d.getDate())+'/'+p2(d.getMonth()+1)+' '+p2(d.getHours())+':'+p2(d.getMinutes())};
      const txt='Mesa 5e · historial de tiradas y chat\n\n'+L.map(d=>{const who=d.c?d.c+' ('+(d.p||'')+')':(d.p||'');if(d.k==='msg')return'['+f(d.at)+'] '+(d.p||'')+': '+(d.m||'');
        return'['+f(d.at)+'] '+(d.sec?'(secreta) ':'')+who+' · '+(d.l||'')+': '+d.t+(d.cr?' ¡crítico!':'')+(d.d?' ('+d.d+')':'')+(d.g&&d.g.length?' → '+tgNames(d.g):'')}).join('\n')+'\n';
      const n=new Date();zDl('tiradas-'+n.getFullYear()+'-'+p2(n.getMonth()+1)+'-'+p2(n.getDate())+'.txt',txt,'text/plain')}catch(x){toast('No se pudo descargar el historial')}};
    mn.before(b)}}catch(e){}
})();

/* 🇪🇸 descripciones de conjuros y objetos mágicos del SRD en español: solo para leer (las cuentas, áreas y cargas siguen usando el texto original) */
const ZES={d:null,p:null};
function zEsLoad(){try{if(ZES.d||ZES.p||typeof fetch!=='function')return;ZES.p=fetch('textos_es.json?v=1').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.sp&&j.ob)ZES.d=j;ZES.p=null}).catch(()=>{ZES.p=null})}catch(e){ZES.p=null}}
setTimeout(zEsLoad,6000);
function zTxtEs(o){try{if(!o||o.src!=='SRD')return'';if(!ZES.d){zEsLoad();return''}
  if(o.k==='sp'){const s=SPELLS.find(x=>x.n===o.n&&x.e===o.e);const t=s&&ZES.d.sp[s.i];if(!t)return'';
    return[`${s.t} · ${s.r} · ${s.c} · ${s.co?'Concentración, ':''}${s.d}`,(s.cl||[]).join(', '),(t.desc||[]).join('\n'),t.hl&&t.hl.length?'A niveles superiores. '+t.hl.join(' '):'',(t.m||s.m)?'Material: '+(t.m||s.m):''].filter(Boolean).join('\n\n')}
  const m=((typeof ZMI!=='undefined'&&ZMI.L)||[]).find(x=>x.n===o.n&&x.e===o.e);const t=m&&ZES.d.ob[m.i];if(!t)return'';return[t.t||m.t,...(t.d||[])].join('\n\n')}catch(e){return''}}
{const _kc=kgCard;kgCard=function(s){const h=_kc.apply(this,arguments);try{if(!ZES.d){zEsLoad();return h}const t=s&&ZES.d.sp[s.i];if(!t)return h;
  const a=h.indexOf('<div class="kgT"><b>Descripción</b>');if(a<0)return h;const b=h.indexOf('</div>',a);if(b<0)return h;
  const p=x=>'<p>'+esc(x).replace(/\*\*\*?(.+?)\*\*\*?/g,'<b>$1</b>')+'</p>';const mt=t.m||s.m;
  return h.slice(0,a)+'<div class="kgT"><b>Descripción</b> <small>(SRD, traducido al español)</small>'+(t.desc||[]).map(p).join('')+(t.hl&&t.hl.length?'<p><b>A niveles superiores.</b> '+t.hl.map(esc).join(' ')+'</p>':'')+(mt?'<p><b>Material:</b> '+esc(mt)+'</p>':'')+h.slice(b)}catch(e){return h}}}
