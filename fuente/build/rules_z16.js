/* rules_z16: 🆓 conjuros sin gastar espacio (elegible antes del nivel), conjuros de objetos que solo gastan la carga, y descansos en la hoja chica del mapa */
const ZFREE={},ZPAY={};
function zfrK(c,i){return ((c&&c.id)||'')+':'+i}
function zfrOn(c,i){const p=ZFREE[zfrK(c,i)];return !!(p&&Date.now()-p<45000)}
function zfrSet(c,i){ZFREE[zfrK(c,i)]=Date.now()}
/* conjuro que viene de un objeto: gasta una carga del objeto, nunca un espacio */
function zfrItem(c,i){const x=(c&&c.spells||[])[i];if(!x||!(x.fromItem||x.hb))return null;const r=(c.res||[]).find(q=>q&&x.hb&&q.hb===x.hb);return{x,r}}
{const _sp=spSpend;spSpend=function(idx,L,c){const ch=c||S;try{if(L>0&&ch){
      if(zfrOn(ch,idx)){zfrSet(ch,idx);return true}
      const it=zfrItem(ch,idx);if(it){if(it.r){const left=(+it.r.max||0)-(+it.r.used||0);if(left<=0){toast('🔋 '+(it.r.name||'El objeto')+' no tiene cargas');return false}it.r.used=(+it.r.used||0)+1;try{if(ch===S)buildRes();save()}catch(e){}toast('✨ Gastaste una carga de '+String(it.r.name||'el objeto').replace(/^\S+\s/,'')+' (quedan '+(left-1)+')')}zfrSet(ch,idx);return true}}}catch(e){console.warn(e)}
  return _sp.apply(this,arguments)}}
/* los conjuros que se tiran desde ✨ Usar del objeto: ya pagaron la carga, no gastan espacio */
{const _zu=zeqUse;zeqUse=async function(i,mode,spi){try{if(mode==='sp'&&spi!=null&&S)zfrSet(S,spi)}catch(e){}return _zu.apply(this,arguments)}}
/* la pregunta, antes del nivel: 🔮 gastar espacio o 🆓 gratis */
function zfrAsk(c,i,cb){const x=(c.spells||[])[i];let s=null;try{s=spData(x)}catch(e){}if(!s)return cb(null);const on=slotsOn(c);
  const L=s.l;const lv=[];for(let k=L;k<=9;k++){const m=+((c.slots||{})[k]||{}).max||0;if(on&&!m)continue;lv.push([k,on?slotLeft(k,c):null])}
  const b=xModal('✨ '+s.n,`<p>¿Lo lanzás gastando un espacio de conjuro o gratis?</p>
    <p class="muted" style="font-size:.85em">Gratis: cuando un rasgo, un objeto o el master te dejan lanzarlo sin gastar espacio.</p>
    <div class="zfrB">${lv.map(([k,n])=>`<button type="button" data-zfr="${k}" ${n===0?'disabled':''}>🔮 Gastar nv ${k}${n===null?'':' · quedan '+n}</button>`).join('')}</div>
    <div class="zfrB" style="margin-top:8px">${lv.length?lv.map(([k])=>`<button type="button" class="ghost" data-zfg="${k}">🆓 Gratis${lv.length>1?' nv '+k:''}</button>`).join(''):`<button type="button" class="ghost" data-zfg="${L}">🆓 Gratis</button>`}</div>
    <div style="margin-top:8px"><button type="button" class="ghost" data-zfx>✖ Cancelar</button></div>`);
  if(!b)return cb(null);b.querySelectorAll('[data-zfr]').forEach(t=>t.onclick=()=>{xClose();cb({L:+t.dataset.zfr,free:false})});
  b.querySelectorAll('[data-zfg]').forEach(t=>t.onclick=()=>{xClose();cb({L:+t.dataset.zfg,free:true})});const cx=b.querySelector('[data-zfx]');if(cx)cx.onclick=()=>{xClose();cb(null)}}
/* hoja chica del mapa: reemplaza el selector de nivel por la pregunta */
msPickLvl=function(e,i){return new Promise(res=>{const c=e.char,x=(c.spells||[])[i];let s=null;try{s=x&&spData(x)}catch(er){}if(!s||!(s.l>0))return res(0);
  const own=DB.chars.find(y=>y.id===c.id&&e.mine)||null,sc=own||c;
  if(zfrItem(sc,i))return res(s.l);
  const p=SPW[(sc.id||'')+':'+i];if(p&&Date.now()-p.t<45000)return res(p.L);if(zfrOn(sc,i))return res(s.l);
  if(!own)return res(s.l);
  zfrAsk(sc,i,o=>{if(!o)return res(null);if(o.free)zfrSet(sc,i);else ZPAY[zfrK(sc,i)]=Date.now();res(o.L)})})};
