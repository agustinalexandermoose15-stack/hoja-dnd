/* rules_v: dados psiónicos al tirar, ataques con varios dardos/rayos repartidos, solo lectura para no dueños */
function psiRes(c){return c&&Array.isArray(c.res)?c.res.find(r=>r&&/psi[oó]nic/i.test(r.name||'')&&(+r.used||0)<(+r.max||0)):null}
async function psiOffer(c,label,total,cb){const r0=psiRes(c);if(!r0)return;const m=String(r0.name).match(/d(\d+)/i);const die=m?+m[1]:6;const left=(+r0.max||0)-(+r0.used||0);
  const ok=await cmbAsk('🧠 Dado psiónico',`${esc(label)}: sacaste <b>${total}</b>. Te quedan <b>${left}</b> dado${left>1?'s':''} psiónico${left>1?'s':''} (d${die}). ¿Querés gastar uno y sumarlo a la tirada?`,'🧠 Usar un dado','No');
  if(!ok)return;const r1=psiRes(c);if(!r1)return toast('Ya no te quedan dados psiónicos');r1.used=(+r1.used||0)+1;const v=r(die);
  if(c===S||(!VIEW&&S&&S.id===c.id)){try{buildRes()}catch(e){}}save();
  cb(label+' + dado psiónico',total+v,`${total} + d${die}[${v}] (te quedan ${(+r1.max||0)-(+r1.used||0)})`,die,v)}
{const _ck=check;check=function(label,bonus){const o=_ck.apply(this,arguments);if(!VIEW&&S){const c=S;setTimeout(()=>{const tot=+$('result').textContent;psiOffer(c,label,tot,(l,t,d)=>show(l,t,d))},300)}return o}}

/* ---- varios dardos / rayos: repartirlos entre los objetivos ---- */
const MSL={'magic-missile':{n:L=>2+L,f:'1d4+1',dt:'fuerza',w:'dardo',auto:1},
  'scorching-ray':{n:L=>1+L,f:'2d6',dt:'fuego',w:'rayo'},
  'eldritch-blast':{n:(L,lv)=>lv>=17?4:lv>=11?3:lv>=5?2:1,f:'1d10',dt:'fuerza',w:'rayo'}};
