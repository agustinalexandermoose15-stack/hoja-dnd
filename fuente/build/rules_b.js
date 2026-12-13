/* ======= hoja: PG temporales, agotamiento, inspiración, subir de nivel, acciones/adicionales/reacciones, defensas, munición ======= */
const RX_SLOTS=[[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
function rxSlotsFor(c,L){const k=c.cls,s=c.sub||'';let row=null;
  if(['Bardo','Clérigo','Druida','Hechicero','Mago'].includes(k))row=RX_SLOTS[L-1];
  else if(k==='Paladín'||k==='Explorador')row=L<2?[]:RX_SLOTS[Math.ceil(L/2)-1];
  else if(k==='Mecanista Rúnico')row=RX_SLOTS[Math.ceil(L/2)-1];
  else if((k==='Pícaro'||k==='Guerrero')&&/arcano|Guardia de los Sellos|Saeta Hechizada|Ladrón de Runas/i.test(s))row=L<3?[]:RX_SLOTS[Math.ceil(L/3)-1];
  else if(k==='Brujo'){const n=L<2?1:L<11?2:L<17?3:4;const sl=Math.min(5,Math.ceil(L/2));const o={};for(let i=1;i<=9;i++)o[i]=i===sl?n:0;return o}
  if(!row)return null;const o={};for(let i=1;i<=9;i++)o[i]=row[i-1]||0;return o}
function rxAsi(c,L){const a=[4,8,12,16,19];if(c.cls==='Guerrero')a.push(6,14);if(c.cls==='Pícaro')a.push(10);return a.includes(L)}
async function rxLevelUp(){if(VIEW||!S)return;const c=S;const L0=lvl();if(L0>=20){toast('Ya está en nivel 20');return}const L=L0+1;const K=CLASSES[c.cls];const hd=K?K.hd:8;const cm=mod('con');const avg=hd/2+1;
  const nf=(RX_F[c.cls]||[]).filter(f=>f[0]===L&&(!f[5]||rxRe(f[5]).test(c.sub||'')));const an0=rxAttacksN(c),an1=rxAttacksN(Object.assign({},c,{level:L}));
  const sl=rxSlotsFor(c,L);let slTxt='';if(sl){const ch=[];for(let i=1;i<=9;i++){const a=+((c.slots||{})[i]||{}).max||0;if(a!==sl[i])ch.push(`Nv ${i}: ${a} → <b>${sl[i]}</b>`)}slTxt=ch.join(' · ')}
  const pbUp=Math.floor((L-1)/4)>Math.floor((L0-1)/4);const asi=rxAsi(c,L);const AT=ATTRS.map(([k,n])=>`<option value="${k}">${n} (${+c.attrs[k]||10})</option>`).join('');
  const v=await cmbForm('⬆️ '+esc(c.name||'')+': nivel '+L0+' → '+L,`<label>Puntos de golpe<select name="hp"><option value="avg">Promedio: +${avg+cm} (${avg} ${sg(cm)} CON)</option><option value="roll">Tirar 1d${hd} ${sg(cm)} CON</option></select></label>
    ${nf.length||an1>an0?`<div class="rxLv"><b>Nuevo en este nivel</b>${an1>an0?`<div>⚔️ Ataque extra: ${an1} ataques por acción</div>`:''}${nf.map(f=>`<div>${{a:'🗡️',b:'⚡',r:'🛡️',p:'✦'}[f[1]]} <b>${esc(f[2])}</b>: ${esc(f[3])}</div>`).join('')}</div>`:''}
    ${pbUp?`<p>📈 Tu bonificador de competencia sube a <b>+${2+Math.floor((L-1)/4)}</b>.</p>`:''}${c.cls==='Pícaro'&&L%2===1?`<p>🗡️ Ataque furtivo: <b>${Math.ceil(L/2)}d6</b>.</p>`:''}
    ${slTxt?`<label>Espacios de conjuro: ${slTxt}<select name="sl"><option value="1">Actualizarlos</option><option value="0">Dejarlos como están</option></select></label>`:''}
    ${asi?`<label>Mejora de característica o dote<select name="asi"><option value="">Lo hago después a mano</option><option value="2">+2 a una característica</option><option value="11">+1 a dos características</option><option value="feat">Una dote</option></select></label>
      <label>Característica 1<select name="a1">${AT}</select></label><label>Característica 2 (si es +1 y +1)<select name="a2">${AT}</select></label><label>Dote<input name="feat" maxlength="40" placeholder="ej: Alerta, Afortunado…"></label>`:''}
    <p class="muted" style="font-size:.85em">Los conjuros nuevos y las elecciones de subclase los agregás vos en la hoja.</p>`,'⬆️ Subir');
  if(!v)return;let g;if(v.hp==='roll'){const n=r(hd);g=Math.max(1,n+cm);try{postRoll({k:'roll',l:'Puntos de golpe al subir a nivel '+L,t:g,d:`[${n}] ${sg(cm)}`,g:[],dice:[[hd,n]]})}catch(e){}}else g=Math.max(1,avg+cm);
  c.level=L;c.hpMax=(+c.hpMax||0)+g;c.hpCur=(+c.hpCur||0)+g;
  if(sl&&v.sl!=='0'){for(let i=1;i<=9;i++){const o=c.slots[i]||{max:0,used:0};if(sl[i]||+o.max)c.slots[i]={max:sl[i],used:Math.min(+o.used||0,sl[i])}}}
  const notes=[];if(asi&&v.asi){const up=(k,n)=>{c.attrs[k]=Math.min(20,(+c.attrs[k]||10)+n)};if(v.asi==='2'){up(v.a1,2);notes.push('+2 '+v.a1)}else if(v.asi==='11'){up(v.a1,1);up(v.a2,1);notes.push('+1 '+v.a1+', +1 '+v.a2)}
    else if(v.asi==='feat'&&v.feat){c.notes=(c.notes?c.notes+'\n':'')+'Dote (nivel '+L+'): '+v.feat;notes.push('dote '+v.feat)}}
  buildAll();save();toast('⬆️ ¡Nivel '+L+'! +'+g+' PG máximos');try{xMsg('⬆️ '+(c.name||'')+' sube a nivel '+L+' (+'+g+' PG'+(notes.length?', '+notes.join(', '):'')+')')}catch(e){}}
function rxChip(f){const ic={a:'🗡️',b:'⚡',r:'🛡️',p:'✦'}[f[1]]||'•';return`<details class="rxF"><summary>${ic} ${esc(f[2])}</summary><small>${esc(f[3]||'')}</small></details>`}
function rxActHtml(c){const fs=rxFeats(c);const g=k=>fs.filter(f=>f[1]===k);const sb=rxSpellsT(c,/adicional/i),sr=rxSpellsT(c,/reacci/i);const cu=c.acts||[];const n=rxAttacksN(c);
  let used=false;try{used=cmbReactUsed('c:'+MESA.uid+':'+c.id)}catch(e){}
  const sp=s=>`<details class="rxF"><summary>✨ ${esc(s.n)}</summary><small>${esc(s.t||'')} · ${esc(s.r||'')}${s.l?' · nivel '+s.l:' · truco'}</small></details>`;
  const cus=(a,i)=>`<details class="rxF"><summary>★ ${esc(a.n)}</summary><small>${esc(a.d||'')}</small> <button class="ghost mini" data-rxdel="${i}">✕</button></details>`;
  const grp=(t,items)=>`<div class="rxGrp"><h3>${t}</h3><div class="rxChips">${items.join('')||'<small class="muted">—</small>'}</div></div>`;
  const ci=cu.map((a,i)=>[a,i]);
  let h=`<p class="rxSum">⚔️ <b>${n} ataque${n>1?'s':''}</b> por acción de Atacar · 🛡️ Reacción: <b>${used?'ya la usaste esta ronda':'disponible'}</b> (1 por ronda)</p>`;
  if(c.cls==='Pícaro'){const sm=zSneakMode(c);h+=`<button class="rxRage${sm==='off'?'':' on'}" data-rx="sneak" style="${sm==='off'?'':'background:#2e7d32;border-color:#66bb6a'}">🗡️ Ataque furtivo ${Math.ceil((+c.level||1)/2)}d6: ${sm==='ask'?'te pregunto si lo aplicás después de cada golpe (lo charlás con tu master) · tocá para cambiar':sm==='auto'?'se suma solo con ventaja, escondido o aliado al lado (1 por turno) · tocá para cambiar':'apagado: lo tirás vos con su botón · tocá para cambiar'}</button>`}
  if(c.cls==='Paladín'&&(+c.level||1)>=2)h+=`<p class="rxSum">✨ Golpe divino: cuando pegás cuerpo a cuerpo, la hoja te pregunta si gastás un espacio.</p>`;
  if(rxHas(c,'rage'))h+=`<button class="rxRage${c.rage?' on':''}" data-rx="rage">🔥 Furia: ${c.rage?'ACTIVA (+'+rxRageB(c)+' daño con FUE, resistencia física)':'tocá para entrar en furia'}</button>`;
  h+=grp('🗡️ Acción',[`<details class="rxF"><summary>📋 Acciones comunes</summary><small>${RX_GEN_A}</small></details>`].concat(g('a').map(rxChip),ci.filter(x=>x[0].t==='a').map(x=>cus(x[0],x[1]))));
  h+=grp('⚡ Acción adicional',g('b').map(rxChip).concat(sb.map(sp),ci.filter(x=>x[0].t==='b').map(x=>cus(x[0],x[1]))));
  h+=grp('🛡️ Reacción',[`<details class="rxF"><summary>⚔️ Ataque de oportunidad</summary><small>Cuando un enemigo sale de tu alcance, le hacés un ataque cuerpo a cuerpo</small></details>`].concat(g('r').map(rxChip),sr.map(sp),ci.filter(x=>x[0].t==='r').map(x=>cus(x[0],x[1]))));
  const ps=g('p').map(rxChip).concat(ci.filter(x=>x[0].t==='p').map(x=>cus(x[0],x[1])));if(ps.length)h+=grp('✦ Rasgos que siempre cuentan',ps);
  const dt=rxDefTxt(rxDefC(c));h+=`<div class="rxGrp"><h3>🛡️ Resistencias e inmunidades</h3><p class="muted" style="margin:2px 0">${esc(dt||'Ninguna')}</p><button class="ghost mini" data-rx="def">Editar</button> <button class="ghost mini" data-rx="add">+ Agregar acción, adicional o reacción propia</button></div>`;
  h+=`<p class="muted" style="font-size:.8em;margin:6px 0 0">Cuando un enemigo te pega en el mapa, la hoja te ofrece la reacción que tengas (Esquiva asombrosa, Escudo, Desviar proyectiles, Parada…). Evasión se aplica sola en las salvaciones de DES.</p>`;return h}
function rxSheetUI(){if(!S)return;const lock=!!VIEW;
  const hpBox=$('hpAmt')&&$('hpAmt').closest('.stat');if(hpBox&&!$('rxHpBox')){hpBox.insertAdjacentHTML('beforeend',`<div id="rxHpBox" class="hp" style="margin-top:6px;flex-wrap:wrap;gap:6px"><label style="display:flex;align-items:center;gap:4px">PG temporales <input data-f="hpTmp" type="number" min="0" style="width:64px"></label>
    <label style="display:flex;align-items:center;gap:4px">Agotamiento <select id="rxExh">${RX_EXH.map((t,i)=>`<option value="${i}">${i}</option>`).join('')}</select></label><small id="rxExhTxt" class="muted"></small></div>`)}
  const ib=document.querySelector('.inspBox');if(ib&&!$('rxInspUse'))ib.insertAdjacentHTML('beforeend','<button class="ghost mini" id="rxInspUse" title="La próxima tirada de d20 va con ventaja">Usar</button>');
  const lv=document.querySelector('input[data-f="level"]');if(lv&&!$('rxLvlUp'))lv.closest('label').insertAdjacentHTML('afterend','<button class="ghost mini" id="rxLvlUp" type="button" title="Subir de nivel paso a paso">⬆️ Subir de nivel</button>');
  const ak=$('atkList')&&$('atkList').closest('section');if(ak&&!$('rxActCard'))ak.insertAdjacentHTML('afterend','<section class="card" id="rxActCard"><h2>⚡ Acciones, adicionales y reacciones</h2><div id="rxAct"></div></section>');
  if($('rxAct'))$('rxAct').innerHTML=rxActHtml(S);
  const tmp=document.querySelector('[data-f="hpTmp"]');if(tmp&&document.activeElement!==tmp)tmp.value=+S.hpTmp||'';
  const ex=$('rxExh');if(ex){ex.value=String(+S.exh||0);$('rxExhTxt').textContent=+S.exh?RX_EXH[+S.exh]:'';ex.disabled=lock}
  const iu=$('rxInspUse');if(iu){iu.disabled=lock||!(+S.insp>0)&&!RX.insp;iu.textContent=RX.insp?'✨ Lista':'Usar'}
  if($('rxLvlUp'))$('rxLvlUp').disabled=lock||totLvl(S)>=20;
  const au=S.ammoUsed&&Object.values(S.ammoUsed).some(x=>+x>0);const ab=$('rxAmmoBack');if(au&&!ab&&$('addAtk'))$('addAtk').insertAdjacentHTML('afterend',' <button class="ghost" id="rxAmmoBack">🏹 Recuperar munición (la mitad)</button>');else if(!au&&ab)ab.remove()}
const _rxBuildAll=buildAll;buildAll=function(){_rxBuildAll();try{rxSheetUI()}catch(e){console.warn(e)}};
const _rxBuildAtks=buildAtks;buildAtks=function(){_rxBuildAtks();try{if(!S)return;const inv=(S.inv||[]).filter(i=>i&&i.name);
  document.querySelectorAll('#atkList .atk').forEach((el,i)=>{const a=S.attacks[i];if(!a)return;const auto=rxWdt(a.name);
    el.insertAdjacentHTML('beforeend',`<div class="row2 rxAtkRow"><label>Tipo de daño<select data-rxatk="${i}:dt"><option value="">Automático${auto?' ('+auto+')':''}</option>${RX_DT.map(x=>`<option value="${x}"${a.dt===x?' selected':''}>${RX_DTEM[x]} ${x}</option>`).join('')}</select></label>
      <label>Munición<select data-rxatk="${i}:ammo"><option value="">No usa</option>${inv.map(it=>`<option value="${esc(it.name)}"${a.ammo===it.name?' selected':''}>${esc(it.name)} (${+it.qty||0})</option>`).join('')}${a.ammo&&!inv.some(it=>it.name===a.ammo)?`<option value="${esc(a.ammo)}" selected>${esc(a.ammo)} (0)</option>`:''}</select></label></div>`)})}catch(e){}};
document.addEventListener('change',e=>{const t=e.target;if(VIEW||!S)return;
  if(t.dataset&&t.dataset.rxatk){const[i,k]=t.dataset.rxatk.split(':');const a=S.attacks[+i];if(!a)return;a[k]=t.value;save();if(k==='ammo'&&t.value)toast('🏹 Cada ataque descuenta 1 de '+t.value);return}
  if(t.id==='rxExh'){S.exh=+t.value||0;save();rxSheetUI();if(+S.exh>=6)toast('☠️ Agotamiento 6: el personaje muere');else if(+S.exh)toast('😩 '+RX_EXH[+S.exh]);try{xMsg('😩 '+(S.name||'')+' tiene agotamiento '+S.exh)}catch(x){}}});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#rxInspUse,#rxLvlUp,#rxAmmoBack,[data-rx],[data-rxdel]');if(!b||VIEW||!S)return;
  if(b.id==='rxInspUse'){if(RX.insp){RX.insp=false;S.insp=(+S.insp||0)+1;save();buildAll();toast('Inspiración guardada otra vez');return}if(!(+S.insp>0))return toast('No tenés inspiración');S.insp=+S.insp-1;RX.insp=true;save();buildAll();toast('✨ La próxima tirada de d20 (ataque, prueba o salvación) va con ventaja');try{xMsg('✨ '+(S.name||'')+' usa su inspiración')}catch(x){}return}
  if(b.id==='rxLvlUp')return rxLevelUp();
  if(b.id==='rxAmmoBack'){const u=S.ammoUsed||{};const got=[];Object.entries(u).forEach(([n,q])=>{const k=Math.floor(+q/2);if(!k)return;const it=(S.inv||[]).find(i=>i&&i.name===n);if(it){it.qty=(+it.qty||0)+k;got.push(k+' '+n)}});S.ammoUsed={};save();buildAll();toast(got.length?'🏹 Recuperaste '+got.join(', '):'No había munición para recuperar');return}
  if(b.dataset.rxdel!=null){S.acts=(S.acts||[]).filter((x,i)=>i!==+b.dataset.rxdel);save();rxSheetUI();return}
  const k=b.dataset.rx;
  if(k==='sneak'){{const m=zSneakMode(S),n=m==='ask'?'auto':m==='auto'?'off':'ask';S.sneakMode=n;S.sneakOff=n==='off';save();rxSheetUI();toast(n==='ask'?'🗡️ Furtivo: te pregunto después de cada golpe':n==='auto'?'🗡️ Furtivo automático (solo con ventaja, escondido o aliado al lado)':'Furtivo apagado: lo tirás vos con su botón');return}}
  if(k==='rage'){S.rage=!S.rage;if(S.rage){const rs=(S.res||[]).find(x=>/furia/i.test(x.name||''));if(rs){if((+rs.used||0)>=(+rs.max||0)){S.rage=false;return toast('No te quedan usos de Furia')}rs.used=(+rs.used||0)+1}}
    save();buildAll();toast(S.rage?'🔥 ¡En furia! +'+rxRageB(S)+' al daño con FUE y resistencia física':'Furia terminada');try{xMsg(S.rage?'🔥 '+(S.name||'')+' entra en furia':'😮‍💨 '+(S.name||'')+' sale de la furia')}catch(x){}return}
  if(k==='add'){const v=await cmbForm('★ Acción propia',`<label>Nombre<input name="n" maxlength="40" required></label><label>Tipo<select name="t"><option value="a">🗡️ Acción</option><option value="b">⚡ Acción adicional</option><option value="r">🛡️ Reacción</option><option value="p">✦ Rasgo pasivo</option></select></label><label>Qué hace<input name="d" maxlength="160"></label>`,'Agregar');
    if(!v||!String(v.n||'').trim())return;S.acts=(S.acts||[]).concat({n:String(v.n).trim().slice(0,40),t:v.t,d:String(v.d||'').slice(0,160)});save();rxSheetUI();return}
  if(k==='def'){const d=S.dres||{};const row=x=>`<tr><td>${RX_DTEM[x]} ${x}</td>${['r','i','v'].map(q=>`<td><input type="checkbox" data-q="${q}" data-x="${x}"${(d[q]||[]).includes(x)?' checked':''}></td>`).join('')}</tr>`;
    const bx=xModal('🛡️ Resistencias de '+esc(S.name||''),`<p class="muted" style="font-size:.85em">Las de raza (tiefling, enano…) y la Furia ya se suman solas.</p><table class="rxDefT"><tr><th></th><th>Resiste</th><th>Inmune</th><th>Vulnerable</th></tr>${RX_DT.map(row).join('')}</table><div class="cab"><button class="go" data-ok="1">Guardar</button></div>`,{});
    bx.querySelector('[data-ok]').onclick=()=>{const o={r:[],i:[],v:[]};bx.querySelectorAll('input[data-q]').forEach(i=>{if(i.checked)o[i.dataset.q].push(i.dataset.x)});S.dres=o;save();xClose();rxSheetUI();toast('🛡️ Guardado')}}});
