/* ----- resumen de la hoja al tocar un personaje en el mapa ----- */
function withChar(c,fn){const keep=S;S=c;try{return fn()}finally{S=keep}}
function miniSheetHtml(e){const c=e.char;return withChar(c,()=>{
  const AB={str:'FUE',dex:'DES',con:'CON',int:'INT',wis:'SAB',cha:'CAR'};
  let pass=10;try{pass=10+skillTot(SKILLS.find(s=>s[0]==='perc'))}catch(x){pass=10+mod('wis')}
  const hpPct=Math.max(0,Math.min(100,Math.round(100*(+c.hpCur||0)/Math.max(1,+c.hpMax||1))));
  let h=`<div class="msHead">${charIconHtml(c,'msPic')}<div><div class="msName">${esc(c.name||'Sin nombre')}</div>
    <div class="msSub">${esc([c.race,c.cls,c.sub].filter(Boolean).join(' · '))} · Nv ${+c.level||1}</div><div class="msSub">👤 ${esc(e.player||'')}</div></div>
    <button class="msX" data-ms="x">✕</button></div>
  <div class="msHp"><div class="msBar"><i style="width:${hpPct}%"></i></div><b>❤️ ${+c.hpCur||0} / ${+c.hpMax||0}</b></div>
  <div class="msStats"><span><b>${+c.ac||10}</b>CA</span><span><b>${+c.speed||30}</b>Vel.</span><span><b>${sg(mod('dex'))}</b>Inic.</span><span><b>${sg(pb())}</b>Comp.</span><span><b>${pass}</b>Perc. pas.</span><span><b>${+c.insp||0}</b>Insp.</span></div>
  <div class="msAttrs">${ATTRS.map(([k])=>`<button data-ms="chk" data-k="${k}"><small>${AB[k]}</small><b>${sg(mod(k))}</b><small>${+c.attrs[k]||10}</small></button>`).join('')}</div>`;
  if(c.attacks.length)h+=`<div class="msH">⚔️ Ataques</div>`+c.attacks.map((a,i)=>`<div class="msRow"><span>${esc(a.name||'Ataque')}</span><button data-ms="atk" data-i="${i}">🎲 ${sg(atkBonus(a))}</button><button data-ms="dmg" data-i="${i}">💥 ${esc(a.dmg||'')}${sg(dmgBonus(a))}${a.extra?' + '+esc(a.extra):''}</button></div>`).join('');
  const sk=SKILLS.filter(s=>c.prof[s[0]]||c.exp[s[0]]);
  if(sk.length)h+=`<div class="msH">🎯 Habilidades</div><div class="msChips">`+sk.map(s=>`<button data-ms="sk" data-k="${s[0]}">${esc(s[1])} ${sg(skillTot(s))}${c.exp[s[0]]?' ★':''}</button>`).join('')+'</div>';
  if(c.res.length)h+=`<div class="msH">🔋 Recursos</div><div class="msChips">`+c.res.map(r=>`<span>${esc(r.name||'Recurso')}: ${Math.max(0,(+r.max||0)-(+r.used||0))}/${+r.max||0}</span>`).join('')+'</div>';
  const sl=[];for(let L=1;L<=9;L++){const s=c.slots[L];if(s&&+s.max)sl.push(`<span>Nv ${L}: ${Math.max(0,s.max-(+s.used||0))}/${s.max}</span>`)}
  if(sl.length)h+=`<div class="msH">✨ Espacios de conjuro</div><div class="msChips">${sl.join('')}</div>`;
  let sp=[];try{sp=c.spells.map(x=>spData(x)).filter(Boolean).sort((a,b)=>a.l-b.l||String(a.n).localeCompare(b.n))}catch(x){}
  if(sp.length)h+=`<div class="msH">📖 Conjuros</div><div class="msChips">`+sp.slice(0,40).map(s=>`<span>${s.l?'Nv'+s.l:'Truco'} · ${esc(s.n)}</span>`).join('')+'</div>';
  const inv=c.inv.filter(i=>i&&i.name);if(inv.length)h+=`<div class="msH">🎒 Inventario</div><div class="msChips">`+inv.slice(0,30).map(i=>`<span>${+i.qty>1?i.qty+'× ':''}${esc(i.name)}</span>`).join('')+'</div>';
  h+=`<div class="msRoll" id="msRoll"></div>`;return h})}
function openMini(key,id){const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!e)return;MAP.mini={key,id};const box=$('mapMini');box.hidden=false;box.innerHTML=miniSheetHtml(e);
  box.querySelectorAll('[data-ms]').forEach(b=>b.onclick=()=>{const a=b.dataset.ms;if(a==='x'){closeMini();return}const out=$('msRoll');const c=e.char;
    withChar(c,()=>{const n=r(20);let label='',bonus=0,extra='';
      if(a==='chk'){bonus=mod(b.dataset.k);label='Prueba de '+(ATTRS.find(x=>x[0]===b.dataset.k)||['',''])[1]}
      else if(a==='sk'){const s=SKILLS.find(x=>x[0]===b.dataset.k);bonus=skillTot(s);label=s[1]}
      else if(a==='atk'){const at=c.attacks[+b.dataset.i];bonus=atkBonus(at);label='Ataque: '+(at.name||'')}
      else if(a==='dmg'){const at=c.attacks[+b.dataset.i];const f=rollFormula(String(at.dmg||'')+'+'+dmgBonus(at)+(at.extra?'+'+at.extra:''));out.innerHTML=`💥 <b>${f.t}</b> de daño <small>${esc(f.txt)}</small>`;return}
      out.innerHTML=`🎲 ${esc(label)}: <b style="color:${n===20?'var(--good)':n===1?'var(--bad)':'inherit'}">${n+bonus}</b> <small>[${n}] ${sg(bonus)}${n===20?' ¡natural 20!':n===1?' pifia':''}</small>`})})}
function closeMini(){MAP.mini=null;$('mapMini').hidden=true}
setInterval(()=>{if(MAP.mini&&MAP.open&&!$('mapMini').hidden){const e=mapChars().find(x=>x.key===MAP.mini.key&&x.char.id===MAP.mini.id);if(!e)return;const sig=JSON.stringify(e.char);if($('mapMini')._sig!==sig){const roll=($('msRoll')||{}).innerHTML||'';$('mapMini')._sig=sig;openMini(MAP.mini.key,MAP.mini.id);if($('msRoll'))$('msRoll').innerHTML=roll}}},3000);
