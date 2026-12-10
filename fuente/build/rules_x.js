/* rules_x: grilla visible en todos los mapas, detectada sola de la imagen, y distancia al arrastrar */
const RXG={on:(()=>{try{return localStorage.getItem('rxGrid')!=='0'}catch(e){return true}})(),sig:'',busy:false};
function rxGridDetect(im){const nw=im.naturalWidth,nh=im.naturalHeight;if(!nw||!nh)return null;const sc=Math.min(1,1000/Math.max(nw,nh));const W=Math.max(40,Math.round(nw*sc)),H=Math.max(40,Math.round(nh*sc));
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0,W,H);let d;try{d=cx.getImageData(0,0,W,H).data}catch(e){return null}
  const g=new Float32Array(W*H);for(let i=0;i<W*H;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;
  const col=new Float64Array(W),row=new Float64Array(H);
  for(let y=0;y<H;y++)for(let x=0;x<W-1;x++){const v=Math.abs(g[y*W+x+1]-g[y*W+x]);col[x]+=v}
  for(let y=0;y<H-1;y++)for(let x=0;x<W;x++){const v=Math.abs(g[(y+1)*W+x]-g[y*W+x]);row[y]+=v}
  const hp=(s,win)=>{const n=s.length,o=new Float64Array(n);let acc=0;const pre=new Float64Array(n+1);for(let i=0;i<n;i++)pre[i+1]=pre[i]+s[i];
    for(let i=0;i<n;i++){const a=Math.max(0,i-win),b=Math.min(n,i+win+1);o[i]=s[i]-(pre[b]-pre[a])/(b-a)}return o};
  const sc1=hp(col,25),sr1=hp(row,25);
  const ac=(s,L)=>{let a=0,b=0;const n=s.length-L;for(let i=0;i<n;i++){a+=s[i]*s[i+L];b+=s[i]*s[i]}return b>0?a/b:0};
  const Lmin=Math.max(7,Math.round(W/110)),Lmax=Math.round(W/10);const R=[];for(let L=0;L<=Lmax+2;L++)R[L]=L<Lmin-1?0:(ac(sc1,L)+ac(sr1,L))/2;
  let best=Lmin,bv=-1;for(let L=Lmin;L<=Lmax;L++){if(R[L]>=R[L-1]&&R[L]>=R[L+1]&&R[L]>bv){bv=R[L];best=L}}
  if(bv<0)return null;
  for(let k=0;k<2;k++){let found=false;for(const div of [2,3]){const L2=best/div;if(L2<Lmin)continue;const a=Math.round(L2);let m=-1,ml=a;for(let L=a-1;L<=a+1;L++)if(R[L]>m){m=R[L];ml=L}
      if(m>=bv*.72){best=ml;bv=Math.max(bv,m);found=true;break}}if(!found)break}
  let L=best;if(R[L-1]!==undefined&&R[L+1]!==undefined){const a=R[L-1],b=R[L],c=R[L+1],den=a-2*b+c;if(den<0)L+=.5*(a-c)/den}
  const sx=nw/W,sy=nh/H;const cell=L*sx;const gw=Math.max(5,Math.min(200,Math.round(nw/cell)));const gh=Math.max(4,Math.min(200,Math.round(nh/(L*sy))));
  return{w:gw,h:gh,conf:bv,L}}