const MSL_N={'magic missile':'magic-missile','proyectil magico':'magic-missile','misil magico':'magic-missile','misiles magicos':'magic-missile','proyectiles magicos':'magic-missile','scorching ray':'scorching-ray','rayo abrasador':'scorching-ray','rayos abrasadores':'scorching-ray','eldritch blast':'eldritch-blast','explosion sobrenatural':'eldritch-blast','estallido sobrenatural':'eldritch-blast','descarga sobrenatural':'eldritch-blast','rafaga sobrenatural':'eldritch-blast'};
function mslKey(x){if(!x)return'';if(!x.custom)return MSL[x.i]?x.i:'';const n=String(x.n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\(.*?\)/g,'').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();return MSL_N[n]||''}
const mslIs=x=>!!mslKey(x);
function mslAC(t){if(t.t==='f'){const f=MAP.fichas[t.id]||{};if(+f.ac)return +f.ac;const m=f.mon&&monById(f.mon);return m&&+m.ac?+m.ac:null}const e=mapChars().find(q=>q.key===t.key&&q.char.id===t.id);return e&&+e.char.ac?+e.char.ac:null}
async function mslRun(o){const x=o.c.spells[o.idx],M=MSL[mslKey(x)],s=spData(x);const lv=auW(o.c,()=>lvl());const L=Math.max(s.l,o.L||s.l);const N=M.n(L,lv);
  const say=txt=>{if(o.out){const out=$('msRoll');if(out)out.innerHTML=txt}else{const p=txt.replace(/<br>/g,' · ').replace(/<[^>]+>/g,'');$('resultTxt').textContent=p}};
  if(MESA.db&&!(await cmbGate(o.tk)))return;
  let g=[];if(MESA.db){g=await pickTargets('dmg','🎯 ¿A quiénes les tirás '+s.n+'? ('+N+' '+M.w+'s)');if(g===null)return;if(!g.length)return toast('No elegiste a nadie')}
  const hf=!!XS.half;
  let rep=g.length?g.map((t,j)=>j?0:N):[N];
  if(g.length>1){const base=Math.floor(N/g.length),extra=N%g.length;rep=g.map((t,j)=>base+(j<extra?1:0));
    const html=`<p style="margin:0 0 6px"><b>${esc(s.n)}</b>: repartí los <b>${N}</b> ${M.w}s entre los objetivos. Quedan sin repartir: <b id="mslLeft">0</b></p>`+g.map((t,j)=>`<label style="display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:space-between;padding:3px 0"><span>${esc(t.n||'?')}</span><input name="t${j}" type="number" min="0" max="${N}" value="${rep[j]}" style="width:70px"></label>`).join('');
    const v=await cmbForm('🎯 '+esc(s.n)+' · '+N+' '+M.w+'s',html,'Lanzar',f=>{if(!f._mi){f._mi=1;f.addEventListener('input',()=>f.onchange&&f.onchange())}let sum=0;g.forEach((t,j)=>sum+=Math.max(0,Math.round(+f.elements['t'+j].value||0)));const left=N-sum;const lb=f.querySelector('#mslLeft');if(lb){lb.textContent=left;lb.style.color=left?'var(--bad)':'var(--good)'}const go=f.querySelector('.go');if(go)go.disabled=left!==0});
    if(!v)return;rep=g.map((t,j)=>Math.max(0,Math.round(+v['t'+j]||0)))}
  if(rep.reduce((a,b)=>a+b,0)!==N)return toast('La suma no da '+N);
  if(L>0&&o.own&&!spSpend(o.idx,L,o.own))return;
  const nm=o.c.name||'';const bonus=auW(o.c,()=>pb()+castMod()+kBf('atk'));const lines=[];let tot=0;
  const tgs=g.length?g:[null];
  tgs.forEach((t,j)=>{const k=rep[j];if(!k)return;let dmg=0,txts=[],hits=0,notes=[];
    if(M.auto){const f=`${k}d4+${k}`;const r0=rollFormula(f);dmg=r0.t;txts.push(r0.txt);hits=k}
    else{const ac=t?mslAC(t):null;for(let q=0;q<k;q++){const n=r(20);const tt=n+bonus;const hit=n===20||(n!==1&&(ac==null||tt>=ac));
        notes.push(`${tt}${n===20?'!':''}${hit?'✅':'❌'}`);if(hit){const r0=rollFormula(M.f,n===20);dmg+=r0.t;txts.push(r0.txt);hits++}}
      if(ac==null&&t)notes.push('(CA desconocida: cuento todo como impacto)')}
    if(hf)dmg=Math.floor(dmg/2);tot+=dmg;const nmT=t?t.n:'';const det=(M.auto?'':notes.join(' · ')+' → ')+(txts.join(' + ')||'sin impactos');
    lines.push(`<b>${esc(nmT||'—')}</b>: ${k} ${M.w}${k>1?'s':''}${M.auto?'':' ('+hits+' impacta'+(hits===1?'':'n')+')'} → <b>${dmg}</b> ${esc(M.dt)}${M.auto?'':'<br><small>'+esc(notes.join(' · '))+'</small>'}`);
    if(dmg>0&&MESA.db){try{postRoll({k:'dmg',l:`${s.n}${L>s.l?' nv'+L:''} (${hits} ${M.w}${hits===1?'':'s'}) · daño ${M.dt}`,t:dmg,d:det.slice(0,160),g:[t],dice:diceFromDetail(txts.join(' + ')),c:nm})}catch(e){}}
    else if(!MESA.db||!dmg){try{postRoll({k:'msg',m:`✨ ${nm} lanza ${s.n}${nmT?' contra '+nmT:''}: ${hits?'':'¡todos fallan!'}`})}catch(e){}}});
  say(`✨ ${esc(s.n)}${L>s.l?' nv'+L:''}: <b>${tot}</b> de daño en total<br>`+lines.join('<br>'));
  if(!o.out){$('result').textContent=tot;toast(`✨ ${s.n}: ${tot} de daño`)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-spatk],[data-spdmg]');if(!b||VIEW||!S)return;const idx=+(b.dataset.spatk??b.dataset.spdmg);const x=S.spells[idx];if(!mslIs(x))return;
  e.preventDefault();e.stopImmediatePropagation();const s=spData(x);const L=s.l>0?(slotLvlOf(idx)||s.l):0;mslRun({c:S,own:S,idx,L,tk:'c:'+MESA.uid+':'+S.id,out:false})},true);

/* ---- hoja del mapa de otro: solo lectura ---- */
{const _om=openMini;openMini=function(key,id){const r0=_om.apply(this,arguments);try{const e=mapChars().find(x=>x.key===key&&x.char.id===id);const box=$('mapMini');if(!box||box.hidden)return r0;box.classList.toggle('msRO',!!e&&!zCtl(e));
  if(e&&!zCtl(e)&&!box.querySelector('.msRoNote')){const d=document.createElement('div');d.className='msRoNote';d.textContent='🔒 Solo lectura: solo su dueño puede tirar con este personaje';box.insertBefore(d,box.children[1]||null)}}catch(x){}return r0}}
(function(){const st=document.createElement('style');st.textContent=`.msRoNote{font-size:.8em;color:var(--mut);padding:2px 8px}.msRO [data-ms]:not([data-ms^=hp]):not([data-ms=x]):not([data-ms=spall]){opacity:.5}`;document.head.appendChild(st)})();