/* mini hoja del mapa: reacciones y adicionales a la vista */
const _rxMini=miniSheetHtml;miniSheetHtml=function(e){let h=_rxMini(e);try{const c=e.char;const fs=rxFeats(c);const b=fs.filter(f=>f[1]==='b').map(f=>f[2]).concat(rxSpellsT(c,/adicional/i).map(s=>s.n),(c.acts||[]).filter(a=>a.t==='b').map(a=>a.n));
  const rr=fs.filter(f=>f[1]==='r').map(f=>f[2]).concat(rxSpellsT(c,/reacci/i).map(s=>s.n),(c.acts||[]).filter(a=>a.t==='r').map(a=>a.n));const n=rxAttacksN(c);const d=rxDefTxt(rxDefC(c));
  let x=`<div class="msH">⚡ En combate</div><div class="msChips"><span>⚔️ ${n} ataque${n>1?'s':''} por acción</span>${+c.hpTmp?`<span>💙 ${+c.hpTmp} PG temporales</span>`:''}${+c.exh?`<span>😩 Agotamiento ${+c.exh}</span>`:''}${c.rage?'<span>🔥 En furia</span>':''}</div>`;
  if(b.length)x+=`<div class="msChips" style="margin-top:4px">${b.map(t=>`<span>⚡ ${esc(t)}</span>`).join('')}</div>`;if(rr.length)x+=`<div class="msChips" style="margin-top:4px">${rr.map(t=>`<span>🛡️ ${esc(t)}</span>`).join('')}</div>`;
  if(d)x+=`<div class="msChips" style="margin-top:4px"><span>${esc(d)}</span></div>`;h=h.replace('<div class="msRoll" id="msRoll">',x+'<div class="msRoll" id="msRoll">')}catch(x){}return h};