function rxGridInfo(){const g=cmbGrid();return{w:g.gw,h:g.gh,ftW:g.gw*5,ftH:g.gh*5}}
function rxGridDraw(){let cv=$('rxGrid');const st=$('mapStage');if(!st)return;
  if(!cv){cv=document.createElement('canvas');cv.id='rxGrid';const im=$('mapImg');im.insertAdjacentElement('afterend',cv)}
  const ok=MAP.open&&RXG.on&&MAP.bg&&MAP.bgOf===(MAP.view||'main')&&$('mapImg').naturalWidth;
  const W=st.clientWidth,H=st.clientHeight;const g=ok?cmbGrid():null;const sig=ok?[W,H,g.gw,g.gh].join('|'):'off';
  const b=$('rxGridBtn');if(b){b.classList.toggle('on',!!RXG.on);const i=ok?rxGridInfo():null;b.textContent=i?'▦ '+i.w+'×'+i.h:'▦'}
  if(sig===RXG.sig)return;RXG.sig=sig;if(!ok){cv.hidden=true;return}cv.hidden=false;
  const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const cx=cv.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  const cw=W/g.gw,ch=H/g.gh;cx.lineWidth=1;
  for(const[col,off]of[['rgba(0,0,0,.35)',1],['rgba(255,255,255,.42)',0]]){cx.strokeStyle=col;cx.beginPath();
    for(let i=0;i<=g.gw;i++){const x=Math.round(i*cw)+off+.5;cx.moveTo(x,0);cx.lineTo(x,H)}for(let j=0;j<=g.gh;j++){const y=Math.round(j*ch)+off+.5;cx.moveTo(0,y);cx.lineTo(W,y)}cx.stroke()}
  cx.strokeStyle='rgba(255,255,255,.55)';cx.beginPath();for(let i=0;i<=g.gw;i+=5){const x=Math.round(i*cw)+.5;cx.moveTo(x,0);cx.lineTo(x,H)}for(let j=0;j<=g.gh;j+=5){const y=Math.round(j*ch)+.5;cx.moveTo(0,y);cx.lineTo(W,y)}cx.stroke()}
{const _va=visApply;visApply=function(){const r=_va.apply(this,arguments);try{rxGridDraw()}catch(e){}return r}}
window.addEventListener('resize',()=>{RXG.sig='';try{rxGridDraw()}catch(e){}});
async function rxGridAuto(force){if(!mapBoss()||!MESA.db||RXG.busy)return;const id=MAP.view||'main';const im=$('mapImg');if(!(MAP.bg&&MAP.bgOf===id&&im&&im.complete&&im.naturalWidth))return;
  const m=visMeta();if(!force&&(m.grid||m.gtry))return;RXG.busy=true;
  try{const r=rxGridDetect(im);const ok=r&&r.conf>=.3;const o=ok?{grid:{w:r.w,h:r.h},gauto:1,gtry:1}:{gtry:1};
    MAP.metas[id]=Object.assign({},MAP.metas[id]||{},o);await MESA.db.doc('mapameta/'+id).set(o,{merge:true}).catch(()=>{});RXG.sig='';visApply();
    if(force||ok)toast(ok?`▦ Grilla detectada: ${r.w} × ${r.h} casillas (cada una de 5 pies)`:'▦ Esta imagen no tiene una grilla que pueda medir sola: puse 30 casillas a lo ancho. Tocá ▦ → 📐 Calibrar para marcar el tamaño real de una casilla.')}finally{RXG.busy=false}}
setInterval(()=>{try{if(MAP.open)rxGridAuto(false)}catch(e){}},1500);
function rxGridMenu(){if(!MAP.open)return;const i=rxGridInfo();const m=visMeta();const boss=mapBoss();
  const b=xModal('▦ Grilla del mapa',`<p style="margin:0 0 6px">Este mapa tiene <b>${i.w} × ${i.h} casillas</b> (${i.ftW} × ${i.ftH} pies). Cada casilla son 5 pies.${m.gauto?' <small class="muted">Medida automáticamente de la imagen.</small>':''}</p>
    <label class="auC"><input type="checkbox" id="rxgOn"${RXG.on?' checked':''}> Mostrar la grilla en el mapa (solo en este aparato)</label>
    <p class="muted" style="font-size:.85em;margin:6px 0">Al arrastrar una ficha ves cuántas casillas y pies te movés antes de soltarla. Para medir entre dos puntos usá 📏.</p>
    ${boss?`<label>Casillas a lo ancho <input id="rxgW" type="number" min="5" max="200" value="${i.w}"></label><div class="xbtns"><button data-g="auto">🪄 Medir de nuevo desde la imagen</button><button data-g="cal">📐 Calibrar: marcar casillas sobre la imagen</button><button data-g="30">Poner 30 a lo ancho</button></div>`:'<p class="muted" style="font-size:.85em">Solo el master puede cambiar el tamaño de la grilla.</p>'}`,{});
  b.querySelector('#rxgOn').onchange=e=>{RXG.on=e.target.checked;try{localStorage.setItem('rxGrid',RXG.on?'1':'0')}catch(x){}RXG.sig='';rxGridDraw()};
  const setW=n=>{n=Math.max(5,Math.min(200,Math.round(+n||0)));if(!n)return;const A=visAspect();const g={w:n,h:Math.max(1,Math.round(n/A))};const id=MAP.view||'main';MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{grid:g,gtry:1});
    if(MESA.db)MESA.db.doc('mapameta/'+id).set({grid:g,gtry:1,gauto:0},{merge:true}).catch(()=>{});RXG.sig='';visApply();xClose();toast('▦ '+g.w+' × '+g.h+' casillas')};
  const w=b.querySelector('#rxgW');if(w)w.onchange=()=>setW(w.value);
  b.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{xClose();x.dataset.g==='auto'?rxGridAuto(true):x.dataset.g==='cal'?rxCalStart():setW(30)})}
