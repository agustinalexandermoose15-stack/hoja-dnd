/* ---------- dados 3D ---------- */
const Dice3D=(()=>{const PHI=(1+Math.sqrt(5))/2;
  function tri(V,len){const F=[];const n=V.length,d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(Math.abs(d(V[i],V[j])-len)<1e-3&&Math.abs(d(V[j],V[k])-len)<1e-3&&Math.abs(d(V[i],V[k])-len)<1e-3)F.push([i,j,k]);return F}
  function norm(V){const m=Math.max(...V.map(v=>Math.hypot(...v)));return V.map(v=>v.map(x=>x/m))}
  const S={};
  {const V=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];S[4]={V:norm(V),F:tri(V,Math.hypot(0,2,2))}}
  {const V=[];for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])V.push([x,y,z]);
   const F=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];S[6]={V:norm(V),F}}
  {const V=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];S[8]={V,F:tri(V,Math.SQRT2)}}
  {const V=[[0,0,1],[0,0,-1]];for(let i=0;i<10;i++){const a=i*Math.PI/5;V.push([Math.cos(a),Math.sin(a),i%2?-.105:.105])}
   const F=[];for(let i=0;i<5;i++){const a=2+2*i,b=2+(2*i+1)%10,c=2+(2*i+2)%10,d=2+(2*i+3)%10;F.push([0,a,b,c]);F.push([1,b,c,d])}S[10]={V:norm(V),F}}
  const IV=[];for(const a of[-1,1])for(const b of[-PHI,PHI]){IV.push([0,a,b]);IV.push([a,b,0]);IV.push([b,0,a])}
  const IF=tri(IV,2);S[20]={V:norm(IV),F:IF};
  {const C=IF.map(f=>[0,1,2].map(k=>(IV[f[0]][k]+IV[f[1]][k]+IV[f[2]][k])/3));const F=[];
   IV.forEach((v,vi)=>{const fs=IF.map((f,i)=>f.includes(vi)?i:-1).filter(i=>i>=0);const n=v.map(x=>x/Math.hypot(...v));
     const u=[n[1]-n[2],n[2]-n[0],n[0]-n[1]];const ul=Math.hypot(...u)||1;const U=u.map(x=>x/ul);const W=[n[1]*U[2]-n[2]*U[1],n[2]*U[0]-n[0]*U[2],n[0]*U[1]-n[1]*U[0]];
     fs.sort((a,b)=>{const pa=C[a],pb2=C[b];return Math.atan2(pa[0]*W[0]+pa[1]*W[1]+pa[2]*W[2],pa[0]*U[0]+pa[1]*U[1]+pa[2]*U[2])-Math.atan2(pb2[0]*W[0]+pb2[1]*W[1]+pb2[2]*W[2],pb2[0]*U[0]+pb2[1]*U[1]+pb2[2]*U[2])});F.push(fs)});
   S[12]={V:norm(C),F}}
  const COL={4:'#3fa34d',6:'#d9d9d9',8:'#8e44ad',10:'#2e86de',12:'#e67e22',20:'#c0392b',100:'#2e86de'};
  const shape=f=>S[f]||S[f===100?10:20];
  function rot(v,ax,ay,az){let[x,y,z]=v;let c=Math.cos(ax),s=Math.sin(ax);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(ay);s=Math.sin(ay);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(az);s=Math.sin(az);[x,y]=[x*c-y*s,x*s+y*c];return[x,y,z]}
  function hex2(h){const n=parseInt(h.slice(1),16);return[n>>16,(n>>8)&255,n&255]}
  function drawDie(cx,x0,y0,R,f,ang,label,glow){const sh=shape(f);const P=sh.V.map(v=>rot(v,...ang));const base=hex2(COL[f]||'#c0392b');
    const faces=sh.F.map(fc=>{const pts=fc.map(i=>P[i]);const zc=pts.reduce((a,p)=>a+p[2],0)/pts.length;
      const a=pts[0],b=pts[1],c=pts[2];const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
      const nl=Math.hypot(...n)||1;n=n.map(q=>q/nl);const cen=[0,1,2].map(k=>pts.reduce((s,p)=>s+p[k],0)/pts.length);if(n[0]*cen[0]+n[1]*cen[1]+n[2]*cen[2]<0)n=n.map(q=>-q);return{pts,zc,n}}).sort((a,b)=>a.zc-b.zc);
    if(glow){cx.save();cx.shadowColor=glow;cx.shadowBlur=30}
    faces.forEach(F=>{if(F.n[2]<-0.05)return;const L=Math.max(.25,.35+.65*(F.n[2]*.8+F.n[1]*-.2+F.n[0]*-.15));const c=base.map(v=>Math.min(255,Math.round(v*L+(f===6?0:20*L))));
      cx.beginPath();F.pts.forEach((p,i)=>{const s=1+p[2]*.12;const X=x0+p[0]*R*s,Y=y0+p[1]*R*s;i?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.closePath();
      cx.fillStyle=`rgb(${c})`;cx.fill();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1.5;cx.stroke()});
    if(glow)cx.restore();
    cx.font=`900 ${Math.round(R*(String(label).length>2?.55:.72))}px system-ui,sans-serif`;cx.textAlign='center';cx.textBaseline='middle';
    cx.lineWidth=Math.max(3,R*.09);cx.strokeStyle=f===6?'#fff':'rgba(0,0,0,.85)';cx.fillStyle=f===6?'#111':'#fff';cx.strokeText(label,x0,y0+R*.04);cx.fillText(label,x0,y0+R*.04)}
  let queue=[],busy=false;
  function play(item){queue.push(item);if(queue.length>4)queue.shift();if(!busy)next()}
  function next(){const it=queue.shift();if(!it){busy=false;$('diceLayer').hidden=true;return}busy=true;const cv=$('diceLayer');cv.hidden=false;
    const W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;const cx=cv.getContext&&cv.getContext('2d');if(!cx){busy=false;cv.hidden=true;return}cx.setTransform(dpr,0,0,dpr,0,0);
    const dice=it.dice.slice(0,6);const n=Math.max(1,dice.length);const R=Math.min(70,(Math.min(W,560)-40)/n/2.4);const gap=R*2.4;const y0=H*.42;
    const spins=dice.map(()=>({a:[Math.random()*6,Math.random()*6,Math.random()*6],w:[8+Math.random()*8,6+Math.random()*8,4+Math.random()*6]}));
    const T=1300,HOLD=1900,t0=performance.now();
    function frame(now){const t=now-t0;cx.clearRect(0,0,W,H);const k=Math.min(1,t/T),e=1-Math.pow(1-k,3);
      cx.fillStyle=`rgba(0,0,0,${.35*Math.min(1,t/200)*(t>T+HOLD-300?Math.max(0,(T+HOLD-t)/300):1)})`;cx.fillRect(0,0,W,H);
      dice.forEach((d,i)=>{const sp=spins[i];const ang=sp.a.map((a,j)=>a+sp.w[j]*e*1.6);const x=W/2+(i-(n-1)/2)*gap;const bounce=k<1?Math.abs(Math.sin(k*Math.PI*3))*(1-k)*R*.9:0;
        const lab=k<1?String(1+Math.floor(Math.random()*d[0])):String(d[1]);const glow=k>=1&&d[0]===20?(d[1]===20?'#2ecc71':d[1]===1?'#e74c3c':null):null;
        drawDie(cx,x,y0-bounce,R,d[0],k<1?ang:sp.a.map((a,j)=>a+sp.w[j]*1.6),lab,glow)});
      if(k>=1){cx.textAlign='center';cx.textBaseline='alphabetic';cx.font='800 30px system-ui,sans-serif';cx.lineWidth=5;cx.strokeStyle='rgba(0,0,0,.8)';cx.fillStyle='#fff';
        const tt=String(it.total);cx.strokeText(tt,W/2,y0+R+52);cx.fillText(tt,W/2,y0+R+52);
        cx.font='600 16px system-ui,sans-serif';const l1=it.who+' · '+it.label;cx.lineWidth=4;cx.strokeText(l1,W/2,y0+R+80);cx.fillText(l1,W/2,y0+R+80);
        if(it.tg){cx.font='500 14px system-ui,sans-serif';cx.strokeText(it.tg,W/2,y0+R+102);cx.fillText(it.tg,W/2,y0+R+102)}}
      if(t<T+HOLD)requestAnimationFrame(frame);else{cx.clearRect(0,0,W,H);next()}}
    requestAnimationFrame(frame)}
  return{play,shape}})();