/* ======= monstruos: defensas, acciones y resistencias legendarias ======= */
function rxRound(){try{const T=cmbT();return T?+T.round||1:0}catch(e){return 0}}
const _rxMonHtml=monHtml;monHtml=function(m,fid){let h=_rxMonHtml(m,fid);try{const f=fid?MAP.fichas[fid]:null;let x='';const d=rxDefTxt(rxDefF(f||{mon:m.i}));if(d)x+=`<div class="moTr">🛡️ ${esc(d)}</div>`;
  if(f&&+f.tmp>0)x+=`<div class="moTr">💙 ${+f.tmp} PG temporales</div>`;
  const leg=RX_LEG[m.i]||m.leg;if(f&&leg){const R=rxRound();const used=+f.laR===R?+f.la||0:0;const left=Math.max(0,3-used);
    x+=`<div class="msH">👑 Acciones legendarias <small style="font-weight:400;color:var(--mut)">(3 por ronda, al final del turno de otro · quedan ${left})</small></div>`+leg.map((a,j)=>`<div class="moAt"><span>${esc(a[0])} <small>(${a[1]})</small></span><button data-rxla="${j}"${a[1]>left?' disabled':''}>👑 Usar</button><span></span>${a[3]?`<small>${esc(a[3])}</small>`:''}</div>`).join('')}
  const lm=rxLrMax(m);if(f&&lm){const u=+f.lru||0;x+=`<div class="moTr">👑 Resistencia legendaria: <b>${Math.max(0,lm-u)}/${lm}</b> por día (se usa sola si falla una salvación) <button data-rxlr="1">Restaurar</button></div>`}
  if(fid)x+=`<div class="moTr">💙 PG temporales: <input id="rxFTmp" type="number" min="0" style="width:60px" value="${+((f||{}).tmp)||''}"> <button data-rxtmp="1">Poner</button></div>`;
  h=h.replace('<div class="msRoll" id="moRoll">',x+'<div class="msRoll" id="moRoll">')}catch(e){}return h};
const _rxBindMon=bindMon;bindMon=function(box,m,fid){_rxBindMon(box,m,fid);
  box.querySelectorAll('[data-rxla]').forEach(b=>b.onclick=()=>{const f=MAP.fichas[fid];const a=(RX_LEG[m.i]||m.leg||[])[+b.dataset.rxla];if(!f||!a)return;const R=rxRound();const used=+f.laR===R?+f.la||0:0;if(used+a[1]>3)return toast('No le quedan acciones legendarias esta ronda');
    setFicha(fid,{la:used+a[1],laR:R});xMsg('👑 '+(f.name||m.n)+' usa una acción legendaria: '+a[0]+(a[3]?' · '+a[3]:''));openMiniF(fid);
    {const low=t=>String(t||'').toLowerCase();let j=a[2]?m.at.findIndex(x=>x[0]===a[2]):-1;if(j<0&&!a[2]){const tx=low(a[3])+' '+low(a[0]);j=m.at.findIndex(x=>x[0]&&tx.includes(low(x[0])));if(j<0)j=m.at.findIndex(x=>x[0]&&low(x[0]).split(' ')[0].length>3&&tx.includes(low(x[0]).split(' ')[0].replace(/s$/,'')))}if(j>=0)setTimeout(()=>{const bb=$('mapMini').querySelector(`[data-mo="atk"][data-j="${j}"]`)||$('mapMini').querySelector(`[data-mo="dmg"][data-j="${j}"]`);if(bb)bb.click()},150)}});
  const lr=box.querySelector('[data-rxlr]');if(lr)lr.onclick=()=>{setFicha(fid,{lru:0});openMiniF(fid);toast('👑 Resistencias legendarias restauradas')};
  const tp=box.querySelector('[data-rxtmp]');if(tp)tp.onclick=()=>{setFicha(fid,{tmp:Math.max(0,+($('rxFTmp')||{}).value||0)});openMiniF(fid);toast('💙 PG temporales puestos')}};

/* ======= 📏 regla para medir ======= */
const RX_RNG=[[/ballesta de mano/i,30,120],[/ballesta pesada/i,100,400],[/ballesta/i,80,320],[/arco largo/i,150,600],[/arco/i,80,320],[/cerbatana/i,25,100],[/honda/i,30,120],[/jabalina/i,30,120],[/dardo/i,20,60],[/daga|hacha de mano|martillo ligero|lanza\b|tridente/i,5,20,60],[/red\b/i,5,15],[/l[aá]tigo|alabarda|guja|pica|lanza de caballer/i,10,0],[/cuchilla.*ps[ií]quic|ps[ií]quic.*cuchilla/i,5,60]];
function rxRanges(c){const out=[];(c.attacks||[]).forEach(a=>{if(!a||!a.name)return;const m=String(a.extraTxt||'').match(/(\d+)\s*\/\s*(\d+)/);if(m){out.push({n:a.name,a:+m[1],b:+m[2]});return}
    const R=RX_RNG.find(x=>x[0].test(a.name));if(!R){out.push({n:a.name,a:5,b:0,me:1});return}if(R.length===4)out.push({n:a.name,a:R[1],t:R[2],b:R[3]});else out.push({n:a.name,a:R[1],b:R[2]})});
  (c.spells||[]).map(x=>SPI[x.i]).filter(s=>s&&(s.ds||s.dc||s.at||s.hs)).slice(0,6).forEach(s=>{const rr=String(s.r||'');const m=rr.match(/(\d+)\s*pies/);out.push({n:s.n,a:/toque/i.test(rr)?5:m?+m[1]:0,b:0,sp:1})});return out.filter(x=>x.a)}
