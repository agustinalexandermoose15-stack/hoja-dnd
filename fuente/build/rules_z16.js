/* rules_z16: 🆓 conjuros sin gastar espacio (elegible antes del nivel), conjuros de objetos que solo gastan la carga, y descansos en la hoja chica del mapa */
/* cada pregunta deja UNA decisión pendiente (gratis o pagando) que se usa en el próximo gasto de ese conjuro */
const ZFREE={},ZPAY={},ZATK={};
function zfrK(c,i){return ((c&&c.id)||'')+':'+i}
function zfrPend(M,k){const p=M[k];return !!(p&&!p.u&&Date.now()-p.t<120000)}
function zfrOn(c,i){return zfrPend(ZFREE,zfrK(c,i))}
function zfrSet(c,i){const k=zfrK(c,i);ZFREE[k]={t:Date.now(),u:0};delete ZPAY[k]}
function zfrPay(c,i){const k=zfrK(c,i);ZPAY[k]={t:Date.now(),u:0};delete ZFREE[k]}
/* conjuro que viene de un objeto: gasta una carga del objeto, nunca un espacio */
function zfrItem(c,i){const x=(c&&c.spells||[])[i];if(!x||!x.fromItem)return null;const r=(c.res||[]).find(q=>q&&x.hb&&q.hb===x.hb);return{x,r}}
{const _sp=spSpend;spSpend=function(idx,L,c){const ch=c||S;try{if(L>0&&ch){
      const k=zfrK(ch,idx);
      if(zfrPend(ZFREE,k)){ZFREE[k].u=1;SPW[k]={L,t:Date.now()};return true}
      if(zfrPend(ZPAY,k)){ZPAY[k].u=1;delete SPW[k];return _sp.apply(this,arguments)}
      const it=zfrItem(ch,idx);if(it){if(it.r){let cost=1;try{const o=ch===S?zeqOfSpell(it.x):null;if(o)cost=zeqSpCost(it.x,o.h)}catch(e){}const left=(+it.r.max||0)-(+it.r.used||0);if(left<cost){toast('🔋 '+String(it.r.name||'El objeto').replace(/^\S+\s/,'')+(left>0?' necesita '+cost+' cargas (quedan '+left+')':' no tiene cargas'));return false}it.r.used=(+it.r.used||0)+cost;try{if(ch===S)buildRes();save()}catch(e){}toast('✨ Gastaste '+(cost>1?cost+' cargas':'una carga')+' de '+String(it.r.name||'el objeto').replace(/^\S+\s/,'')+' (quedan '+(left-cost)+')')}zfrSet(ch,idx);return true}}}catch(e){console.warn(e)}
  return _sp.apply(this,arguments)}}
/* los conjuros que se tiran desde ✨ Usar del objeto: ya pagaron la carga, no gastan espacio */
/* pregunta simple para lo que gasta un uso (cargas de objetos, Furia…) */
function zfrAsk1(tit,what,left,cb){const b=xModal(tit,`<p>¿Gastás ${what} o lo usás gratis?</p><p class="muted" style="font-size:.85em">Gratis: cuando un rasgo, una regla o el master te dejan usarlo sin gastar.</p>
    <div class="zfrB"><button type="button" data-z1="p" ${left>0?'':'disabled'}>🔋 Gastar ${what} · quedan ${left}</button><button type="button" class="ghost" data-z1="f">🆓 Gratis</button></div><div style="margin-top:8px"><button type="button" class="ghost" data-z1="x">✖ Cancelar</button></div>`);
  if(!b)return cb('p');b.querySelectorAll('[data-z1]').forEach(t=>t.onclick=()=>{xClose();const v=t.dataset.z1;cb(v==='x'?null:v)})}
/* corre fn sin gastar ese contador: le da un lugar extra y después lo deja como estaba */
function zfrFreeRun(r,fn){const mx=+r.max||0,us=+r.used||0;r.max=mx+1;r.used=Math.min(us,mx);let out;try{out=fn()}finally{r.max=mx;r.used=us;try{buildRes()}catch(e){}try{save()}catch(e){}}return out}
/* cuántas cargas cuesta cada conjuro del objeto: lo que dice entre paréntesis (ej. "restablecimiento mayor (2 cargas)") */
function zeqSplParse(txt){return String(txt||'').split(/[;\n]+/).map(seg=>seg.trim()).filter(Boolean).map(seg=>{const name=seg.replace(/\s*\(.*$/,'').trim();const inn=(seg.match(/\(([^)]*)\)/g)||[]).join(' ');
    const c=inn.match(/(\d+)\s*carga/i),nv=inn.match(/\bnv\.?\s*(\d)/i);return{name,cost:c?Math.max(1,+c[1]):1,nv:nv?+nv[1]:0,inc:!/fijo|sin aumento/i.test(inn),raw:seg}}).filter(x=>x.name)}
