/* ================= 💡 Ventaja y desventaja por estados (idea tomada de cómo lo automatizan otras mesas virtuales) ================= */
/* Cuando alguien ataca a una criatura del mapa, la app mira los estados del atacante y del objetivo y avisa en el chat
   si correspondía ventaja o desventaja, y si el golpe a 5 pies es crítico. Solo avisa: no cambia la tirada ni el daño. */
const Z29_TGT_ADV={cegado:'cegado',paralizado:'paralizado',aturdido:'aturdido',inconsciente:'inconsciente',apresado:'apresado',petrificado:'petrificado'};
const Z29_ME_DIS={cegado:'cegado',envenenado:'envenenado',apresado:'apresado',derribado:'derribado',asustado:'asustado'};
function z29TkOfTarget(g){return g&&g.t==='c'?'c:'+g.key+':'+g.id:g&&g.t==='f'?'f::'+g.id:null}
function z29AtkTk(o){try{const W=typeof z25Who==='function'?z25Who(o):null;if(W&&W.c)return 'c:'+W.key+':'+W.c.id;
    const e=Object.entries(MAP.fichas||{}).find(([id,f])=>f&&f.name===o.c);if(e)return 'f::'+e[0]}catch(e){}return null}
function z29Why(o){const adv=[],dis=[],crit=[];const rng=typeof rxRangedName==='function'&&rxRangedName(o.l);
  const atk=z29AtkTk(o),pa=atk&&cmbP(atk);
  if(pa){Object.keys(Z29_ME_DIS).forEach(k=>{if(xHas(pa,k))dis.push((o.c||'El atacante')+' está '+Z29_ME_DIS[k])});if(xHas(pa,'invisible'))adv.push((o.c||'El atacante')+' es invisible')}
  (o.g||[]).forEach(g=>{const tk=z29TkOfTarget(g),p=tk&&cmbP(tk);if(!p)return;const n=g.n||'el objetivo';
    Object.keys(Z29_TGT_ADV).forEach(k=>{if(xHas(p,k))adv.push(n+' está '+Z29_TGT_ADV[k])});
    if(xHas(p,'derribado'))(rng?dis:adv).push(n+' está derribado'+(rng?' (de lejos)':' (cuerpo a cuerpo)'));
    if(xHas(p,'invisible'))dis.push(n+' es invisible');
    if(!rng&&(xHas(p,'paralizado')||xHas(p,'inconsciente')))crit.push(n)});
  return{adv,dis,crit}}
{const _pr=postRoll;postRoll=function(o){const r=_pr.apply(this,arguments);try{if(o&&o.k==='atk'&&Array.isArray(o.g)&&o.g.length&&!o.z29&&MAP.open){const w=z29Why(o);
      const had=/ventaja/.test(String(o.d||''))&&!/desventaja/.test(String(o.d||''))?'adv':/desventaja/.test(String(o.d||''))?'dis':'';
      const net=w.adv.length&&w.dis.length?'':w.adv.length?'adv':w.dis.length?'dis':'';const parts=[];
      if(net&&net!==had)parts.push((net==='adv'?'💡 Correspondía ventaja: ':'💡 Correspondía desventaja: ')+(net==='adv'?w.adv:w.dis).join(', '));
      else if(w.adv.length&&w.dis.length&&had)parts.push('💡 Ventaja y desventaja se anulan ('+w.adv.concat(w.dis).join(', ')+'): era tirada normal');
      if(w.crit.length)parts.push('💥 Si está a 5 pies y le pega, es crítico ('+w.crit.join(', ')+')');
      if(parts.length){setTimeout(()=>{try{xMsg(parts.join(' · '),{z29:1})}catch(e){}},250);toast(parts[0])}}}catch(e){}return r}}
GD_N.unshift(['💡','Ventaja y desventaja por estados','Cuando atacás a alguien en el mapa, la app mira los estados: si el objetivo está derribado, apresado, paralizado, aturdido, inconsciente, cegado o petrificado (o vos estás envenenado, cegado, apresado, asustado o derribado), te avisa en el chat si correspondía ventaja o desventaja, y si a 5 pies el golpe es crítico. Solo avisa: la tirada y el daño no cambian.']);