function rxRulerDraw(){let sv=$('rxRulerSvg');const st=$('mapStage');if(!st)return;if(!sv){st.insertAdjacentHTML('beforeend','<svg id="rxRulerSvg"></svg>');sv=$('rxRulerSvg')}
  const R=RX.ruler;if(!R||!R.a){sv.innerHTML='';return}const W=st.offsetWidth,H=st.offsetHeight;const sc=(st.getBoundingClientRect().width||W)/W||1;const fs=14/sc;
  const g=cmbGrid();const b=R.b||R.a;const dx=Math.abs(b.x-R.a.x)*g.gw,dy=Math.abs(b.y-R.a.y)*g.gh;const cells=Math.round(Math.max(dx,dy));const ft=cells*5;
  const x1=R.a.x*W,y1=R.a.y*H,x2=b.x*W,y2=b.y*H;let lines=[ft+' pies · '+cells+' casilla'+(cells===1?'':'s')];
  if(R.c&&cells>0)rxRanges(R.c).slice(0,5).forEach(o=>{let s;if(ft<=o.a)s='✅';else if(o.t&&ft<=o.b)s='🎯';else if(o.b&&ft<=o.b)s='⚠️';else s='❌';lines.push(s+' '+o.n+' ('+o.a+(o.b?'/'+o.b:'')+')'+(s==='⚠️'?' desventaja':s==='🎯'?' arrojada':''))});
  const tx=x2+10/sc,ty=y2-10/sc-(lines.length-1)*fs*1.25;
  sv.innerHTML=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" stroke-opacity=".55" stroke-width="${6/sc}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffd166" stroke-width="${3/sc}" stroke-dasharray="${8/sc} ${5/sc}" stroke-linecap="round"/>
    <circle cx="${x1}" cy="${y1}" r="${5/sc}" fill="#ffd166"/><circle cx="${x2}" cy="${y2}" r="${5/sc}" fill="#ffd166"/>
    <text x="${tx}" y="${ty}" font-size="${fs}" font-weight="700" fill="#fff" stroke="#000" stroke-width="${3/sc}" paint-order="stroke">${lines.map((l,i)=>`<tspan x="${tx}" dy="${i?fs*1.25:0}">${esc(l)}</tspan>`).join('')}</text>`}
function rxRulerToggle(on){const pad=$('xPad');const btn=$('rxRulerBtn');if(on==null)on=!RX.ruler;if(!pad)return;
  if(on){if(!MAP.open)return toast('Abrí el mapa primero');RX.ruler={};pad.hidden=false;pad.dataset.m='ruler';if(btn)btn.classList.add('on');toast('📏 Arrastrá para medir. Tocá 📏 otra vez para salir')}
  else{RX.ruler=null;if(pad.dataset.m==='ruler'){pad.hidden=true;pad.dataset.m=''}if(btn)btn.classList.remove('on')}rxRulerDraw()}
function rxRulerEv(){const pad=$('xPad');if(!pad||pad._rx)return;pad._rx=1;let drag=false;
  pad.addEventListener('pointerdown',e=>{if(pad.dataset.m!=='ruler'||!RX.ruler)return;drag=true;const p=stageXY(e);let src=null;
    try{src=tokList().find(t=>{const g=cmbGrid();return Math.abs(t.p.x-p.x)*g.gw<.6&&Math.abs(t.p.y-p.y)*g.gh<.6})}catch(x){}
    RX.ruler={a:src?{x:src.p.x,y:src.p.y}:p,b:null,c:src&&src.t==='c'?src.c:(!src&&!VIEW&&S?null:null)};rxRulerDraw()});
  pad.addEventListener('pointermove',e=>{if(!drag||!RX.ruler)return;RX.ruler.b=stageXY(e);rxRulerDraw()});
  const up=()=>{drag=false};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&RX.ruler)rxRulerToggle(false)})}
/* distancia en la lista de objetivos */
const _rxPick=pickTargets;pickTargets=function(kind,title,pcFirst){const pr=_rxPick(kind,title,pcFirst);try{const s=curSelTok();if(s&&MAP.open){const g=cmbGrid();
    $('tpList').querySelectorAll('label[data-t]').forEach(l=>{try{const t=JSON.parse(l.dataset.t);const p=cmbP(xTk(t));if(!p||mOf(p)!==mOf(s.p)||xTk(t)===xTk(s))return;
      const ft=rdFt(s.p,p);const sp=l.querySelector('span small')||l.querySelector('span');if(sp&&!l.querySelector('.rxDist'))sp.insertAdjacentHTML('beforeend',` <i class="rxDist">📏 ${ft} pies</i>`)}catch(x){}})}}catch(e){}return pr};

/* ======= 🛒 tienda ======= */
const RX_SHOP=[['Armas',[['Daga',200],['Clava',10],['Garrote',20],['Bastón',20],['Hacha de mano',500],['Jabalina',50],['Lanza',100],['Maza',500],['Honda',10],['Dardo',5],['Arco corto',2500],['Ballesta ligera',2500],['Espada corta',1000],['Espada larga',1500],['Cimitarra',2500],['Estoque',2500],['Hacha de batalla',1000],['Gran hacha',3000],['Mandoble',5000],['Martillo de guerra',1500],['Lucero del alba',1500],['Alabarda',2000],['Tridente',500],['Látigo',200],['Arco largo',5000],['Ballesta de mano',7500],['Ballesta pesada',5000],['Red',100]]],
  ['Munición',[['Flechas',100,20],['Virotes',100,20],['Balas de honda',4,20],['Agujas de cerbatana',100,50]]],
  ['Armaduras',[['Armadura acolchada',500],['Armadura de cuero',1000],['Cuero tachonado',4500],['Armadura de pieles',1000],['Camisote de mallas',5000],['Cota de escamas',5000],['Coraza',40000],['Media armadura',75000],['Cota de anillas',3000],['Cota de mallas',7500],['Armadura de bandas',20000],['Armadura de placas',150000],['Escudo',1000]]],
  ['Equipo',[['Mochila',200],['Saco de dormir',100],['Cuerda de cáñamo (50 pies)',100],['Antorcha',1],['Raciones (1 día)',50],['Odre',20],['Yesquero',50],['Farol',500],['Aceite (frasco)',10],['Kit de sanador',500],['Poción de curación',5000],['Herramientas de ladrón',2500],['Palanca',200],['Garfio',200],['Martillo',100],['Pitones',5],['Abrojos (bolsa)',100],['Bolas de rodamiento (bolsa)',100],['Cadena (10 pies)',500],['Candado',1000],['Esposas',200],['Tienda de campaña',200],['Manta',50],['Vela',1],['Tiza',1],['Pergamino',10],['Tinta',1000],['Libro',2500],['Agua bendita',2500],['Ácido (vial)',2500],['Fuego de alquimista',5000],['Antitoxina',5000],['Bolsa de componentes',2500],['Foco arcano',1000],['Símbolo sagrado',500],['Lupa',10000],['Catalejo',100000]]],
  ['Paquetes',[['Paquete de explorador',1000],['Paquete de mazmorreo',1200],['Paquete de sacerdote',1900],['Paquete de erudito',4000],['Paquete de ladrón',1600],['Paquete de diplomático',3900],['Paquete de artista',4000]]],
  ['Monturas y servicios',[['Caballo de monta',7500],['Poni',3000],['Mula',800],['Silla de montar',1000],['Noche en posada (modesta)',50],['Noche en posada (cómoda)',80],['Comida (modesta)',30],['Jarra de cerveza',4],['Botella de vino',20]]]];
function rxPrice(pc){const po=Math.floor(pc/100),pp=Math.floor(pc%100/10),c=pc%10;return[po?po+' po':'',pp?pp+' pp':'',c?c+' pc':''].filter(Boolean).join(' ')||'gratis'}
function rxPurse(c){const k=c.coins||{};return(+k.pc||0)+10*(+k.pp||0)+50*(+k.pe||0)+100*(+k.po||0)+1000*(+k.pt||0)}
function rxPay(c,cost){const k=Object.assign({pc:0,pp:0,pe:0,po:0,pt:0},c.coins||{});['pc','pp','pe','po','pt'].forEach(x=>k[x]=+k[x]||0);
  let v=k.pc+10*k.pp+100*k.po;if(v>=cost){v-=cost;k.po=Math.floor(v/100);k.pp=Math.floor(v%100/10);k.pc=v%10}else{let t=rxPurse(c);if(t<cost)return false;t-=cost;k.pt=0;k.pe=0;k.po=Math.floor(t/100);k.pp=Math.floor(t%100/10);k.pc=t%10}
  c.coins=k;return true}
function rxShopPct(){const s=MAP.metas&&MAP.metas._shop;return s&&+s.pct>0?+s.pct:100}
function rxShop(){if(VIEW||!S){toast('Abrí tu personaje para comprar');return}const c=S;let tab='buy',cat='Armas',q='';
  const render=()=>{const pct=rxShopPct();const pr=x=>Math.max(1,Math.round(x*pct/100));let list='';
    if(tab==='buy'){const all=q?RX_SHOP.flatMap(([n,L])=>L):((RX_SHOP.find(x=>x[0]===cat)||[0,[]])[1]);const L=all.filter(i=>!q||i[0].toLowerCase().includes(q.toLowerCase()));
      list=L.map(i=>`<div class="rxShopR"><span>${esc(i[0])}${i[2]?' ×'+i[2]:''}</span><small>${rxPrice(pr(i[1]))}</small><button data-buy="${esc(i[0])}">Comprar</button></div>`).join('')||'<p class="muted">No hay nada con ese nombre.</p>'}
    else{const flat=RX_SHOP.flatMap(([n,L])=>L);list=(c.inv||[]).map((it,ix)=>{const f=flat.find(x=>x[0].toLowerCase()===String(it.name||'').toLowerCase());if(!f||!(+it.qty>0))return'';const each=Math.floor(f[1]/(f[2]||1)/2);return`<div class="rxShopR"><span>${esc(it.name)} (${+it.qty})</span><small>${rxPrice(Math.max(1,each))} c/u</small><button data-sell="${ix}">Vender 1</button></div>`}).join('')||'<p class="muted">No tenés objetos que esta tienda compre (vende a la mitad del precio).</p>'}
    const box=$('xModal').querySelector('.rxShop');if(!box)return;box.innerHTML=`<div class="rxShopTop"><b>💰 ${rxPrice(rxPurse(c))}</b>${pct!==100?` <small>(precios al ${pct}%)</small>`:''}</div>
      <div class="rxTabs"><button data-tab="buy" class="${tab==='buy'?'on':''}">Comprar</button><button data-tab="sell" class="${tab==='sell'?'on':''}">Vender</button></div>
      ${tab==='buy'?`<input id="rxShopQ" placeholder="Buscar…" value="${esc(q)}"><div class="rxTabs">${RX_SHOP.map(([n])=>`<button data-cat="${esc(n)}" class="${!q&&cat===n?'on':''}">${esc(n)}</button>`).join('')}</div>`:''}<div class="rxShopL">${list}</div>
      ${mapBoss()?`<label style="font-size:.85em">Precios de esta tienda (máster): <input id="rxShopPct" type="number" min="10" max="500" step="10" value="${pct}" style="width:70px">%</label>`:''}`;
    box.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});box.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;q='';render()});
    const qi=box.querySelector('#rxShopQ');if(qi)qi.oninput=()=>{q=qi.value;const p=qi.selectionStart;render();const n=$('rxShopQ');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}};
    const pi=box.querySelector('#rxShopPct');if(pi)pi.onchange=async()=>{const v={pct:Math.max(10,Math.min(500,+pi.value||100)),at:Date.now()};MAP.metas._shop=v;try{await MESA.db.doc('mapameta/_shop').set(v)}catch(e){}render()};
    box.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const it=RX_SHOP.flatMap(([n,L])=>L).find(x=>x[0]===b.dataset.buy);if(!it)return;const cost=pr(it[1]);
      if(!rxPay(c,cost))return toast('💸 No te alcanza: cuesta '+rxPrice(cost));const ex=(c.inv=c.inv||[]).find(x=>String(x.name||'').toLowerCase()===it[0].toLowerCase());if(ex)ex.qty=(+ex.qty||0)+(it[2]||1);else c.inv.push({name:it[0],qty:it[2]||1,note:''});
      save();try{buildInv();buildAtks()}catch(e){}toast('🛒 Compraste '+it[0]+' por '+rxPrice(cost));try{xMsg('🛒 '+(c.name||'')+' compra '+it[0])}catch(e){}render()});
    box.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>{const it=c.inv[+b.dataset.sell];const f=RX_SHOP.flatMap(([n,L])=>L).find(x=>x[0].toLowerCase()===String(it&&it.name||'').toLowerCase());if(!it||!f)return;
      const each=Math.max(1,Math.floor(f[1]/(f[2]||1)/2));it.qty=Math.max(0,(+it.qty||0)-1);const k=c.coins=Object.assign({},c.coins||{});let v=(+k.pc||0)+10*(+k.pp||0)+100*(+k.po||0)+each;k.po=Math.floor(v/100);k.pp=Math.floor(v%100/10);k.pc=v%10;
      save();try{buildInv()}catch(e){}toast('💰 Vendiste '+it.name+' por '+rxPrice(each));render()})};
  xModal('🛒 Tienda',`<div class="rxShop"></div>`,{});render()}
const _rxBuildInv=buildInv;buildInv=function(){_rxBuildInv();try{if(!$('rxShopBtn')&&$('addInv'))$('addInv').insertAdjacentHTML('afterend',' <button class="ghost" id="rxShopBtn">🛒 Tienda</button>');const b=$('rxShopBtn');if(b){b.onclick=rxShop;b.disabled=!!VIEW}}catch(e){}};

/* ======= 🎲 encuentros aleatorios ======= */
const RX_TERR={'🌲 Bosque':['wolf','dire-wolf','giant-spider','boar','brown-bear','black-bear','owlbear','goblin','bugbear','hobgoblin','orc','gnoll','bandit','bandit-captain','green-hag','treant','panther','young-green','ettin','werewolf','scout','will-o-wisp'],
  '⛰️ Montaña':['giant-eagle','hippogriff','griffon','ogre','orc','hill-giant','stone-giant','frost-giant','fire-giant','ettin','manticore','wyvern','red-wyrmling','young-red','gorgon','basilisk','chimera','harpy'],
  '🐊 Pantano':['lizardfolk','crocodile','giant-constrictor','ghoul','zombie','green-hag','young-black','will-o-wisp','troll','hydra','stirge','night-hag','swarm-rats'],
  '🏜️ Desierto':['giant-scorpion','lion','blue-wyrmling','young-blue','mummy','gnoll','bandit','bandit-captain','bulette','purple-worm','thug','giant-constrictor'],
  '🏰 Mazmorra':['goblin','kobold','skeleton','zombie','giant-rat','swarm-rats','gelatinous-cube','mimic','animated-armor','orc','hobgoblin','bugbear','ogre','minotaur','gargoyle','black-pudding','phase-spider','flesh-golem','clay-golem','stone-golem','mage','cult-fanatic','cultist'],
  '⚰️ Cripta':['skeleton','zombie','ghoul','ghast','shadow','specter','wight','wraith','mummy','ghost','banshee','vampire-spawn','vampire','lich','will-o-wisp'],
  '🏘️ Ciudad':['commoner','guard','thug','bandit','spy','assassin','cultist','cult-fanatic','veteran','knight','priest','acolyte','mage','gladiator','swarm-rats','giant-rat','mastiff','bandit-captain','succubus','rakshasa'],
  '🛤️ Caminos y llanura':['bandit','bandit-captain','thug','scout','gnoll','orc','hobgoblin','wolf','dire-wolf','boar','lion','hill-giant','ankheg','bulette','cockatrice','ogre','griffon','knight','veteran','berserker'],
  '🕳️ Cuevas e Infraoscuridad':['drow','duergar','giant-spider','phase-spider','goblin','bugbear','ogre','troll','swarm-bats','stirge','gelatinous-cube','black-pudding','aboleth','purple-worm','kobold','basilisk','cockatrice'],
  '🌊 Costa y mar':['sahuagin','crocodile','lizardfolk','water-elemental','harpy','bandit','giant-constrictor','hydra','aboleth'],
  '🔥 Planos e infiernos':['imp','lemure','quasit','bearded-devil','hell-hound','succubus','vrock','balor','night-hag','fire-elemental','earth-elemental','air-elemental','rakshasa','oni']};
function rxEncPick(ids,target,ps){const C=[];ids.forEach(id=>{const m=monById(id);if(!m)return;const xp=XCRXP[m.cr];if(!xp)return;for(let n=1;n<=8;n++){const adj=n*xp*xMult(n,ps);if(adj>=target*.55&&adj<=target*1.15)C.push({m,n,adj,s:Math.abs(adj-target)/target})}});
  if(!C.length)return null;C.sort((a,b)=>a.s-b.s);const top=C.slice(0,Math.min(10,C.length));return top[Math.floor(Math.random()*top.length)]}
async function rxRandomEnc(){if(!mapBoss())return;const party=xParty();const lv=party.length?Math.round(party.reduce((a,e)=>a+totLvl(e.char),0)/party.length):3;const ps=party.length||4;
  const v=await cmbForm('🎲 Encuentro aleatorio',`<label>Terreno<select name="t">${Object.keys(RX_TERR).map(k=>`<option>${k}</option>`).join('')}</select></label>
    <label>Dificultad<select name="d"><option value="0">Fácil</option><option value="1" selected>Media</option><option value="2">Difícil</option><option value="3">Mortal</option></select></label>
    <label>Nivel del grupo<input name="l" type="number" min="1" max="20" value="${lv}"></label><label>Cantidad de personajes<input name="p" type="number" min="1" max="10" value="${ps}"></label>`,'🎲 Generar');
  if(!v)return;const L=Math.max(1,Math.min(20,+v.l||lv)),P=Math.max(1,Math.min(10,+v.p||ps)),di=+v.d||0;const target=XTH[L-1][di]*P;
  const roll=()=>{const o=rxEncPick(RX_TERR[v.t]||[],target,P);const bx=xModal('🎲 '+esc(v.t),o?`<p><b>${o.n} × ${esc(o.m.e||o.m.n)}</b><br><small>${esc(o.m.n)} · VD ${crTxt(o.m.cr)} · ${o.m.t}</small></p><p class="muted" style="font-size:.9em">XP ajustada ${Math.round(o.adj)} · objetivo ${['fácil','media','difícil','mortal'][di]} ${target}</p>
      <div class="xbtns"><button data-e="put">➕ Poner en el mapa</button><button data-e="re">🎲 Otra opción</button></div>`:'<p>No encontré monstruos de ese terreno para esa dificultad. Probá otra.</p><div class="xbtns"><button data-e="re">🎲 Otra vez</button></div>',{});
    const p=bx.querySelector('[data-e="put"]');if(p)p.onclick=()=>{xClose();if(!MAP.open)return toast('Abrí el mapa para ponerlos');placeMon(o.m,o.n,true);xMsg('⚠️ ¡Encuentro! Aparecen '+o.n+' '+(o.m.e||o.m.n))};bx.querySelector('[data-e="re"]').onclick=roll};roll()}

/* ======= 📅 calendario y hora ======= */
function rxCal(){const c=MAP.metas&&MAP.metas._cal;return{d:Math.max(1,+(c&&c.d)||1),min:((+(c&&c.min)||480)%1440+1440)%1440}}
function rxTodOf(min){const h=Math.floor(min/60);return h>=5&&h<9?'manana':h>=9&&h<17?'dia':h>=17&&h<20?'tarde':'noche'}
function rxCalTxt(c){c=c||rxCal();const h=Math.floor(c.min/60),m=c.min%60;return`📅 Día ${c.d} · ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')} ${TOD[rxTodOf(c.min)][0]}`}
async function rxCalAdd(dm,set){if(!mapBoss()||!MESA.db)return;const c=rxCal();let tot=(c.d-1)*1440+c.min+(dm||0);if(set)tot=(set.d-1)*1440+set.min;tot=Math.max(0,tot);const v={d:Math.floor(tot/1440)+1,min:tot%1440,at:Date.now()};
  MAP.metas._cal=v;rxCalShow();try{await MESA.db.doc('mapameta/_cal').set(v)}catch(e){return toast('No se pudo guardar la hora')}
  xMsg('🕐 '+rxCalTxt(v).replace('📅 ',''));const t=rxTodOf(v.min);const sel=$('mapTodSel');if(sel&&todOf()!==t){sel.value=t;try{sel.onchange()}catch(e){}}}
function rxCalShow(){let b=$('rxClock');const tag=$('todTag');if(!b&&tag){tag.insertAdjacentHTML('afterend','<button id="rxClock" type="button"></button>');b=$('rxClock');b.onclick=rxCalOpen}if(!b)return;const has=MAP.metas&&MAP.metas._cal;b.hidden=!has&&!mapBoss();b.textContent=has?rxCalTxt():'📅 Calendario'}
function rxCalOpen(){const boss=mapBoss();const c=rxCal();const bx=xModal('📅 Calendario y hora',`<p style="font-size:1.2em"><b>${rxCalTxt(c)}</b></p>${boss?`<div class="xbtns"><button data-c="10">+10 minutos</button><button data-c="60">+1 hora</button><button data-c="480">+8 horas (descanso largo)</button><button data-c="1440">+1 día</button></div>
    <label>Ajustar: día <input id="rxCD" type="number" min="1" value="${c.d}" style="width:70px"> hora <input id="rxCH" type="time" value="${String(Math.floor(c.min/60)).padStart(2,'0')}:${String(c.min%60).padStart(2,'0')}"> <button data-c="set">Poner</button></label>
    <p class="muted" style="font-size:.85em">Al pasar el tiempo, el mapa cambia solo a mañana, día, tarde o noche.</p>`:'<p class="muted">El máster maneja el paso del tiempo.</p>'}`,{});
  bx.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c;if(k==='set'){const[h,m]=String(($('rxCH')||{}).value||'08:00').split(':').map(Number);rxCalAdd(0,{d:Math.max(1,+($('rxCD')||{}).value||1),min:(h||0)*60+(m||0)})}else rxCalAdd(+k);xClose();setTimeout(rxCalOpen,50)})}