function zeqSplLine(o){return o.name+' ('+o.cost+' carga'+(o.cost>1?'s':'')+(o.nv?', nv '+o.nv:'')+(o.inc?', +1 por nivel':', fijo')+')'}
function zeqSpMeta(sp,h){let d=null;try{d=spData(sp)}catch(e){}const nm=norm((d&&d.n)||sp.n||'');const ne=norm((SPI[sp.i]||{}).e||'');
  const m=zeqSplParse(h&&h.spl).find(o=>{const n2=norm(o.name);return n2===nm||(ne&&n2===ne)});
  if(m)return m;const c=String(sp&&sp.note||'').match(/(\d+)\s*carga/i);return{name:(d&&d.n)||sp.n||'',cost:c?Math.max(1,+c[1]):1,nv:0,inc:true}}
function zeqSpCost(sp,h){try{return zeqSpMeta(sp,h).cost}catch(e){return 1}}
function zeqOfSpell(sp){if(!sp||!sp.hb||!S)return null;const i=(S.inv||[]).findIndex(it=>{try{const h=zeqData(it);return h&&h.id===sp.hb}catch(e){return false}});if(i<0)return null;return{i,h:zeqData(S.inv[i])}}
/* nivel elegido para un conjuro (lo lee la hoja al tirar), aunque el selector no tenga ese nivel */
const ZLVL={};{const _sl=slotLvlOf;slotLvlOf=function(idx){try{const p=ZLVL[zfrK(S,idx)];if(p&&Date.now()-p.t<45000)return p.L}catch(e){}return _sl.apply(this,arguments)}}
function zfrAskItem(it,sd,rs,cb,cost,meta){cost=Math.max(1,cost||1);meta=meta||{inc:true,nv:0};const left=rs?Math.max(0,(+rs.max||0)-(+rs.used||0)):null;const L0=(+sd.l||0)>0?Math.max(+sd.l||0,+meta.nv||0):0;let L=L0,n=cost;
  const lvls=L0>0?Array.from({length:10-L0},(_,k)=>L0+k):[];
  const cOf=k=>cost+(meta.inc?Math.max(0,k-L0):0);
  const b=xModal('✨ '+it.name+(sd.n?' · '+sd.n:''),`${lvls.length?`<p>¿De qué nivel lo lanzás?</p><div class="zfrB zfrL">${lvls.map(k=>`<button type="button" class="${k===L0?'on':'ghost'}${rs&&cOf(k)>left?' zfr0':''}" data-zl="${k}">Nv ${k}${rs?`<small>${cOf(k)} carga${cOf(k)>1?'s':''}</small>`:''}</button>`).join('')}</div>`:''}
    ${rs?`<p style="margin-top:10px">¿Cuántas cargas usás? <span class="muted" style="font-size:.85em">(el objeto dice ${cost}${lvls.length>1?(meta.inc?' a nv '+L0+', +1 por cada nivel más':' en cualquier nivel'):''}; podés cambiarlo)</span></p>
      <div class="zfrN"><button type="button" class="ghost" data-zn="-1">−</button><b data-znv>${n}</b><button type="button" class="ghost" data-zn="1">+</button><span class="muted">de ${left} que quedan</span></div>`:''}
    <div class="zfrB" style="margin-top:8px">${rs?`<button type="button" data-zi="p">🔋 Gastar <span data-znl>${n} carga${n>1?'s':''}</span></button><button type="button" class="ghost" data-zi="f">🆓 Gratis</button>`:`<button type="button" data-zi="f">✨ Lanzar</button>`}</div>
    <div style="margin-top:8px"><button type="button" class="ghost" data-zi="x">✖ Cancelar</button></div>`);
  if(!b)return cb({L,v:'p',n});const upd=()=>{const v=b.querySelector('[data-znv]');if(v)v.textContent=n;const l=b.querySelector('[data-znl]');if(l)l.textContent=n+' carga'+(n>1?'s':'');const p=b.querySelector('[data-zi="p"]');if(p)p.disabled=!(left>=n)};upd();
  b.querySelectorAll('[data-zl]').forEach(t=>t.onclick=()=>{L=+t.dataset.zl;b.querySelectorAll('[data-zl]').forEach(q=>{q.classList.toggle('on',q===t);q.classList.toggle('ghost',q!==t)});if(rs){n=cOf(L);upd()}});
  b.querySelectorAll('[data-zn]').forEach(t=>t.onclick=()=>{n=Math.max(1,Math.min(Math.max(1,+rs.max||1),n+(+t.dataset.zn)));upd()});
  b.querySelectorAll('[data-zi]').forEach(t=>t.onclick=()=>{xClose();const v=t.dataset.zi;cb(v==='x'?null:{L,v,n})})}
{const _zu=zeqUse;zeqUse=async function(i,mode,spi){const args=arguments,self=this;
  try{if(mode!=='rd'&&!VIEW&&S){const it=S.inv[i];const h=it&&zeqData(it)||{};const rs=h.id&&(S.res||[]).find(r=>r.hb===h.id);
      if(!(h.at&&!it.sint)){
        const sp=mode==='sp'&&spi!=null?(S.spells||[])[spi]:null;let sd=null;try{if(sp)sd=spData(sp)}catch(e){}
        if(sd&&(rs||+sd.l>0)){try{xClose()}catch(e){}
          const meta=zeqSpMeta(sp,h),cost=meta.cost;
          return await new Promise(res=>zfrAskItem(it,sd,rs,o=>{if(!o)return res();zfrSet(S,spi);if(+sd.l>0)ZLVL[zfrK(S,spi)]={L:o.L,t:Date.now()};
            if(rs&&o.v==='f'){res(zfrFreeRun(rs,()=>_zu.apply(self,args)));toast('🆓 '+sd.n+' con '+it.name+': sin gastar carga')}
            else{const k=Math.max(1,o.n||cost);if(rs&&k!==1){const left=(+rs.max||0)-(+rs.used||0);if(left<k){toast('🔋 A '+it.name+' le quedan '+left+' cargas');return res()}rs.used=(+rs.used||0)+k-1}res(_zu.apply(self,args))}},cost,meta))}
        if(rs&&!sd){const left=Math.max(0,(+rs.max||0)-(+rs.used||0));try{xClose()}catch(e){}
          return await new Promise(res=>zfrAskItem(it,{n:'',l:0},rs,o=>{if(!o)return res();
            if(o.v==='f'){res(zfrFreeRun(rs,()=>_zu.apply(self,args)));toast('🆓 '+it.name+': usado sin gastar carga')}
            else{const k=Math.max(1,o.n||1);if(k>1){if(left<k){toast('🔋 A '+it.name+' le quedan '+left+' cargas');return res()}rs.used=(+rs.used||0)+k-1}res(_zu.apply(self,args))}},1))}}}}catch(e){console.warn(e)}
  try{if(mode==='sp'&&spi!=null&&S)zfrSet(S,spi)}catch(e){}
  return _zu.apply(this,arguments)}}