/* saca los dados de un texto tipo "2d6[3, 5] + 1d8[4]" o "[15] +4" (d20) */
function diceFromDetail(det){const out=[];String(det||'').replace(/(\d+)d(\d+)\[([^\]]*)\]/g,(m,n,f,vals)=>{vals.split(',').map(v=>+v.trim()).filter(v=>v>0).forEach(v=>out.push([+f,v]));return''});
  if(!out.length){const m=String(det||'').match(/^\s*\[(\d+)(?:,\s*(\d+))?\]/);if(m){out.push([20,+m[1]]);if(m[2])out.push([20,+m[2]])}}return out.slice(0,6)}
/* ---------- registro de tiradas compartido ---------- */
const RLOG={docs:{},subbed:false,seen:new Set(),since:Date.now(),unread:0,open:innerWidth>900};
function myName(){return String(DB.player||'').trim()||'Jugador'}
function postRoll(o){if(!MESA.db||!MESA.uid)return;const id=MESA.uid+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  const doc=Object.assign({u:MESA.uid,p:myName(),c:(VIEW?'':(S&&S.name)||''),at:Date.now()},o);RLOG.docs[id]=doc;onRollDoc(id,doc,true);renderLog();
  MESA.db.doc('tiradas/'+id).set(doc).catch(()=>{})}