/* ======= menú ✨ y arranque ======= */
const _rxMenu=xMenu;xMenu=function(){_rxMenu();try{const m=$('xModal');const g=m&&m.querySelector('.xmenu');if(!g)return;const boss=mapBoss();
  const it=(x,ic,t,sub)=>`<button type="button" data-rxm="${x}"><span>${ic}</span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</button>`;
  g.insertAdjacentHTML('beforeend',it('ruler','📏','Regla','Medí distancias en pies y casillas, y qué armas llegan')+it('shop','🛒','Tienda','Comprá y vendé con precios del manual')+it('cal','📅','Calendario y hora',rxCalTxt().replace('📅 ',''))+(boss?it('renc','🎲','Encuentro aleatorio','Según terreno, nivel y dificultad'):''));
  g.querySelectorAll('[data-rxm]').forEach(b=>b.onclick=()=>{const a=b.dataset.rxm;xClose();({ruler:()=>rxRulerToggle(true),shop:rxShop,cal:rxCalOpen,renc:rxRandomEnc})[a]()})}catch(e){}};
const _rxOnMeta=cmbOnMeta;cmbOnMeta=function(){_rxOnMeta();try{rxCalShow()}catch(e){}
  try{const on=!!cmbT();if(RX.wasCmb&&!on&&!VIEW&&S&&S.ammoUsed&&Object.values(S.ammoUsed).some(x=>+x>0))xAsk1('🏹 Terminó el combate','¿Recuperás la mitad de la munición que usaste?','Recuperar').then(ok=>{if(ok)$('rxAmmoBack')&&$('rxAmmoBack').click()});RX.wasCmb=on}catch(e){}
  try{if(!VIEW&&S&&$('rxAct'))$('rxAct').innerHTML=rxActHtml(S)}catch(e){}};
(function rxInit(){try{const mb=$('mapMore');if(mb)mb.onclick=xMenu;rxRulerEv();
  const d=$('mapDice');if(d&&!$('rxRulerBtn')){d.insertAdjacentHTML('afterend','<button id="rxRulerBtn" title="Regla: medir distancias">📏</button>');$('rxRulerBtn').onclick=()=>rxRulerToggle()}
  rxCalShow();try{buildAll()}catch(e){}}catch(e){console.warn('rxInit',e)}})();