/* 🔥 Furia: también se puede entrar gratis */
window.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-rx="rage"]');if(!b||b.dataset.zfrOk||VIEW||!S||S.rage)return;const rs=(S.res||[]).find(x=>/furia/i.test(x.name||''));if(!rs)return;
    ev.preventDefault();ev.stopImmediatePropagation();const left=Math.max(0,(+rs.max||0)-(+rs.used||0));
    zfrAsk1('🔥 Furia','1 uso de Furia',left,v=>{if(!v)return;const go=()=>{b.dataset.zfrOk='1';try{b.click()}finally{delete b.dataset.zfrOk}};if(v==='f'){zfrFreeRun(rs,go);toast('🆓 Furia sin gastar uso')}else go()})}catch(e){console.warn(e)}},true);
/* 💨 Paso brumoso desde la hoja chica: también gratis */
{const _zm=zMisty;zMisty=function(e,i){const own=zSpOwn(e.char);if(zfrOn(own,i)||own!==DB.chars.find(y=>y.id===own.id))return _zm.apply(this,arguments);const self=this,args=arguments;
  zfrAsk(own,i,o=>{if(!o)return;if(!o.free){zfrPay(own,i);return _zm.apply(self,args)}zfrSet(own,i);const sl0=slotLeft;slotLeft=(l,c)=>c===own?1:sl0(l,c);try{_zm.apply(self,args)}finally{const t0=Date.now();const iv=setInterval(()=>{if(!document.getElementById('zMistyB')||Date.now()-t0>120000){clearInterval(iv);setTimeout(()=>{slotLeft=sl0},800)}},400)}})}}