setInterval(()=>{try{const d=$('mapDice');if(d&&!$('rxGridBtn')){d.insertAdjacentHTML('afterend','<button id="rxGridBtn" title="Grilla: casillas del mapa">▦</button>');$('rxGridBtn').onclick=rxGridMenu}}catch(e){}},1000);
/* distancia al arrastrar una ficha */
{const _dt=cmbDragTip;cmbDragTip=function(el,t,mode,p){_dt.apply(this,arguments);try{if(mode==='limit'||mode==='react'){const st=el.dataset.ft;if(st&&/pies/.test(st)&&!/casilla/.test(st)){const ft=parseInt(st,10);if(ft>=0)el.dataset.ft=(ft/5)+' cas. · '+st}}else{const ft=rdFt(t.p,p);const n=ft/5;el.dataset.ft=n+' casilla'+(n===1?'':'s')+' · '+ft+' pies'}}catch(e){}}}
(function(){const st=document.createElement('style');st.textContent=`#rxGrid{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}#rxGrid[hidden]{display:none!important}#rxGridBtn.on{outline:2px solid var(--acc)}`;document.head.appendChild(st)})();

/* calibrar: el master marca una línea sobre N casillas de la imagen */
const RXC={on:false,a:null,b:null};
function rxCalSet(n){n=Math.max(5,Math.min(200,Math.round(+n||0)));const A=visAspect();const g={w:n,h:Math.max(1,Math.round(n/A))};return g}
function rxCalStart(){if(!mapBoss()||!MAP.open)return;const pad=$('xPad');if(!pad)return;RXC.on=true;RXC.a=RXC.b=null;pad.hidden=false;pad.dataset.m='cal';toast('📐 Arrastrá una línea a lo largo de varias casillas de la imagen (por ejemplo 5). Después me decís cuántas marcaste.')}
function rxCalDraw(){let d=$('rxCal');const st=$('mapStage');if(!RXC.on||!RXC.a||!RXC.b){if(d)d.remove();return}if(!d){d=document.createElement('div');d.id='rxCal';st.appendChild(d)}
  const W=st.clientWidth,H=st.clientHeight;const ax=RXC.a.x*W,ay=RXC.a.y*H,bx=RXC.b.x*W,by=RXC.b.y*H;const len=Math.hypot(bx-ax,by-ay);d.style.cssText=`position:absolute;left:${ax}px;top:${ay}px;width:${len}px;height:0;border-top:3px solid #ff3b6b;box-shadow:0 0 0 1px #fff;transform-origin:0 0;transform:rotate(${Math.atan2(by-ay,bx-ax)}rad);pointer-events:none;z-index:6`}
(function(){const pad=$('xPad');if(!pad)return;let drag=false;
  pad.addEventListener('pointerdown',e=>{if(pad.dataset.m!=='cal'||!RXC.on)return;e.preventDefault();e.stopPropagation();try{pad.setPointerCapture(e.pointerId)}catch(x){}drag=true;RXC.a=stageXY(e);RXC.b=null;rxCalDraw()},true);
  pad.addEventListener('pointermove',e=>{if(!drag||!RXC.on)return;RXC.b=stageXY(e);rxCalDraw()});
  const up=async e=>{if(!drag)return;drag=false;if(pad.dataset.m!=='cal'||!RXC.on)return;const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;const a=RXC.a,b=RXC.b;
    if(!a||!b||Math.hypot((b.x-a.x)*W,(b.y-a.y)*H)<12){RXC.a=RXC.b=null;rxCalDraw();return toast('Arrastrá una línea más larga')}
    const len=Math.hypot((b.x-a.x)*W,(b.y-a.y)*H);const v=await cmbForm('📐 Calibrar la grilla','<p style="margin:0 0 6px">¿Cuántas casillas hay en la línea roja que marcaste?</p><label>Casillas<input name="n" type="number" min="1" max="100" step="1" value="5" required></label>','Medir');
    RXC.on=false;pad.hidden=true;pad.dataset.m='';RXC.a=RXC.b=null;rxCalDraw();if(!v)return;const n=Math.max(1,Math.round(+v.n||1));const cell=len/n;const g=rxCalSet(Math.round(W/cell));const id=MAP.view||'main';
    MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{grid:g,gtry:1,gauto:0});if(MESA.db)MESA.db.doc('mapameta/'+id).set({grid:g,gtry:1,gauto:0},{merge:true}).catch(()=>{});RXG.sig='';visApply();toast('▦ Listo: '+g.w+' × '+g.h+' casillas ('+g.w*5+' × '+g.h*5+' pies)')};
  pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&RXC.on){RXC.on=false;pad.hidden=true;pad.dataset.m='';RXC.a=RXC.b=null;rxCalDraw()}})})();