function rlSub(){if(RLOG.subbed||!MESA.db)return;RLOG.subbed=true;
  try{MESA.db.collection('tiradas').onSnapshot(s=>{const o={};s.docs.forEach(d=>{if(d.exists)o[d.id]=d.data()});
    Object.entries(o).forEach(([id,d])=>{if(!RLOG.seen.has(id))onRollDoc(id,d,false)});RLOG.docs=o;renderLog()},()=>{})}catch(e){}
  setTimeout(()=>{Object.entries(RLOG.docs).forEach(([id,d])=>{if(d.u===MESA.uid&&Date.now()-(+d.at||0)>12*3600e3)MESA.db.doc('tiradas/'+id).delete().catch(()=>{})})},8000)}
function tgNames(g){return(g||[]).map(t=>t.n).filter(Boolean).join(', ')}
function onRollDoc(id,d,mine){if(RLOG.seen.has(id))return;RLOG.seen.add(id);const fresh=(+d.at||0)>RLOG.since-5000;if(!fresh)return;
  if(!mine&&d.u!==MESA.uid){if(!(MAP.open&&RLOG.open)){RLOG.unread++;renderLogBtn()}}
  if(d.k!=='msg'){const dice=Array.isArray(d.dice)?d.dice:[];
    if(dice.length&&(MAP.open||mine))Dice3D.play({dice,total:d.t,who:(d.c||d.p||''),label:d.l||'',tg:d.g&&d.g.length?(d.k==='heal'?'💚 a ':'🎯 a ')+tgNames(d.g):''});
    else if(!mine&&d.u!==MESA.uid)toast('🎲 '+(d.c||d.p)+': '+d.l+' → '+d.t)}
  else if(!mine&&d.u!==MESA.uid&&!MAP.open)toast('💬 '+d.p+': '+String(d.m||'').slice(0,60));
  applyRoll(id,d)}
