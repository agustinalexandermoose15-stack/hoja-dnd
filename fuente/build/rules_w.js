/* rules_w: mitad de daño, salvaciones automáticas de los hechizos, y el área aparece al lanzar hechizos que duran */
/* ---- ➗ mitad de daño al lado del crítico ---- */
{const _ph=pickTargets;pickTargets=function(kind,title,pcFirst){const pr=_ph(kind,title,pcFirst);let vis=false;
  try{const box=$('tgtPick');vis=!!box&&!box.hidden&&kind==='dmg';
    if(vis){const list=$('tpList');const c=list.querySelector('.xcrit');const h=document.createElement('label');h.className='xcrit xhalf';h.innerHTML='<input type="checkbox" id="xHalf"> ➗ Mitad de daño';
      const w=document.createElement('div');w.className='xcr2';if(c){c.replaceWith(w);w.appendChild(c)}else list.prepend(w);w.appendChild(h);
      const cc=c&&c.querySelector('input'),hc=h.querySelector('input');if(cc)cc.addEventListener('change',()=>{if(cc.checked)hc.checked=false});hc.addEventListener('change',()=>{if(hc.checked&&cc)cc.checked=false})}}catch(e){}
  return pr.then(g=>{if(g&&vis){const h=$('xHalf');XS.half=!!(h&&h.checked)&&!XS.crit;if(XS.half)setTimeout(()=>{XS.half=false},0)}return g})}}
XS.half=false;
{const _pr=postRoll;postRoll=function(o){try{if(o&&o.k==='dmg'&&XS.half&&!o.hf){o.t=Math.floor((+o.t||0)/2);o.hf=1;o.l=String(o.l||'').slice(0,64)+' (mitad)';o.d=String(o.d||'').slice(0,140)+' → mitad'}}catch(e){}return _pr.apply(this,arguments)}}
{const _sh=show;show=function(l,t,d,n){if(XS.half&&TGT_PENDING&&TGT_PENDING.k==='dmg'){t=Math.floor((+t||0)/2);d=String(d||'')+' → mitad'}return _sh.call(this,l,t,d,n)}}
(function(){const st=document.createElement('style');st.textContent=`.xcr2{display:flex;gap:6px;margin-bottom:6px}.xcr2 .xcrit{flex:1;margin-bottom:0;font-size:.92em}.xhalf{background:rgba(90,150,230,.18)!important}`;document.head.appendChild(st)})();

/* ---- hechizos con salvación: los objetivos tiran, y reciben mitad / nada / todo ---- */
function spSvOf(x){return x?(x.custom?auAb(x.sv):auAb((SPI[x.i]||{}).sv)):''}
function spHalfOf(x){return x.custom?x.half!==false&&x.half!==0:/mitad/.test((SPI[x.i]||{}).ss||'')}
/* tipo de daño del conjuro (para resistencias e inmunidades) */
function spDtOf(x,s,txt){try{let d=x&&(x.custom?x.dt:(SPI[x.i]||{}).dt)||(s&&s.dt)||'';if(!d){const sp=SPELLS.find(q=>q.n===(s&&s.n));d=sp&&sp.dt||''}d=String(d||'').toLowerCase().trim();if(RX_DT.includes(d))return d;const t=String(d+' '+(txt||'')).toLowerCase();return RX_DT.find(k=>t.includes(k))||''}catch(e){return''}}
function spSvGo(x,s,g,tot,txt,out){const ab=spSvOf(x);if(!ab||!g||!g.length)return false;const dc=8+pb()+castMod();
  const S1={id:'sv'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),ab,dc,dmg:tot,dtx:txt,dt:spDtOf(x,s,txt),mg:true,half:spHalfOf(x),why:String(s.n).slice(0,40),tg:g,by:(S&&S.name)||myName()};
  xMsg(`🛡️ ${s.n}: salvación de ${xAbName[ab]} CD ${dc} para ${g.map(t=>t.n).join(', ')} · daño ${tot} (${txt}) · ${S1.half?'mitad si la supera':'nada si la supera'}`,{ev:'sv',S:S1});xSvResolve(S1,true);
  const m=`✨ ${esc(s.n)}: <b>${tot}</b> de daño<br><small>🛡️ salvación de ${xAbName[ab]} CD ${dc} · ${S1.half?'mitad si la supera':'nada si la supera'}<br>${esc(g.map(t=>t.n).join(', '))}</small>`;
  if(out)out.innerHTML=m;else{$('result').textContent=tot;$('resultTxt').textContent=`${s.n}: ${txt} · salvación de ${xAbName[ab]} CD ${dc} para ${g.map(t=>t.n).join(', ')}`;toast('🛡️ '+s.n+': '+tot+' de daño, cada uno tira su salvación')}return true}