/* hoja grande: los botones de conjuro preguntan antes de tirar (el nivel del selector queda como sugerencia) */
window.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-spatk],[data-spdmg],[data-spheal],[data-spcast]');if(!b||b.dataset.zfrOk||VIEW||!S)return;
    if(b.closest('#mapMini'))return;const idx=+(b.dataset.spatk??b.dataset.spdmg??b.dataset.spheal??b.dataset.spcast);if(!(idx>=0))return;const x=(S.spells||[])[idx];let s=null;try{s=spData(x)}catch(e){}if(!s||!(s.l>0))return;
    if(zfrItem(S,idx)||zfrOn(S,idx))return;const p=SPW[(S.id||'')+':'+idx];if(p&&Date.now()-p.t<45000)return;const pk=zfrK(S,idx);if(ZPAY[pk]&&Date.now()-ZPAY[pk]<45000)return;
    ev.preventDefault();ev.stopImmediatePropagation();
    zfrAsk(S,idx,o=>{if(!o)return;if(o.free)zfrSet(S,idx);else ZPAY[pk]=Date.now();try{const sel=document.querySelector(`[data-splvl="${idx}"]`);if(sel&&[...sel.options].some(q=>+q.value===o.L)){sel.value=String(o.L);sel.dispatchEvent(new Event('change',{bubbles:true}))}}catch(e){}
      let keep=null;if(b.dataset.spcast!=null&&o.free){S.slots=S.slots||{};const sl=S.slots[o.L]||(S.slots[o.L]={max:0,used:0});keep={sl,max:+sl.max||0,used:+sl.used||0};sl.max=keep.max+1;sl.used=Math.min(keep.used,keep.max)}
      b.dataset.zfrOk='1';try{b.click()}finally{delete b.dataset.zfrOk;if(keep){keep.sl.max=keep.max;keep.sl.used=keep.used;try{buildSlots();spLvlRefresh()}catch(e){}save();toast('🆓 '+s.n+': lanzado sin gastar espacio');try{xMsg('✨ '+(S.name||myName())+' lanza '+s.n+' (nv '+o.L+', sin gastar espacio)')}catch(e){}}}})}catch(e){console.warn(e)}},true);
/* ☕ 🛌 descansos en la hoja chica, abajo de Esconderme (Sigilo) */
{const _om=openMini;openMini=function(key,id){const r=_om.apply(this,arguments);try{const box=$('mapMini');const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!box||!e||!e.mine||box.querySelector('.zRestB'))return r;
    const own=DB.chars.find(y=>y.id===id);if(!own)return r;const ref=box.querySelector('[data-rfhide]');const anchor=ref?ref.closest('.msHpCtl'):box.querySelector('.msHpCtl');if(!anchor)return r;
    anchor.insertAdjacentHTML('afterend',`<div class="msHpCtl zRestB"><button type="button" data-zrest="short" style="flex:1">☕ Descanso corto</button><button type="button" data-zrest="long" style="flex:1">🛌 Descanso largo</button></div>`);
    box.querySelectorAll('[data-zrest]').forEach(bt=>bt.onclick=ev=>{ev.stopPropagation();const k=bt.dataset.zrest;
      if(k==='long'&&!bt.dataset.arm){bt.dataset.arm='1';bt.textContent='🛌 ¿Seguro? Tocá de nuevo';setTimeout(()=>{if(bt.isConnected){delete bt.dataset.arm;bt.textContent='🛌 Descanso largo'}},4000);return}
      zRestDo(own,k);setTimeout(()=>{try{openMini(key,id)}catch(er){}},150)})}catch(er){console.warn(er)}return r}}
function zRestDo(c,k){if(!VIEW&&S&&S.id===c.id){$(k==='long'?'longRest':'shortRest').click()}else{try{rcRestOn(c,k)}catch(e){}if(k==='long')c.hpTmp=0;try{xSave();xRefreshMine(c)}catch(e){}toast(k==='long'?'🛌 Descanso largo: todo recuperado':'☕ Descanso corto: recuperaste lo de descanso corto')}
  try{xMsg((k==='long'?'🛌 ':'☕ ')+(c.name||myName())+' hace un descanso '+(k==='long'?'largo':'corto'))}catch(e){}}
(function(){const st=document.createElement('style');st.textContent=`.zfrB{display:flex;flex-wrap:wrap;gap:6px}.zfrB button{flex:1 1 130px}.zfrB button:disabled{opacity:.4;filter:grayscale(.7);cursor:not-allowed}`;document.head.appendChild(st)})();
