/* rules_z14: 🔋 Piedra ioun de absorción — pregunta antes del daño si querés anular un conjuro de nivel 1 a 5 que le tiran a vos o a un compañero */
const ZIO={dec:{},last:{},pend:{},asked:{},pres:{},presAt:0,pubAt:0,pubV:'',max:5,svU:{},q:Promise.resolve(),db:null};
function zioN(s){return norm(String(s||'')).replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ').trim()}
function zioSp(l){l=String(l||'');if(!l)return null;let L=null;const m=l.match(/\bnv\.?\s*(\d)/i);if(m)L=+m[1];
  const base=zioN(l.replace(/\s*\(.*$/,'').replace(/\s*·.*$/,'').replace(/\s+nv\.?\s*\d.*$/i,''));if(!base)return null;
  if(!ZIO.idx){ZIO.idx=new Map();try{(SPELLS||[]).forEach(s=>{if(!s)return;[s.n,s.e].forEach(n=>{const k=zioN(n);if(k&&!ZIO.idx.has(k))ZIO.idx.set(k,s)})})}catch(e){}}
  const s=ZIO.idx.get(base);if(!s)return null;return{n:s.n,L:L!=null?L:(+s.l||0)}}
function zioProt(t){if(!t)return false;if(t.t==='c')return true;if(t.t==='f'){const f=MAP.fichas&&MAP.fichas[t.id];return !!(f&&(f.own||f.ow))}return false}
function zioInfo(d){if(!d)return null;let l,tg,c=d.c||d.p||'';
  if(d.k==='atk'||d.k==='dmg'){l=d.l;tg=d.g}
  else if(d.k==='msg'&&d.ev==='sv'&&d.S){l=d.S.why;tg=d.S.tg;c=d.S.by||c}
  else if(d.k==='msg'&&d.ev==='iounq'&&d.Q){const Q=d.Q;return{k:Q.k,sp:{n:Q.n,L:+Q.L||0},c:Q.c||c,u:d.u,tg:(Q.tg||[]).filter(zioProt),at:+d.at||Date.now()}}
  else return null;
  if(!Array.isArray(tg))return null;const sp=zioSp(l);if(!sp||sp.L<1||sp.L>ZIO.max)return null;const pt=tg.filter(zioProt);if(!pt.length)return null;
  return{k:zioN(c)+'|'+zioN(sp.n),sp,c,u:d.u,tg:pt,at:+d.at||Date.now()}}
/* la piedra: un contador de la hoja que dice "ioun" y "absorción" */
function zioRes(c){return (c&&c.res||[]).find(r=>r&&/ioun/i.test(r.name||'')&&/absor/i.test(norm(r.name||'')))}
function zioLeft(r){return r?Math.max(0,(+r.max||0)-(+r.used||0)):0}
function zioHolders(){if(!MESA.uid||!DB||!DB.chars)return[];let E=[];try{E=mapChars()}catch(e){}
  return DB.chars.filter(c=>{const r=zioRes(c);if(!r||zioLeft(r)<=0)return false;return (S&&!VIEW&&S.id===c.id)||E.some(e=>e.key===MESA.uid&&e.char&&e.char.id===c.id)})}
function zioDec(k,t){const d=ZIO.dec[k];if(!d)return null;return Math.abs((t||Date.now())-d.at)<30000?d:null}
async function zioWait(k,ms,t){const t0=Date.now();while(Date.now()-t0<ms){const d=zioDec(k,t);if(d)return d;await new Promise(r=>setTimeout(r,300))}return null}
/* ¿hay alguien con la piedra (que no sea quien lanza) que pueda anularlo? */
function zioPresentFor(inf){if(!inf)return false;const L=inf.sp.L;
  if(inf.u!==MESA.uid&&zioHolders().some(c=>zioLeft(zioRes(c))>=L))return true;
  return Object.entries(ZIO.pres||{}).some(([u,v])=>u!==inf.u&&u!==MESA.uid&&v&&+v.left>=L&&Date.now()-(+v.at||0)<4*60e3)}
/* aviso de presencia (para que los demás esperen la respuesta) */
async function zioPub(force){if(!MESA.db||!MESA.uid)return;const hs=zioHolders();const left=hs.reduce((m,c)=>Math.max(m,zioLeft(zioRes(c))),0);
  const v=left+'|'+hs.map(c=>c.name).join(',');const now=Date.now();if(!force&&v===ZIO.pubV&&(left===0||now-ZIO.pubAt<100000))return;if(left===0&&ZIO.pubV===''){ZIO.pubV=v;return}
  ZIO.pubV=v;ZIO.pubAt=now;try{await MESA.db.doc('mesa/ioun').set({[MESA.uid]:{n:hs.map(c=>c.name||'').join(', ').slice(0,60),left,at:now}},{merge:true})}catch(e){}}
async function zioRead(){if(!MESA.db)return;if(ZIO.db!==MESA.db){ZIO.db=MESA.db;ZIO.pres={};ZIO.pubV=''}try{const s=await MESA.db.doc('mesa/ioun').get();ZIO.pres=(s&&s.exists&&s.data())||{};ZIO.presAt=Date.now()}catch(e){}}
setInterval(()=>{try{if(!MESA.db||document.hidden)return;zioRead();zioPub(false)}catch(e){}},45000);
setTimeout(()=>{try{zioRead();zioPub(true)}catch(e){}},4000);
/* la pregunta (ventana propia para no pisar otras) */
function zioAsk(c,inf){const run=()=>new Promise(res=>{let left=20,done=false;const r=zioRes(c),L=inf.sp.L;const names=inf.tg.map(t=>t.n||'').filter(Boolean).join(', ')||'un compañero';
  const el=document.createElement('div');el.className='zioAsk';
  el.innerHTML=`<div class="zioBox"><h3>🔋 Piedra ioun de absorción</h3><p><b>${esc(inf.c||'Alguien')}</b> lanza <b>${esc(inf.sp.n)}</b> (nivel ${L}) contra <b>${esc(names)}</b>.</p>
    <p>¿Usás tu reacción para anularlo? Gasta <b>${L}</b> nivel${L>1?'es':''} de la piedra (te quedan ${zioLeft(r)}).</p>
    <div class="zioBtns"><button type="button" data-z="y">🔋 Anularlo (−${L})</button><button type="button" class="ghost" data-z="n">No usar (<span>20</span> s)</button></div></div>`;
  document.body.appendChild(el);const fin=v=>{if(done)return;done=true;clearInterval(T);el.remove();res(v)};
  const T=setInterval(()=>{left--;const s=el.querySelector('[data-z="n"] span');if(s)s.textContent=left;if(left<=0)fin(false)},1000);
  el.querySelector('[data-z="y"]').onclick=()=>fin(true);el.querySelector('[data-z="n"]').onclick=()=>fin(false);
  try{navigator.vibrate&&navigator.vibrate([80,60,80])}catch(e){}});
  const p=ZIO.q.then(run,run);ZIO.q=p.catch(()=>{});return p}
async function zioOffer(inf){if(!inf||inf.u===MESA.uid||ZIO.pend[inf.k]||zioDec(inf.k,inf.at))return;if(Date.now()-inf.at>40000)return;
  const L=inf.sp.L;const all=zioHolders();if(!all.length)return;const hs=all.filter(c=>zioLeft(zioRes(c))>=L);
  if(!hs.length){ZIO.dec[inf.k]={ok:0,at:Date.now()};xMsg('🔋 '+all[0].name+' no puede anular '+inf.sp.n+': a la piedra le quedan '+zioLeft(zioRes(all[0]))+' niveles',{ev:'ioun',I:{k:inf.k,ok:0}});return}
  const c=hs[0];const tk='c:'+MESA.uid+':'+c.id;let used=false;try{used=cmbReactUsed(tk)}catch(e){}
  if(used){ZIO.dec[inf.k]={ok:0,at:Date.now()};xMsg('🔋 '+c.name+' no puede usar la piedra contra '+inf.sp.n+': ya usó su reacción',{ev:'ioun',I:{k:inf.k,ok:0}});return}
  ZIO.pend[inf.k]=1;let ok=false;try{ok=await zioAsk(c,inf)}catch(e){}delete ZIO.pend[inf.k];
  if(zioDec(inf.k))return;
  if(ok){const r=zioRes(c);if(!r||zioLeft(r)<L){toast('🔋 Ya no te alcanzan los niveles de la piedra');ok=false}
    else{r.used=(+r.used||0)+L;const left=zioLeft(r);try{xSave();xRefreshMine(c)}catch(e){try{save()}catch(e2){}}try{if(!VIEW&&S&&S.id===c.id)buildRes()}catch(e){}
      ZIO.dec[inf.k]={ok:1,at:Date.now()};try{if(cmbT())cmbUseReact(tk,'Piedra ioun de absorción')}catch(e){}
      xMsg('🔋 '+c.name+' anula '+inf.sp.n+' (nivel '+L+') de '+(inf.c||'alguien')+' con la Piedra ioun de absorción · '+(left?'le quedan '+left+' niveles':'¡la piedra se quemó!'),{ev:'ioun',I:{k:inf.k,ok:1,tg:inf.tg}});
      toast(left?'🔋 Anulado · a la piedra le quedan '+left:'🔋 Anulado · la piedra gastó sus últimos niveles y se quemó');zioPub(true);return}}
  ZIO.dec[inf.k]={ok:0,at:Date.now()};xMsg('🔋 '+c.name+' no usa la piedra ioun contra '+inf.sp.n,{ev:'ioun',I:{k:inf.k,ok:0}})}
function zioFx(tg){try{(tg||[]).forEach((t,j)=>{const p=wfxTok(t);if(!p)return;for(let i=0;i<3;i++)SFX.rings.push({x:p.x,y:p.y,r0:p.r*.4,r1:p.r*(1.6+i*.45),t:-(i*7+j*4),life:30,c:i%2?'#9fe8ff':'#c9a6ff',w:3});try{fx2Snd('shield')}catch(e){}})}catch(e){}}
function zioStrip(o){const g=(o.g||[]).filter(t=>!zioProt(t));return Object.assign({},o,{g})}
/* todo lo que llega a la mesa: preguntar (si tengo la piedra) y anotar respuestas */
{const _od=onRollDoc;onRollDoc=function(id,d,mine){try{if(d&&!(RLOG.seen&&RLOG.seen.has(id))){
    if(d.k==='msg'&&d.ev==='ioun'&&d.I&&d.I.k){ZIO.dec[d.I.k]={ok:+d.I.ok?1:0,at:+d.at||Date.now()};if(+d.I.ok&&Date.now()-(+d.at||0)<30000)setTimeout(()=>zioFx(d.I.tg),50);if(d.u&&ZIO.pres[d.u]&&+d.I.ok)setTimeout(zioRead,1500)}
    else{const inf=zioInfo(d);if(inf){if(d.k==='msg'&&d.ev==='sv'&&d.S&&d.S.id)ZIO.svU[d.S.id]=d.u;ZIO.last[inf.k]=Math.max(ZIO.last[inf.k]||0,inf.at);if(Date.now()-inf.at<40000)setTimeout(()=>zioOffer(inf),0)}}}}catch(e){console.warn(e)}
  return _od.apply(this,arguments)}}
/* quien lanza: el daño de un conjuro así espera la respuesta antes de salir */
{const _p=postRoll;postRoll=function(o){try{if(o&&o.k==='dmg'&&!o.zio&&!o.man&&Array.isArray(o.g)&&o.g.length&&MESA.db){
    const c=(o.c!=null&&o.c!==''?o.c:(VIEW?'':(S&&S.name)||''))||myName();const inf=zioInfo(Object.assign({},o,{c,u:MESA.uid,at:Date.now()}));
    if(inf){const dd=zioDec(inf.k);if(dd){if(dd.ok){o=zioStrip(o);if(!o.g.length){toast('🔋 '+inf.sp.n+' quedó anulado por la piedra ioun');return}}}
      else if(zioPresentFor(inf)){zioHold(o,inf,_p);return}}}}catch(e){console.warn(e)}return _p.apply(this,[o])}}
async function zioHold(o,inf,_p){const now=Date.now();if(!(ZIO.last[inf.k]&&now-ZIO.last[inf.k]<30000)&&!(ZIO.asked[inf.k]&&now-ZIO.asked[inf.k]<30000)){ZIO.asked[inf.k]=now;
    try{_p({k:'msg',m:'✨ '+(inf.c||'Alguien')+' lanza '+inf.sp.n+' (nivel '+inf.sp.L+') contra '+inf.tg.map(t=>t.n||'').join(', '),ev:'iounq',Q:{k:inf.k,n:inf.sp.n,L:inf.sp.L,c:inf.c,tg:inf.tg}})}catch(e){}}
  toast('🔋 Esperando: ¿alguien usa la piedra ioun contra '+inf.sp.n+'?');const d=await zioWait(inf.k,24000);let out=Object.assign({},o,{zio:1});
  if(d&&d.ok){out=zioStrip(out);if(!out.g.length){toast('🔋 '+inf.sp.n+' quedó anulado por la piedra ioun');return}}
  try{_p(out)}catch(e){}}
/* quien recibe el daño (por si quien lanza tiene la versión vieja) */
{const _a=applyRoll;applyRoll=async function(id,d){try{if(d&&d.k==='dmg'&&!d.man&&!d.zio){const inf=zioInfo(d);if(inf){let dec=zioDec(inf.k,inf.at);
      if(!dec&&zioPresentFor(inf)&&Date.now()-inf.at<60000)dec=await zioWait(inf.k,24000,inf.at);if(dec&&dec.ok)d=zioStrip(d)}}}catch(e){}return _a.apply(this,[id,d])}}
/* salvaciones: los que tiran esperan la respuesta; si se anuló, no tiran ni reciben nada */
{const _s=xSvResolve;xSvResolve=function(S1,mine){let inf=null;try{if(S1&&Array.isArray(S1.tg)){const t=parseInt(String(S1.id||'').slice(2,-3),36);
      inf=zioInfo({k:'msg',ev:'sv',S:S1,c:S1.by,u:mine?MESA.uid:(ZIO.svU[S1.id]||''),at:t>1e12&&t<Date.now()+6e4?t:Date.now()})}}catch(e){}
  if(!inf)return _s.apply(this,arguments);const go=dec=>{let s=S1;if(dec&&dec.ok){s=Object.assign({},S1,{tg:S1.tg.filter(t=>!zioProt(t))});if(!s.tg.length)return}return _s.call(this,s,mine)};
  const dec=zioDec(inf.k,inf.at);if(dec||!zioPresentFor(inf))return go(dec);
  zioWait(inf.k,24000,inf.at).then(go)}}
(function(){const st=document.createElement('style');st.textContent=`.zioAsk{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-start;justify-content:center;padding:12vh 12px 0;background:rgba(5,8,20,.45);pointer-events:auto}
.zioBox{max-width:420px;width:100%;background:var(--card,#1b1f2e);color:var(--ink,#eee);border:2px solid #9fe8ff;border-radius:14px;padding:14px 16px;box-shadow:0 0 28px rgba(140,200,255,.45)}
.zioBox h3{margin:0 0 6px}.zioBox p{margin:6px 0}.zioBtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.zioBtns button{flex:1 1 140px;padding:10px}`;document.head.appendChild(st)})();