/* ======= 🗡️ daño extra al pegar: Ataque furtivo, Golpe divino, Asesino de colosos, Golpe divino del clérigo ======= */
function rxTurnKey(){try{const T=cmbT();if(T)return T.cid+':'+cmbTN(T)}catch(e){}return'free'+Date.now()}
function rxOnce(c,k){c._once=c._once||{};const t=rxTurnKey();if(c._once[k]===t)return false;return true}
function rxMark(c,k){c._once=c._once||{};c._once[k]=rxTurnKey()}
function rxFinesse(a){return a.stat==='dex'||/daga|estoque|espada corta|cimitarra|l[aá]tigo|arco|ballesta|dardo|honda|cuchilla|ps[ií]quic/i.test(a.name||'')}
function rxAllyNear(tg,meId){try{const p=cmbP(xTk(tg));if(!p)return false;const g=cmbGrid();return tokList().some(t=>t.t==='c'&&t.id!==meId&&xTk(t)!==xTk(tg)&&mOf(t.p)===mOf(p)&&!(+t.c.hpCur<=0)&&Math.max(Math.abs(t.p.x-p.x)*g.gw,Math.abs(t.p.y-p.y)*g.gh)<=1.25)}catch(e){return false}}
function rxDiv(c){const s=String(c.sub||'');return[[/vida/i,'radiante'],[/tempestad|Voz del Vendaval/i,'trueno'],[/naturaleza|Dominio de la Raíz Verde/i,'frío'],[/engaño|Sonrisa de Máscaras/i,'veneno'],[/forja|Yunque Consagrado/i,'fuego'],[/muerte|Mano Marchita/i,'necrótico'],[/orden|Sello del Mandato/i,'psíquico'],[/guerra|Estandarte Ardiente/i,'']].find(x=>x[0].test(s))}
function rxHitExtras(o,a){const c=S;if(!c||!Array.isArray(o.g)||!o.g.length)return;const L=+c.level||1;const crit=/\(crítico\)/.test(o.l||'')||!!o.cr;const add=[];const tg=o.g[0];
  const roll=(n,f,why,dt)=>{const q=rollFormula((crit?n*2:n)+'d'+f);add.push({t:q.t,txt:why+' '+q.txt,why,dt});try{(o.dice=o.dice||[]).push(...diceFromDetail(q.txt))}catch(e){}};
  const ranged=rxRangedName(a.name)||/pies/.test(a.extraTxt||'');
  if(/p[ií]caro|rogue/i.test(c.cls||'')&&(typeof zSneakMode==='function'?zSneakMode(c)==='auto':!c.sneakOff)&&rxFinesse(a)&&rxOnce(c,'sneak')){const la=RX.myAtk&&Date.now()-RX.myAtk.at<20000?RX.myAtk:null;const za=RX.zAtk&&Date.now()-RX.zAtk.at<20000?RX.zAtk:null;
    const adv=(la&&/ventaja/.test(la.d||'')&&!/desventaja/.test(la.d||''))||(za&&za.adv)||(za&&za.hid);const dis=(la&&/desventaja/.test(la.d||''))||(za&&za.dis);const miss=za&&za.hit===false;
    let why=za&&za.hid?'escondido':'';if(!adv&&!dis&&!miss&&!(typeof zSneakWhy==='function'&&(why=zSneakWhy(tg,c))))why=rxAllyNear(tg,c.id)?'aliado al lado':'';
    if(!dis&&!miss&&(adv||why)){roll(Math.ceil(L/2),6,'🗡️ ¡Ataque furtivo!');rxMark(c,'sneak')}}
  if(c.cls==='Paladín'&&L>=11&&!ranged)roll(1,8,'Golpe divino mejorado','radiante');
  if(c.cls==='Explorador'&&/(?!Cazador de Abominaciones)(?!Cazador sin Sombra)cazador/i.test(c.sub||'')&&L>=3&&rxOnce(c,'colossus')){const f=tg.t==='f'&&MAP.fichas[tg.id];if(f&&+f.hpMax>0&&+f.hp<+f.hpMax){roll(1,8,'Asesino de colosos');rxMark(c,'colossus')}}
  if(c.cls==='Clérigo'&&L>=8&&rxOnce(c,'dstrike')){const d=rxDiv(c);if(d){roll(L>=14?2:1,8,'Golpe divino',d[1]||'');rxMark(c,'dstrike')}}
  if(!add.length)return;const s=add.reduce((x,y)=>x+y.t,0);const old=+o.t||0;o.t=old+s;o.d=String(o.d||'')+' + '+add.map(x=>x.txt).join(' + ');
  try{const R=$('result');if(R&&R.textContent===String(old))R.textContent=String(o.t)}catch(e){}toast('🗡️ '+add.map(x=>x.why+' +'+x.t).join(', '))}
function rxSmiteAsk(o,a){const c=DB.chars.find(x=>S&&x.id===S.id);if(!c||c.cls!=='Paladín'||(+c.level||1)<2||!Array.isArray(o.g)||!o.g.length)return;if(rxRangedName(a.name)||/pies/.test(a.extraTxt||''))return;
  const lv=[];for(let i=1;i<=5;i++){const s=c.slots&&c.slots[i];if(s&&+s.max>(+s.used||0))lv.push(i)}if(!lv.length)return;const crit=/\(crítico\)/.test(o.l||'')||!!o.cr;const g=o.g;
  const und=g.some(t=>{const f=t.t==='f'&&MAP.fichas[t.id];const m=f&&f.mon&&monById(f.mon);return m&&/no muerto|infernal/i.test(m.t)});
  setTimeout(()=>{const b=xModal('✨ ¿Golpe divino?',`<p>Pegaste con <b>${esc(a.name)}</b>${crit?' (¡crítico! los dados se duplican)':''}. Podés gastar un espacio de conjuro para sumar daño radiante${und?' (+1d8 extra contra no muertos e infernales)':''}.</p><div class="xbtns">${lv.map(i=>{const n=Math.min(5,1+i)+(und?1:0);return`<button data-sm="${i}">Espacio de nivel ${i}: ${crit?n*2:n}d8</button>`}).join('')}<button data-sm="0">No, gracias</button></div>`,{});
    b.querySelectorAll('[data-sm]').forEach(x=>x.onclick=()=>{const i=+x.dataset.sm;xClose();if(!i)return;const s=c.slots[i];s.used=(+s.used||0)+1;const n=Math.min(5,1+i)+(und?1:0);const q=rollFormula((crit?n*2:n)+'d8');
      save();try{if(!VIEW&&S.id===c.id)buildSlots()}catch(e){}postRoll({k:'dmg',l:'Golpe divino (daño radiante)',t:q.t,d:q.txt,g,dice:diceFromDetail(q.txt),dt:'radiante',mg:true,c:c.name||''});toast('✨ Golpe divino: +'+q.t+' radiante')})},300)}

/* ======= 📥 monstruos propios: importar JSON (Foundry, 5etools, Open5e, API del SRD), duplicar y retocar ======= */
const RX_EN={bludgeoning:'contundente',piercing:'perforante',slashing:'cortante',fire:'fuego',cold:'frío',lightning:'relámpago',thunder:'trueno',acid:'ácido',poison:'veneno',necrotic:'necrótico',radiant:'radiante',force:'fuerza',psychic:'psíquico',healing:'curación'};
const RX_TY={aberration:'Aberración',beast:'Bestia',celestial:'Celestial',construct:'Constructo',dragon:'Dragón',elemental:'Elemental',fey:'Feérico',fiend:'Infernal',giant:'Gigante',humanoid:'Humanoide',monstrosity:'Monstruosidad',ooze:'Cieno',plant:'Planta',undead:'No muerto'};
const RX_SZ={t:'T',tiny:'T',s:'S',sm:'S',small:'S',m:'M',med:'M',medium:'M',l:'L',lg:'L',large:'L',h:'H',huge:'H',g:'G',grg:'G',gargantuan:'G'};
const RX_MC={};
function rxDtEs(x){x=String(x||'').toLowerCase().trim();return RX_EN[x]||(RX_DT.includes(x)||x==='curación'?x:'')}
function rxTyEs(x){if(x&&typeof x==='object')x=x.type||x.value||'';x=String(x||'').toLowerCase().replace(/\(.*\)/,'').trim();if(RX_TY[x])return RX_TY[x];const f=Object.values(RX_TY).find(v=>v.toLowerCase()===x);return f||(x?x[0].toUpperCase()+x.slice(1):'Monstruosidad')}
function rxCrStr(c){if(c&&typeof c==='object')c=c.cr||c.value;if(c==null||c==='')return'1';const n=+c;if(!isNaN(n)){if(n===.125)return'1/8';if(n===.25)return'1/4';if(n===.5)return'1/2';return String(Math.round(n))}return String(c)}
function rxPb(cr){return Math.max(2,2+Math.floor((Math.max(1,crNum(rxCrStr(cr)))-1)/4))}
function rxStrip(t){return String(t||'').replace(/\{@(\w+) ([^}]*)\}/g,(m,k,v)=>{v=v.split('|')[0];return k==='hit'?'+'+v:k==='dc'?'CD '+v:v}).replace(/\{@\w+\}/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}
function rxEnt(e){if(e==null)return'';if(typeof e==='string')return e;if(Array.isArray(e))return e.map(rxEnt).join(' ');if(e.entries)return rxEnt(e.entries);if(e.items)return rxEnt(e.items);if(e.entry)return rxEnt(e.entry);return''}
function rxDefFrom(r,v,i){const out={r:[],v:[],i:[]};const add=(k,x)=>{const L=Array.isArray(x)?x:[x];L.forEach(y=>{if(y==null)return;if(typeof y==='object'){const inner=y.resist||y.immune||y.vulnerable||y.value;if(inner){const nm=/magic|nonmagical/i.test(JSON.stringify(y))&&/bludg|pierc|slash/i.test(JSON.stringify(inner));if(nm){if(!out[k].includes('bps'))out[k].push('bps');return}add(k,inner)}return}
    const s=String(y).toLowerCase();if(/nonmagical|no m[aá]gic/.test(s)&&/bludg|pierc|slash|contund|perfor|cort/.test(s)){if(!out[k].includes('bps'))out[k].push('bps');return}
    s.split(/[,;]| and | y /).forEach(w=>{const t=rxDtEs(w.replace(/damage|daño/,'').trim());if(t&&t!=='curación'&&!out[k].includes(t))out[k].push(t)})})};add('r',r);add('v',v);add('i',i);return(out.r.length||out.v.length||out.i.length)?out:null}
function rxAtkFromText(name,txt){const s=rxStrip(txt);const hit=s.match(/([+-]\d+)\s*(?:to hit|al ataque|para impactar|a impactar)/i)||String(txt).match(/\{@hit (-?\d+)/);
  const dm=[...String(txt).matchAll(/\{@damage ([^}]+)\}\)?\s*(\w+)?/g)].map(x=>[x[1].replace(/\s+/g,''),rxDtEs(x[2])]);
  let dmg=dm[0]||null;if(!dmg){const L=[...s.matchAll(/\((\d+d\d+(?:\s*[+-]\s*\d+)?)\)/g)].map(m=>[m[1].replace(/\s+/g,''),(typeof rxDtNear==='function'?rxDtNear(s.slice(m.index,m.index+60)):'')]);if(L.length){dmg=L[0];if(/plus|más|mas|además/i.test(s))L.slice(1,3).forEach(z=>dm.push(z));if(dm.length)dm.unshift(dmg)}}
  const rg=s.match(/(?:range|alcance|distancia)\s*(\d+)\s*\/\s*(\d+)/i);const dc=s.match(/(?:DC|CD)\s*(\d+)\s*(\w+)?/i);
  const note=[rg?rg[1]+'/'+rg[2]+' pies':'',dm.slice(1).map(x=>'+'+x[0]+' '+(x[1]||'')).join(' '),dc&&!hit?'CD '+dc[1]+(dc[2]?' '+dc[2]:''):''].filter(Boolean).join('; ');
  if(!hit&&!dmg)return null;return[name,hit?+String(hit[1]).replace('+',''):null,dmg?dmg[0]:'',dmg?dmg[1]||'':'',note.slice(0,80)]}