/* la pregunta, antes del nivel: 🔮 gastar espacio o 🆓 gratis */
function zfrAsk(c,i,cb){const x=(c.spells||[])[i];let s=null;try{s=spData(x)}catch(e){}if(!s)return cb(null);const on=slotsOn(c);
  const L0=s.l;const lv=[];for(let k=L0;k<=9;k++){const m=+((c.slots||{})[k]||{}).max||0;if(on&&!m)continue;lv.push([k,on?slotLeft(k,c):null])}if(!lv.length)lv.push([L0,on?0:null]);
  let L=(lv.find(v=>v[1]===null||v[1]>0)||lv[0])[0];
  const b=xModal('✨ '+s.n,`<p>¿De qué nivel lo lanzás?</p>
    <div class="zfrB zfrL">${lv.map(([k,n])=>`<button type="button" class="${k===L?'on':'ghost'}${n===0?' zfr0':''}" data-zsl="${k}">Nv ${k}${n===null?'':`<small>${n===0?'sin espacios':'quedan '+n}</small>`}</button>`).join('')}</div>
    <div class="zfrB" style="margin-top:10px"><button type="button" data-zfp>🔮 Gastar espacio</button><button type="button" class="ghost" data-zff>🆓 Gratis</button></div>
    <p class="muted" style="font-size:.82em;margin-top:6px">Gratis: cuando un rasgo, un objeto o el master te dejan lanzarlo sin gastar espacio.</p>
    <div style="margin-top:6px"><button type="button" class="ghost" data-zfx>✖ Cancelar</button></div>`);
  if(!b)return cb(null);const left=k=>{const v=lv.find(q=>q[0]===k);return v?v[1]:null};
  const upd=()=>{const p=b.querySelector('[data-zfp]'),f=b.querySelector('[data-zff]');const n=left(L);p.textContent='🔮 Gastar espacio de nv '+L+(n===null?'':' · quedan '+n);p.disabled=n===0;f.textContent='🆓 Gratis a nv '+L;b.querySelectorAll('[data-zsl]').forEach(q=>q.classList.toggle('on',+q.dataset.zsl===L)||q.classList.toggle('ghost',+q.dataset.zsl!==L));b.querySelectorAll('[data-zsl]').forEach(q=>{q.classList.toggle('ghost',+q.dataset.zsl!==L)})};upd();
  b.querySelectorAll('[data-zsl]').forEach(t=>t.onclick=()=>{L=+t.dataset.zsl;upd()});
  b.querySelector('[data-zfp]').onclick=()=>{xClose();cb({L,free:false})};b.querySelector('[data-zff]').onclick=()=>{xClose();cb({L,free:true})};b.querySelector('[data-zfx]').onclick=()=>{xClose();cb(null)}}
/* conjuro de objeto lanzado desde la lista o la hoja chica: misma pregunta que ✨ Usar (nivel, cuántas cargas o gratis) */
function zfrItemAsk(c,i,cb){const x=(c.spells||[])[i];let sd=null;try{sd=spData(x)}catch(e){}if(!sd)return cb(null);const o=c===S?zeqOfSpell(x):null;const it=o?S.inv[o.i]:{name:String(x.fromItem||'Objeto')};
  if(o&&o.h&&o.h.at&&!it.sint){toast('🔗 Primero sintonizate con '+it.name+' para usar sus poderes');return cb(null)}
  const rs=(c.res||[]).find(q=>q&&x.hb&&q.hb===x.hb);const meta=o?zeqSpMeta(x,o.h):{cost:1,nv:0,inc:true};const cost=meta.cost;
  zfrAskItem(it,sd,rs,r=>{if(!r)return cb(null);if(rs&&r.v==='p'){const n=Math.max(1,r.n||cost);const left=(+rs.max||0)-(+rs.used||0);if(left<n){toast('🔋 A '+it.name+' le quedan '+left+' cargas');return cb(null)}rs.used=(+rs.used||0)+n;try{if(c===S)buildRes()}catch(e){}save()}
    zfrSet(c,i);const L=+sd.l>0?r.L:0;if(L)ZLVL[zfrK(c,i)]={L,t:Date.now()};try{xMsg('✨ '+(c.name||myName())+' usa '+it.name+' para lanzar '+sd.n+(L>0?' (nv '+L+')':'')+(rs?(r.v==='f'?' sin gastar carga':' (quedan '+Math.max(0,(+rs.max||0)-(+rs.used||0))+' cargas)'):''))}catch(e){}cb(L)},cost,meta)}