function spSaveFlow(x,s,L,o){const p=TGT_PENDING;if(!p||p.k!=='dmg'||!Array.isArray(p.g)||!p.g.length)return false;return spSvGo(x,s,p.g,o.t,o.txt,null)}
function spSaveFlowMini(c,x,s,g,main,txt,out){if(!main&&main!==0)return false;const d=txt.find(t=>/^Daño/.test(t))||txt.join(' · ');const m=String(d).match(/\((.*)\)$/);return spSvGo(x,s||spData(x),g,main,m?m[1]:String(d),out)}

/* ---- al lanzar un hechizo de área que dura: aparece el aura en el mapa ---- */
function auPersist(x){if(!x)return false;if(x.custom)return !!(x.co&&(x.dmg||x.sv)&&(x.dmg||'').length+(x.sv||'').length>0);const s=SPI[x.i];if(!s||!(s.ds||s.dc||s.sv))return false;if(/instant/i.test(s.d||''))return false;return auCand(x)}
async function auCast(o){const x=o.c.spells[o.idx];const tok=tokList().find(t=>xTk(t)===o.tk);if(!tok)return toast('Poné a tu personaje en el mapa primero');
  const ex=auAll().find(q=>q.tk===o.tk&&q.a.sp===x.i);if(ex)return auApply(ex);
  const ch=o.c;const P=auPre(x,o.L,ch);const dc=auW(ch,()=>8+pb()+castMod());
  if(o.L>0&&o.own&&!spSpend(o.idx,o.L,o.own))return;
  const a={i:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),sp:x.i,n:P.n,sh:P.sh,ft:P.ft,fol:P.fol?1:0,f:P.f,heal:P.heal?1:0,dt:P.dt,sv:P.sv,dc,half:P.half?1:0,co:P.co?1:0,dx:1,dy:0,at:Date.now()};
  if(o.L)a.lv=o.L;if(!a.fol){a.fx=1;a.x=tok.p.x;a.y=tok.p.y;a.m=MAP.view||'main'}
  auAdd(o.tk,a);xMsg('🌀 '+(ch.name||'')+' lanza '+a.n+' ('+a.ft+' pies)');
  if(!a.fol){AU.plc={tk:o.tk,i:a.i};toast('👆 Tocá el mapa donde va el centro de '+a.n+'. Después, para dañar: tocá el hechizo de nuevo')}
  else toast('🌀 '+a.n+' activa alrededor de '+(ch.name||'tu personaje')+'. Para dañar a los que están adentro, tocá el hechizo de nuevo')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-spdmg],[data-spatk]');if(!b||VIEW||!S)return;const idx=+(b.dataset.spdmg??b.dataset.spatk);const x=S.spells[idx];if(!auPersist(x))return;
  e.preventDefault();e.stopImmediatePropagation();const s=spData(x);const L=s.l>0?(slotLvlOf(idx)||s.l):0;
  const go=()=>{const tk='c:'+MESA.uid+':'+S.id;if(!tokList().find(t=>xTk(t)===tk))return toast('Primero poné a '+(S.name||'tu personaje')+' en el mapa');auCast({c:S,own:S,idx,L,tk})};
  if(!MESA.db)return toast('Hace falta estar en la mesa para dejar el área en el mapa');if(!MAP.open){try{openMap()}catch(x2){}setTimeout(go,900)}else go()},true);