function rxMonConv(o){if(!o||typeof o!=='object')return null;
  if(Array.isArray(o.ab)&&Array.isArray(o.at)&&o.n)return Object.assign({},o);
  const sys=o.system||o.data;
  if(sys&&sys.abilities){const A=sys.abilities,T=sys.attributes||{},D=sys.details||{},TR=sys.traits||{};const ab=['str','dex','con','int','wis','cha'].map(k=>+((A[k]||{}).value)||10);const md=k=>Math.floor((ab[['str','dex','con','int','wis','cha'].indexOf(k)]-10)/2);
    const cr=rxCrStr(D.cr);const pb=rxPb(cr);const at=[],leg=[],tr=[];
    (o.items||[]).forEach(it=>{const s=it.system||it.data||{};const act=(s.activation||{}).type||'';const nm=it.name||'';
      if(act==='legendary'){leg.push([nm,+(s.activation||{}).cost||1,'',rxStrip((s.description||{}).value).slice(0,160)]);return}
      let parts=[];const dmg=s.damage||{};if(Array.isArray(dmg.parts))parts=dmg.parts.map(p=>Array.isArray(p)?[String(p[0]||''),p[1]]:[(p.number?p.number+'d'+p.denomination:'')+(p.bonus?'+'+p.bonus:''),(p.types||[])[0]]);
      else if(dmg.base&&dmg.base.denomination)parts=[[dmg.base.number+'d'+dmg.base.denomination+(dmg.base.bonus?'+'+dmg.base.bonus:''),(dmg.base.types||[])[0]]];
      let atype=s.actionType||'',abil=s.ability||'',abon=+(s.attackBonus||0)||0;
      if(s.activities){Object.values(s.activities).forEach(a=>{if(a.type==='attack'){atype=atype||((a.attack||{}).type||{}).value==='ranged'?'rwak':'mwak';abil=abil||(a.attack||{}).ability||'';abon=abon||+((a.attack||{}).bonus)||0}
        if(!parts.length&&a.damage&&Array.isArray(a.damage.parts))parts=a.damage.parts.map(p=>[(p.number?p.number+'d'+p.denomination:'')+(p.bonus?'+'+p.bonus:''),(p.types||[])[0]]);if(a.type==='save'&&!atype)atype='save'})}
      const props=s.properties||[];const fin=Array.isArray(props)?props.includes('fin'):props.fin;
      if(/wak|sak/.test(atype)||(it.type==='weapon'&&parts.length)){let a=abil&&abil!=='default'?abil:(/r/.test(atype[0])?'dex':'str');if(fin&&!abil)a=md('dex')>md('str')?'dex':'str';const bonus=pb+md(a)+abon;const pm=md(a);
        const f=parts.map(p=>String(p[0]).replace(/@mod/g,String(pm)).replace(/\s+/g,''));const rg=s.range||{};
        at.push([nm,bonus,f[0]||'',rxDtEs(parts[0]&&parts[0][1]),[rg.long?(rg.value||rg.reach||'')+'/'+rg.long+' pies':'',f.slice(1).map((x,i)=>'+'+x+' '+(rxDtEs(parts[i+1][1])||'')).join(' ')].filter(Boolean).join('; ')]);return}
      if(atype==='save'&&parts.length){const sv=s.save||{};at.push([nm,null,String(parts[0][0]).replace(/@mod/g,'0').replace(/\s+/g,''),rxDtEs(parts[0][1]),('CD '+(sv.dc||'')+' '+(sv.ability||'')).trim()]);return}
      if(it.type==='feat'||it.type==='spell')tr.push(nm)});
    const ac=+((T.ac||{}).flat)||+((T.ac||{}).value)||10+md('dex');const hp=T.hp||{};const mv=T.movement||{};
    const sp=['walk','fly','swim','climb','burrow'].filter(k=>+mv[k]).map((k,i)=>(i?{fly:'volar ',swim:'nadar ',climb:'trepar ',burrow:'excavar '}[k]:'')+mv[k]+' pies').join(', ')||'30 pies';
    const dv=x=>x?[].concat(x.value||[],x.custom?String(x.custom).split(';'):[]).concat((x.bypasses||[]).includes('mgc')?['nonmagical bludgeoning']:[]):[];
    return{n:o.name||'Monstruo',e:'',t:rxTyEs(D.type),sz:RX_SZ[String(TR.size||'med').toLowerCase()]||'M',cr,ac,hp:+hp.max||+hp.value||1,hd:hp.formula||'',sp,ab,at,tr:tr.join('. ').slice(0,300),def:rxDefFrom(dv(TR.dr),dv(TR.dv),dv(TR.di)),leg:leg.length?leg:null}}
  if(o.str!=null&&(o.ac!=null||o.hp!=null)){const ab=['str','dex','con','int','wis','cha'].map(k=>+o[k]||10);const acv=Array.isArray(o.ac)?o.ac[0]:o.ac;const ac=+((acv&&acv.ac)||acv)||10;
    const at=[],tr=[],leg=[];(o.action||[]).forEach(a=>{const x=rxAtkFromText(rxStrip(a.name),rxEnt(a.entries));if(x)at.push(x)});(o.trait||[]).forEach(a=>tr.push(rxStrip(a.name)));
    (o.legendary||[]).forEach(a=>{const nm=rxStrip(a.name);const c=nm.match(/costs? (\d)/i);leg.push([nm.replace(/\s*\(costs?.*\)/i,''),c?+c[1]:1,'',rxStrip(rxEnt(a.entries)).slice(0,160)])});
    const spd=o.speed||{};const sp=typeof spd==='object'?Object.entries(spd).filter(([k,v])=>typeof v==='number'||(v&&v.number)).map(([k,v])=>(k==='walk'?'':({fly:'volar ',swim:'nadar ',climb:'trepar ',burrow:'excavar '}[k]||''))+(v.number||v)+' pies').join(', '):String(spd);
    return{n:o.name||'Monstruo',e:'',t:rxTyEs(o.type),sz:RX_SZ[String((Array.isArray(o.size)?o.size[0]:o.size)||'M').toLowerCase()]||'M',cr:rxCrStr(o.cr),ac,hp:+((o.hp||{}).average)||+o.hp||1,hd:(o.hp||{}).formula||'',sp:sp||'30 pies',ab,at,tr:tr.join('. ').slice(0,300),def:rxDefFrom(o.resist,o.vulnerable,o.immune),leg:leg.length?leg:null}}
  if(o.strength!=null||o.hit_points!=null){const ab=['strength','dexterity','constitution','intelligence','wisdom','charisma'].map(k=>+o[k]||10);const acv=Array.isArray(o.armor_class)?o.armor_class[0]:o.armor_class;const ac=+((acv&&acv.value)||acv)||10;
    const at=[],leg=[];(o.actions||[]).forEach(a=>{let x=null;if(a.attack_bonus!=null||a.damage_dice||Array.isArray(a.damage)){const dd=Array.isArray(a.damage)&&a.damage[0]?a.damage[0]:null;const f=dd?dd.damage_dice:(a.damage_dice?a.damage_dice+(a.damage_bonus?'+'+a.damage_bonus:''):'');
        const ty=dd&&dd.damage_type?rxDtEs(dd.damage_type.name||dd.damage_type.index):((String(a.desc||'').match(/\)\s*(\w+) damage/i)||[])[1]);const rg=String(a.desc||'').match(/range (\d+)\/(\d+)/i);
        if(f||a.attack_bonus!=null)x=[a.name,a.attack_bonus!=null?+a.attack_bonus:null,String(f||'').replace(/\s+/g,''),rxDtEs(ty),[rg?rg[1]+'/'+rg[2]+' pies':(a.dc?'CD '+(a.dc.dc_value||''):''),(Array.isArray(a.damage)?a.damage.slice(1):[]).filter(z=>z&&z.damage_dice).map(z=>'+'+String(z.damage_dice).replace(/\s+/g,'')+' '+(rxDtEs(z.damage_type&&(z.damage_type.name||z.damage_type.index))||'')).join(' ')].filter(Boolean).join('; ')]}else x=rxAtkFromText(a.name,a.desc);if(x)at.push(x)});
    (o.legendary_actions||[]).forEach(a=>{const c=String(a.name||'').match(/costs? (\d)/i);leg.push([String(a.name||'').replace(/\s*\(costs?.*\)/i,''),c?+c[1]:1,'',String(a.desc||'').slice(0,160)])});
    const dl=x=>Array.isArray(x)?x:String(x||'').split(';');const spd=o.speed;const sp=typeof spd==='object'?Object.entries(spd).filter(([k,v])=>v&&k!=='hover').map(([k,v])=>(k==='walk'?'':({fly:'volar ',swim:'nadar ',climb:'trepar ',burrow:'excavar '}[k]||''))+String(v).replace(/\s*ft\.?/,'')+' pies').join(', '):String(spd||'30 pies').replace(/ft\.?/g,'pies');
    return{n:o.name||'Monstruo',e:'',t:rxTyEs(o.type),sz:RX_SZ[String(o.size||'Medium').toLowerCase()]||'M',cr:rxCrStr(o.challenge_rating!=null?o.challenge_rating:o.cr),ac,hp:+o.hit_points||1,hd:o.hit_dice||o.hit_points_roll||'',sp,ab,at,tr:(o.special_abilities||[]).map(x=>x.name).join('. ').slice(0,300),def:rxDefFrom(dl(o.damage_resistances),dl(o.damage_vulnerabilities),dl(o.damage_immunities)),leg:leg.length?leg:null}}
  return null}
function rxMonList(j){if(Array.isArray(j))return j;if(j&&Array.isArray(j.monster))return j.monster;if(j&&Array.isArray(j.results))return j.results;if(j&&Array.isArray(j.monsters))return j.monsters;if(j&&Array.isArray(j.actors))return j.actors;return[j]}
function rxMonReg(id,m){m=Object.assign({},m,{i:'cx_'+id,cu:1});m.e=m.e||'⭐ Tuyo';m.at=(m.at||[]).filter(Array.isArray).slice(0,20);m.ab=(m.ab||[]).slice(0,6).map(x=>+x||10);while(m.ab.length<6)m.ab.push(10);m.ac=+m.ac||10;m.hp=+m.hp||1;m.cr=rxCrStr(m.cr);m.sp=String(m.sp||'30 pies');m.tr=String(m.tr||'');m.hd=String(m.hd||'');
  const i=MONS.findIndex(x=>x.i===m.i);if(i>=0)MONS[i]=m;else MONS.push(m);RX_MC[id]=m;return m}