/* hoja chica del mapa: cada toque es un lanzamiento nuevo, así que siempre pregunta */
msPickLvl=function(e,i){return new Promise(res=>{const c=e.char,x=(c.spells||[])[i];let s=null;try{s=x&&spData(x)}catch(er){}if(!s)return res(0);
  const own=DB.chars.find(y=>y.id===c.id&&e.mine)||null,sc=own||c;
  if(own&&zfrItem(sc,i))return zfrItemAsk(sc,i,L=>res(L==null?null:(L||s.l||0)));
  if(!(s.l>0))return res(0);
  if(!own)return res(s.l);
  zfrAsk(sc,i,o=>{if(!o)return res(null);if(o.free)zfrSet(sc,i);else zfrPay(sc,i);ZLVL[zfrK(sc,i)]={L:o.L,t:Date.now()};res(o.L)})})};
/* hoja grande: los botones de conjuro preguntan antes de tirar; el daño que sigue a un ataque del mismo conjuro no vuelve a preguntar */
window.addEventListener('click',ev=>{try{const b=ev.target.closest&&ev.target.closest('[data-spatk],[data-spdmg],[data-spheal],[data-spcast]');if(!b||b.dataset.zfrOk||VIEW||!S)return;
    if(b.closest('#mapMini'))return;const kind=b.dataset.spatk!=null?'spatk':b.dataset.spcast!=null?'spcast':b.dataset.spdmg!=null?'spdmg':'spheal';const idx=+(b.dataset[kind]);if(!(idx>=0))return;const x=(S.spells||[])[idx];let s=null;try{s=spData(x)}catch(e){}if(!s)return;
    try{if((kind==='spdmg'||kind==='spatk')&&MESA.db&&typeof auPersist==='function'&&auPersist(x)){const tk0='c:'+MESA.uid+':'+S.id;if(auAll().some(q=>q.tk===tk0&&q.a.sp===x.i))return}}catch(e){}
    const pk=zfrK(S,idx);if(!ev.isTrusted&&(zfrOn(S,idx)||zfrPend(ZPAY,pk)))return;
    if((kind==='spdmg'||kind==='spheal')&&ZATK[pk]&&Date.now()-ZATK[pk]<45000)return;
    const isItem=!!zfrItem(S,idx);if(!isItem&&!(s.l>0))return;
    ev.preventDefault();ev.stopImmediatePropagation();
    const go=()=>{if(kind==='spatk')ZATK[pk]=Date.now();else delete ZATK[pk];b.dataset.zfrOk='1';try{b.click()}finally{delete b.dataset.zfrOk}};
    if(isItem)return zfrItemAsk(S,idx,L=>{if(L==null)return;go()});
    zfrAsk(S,idx,o=>{if(!o)return;if(o.free)zfrSet(S,idx);else zfrPay(S,idx);ZLVL[pk]={L:o.L,t:Date.now()};try{const sel=document.querySelector(`[data-splvl="${idx}"]`);if(sel&&[...sel.options].some(q=>+q.value===o.L)){sel.value=String(o.L);sel.dispatchEvent(new Event('change',{bubbles:true}))}}catch(e){}
      let keep=null;if(kind==='spcast'&&o.free){S.slots=S.slots||{};const sl=S.slots[o.L]||(S.slots[o.L]={max:0,used:0});keep={sl,max:+sl.max||0,used:+sl.used||0};sl.max=keep.max+1;sl.used=Math.min(keep.used,keep.max)}
      if(kind==='spatk')ZATK[pk]=Date.now();else delete ZATK[pk];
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
(function(){const st=document.createElement('style');st.textContent=`.zfrB{display:flex;flex-wrap:wrap;gap:6px}.zfrB button{flex:1 1 130px}.zfrL button{flex:0 1 74px;display:flex;flex-direction:column;align-items:center;line-height:1.15;padding:6px 4px}.zfrL button small{font-size:.72em;opacity:.85;font-weight:400}.zfrL button.zfr0{opacity:.55}.zfrN{display:flex;align-items:center;gap:10px;margin-top:4px}.zfrN button{width:44px;font-size:1.2em}.zfrN b{font-size:1.3em;min-width:24px;text-align:center}.zfrB button:disabled{opacity:.4;filter:grayscale(.7);cursor:not-allowed}`;document.head.appendChild(st)})();

{const _zv=zeqView;zeqView=function(i,cc){const r=_zv.apply(this,arguments);try{const m=(cc&&cc!==S)?null:$('xModal');if(m&&!m.hidden){m.querySelectorAll('[data-zq="sp"][data-k]').forEach(b=>{const sp=(S.spells||[])[+b.dataset.k];if(!sp)return;const o=zeqOfSpell(sp);if(!o)return;const c=zeqSpCost(sp,o.h);b.innerHTML=b.innerHTML.replace(/\(1 carga\)/,'('+c+' carga'+(c>1?'s':'')+')')})}}catch(e){}return r}}
/* 🔄 tu hoja chica usa siempre tu hoja actual (lo que borrás o agregás se ve al instante, sin esperar a la nube) */
{const _me=mesaEntries;mesaEntries=function(){const L=_me.apply(this,arguments);try{if(!MESA.uid||!DB||!DB.chars)return L;
    L.forEach(e=>{if(!e||e.src!=='mesa'||e.key!==MESA.uid||!e.char)return;const loc=DB.chars.find(c=>c.id===e.char.id);if(!loc||isBlankChar(loc))return;
      try{e.char=normalize(JSON.parse(JSON.stringify(loc)));e.mine=true}catch(er){}})}catch(er){}return L}}
function zMiniSig(c){try{return JSON.stringify([(c.spells||[]).map(x=>[x.i,x.n,x.prep?1:0,x.l]),(c.attacks||[]).map(a=>[a.name,a.dmg,a.stat,a.magic]),(c.inv||[]).map(i=>[i.name,i.qty,i.eq?1:0,i.sint?1:0]),(c.res||[]).map(r=>[r.name,r.max,r.used]),c.slots,c.name,c.level,c.cls])}catch(e){return''}}
let zMiniT=null;
{const _sv2=save;save=function(){const r=_sv2.apply(this,arguments);try{clearTimeout(zMiniT);zMiniT=setTimeout(()=>{try{if(!MAP.open||!MAP.mini||MAP.mini.key!==MESA.uid)return;const box=$('mapMini');if(!box||box.hidden)return;
      const c=DB.chars.find(x=>x.id===MAP.mini.id);if(!c)return;const sg=zMiniSig(c);if(box.dataset.zsig===sg)return;
      if(box.querySelector('.msLv')||document.activeElement&&box.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
      const mn=box.classList.contains('msMin');openMini(MAP.mini.key,MAP.mini.id);const b2=$('mapMini');if(mn&&b2&&!b2.classList.contains('msMin')){b2.classList.add('msMin');const m=b2.querySelector('.msMinB');if(m)m.textContent='▴'}}catch(e){}},400)}catch(e){}return r}}
{const _om2=openMini;openMini=function(key,id){const r=_om2.apply(this,arguments);try{const box=$('mapMini');const c=key===MESA.uid&&DB.chars.find(x=>x.id===id);if(box)box.dataset.zsig=c?zMiniSig(c):''}catch(e){}return r}}
/* ✏️ hoja chica: espacios de conjuro y recursos (cargas de objetos incluidas) se ajustan a mano con − y + */
const ZMS={ed:null};
function zmsChar(){const m=MAP.mini;if(!m||m.key!==MESA.uid)return null;return DB.chars.find(c=>c.id===m.id)||null}
function zmsDraw(box,c){try{
    const secs=[...box.querySelectorAll('.msH')];const hS=secs.find(h=>/Espacios de conjuro/.test(h.textContent)),hR=secs.find(h=>/Recursos/.test(h.textContent));
    if(hS&&hS.nextElementSibling&&hS.nextElementSibling.classList.contains('msChips')){const ch=hS.nextElementSibling;let h='';for(let L=1;L<=9;L++){const s=(c.slots||{})[L];if(s&&+s.max)h+=`<button type="button" class="zmsC${ZMS.ed&&ZMS.ed.k==='sl'&&ZMS.ed.i===L?' on':''}" data-zms="sl:${L}">Nv ${L}: ${Math.max(0,s.max-(+s.used||0))}/${s.max} ✏️</button>`}ch.innerHTML=h}
    if(hR&&hR.nextElementSibling&&hR.nextElementSibling.classList.contains('msChips')){const ch=hR.nextElementSibling;ch.innerHTML=(c.res||[]).map((r,i)=>`<button type="button" class="zmsC${ZMS.ed&&ZMS.ed.k==='rs'&&ZMS.ed.i===i?' on':''}" data-zms="rs:${i}">${esc(r.name||'Recurso')}: ${Math.max(0,(+r.max||0)-(+r.used||0))}/${+r.max||0} ✏️</button>`).join('')}
    box.querySelectorAll('.zmsEd').forEach(x=>x.remove());
    if(ZMS.ed){const o=ZMS.ed.k==='sl'?(c.slots||{})[ZMS.ed.i]:(c.res||[])[ZMS.ed.i];const anchor=ZMS.ed.k==='sl'?hS:hR;const row=anchor&&anchor.nextElementSibling;
      if(o&&row){const nm=ZMS.ed.k==='sl'?'Nv '+ZMS.ed.i:esc(o.name||'Recurso');const left=Math.max(0,(+o.max||0)-(+o.used||0));
        row.insertAdjacentHTML('afterend',`<div class="zmsEd"><b>${nm}</b><span>Quedan</span><button type="button" data-zmd="u:1">−</button><b>${left}</b><button type="button" data-zmd="u:-1">+</button><span>Máximo</span><button type="button" data-zmd="m:-1">−</button><b>${+o.max||0}</b><button type="button" data-zmd="m:1">+</button><button type="button" class="ghost" data-zmd="x">✓</button></div>`)}else ZMS.ed=null}
    box.querySelectorAll('[data-zms]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const [k,i]=b.dataset.zms.split(':');const n={k,i:+i};ZMS.ed=ZMS.ed&&ZMS.ed.k===n.k&&ZMS.ed.i===n.i?null:n;zmsDraw(box,c)});
    box.querySelectorAll('[data-zmd]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const v=b.dataset.zmd;if(v==='x'){ZMS.ed=null;return zmsDraw(box,c)}
      const [t,d]=v.split(':');const e=ZMS.ed;if(!e)return;let o;if(e.k==='sl'){c.slots=c.slots||{};o=c.slots[e.i]||(c.slots[e.i]={max:0,used:0})}else o=(c.res||[])[e.i];if(!o)return;
      if(t==='u')o.used=Math.max(0,Math.min(+o.max||0,(+o.used||0)+(+d)));else{o.max=Math.max(0,Math.min(99,(+o.max||0)+(+d)));o.used=Math.min(+o.used||0,o.max)}
      try{if(!VIEW&&S&&S.id===c.id){buildSlots();buildRes();try{spLvlRefresh()}catch(er){}}}catch(er){}save();box.dataset.zsig=zMiniSig(c);zmsDraw(box,c)})}catch(e){console.warn(e)}}
{const _om3=openMini;openMini=function(key,id){if(!MAP.mini||MAP.mini.key!==key||MAP.mini.id!==id)ZMS.ed=null;const r=_om3.apply(this,arguments);try{const box=$('mapMini');const c=key===MESA.uid&&DB.chars.find(x=>x.id===id);if(box&&c){zmsDraw(box,c);box.dataset.zsig=zMiniSig(c)}}catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`.zmsC{font-size:.86em}.zmsC.on{outline:2px solid var(--acc,#8b4513)}
.zmsEd{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 2px;padding:6px 8px;border-radius:10px;background:rgba(127,127,127,.12)}
.zmsEd button{min-width:34px;padding:4px 8px;font-size:1.05em}.zmsEd b{min-width:18px;text-align:center}.zmsEd span{font-size:.85em;opacity:.8}`;document.head.appendChild(st)})();
/* 🎒 inventario: cada objeto como una tarjeta prolija, y lo que da un objeto (conjuros, cargas, ataque) se va cuando borrás el objeto */
function zInvIds(c){const s=new Set();(c.inv||[]).forEach(it=>{if(!it)return;if(it.hb)s.add(it.hb);try{const h=zeqData(it);if(h&&h.id)s.add(h.id)}catch(e){}});return s}
/* lo que dice HOY el objeto del master manda: conjuros y cargas se agregan, se actualizan o se quitan solos */
function zInvItemSync(c){let ch=false;(c.inv||[]).forEach(it=>{if(!it||!(it.it||it.hb))return;let h=null;try{h=zeqData(it)}catch(e){}if(!h||!h.id||h.k==='conj')return;
    const want=zeqSplParse(h.spl);c.spells=c.spells||[];const keep=new Set();
    want.forEach(o=>{const sr=SPELLS.find(x=>norm(x.n)===norm(o.name)||norm(x.e)===norm(o.name));const note='Del objeto «'+h.name+'» · '+o.cost+' carga'+(o.cost>1?'s':'');
      if(sr){if(c.spells.some(x=>x.i===sr.i&&!(x.fromItem&&x.hb===h.id)))return;let e=c.spells.find(x=>x.fromItem&&x.hb===h.id&&x.i===sr.i);if(!e){e={i:sr.i,prep:true,note,hb:h.id,fromItem:h.name};c.spells.push(e);ch=true}else if(e.note!==note){e.note=note;ch=true}keep.add(e)}
      else{let e=c.spells.find(x=>x.fromItem&&x.hb===h.id&&x.custom&&norm(x.n||'')===norm(o.name));const lv=Math.max(0,Math.min(9,+o.nv||0));
        if(!e){e={i:'custom-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),custom:true,n:o.name.slice(0,60),l:lv,t:'1 acción',r:'',d:'',dmg:'',desc:'Se lanza con '+h.name+(h.dc?'. CD de salvación '+h.dc:'')+(h.atkS?'. Ataque de conjuro +'+String(h.atkS).replace(/^\+/,''):''),prep:true,note,hb:h.id,fromItem:h.name};c.spells.push(e);ch=true}
        else if(e.note!==note||(+e.l||0)!==lv){e.note=note;e.l=lv;ch=true}keep.add(e)}});
    const before=c.spells.length;c.spells=c.spells.filter(x=>!(x&&x.fromItem&&x.hb===h.id&&!keep.has(x)));if(c.spells.length!==before)ch=true;
    c.res=c.res||[];const r=c.res.find(x=>x.hb===h.id);const mx=+h.ch||0;
    if(mx>0&&!r){c.res.push({name:'🔋 '+h.name+(h.rec?' ('+((Z5.rec.find(x=>x[0]===h.rec)||[0,''])[1]||'').toLowerCase()+(h.recF?': '+h.recF:'')+')':''),max:mx,used:0,short:h.rec==='sr',hb:h.id});ch=true}
    else if(r&&mx>0&&+r.max!==mx){r.max=mx;r.used=Math.min(+r.used||0,mx);ch=true}});return ch}
function zInvSync(c){if(!c||VIEW)return false;let ch=false;try{ch=zInvItemSync(c)}catch(e){console.warn(e)}const ids=zInvIds(c);
  const sp=(c.spells||[]).filter(x=>!(x&&x.fromItem&&x.hb&&!ids.has(x.hb)));if(sp.length!==(c.spells||[]).length){c.spells=sp;ch=true}
  const rs=(c.res||[]).filter(r=>!(r&&r.hb&&!ids.has(r.hb)&&/^🔋/.test(String(r.name||''))));if(rs.length!==(c.res||[]).length){c.res=rs;ch=true}
  const at=(c.attacks||[]).filter(a=>!(a&&a.hb&&!ids.has(a.hb)));if(at.length!==(c.attacks||[]).length){c.attacks=at;ch=true}
  return ch}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-invdel]');if(!t||VIEW||!S)return;setTimeout(()=>{try{if(zInvSync(S)){buildAll();save();toast('🗑️ También se quitaron los conjuros y cargas que daba ese objeto')}}catch(er){console.warn(er)}},60)});
let zInvBusy=false;
{const _bi9=buildInv;buildInv=function(){const r=_bi9.apply(this,arguments);try{if(!zInvBusy&&!VIEW&&S&&zInvSync(S)){zInvBusy=true;try{buildSpells();buildRes();buildAtks();save()}catch(e){}zInvBusy=false}}catch(e){zInvBusy=false}try{const list=$('invList');if(!list||!S)return r;
    list.querySelectorAll('.invrow').forEach(row=>{if(row.querySelector('.invAct'))return;const act=document.createElement('div');act.className='invAct';
      ['[data-rduse]','[data-regive]','[data-invdel]'].forEach(q=>{const b=row.querySelector(q);if(b)act.appendChild(b)});row.appendChild(act);row.classList.add('zInvC')})}catch(e){}return r}}
(function(){const st=document.createElement('style');st.textContent=`
#invList .invrow.zInvC{display:grid;grid-template-columns:auto 1fr 64px;grid-template-areas:"eye name qty" "eye note note" "act act act";gap:6px 8px;align-items:center;padding:8px;margin:0 0 8px;border:1px solid var(--line,#d8c9b2);border-radius:12px;background:rgba(127,127,127,.05)}
#invList .invrow.zInvC>[data-zeqv]{grid-area:eye;align-self:start;min-width:44px;height:40px}
#invList .invrow.zInvC>[data-inv$=":name"]{grid-area:name;font-weight:600;min-width:0}
#invList .invrow.zInvC>[data-inv$=":qty"]{grid-area:qty;text-align:center;min-width:0}
#invList .invrow.zInvC>[data-inv$=":note"]{grid-area:note;font-size:.88em;min-width:0}
#invList .invrow.zInvC>.invAct{grid-area:act;display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap}
#invList .invrow.zInvC>.invAct>button{flex:none;width:auto;min-width:40px;padding:6px 10px}
#invList .invrow.zInvC>.invAct>[data-invdel]{color:#c0392b}
#invList .invrow.zInvC.zeqOn{box-shadow:inset 4px 0 0 #3ddc84}`;document.head.appendChild(st)})();