async function applyRoll(id,d){if(!MESA.db||!MESA.uid||!(d.k==='heal'||d.k==='dmg')||!(+d.t>0))return;if(Date.now()-(+d.at||0)>15*60e3)return;
  const mineT=(d.g||[]).filter(t=>t.t==='c'&&t.key===MESA.uid&&DB.chars.some(c=>c.id===t.id));const fT=mapBoss()?(d.g||[]).filter(t=>t.t==='f'&&MAP.fichas[t.id]&&+MAP.fichas[t.id].hpMax>0):[];
  if(!mineT.length&&!fT.length)return;
  const mk='tiradasap/'+MESA.uid+'_'+id;try{const s=await MESA.db.doc(mk).get();if(s&&s.exists)return;await MESA.db.doc(mk).set({at:Date.now()})}catch(e){return}
  const v=+d.t,sgn=d.k==='heal'?1:-1;
  mineT.forEach(t=>{const c=DB.chars.find(x=>x.id===t.id);if(!c)return;const mx=+c.hpMax||0;c.hpCur=Math.max(0,Math.min(mx||9999,(+c.hpCur||0)+sgn*v));
    toast(d.k==='heal'?`💚 ${d.c||d.p} curó a ${c.name}: +${v} PG (${c.hpCur}/${mx})`:`💥 ${d.c||d.p} le pegó a ${c.name}: −${v} PG (${c.hpCur}/${mx})`)});
  if(mineT.length){if(!VIEW&&mineT.some(t=>t.id===S.id))buildAll();save()}
  fT.forEach(t=>{const f=MAP.fichas[t.id];const hp=Math.max(0,Math.min(+f.hpMax,(+f.hp||0)+sgn*v));setFicha(t.id,{hp})})}
function renderLogBtn(){const b=$('mapLogBtn');if(!b)return;b.querySelector('i').textContent=RLOG.unread?String(Math.min(99,RLOG.unread)):''}
function renderLog(){const box=$('rollLog');if(!box)return;box.hidden=!(MAP.open&&RLOG.open&&MESA.db);if(box.hidden)return;RLOG.unread=0;renderLogBtn();
  const L=Object.entries(RLOG.docs).sort((a,b)=>(+a[1].at||0)-(+b[1].at||0)).slice(-60);const list=$('rlList');const atBottom=list.scrollTop+list.clientHeight>=list.scrollHeight-30;
  list.innerHTML=L.length?L.map(([id,d])=>{const me=d.u===MESA.uid?' me':'';const who=esc(d.c?d.c+' ('+d.p+')':d.p);const hm=new Date(+d.at||0).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
    if(d.k==='msg')return`<div class="rl msg${me}"><small>${hm}</small> <b>${esc(d.p)}:</b> ${esc(d.m||'')}</div>`;
    const tg=d.g&&d.g.length?`<br><small>${d.k==='heal'?'💚 a':'🎯 a'} ${esc(tgNames(d.g))}</small>`:'';
    return`<div class="rl${me}"><small>${hm}</small> ${who} · ${esc(d.l||'')}: <b class="t">${esc(String(d.t))}</b> <small>${esc(d.d||'')}</small>${tg}</div>`}).join(''):'<p class="muted" style="font-size:.85em">Todavía no tiró nadie. Las tiradas de todos aparecen acá.</p>';
  if(atBottom||!list._init){list.scrollTop=list.scrollHeight;list._init=1}}