function rxMonStore(){try{localStorage.setItem('monCustom',JSON.stringify(RX_MC))}catch(e){}}
function rxMonSave(id){rxMonStore();if(!MESA.db||!MESA.uid)return;const m=RX_MC[id];const ref=MESA.db.doc(`data/users/${MESA.uid}/mons/${id}`);(m?ref.set({json:JSON.stringify(m),at:Date.now()}):ref.set({gone:1,at:Date.now()})).catch(()=>toast('No se pudo guardar el monstruo en tu cuenta'))}
function rxMonDel(id){const i=MONS.findIndex(x=>x.i==='cx_'+id);if(i>=0)MONS.splice(i,1);delete RX_MC[id];rxMonSave(id)}
function rxMonImportText(txt){let j;try{j=JSON.parse(txt)}catch(e){toast('Ese archivo no es un JSON válido');return 0}let n=0,bad=0,last=null;
  rxMonList(j).forEach(o=>{const m=rxMonConv(o);if(!m){bad++;return}const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);last=rxMonReg(id,m);rxMonSave(id);n++});
  toast(n?`📥 ${n} monstruo${n>1?'s':''} importado${n>1?'s':''}`+(bad?` (${bad} no los entendí)`:''):'No encontré monstruos en ese JSON');try{renderMonList()}catch(e){}if(n===1&&last)try{rxMonShow(last)}catch(e){}return n}
function rxMonShow(m){const d=$('mpDet');d.innerHTML=monHtml(m,null);bindMon(d,m,null);d.hidden=false;$('mpList').hidden=true;$('mpQ').parentNode.hidden=true;d.scrollTop=0}
function rxMonImport(){const b=xModal('📥 Importar monstruos',`<p style="font-size:.92em">Subí un archivo <b>.json</b> exportado de Foundry VTT, 5etools, Open5e o la API del SRD. También sirve un archivo con varios monstruos.</p>
  <div class="xbtns"><button data-mi="file">📂 Elegir archivo JSON</button></div><p class="muted" style="font-size:.85em;margin:8px 0 4px">O pegá el JSON acá:</p><textarea id="rxMonTxt" rows="6" style="width:100%;font:12px monospace"></textarea><div class="cab"><button class="go" data-mi="paste">Importar lo pegado</button></div>`,{});
  b.querySelector('[data-mi="file"]').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.multiple=true;i.onchange=async()=>{let n=0;for(const f of [...(i.files||[])].slice(0,20)){try{n+=rxMonImportText(await f.text())}catch(e){}}if(n)xClose()};i.click()};
  b.querySelector('[data-mi="paste"]').onclick=()=>{const t=($('rxMonTxt')||{}).value||'';if(!t.trim())return toast('Pegá el JSON primero');if(rxMonImportText(t))xClose()}}
async function rxMonEdit(m0,asNew){const m=JSON.parse(JSON.stringify(m0));const AB=['FUE','DES','CON','INT','SAB','CAR'];const d=m.def||(MON_DEF[m0.i]||{});const dl=k=>(d[k]||[]).map(x=>x==='bps'?'no mágico':x).join(', ');
  const v=await cmbForm((asNew?'📋 Retocar ':'✏️ Editar ')+esc(m.n),`<label>Nombre<input name="n" maxlength="40" value="${esc(asNew?m.n+' (retocado)':m.n)}"></label>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px"><label>CA<input name="ac" type="number" value="${m.ac}"></label><label>PG<input name="hp" type="number" value="${m.hp}"></label><label>VD<input name="cr" value="${esc(m.cr)}"></label></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><label>Dados de golpe<input name="hd" value="${esc(m.hd)}"></label><label>Velocidad<input name="sp" value="${esc(m.sp)}"></label></div>
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px">${AB.map((a,i)=>`<label style="font-size:.8em">${a}<input name="a${i}" type="number" value="${m.ab[i]}"></label>`).join('')}</div>
    <label>Ataques (uno por línea: nombre | bonif. | daño | tipo | nota)<textarea name="at" rows="5" style="width:100%;font-size:12px">${esc(m.at.map(a=>[a[0],a[1]==null?'':a[1],a[2]||'',a[3]||'',a[4]||''].join(' | ')).join('\n'))}</textarea></label>
    <label>Rasgos<textarea name="tr" rows="2" style="width:100%;font-size:12px">${esc(m.tr||'')}</textarea></label>
    <label>Resiste (separado por comas; "no mágico" = contundente/perforante/cortante no mágico)<input name="dr" value="${esc(dl('r'))}"></label><label>Inmune<input name="di" value="${esc(dl('i'))}"></label><label>Vulnerable<input name="dv" value="${esc(dl('v'))}"></label>`,'💾 Guardar');
  if(!v)return null;const L=s=>String(s||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean).map(x=>/no m[aá]gico|nonmagical/.test(x)?'bps':rxDtEs(x)).filter(Boolean);
  const nm={n:String(v.n||m.n).slice(0,40),e:m0.cu?m0.e:(m0.e||m0.n),t:m.t,sz:m.sz,cr:rxCrStr(v.cr),ac:+v.ac||10,hp:+v.hp||1,hd:String(v.hd||''),sp:String(v.sp||''),ab:[0,1,2,3,4,5].map(i=>+v['a'+i]||10),
    at:String(v.at||'').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(p=>p[0]).map(p=>[p[0],p[1]===''||p[1]==null?null:+String(p[1]).replace('+',''),(p[2]||'').replace(/\s+/g,''),rxDtEs(p[3])||p[3]||'',p[4]||'']),
    tr:String(v.tr||''),def:{r:L(v.dr),i:L(v.di),v:L(v.dv)},leg:m.leg||RX_LEG[m0.i]||null};
  const id=!asNew&&m0.cu?String(m0.i).slice(3):Date.now().toString(36)+Math.random().toString(36).slice(2,6);const out=rxMonReg(id,nm);rxMonSave(id);try{renderMonList()}catch(e){}toast('💾 Guardado en tus monstruos');return out}
function rxMonExport(m){const o=Object.assign({},m);delete o.i;delete o.cu;const txt=JSON.stringify(o,null,1);try{navigator.clipboard.writeText(txt);toast('📋 JSON copiado')}catch(e){}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=(m.n||'monstruo').replace(/[^\w áéíóúñ-]/gi,'')+'.json';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500)}catch(e){}}
/* lista: botón de importar, filtro de los tuyos y ⭐ */
const _rxRML=renderMonList;renderMonList=function(){_rxRML();try{const L=$('mpList');const mine=Object.keys(RX_MC).length;
    L.querySelectorAll('[data-m^="cx_"] .mE').forEach(e=>e.insertAdjacentText('afterbegin','⭐'));
    L.insertAdjacentHTML('afterbegin',`<div class="rxMonBar"><button type="button" data-mx="imp">📥 Importar JSON</button>${mine?`<button type="button" data-mx="mine" class="${RX.monMine?'on':''}">⭐ Mis monstruos (${mine})</button>`:''}</div>`);
    if(RX.monMine)L.querySelectorAll('[data-m]').forEach(b=>{if(!b.dataset.m.startsWith('cx_'))b.remove()});
    L.querySelector('[data-mx="imp"]').onclick=rxMonImport;const mm=L.querySelector('[data-mx="mine"]');if(mm)mm.onclick=()=>{RX.monMine=!RX.monMine;renderMonList()}}catch(e){}};
/* ficha del monstruo en el compendio: retocar, editar, exportar, borrar */
const _rxMonHtml2=monHtml;monHtml=function(m,fid){let h=_rxMonHtml2(m,fid);try{if(!fid)h=h.replace('<div class="moPlace">',`<div class="rxMonBar">${m.cu?'<button type="button" data-mx="edit">✏️ Editar</button>':'<button type="button" data-mx="dup">📋 Duplicar para retocar</button>'}<button type="button" data-mx="exp">📤 Exportar JSON</button>${m.cu?'<button type="button" data-mx="del">🗑️ Borrar</button>':''}</div><div class="moPlace">`)}catch(e){}return h};
const _rxBindMon2=bindMon;bindMon=function(box,m,fid){_rxBindMon2(box,m,fid);if(fid)return;
  const q=k=>box.querySelector(`[data-mx="${k}"]`);if(q('dup'))q('dup').onclick=async()=>{const n=await rxMonEdit(m,true);if(n)rxMonShow(n)};if(q('edit'))q('edit').onclick=async()=>{const n=await rxMonEdit(m,false);if(n)rxMonShow(n)};
  if(q('exp'))q('exp').onclick=()=>rxMonExport(m);if(q('del'))q('del').onclick=()=>{const b=q('del');if(!b.dataset.arm){b.dataset.arm=1;b.textContent='¿Seguro? Tocá otra vez';setTimeout(()=>{b.dataset.arm='';b.textContent='🗑️ Borrar'},3000);return}rxMonDel(String(m.i).slice(3));$('mpDet').hidden=true;$('mpList').hidden=false;$('mpQ').parentNode.hidden=false;renderMonList();toast('Borrado')}};
/* al ponerlo en el mapa, la ficha se lleva sus defensas */
const _rxPlace=placeMon;placeMon=function(m,n,rollHp){if(!m||!m.def)return _rxPlace(m,n,rollHp);const sf=setFicha;setFicha=function(id,v){if(v&&v.mon===m.i&&!v.dres)v=Object.assign({},v,{dres:m.def});return sf(id,v)};try{return _rxPlace(m,n,rollHp)}finally{setFicha=sf}};
(function rxMonInit(){try{const L=JSON.parse(localStorage.getItem('monCustom')||'{}')||{};Object.entries(L).forEach(([id,m])=>rxMonReg(id,m))}catch(e){}
  const t=setInterval(()=>{if(!MESA.db||!MESA.uid)return;clearInterval(t);try{MESA.db.collection(`data/users/${MESA.uid}/mons`).onSnapshot(s=>{let ch=false;s.docs.forEach(doc=>{if(!doc.exists)return;const v=doc.data()||{};const id=doc.id;
      if(v.gone){if(RX_MC[id]){const i=MONS.findIndex(x=>x.i==='cx_'+id);if(i>=0)MONS.splice(i,1);delete RX_MC[id];ch=true}return}let m=null;try{m=JSON.parse(v.json)}catch(e){}if(m){rxMonReg(id,m);ch=true}});
      if(ch){rxMonStore();try{if(!$('monPick').hidden)renderMonList()}catch(e){}}},()=>{})}catch(e){}},2000)})();
try{$('mpQ').oninput=()=>renderMonList();$('mpCr').onchange=()=>renderMonList();$('mpT').onchange=()=>renderMonList()}catch(e){}