$('rollLog').querySelector('form').onsubmit=e=>{e.preventDefault();const i=$('rlInput');const m=i.value.trim().slice(0,300);if(!m)return;i.value='';postRoll({k:'msg',m})};
$('rlClose').onclick=()=>{RLOG.open=false;renderLog()};
$('mapLogBtn').onclick=()=>{RLOG.open=!RLOG.open;renderLog()};
/* ---------- elegir objetivos antes de tirar ---------- */
let TGT_PENDING=null;
function pickTargets(kind,title){return new Promise(res=>{if(!MESA.db){res([]);return}mapSub();const box=$('tgtPick');$('tpTitle').textContent=title||(kind==='heal'?'💚 ¿A quién curás?':'🎯 ¿A quién apuntás?');
  const chars=mapChars().filter(e=>!(e.mine&&VIEW==null&&false));const fichas=Object.entries(MAP.fichas).filter(([id,f])=>mOf(f)===(MAP.active||MAP.view||'main'));
  const row=(t,html)=>`<label data-t='${esc(JSON.stringify(t))}'><input type="checkbox">${html}</label>`;
  const cHtml=chars.map(e=>{const c=e.char;return row({t:'c',key:e.key,id:c.id,n:c.name||'Personaje'},`${charIconHtml(c,'tpPic')}<span>${esc(c.name||'')}<small>${esc(e.player)} · ❤️ ${+c.hpCur||0}/${+c.hpMax||0}</small></span>`)}).join('');
  const fHtml=fichas.map(([id,f])=>row({t:'f',id,n:f.name||'Monstruo'},`${okImg(f.img)?`<img class="tpPic" src="${f.img}" style="border-radius:6px">`:'<span class="tpPic">👹</span>'}<span>${esc(f.name||'Monstruo')}${+f.hpMax>0&&mapBoss()?`<small>❤️ ${+f.hp||0}/${+f.hpMax}</small>`:''}</span>`)).join('');
  const secC=cHtml?'<div class="tpSec">Personajes</div>'+cHtml:'',secF=fHtml?'<div class="tpSec">Monstruos del mapa</div>'+fHtml:'';
  $('tpList').innerHTML=(kind==='heal'?secC+secF:secF+secC)||'<p class="muted">No hay nadie en la mesa ni en el mapa todavía.</p>';
  $('tpList').querySelectorAll('label').forEach(l=>{const cb=l.querySelector('input');cb.onchange=()=>l.classList.toggle('on',cb.checked)});
  box.hidden=false;const done=v=>{box.hidden=true;$('tpGo').onclick=$('tpNone').onclick=$('tpX').onclick=null;res(v)};
  $('tpGo').onclick=()=>done([...$('tpList').querySelectorAll('label')].filter(l=>l.querySelector('input').checked).map(l=>{try{return JSON.parse(l.dataset.t)}catch(e){return null}}).filter(Boolean));
  $('tpNone').onclick=()=>done([]);$('tpX').onclick=()=>done(null)})}
const TGT_BTN={atkroll:'atk',crit:'dmg',dmgroll:'dmg',spatk:'atk',spdmg:'dmg',spheal:'heal'};
let tgtPass=false;
document.addEventListener('click',e=>{if(tgtPass||!MESA.db)return;const b=e.target.closest&&e.target.closest('button');if(!b||b.closest('#mapMini'))return;
  const k=Object.keys(TGT_BTN).find(x=>b.dataset[x]!==undefined);if(!k)return;e.preventDefault();e.stopImmediatePropagation();
  pickTargets(TGT_BTN[k]).then(g=>{if(g===null)return;TGT_PENDING={k:TGT_BTN[k],g};tgtPass=true;try{b.click()}finally{tgtPass=false;TGT_PENDING=null}})},true);
/* cada tirada de la hoja también va al registro compartido */
const _showLocal=show;
show=function(label,total,detail,nat){_showLocal(label,total,detail,nat);try{const p=TGT_PENDING;TGT_PENDING=null;
  postRoll({k:p?p.k:'roll',l:String(label).slice(0,80),t:total,d:String(detail||'').slice(0,160),g:p?p.g:[],dice:diceFromDetail(detail)})}catch(e){}};
setTimeout(()=>{if(MESA.db)rlSub()},1500);
