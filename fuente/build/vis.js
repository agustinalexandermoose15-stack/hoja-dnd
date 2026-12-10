/* ======= 👁️ Visión: paredes, niebla y rango de cada personaje ======= */
const VIS={hid:new Set(),hidK:'',edit:false,editId:'',tool:'w',undo:[],op:null,saveT:0,walls:null};
const visMeta=()=>MAP.metas[MAP.view||'main']||{};
function visAspect(){const im=$('mapImg');return im&&im.naturalWidth&&im.naturalHeight?im.naturalWidth/im.naturalHeight:1}
function visWalls(){return VIS.edit&&VIS.walls?VIS.walls:(Array.isArray(visMeta().walls)?visMeta().walls:[])}
function visCell(){const m=visMeta(),A=visAspect();const gw=m.grid&&+m.grid.w;return A/(gw>0?gw:30)}
function visBlocks(w){return w[4]==='w'||w[4]==='r'||w[4]==='a'||(w[4]==='d'&&!w[5])}
function visRaySeg(ox,oy,dx,dy,s){const sx=s[2]-s[0],sy=s[3]-s[1];const den=dx*sy-dy*sx;if(Math.abs(den)<1e-12)return null;
  const t=((s[0]-ox)*sy-(s[1]-oy)*sx)/den,u=((s[0]-ox)*dy-(s[1]-oy)*dx)/den;return t>=0&&u>=-1e-9&&u<=1+1e-9?t:null}
function visSegs(){const A=visAspect();const out=visWalls().filter(visBlocks).map(w=>[w[0]*A,w[1],w[2]*A,w[3]]);out.push([0,0,A,0],[A,0,A,1],[A,1,0,1],[0,1,0,0]);return out}
function visPoly(ox,oy,segs){const ang=[];segs.forEach(s=>{for(const p of[[s[0],s[1]],[s[2],s[3]]]){const a=Math.atan2(p[1]-oy,p[0]-ox);ang.push(a-1e-4,a,a+1e-4)}});
  const pts=[];ang.forEach(a=>{const dx=Math.cos(a),dy=Math.sin(a);let best=Infinity;for(const s of segs){const t=visRaySeg(ox,oy,dx,dy,s);if(t!==null&&t<best)best=t}if(best<Infinity)pts.push([a,ox+dx*best,oy+dy*best])});
  pts.sort((p,q)=>p[0]-q[0]);return pts}
function visSees(src,px,py,segs){const dx=px-src.x,dy=py-src.y,L=Math.hypot(dx,dy);if(src.r&&L>src.r)return false;if(L<1e-9)return true;
  for(const s of segs){const t=visRaySeg(src.x,src.y,dx/L,dy/L,s);if(t!==null&&t<L-1e-6)return false}return true}
/* de quién es la vista: tus personajes en este mapa; si no tenés, la del grupo */
function visSources(){const m=visMeta();const fog=visFogOf(m);if(!fog)return null;const A=visAspect(),cell=visCell();const view=MAP.view||'main';
  const all=[];mapChars().forEach(e=>{const p=posOf(e.key,e.char.id);if(!p||mOf(p)!==view)return;let v=p.v!=null?+p.v:60;try{if(fog===2)v=xVisRange(e.char,p)}catch(x){}all.push({x:p.x*A,y:p.y,r:fog===2?Math.max(.0001,v/5*cell):0,mine:e.mine})});
  const mine=all.filter(s=>s.mine);let out=mapBoss()?all:(mine.length?mine:all);
  /* de noche, las luces (antorchas, faroles, fogatas) iluminan alrededor si las ves */
  if(fog===2){let L=[];try{L=xLights()}catch(x){}if(L.length){const segs=visSegs();L.forEach(l=>{const s={x:l.x*A,y:l.y,r:Math.max(.0001,l.ft*2/5*cell),light:1};if(mapBoss()||out.some(o=>!o.light&&visSees({x:o.x,y:o.y,r:0},s.x,s.y,segs)))out.push(s)});out=out.slice()}}
  return out}
function visSetHid(h){const k=h.sort().join(',');if(VIS.hidK===k)return;VIS.hidK=k;VIS.hid=new Set(h);try{renderSide()}catch(e){}}
function visApply(){const cv=$('mapFog');if(!cv)return;const st=$('mapStage');const toks=$('mapTokens').querySelectorAll('.tok.f');
  const srcs=MAP.open&&MAP.bg&&MAP.bgOf===MAP.view?visSources():null;const boss=mapBoss();
  if(!srcs||!srcs.length){cv.hidden=true;toks.forEach(el=>el.classList.remove('fogHid'));visSetHid([]);visDrawWalls();return}
  const segs=visSegs();const polys=srcs.map(s=>({s,p:visPoly(s.x,s.y,segs)}));
  const W=st.clientWidth,H=st.clientHeight;if(!W||!H){cv.hidden=true;return}const dpr=Math.min(2,window.devicePixelRatio||1),k=Math.min(dpr,2200/Math.max(W,H));
  cv.hidden=false;if(cv.width!==Math.round(W*k)||cv.height!==Math.round(H*k)){cv.width=Math.round(W*k);cv.height=Math.round(H*k)}
  const cx=cv.getContext&&cv.getContext('2d');if(cx){const A=visAspect();const sx=cv.width/A,sy=cv.height;cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='source-over';cx.clearRect(0,0,cv.width,cv.height);
    cx.fillStyle=boss?'rgba(10,10,18,.45)':'rgba(6,6,10,.96)';cx.fillRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='destination-out';
    polys.forEach(({s,p})=>{if(p.length<3)return;cx.save();cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q[1]*sx,q[2]*sy):cx.moveTo(q[1]*sx,q[2]*sy));cx.closePath();
      if(s.r){cx.clip();const R=s.r*sx;const g=cx.createRadialGradient(s.x*sx,s.y*sy,0,s.x*sx,s.y*sy,R);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.8,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.beginPath();cx.arc(s.x*sx,s.y*sy,R,0,7);cx.fill()}
      else{cx.fillStyle='#000';cx.fill()}cx.restore()});cx.globalCompositeOperation='source-over'}
  const A=visAspect();const hid=[];toks.forEach(el=>{const t=el._t;if(!t||boss){el.classList.remove('fogHid');return}const ok=srcs.some(s=>visSees(s,t.p.x*A,t.p.y,segs));el.classList.toggle('fogHid',!ok);if(!ok)hid.push(t.id)});visSetHid(hid);
  visDrawWalls()}
/* --- editor de paredes sobre la imagen (master) --- */
function visDrawWalls(){const cv=$('mapWallCv');if(!cv)return;if(!VIS.edit){cv.hidden=true;return}const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;
  const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));cv.hidden=false;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  const cx=cv.getContext&&cv.getContext('2d');if(!cx)return;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  const line=(w,col,lw,dash)=>{cx.setLineDash(dash||[]);cx.strokeStyle=col;cx.lineWidth=lw;cx.lineCap='round';cx.beginPath();cx.moveTo(w[0]*W,w[1]*H);cx.lineTo(w[2]*W,w[3]*H);cx.stroke()};
  const m=visMeta();if(m.src&&m.grid&&+m.grid.w){const n=+m.grid.w,nh=+m.grid.h||Math.round(n*H/W);cx.strokeStyle='rgba(255,255,255,.08)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<=n;i++){cx.moveTo(i*W/n,0);cx.lineTo(i*W/n,H)}for(let j=0;j<=nh;j++){cx.moveTo(0,j*H/nh);cx.lineTo(W,j*H/nh)}cx.stroke()}
  visWalls().forEach(w=>{line(w,'rgba(0,0,0,.8)',7);if(w[4]==='d')line(w,'#e0913a',4,w[5]?[6,5]:null);else if(w[4]==='v')line(w,'#7fd3f5',4);else if(w[4]==='r')line(w,'#c08a5a',4);else if(w[4]==='a')line(w,'#4fbf5a',4);else line(w,'#f5c542',4)});
  const op=VIS.op;if(op&&op.t==='seg'){line([op.a[0],op.a[1],op.b[0],op.b[1]],'#fff',3,[8,6])}
  cx.setLineDash([]);cx.fillStyle='#fff';visWalls().forEach(w=>{cx.fillRect(w[0]*W-2,w[1]*H-2,4,4);cx.fillRect(w[2]*W-2,w[3]*H-2,4,4)})}
function visXY(e){const r=$('mapStage').getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height)),W:r.width,H:r.height}}
function visSnap(p){const W=p.W,H=p.H;let best=null,bd=14;visWalls().forEach(w=>{for(const q of[[w[0],w[1]],[w[2],w[3]]]){const d=Math.hypot((q[0]-p.x)*W,(q[1]-p.y)*H);if(d<bd){bd=d;best=q}}});if(best)return best.slice();
  const m=visMeta();if(m.src&&m.grid&&+m.grid.w){const n=+m.grid.w,nh=+m.grid.h||n;const gx=Math.round(p.x*n)/n,gy=Math.round(p.y*nh)/nh;if(Math.hypot((gx-p.x)*W,(gy-p.y)*H)<16)return[gx,gy]}
  return[+p.x.toFixed(4),+p.y.toFixed(4)]}
function visNear(p){let best=-1,bd=16;visWalls().forEach((w,i)=>{const x1=w[0]*p.W,y1=w[1]*p.H,x2=w[2]*p.W,y2=w[3]*p.H,px=p.x*p.W,py=p.y*p.H;const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1;const t=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/L));const d=Math.hypot(px-x1-t*dx,py-y1-t*dy);if(d<bd){bd=d;best=i}});return best}
function visPush(){VIS.undo.push(JSON.stringify(VIS.walls));if(VIS.undo.length>60)VIS.undo.shift()}
function visSave(){clearTimeout(VIS.saveT);const id=VIS.editId,walls=VIS.walls.map(w=>w.slice());const m=MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{walls});
  VIS.saveT=setTimeout(()=>{if(MESA.db)MESA.db.doc('mapameta/'+id).set({walls},{merge:true}).catch(()=>toast('No se pudieron guardar las paredes'))},500);visApply()}
function visBind(){const cv=$('mapWallCv');
  cv.addEventListener('pointerdown',e=>{if(!VIS.edit)return;e.preventDefault();e.stopPropagation();try{cv.setPointerCapture(e.pointerId)}catch(x){}const p=visXY(e);
    if(VIS.tool==='x'){const i=visNear(p);if(i>=0){visPush();VIS.walls.splice(i,1);visSave()}VIS.op={t:'erase'};return}
    if(VIS.tool==='o'){const i=visNear(p);const w=VIS.walls[i];if(w&&w[4]==='d'){visPush();w[5]=w[5]?0:1;visSave();toast(w[5]?'🔓 Puerta abierta':'🔒 Puerta cerrada')}else toast('Tocá una puerta');return}
    const a=visSnap(p);VIS.op={t:'seg',a,b:a};visDrawWalls()});
  cv.addEventListener('pointermove',e=>{const op=VIS.op;if(!op)return;const p=visXY(e);
    if(op.t==='erase'){const i=visNear(p);if(i>=0){visPush();VIS.walls.splice(i,1);visSave()}return}op.b=visSnap(p);visDrawWalls()});
  const up=e=>{const op=VIS.op;VIS.op=null;if(!op||op.t!=='seg'){visDrawWalls();return}const p=visXY(e);const L=Math.hypot((op.b[0]-op.a[0])*p.W,(op.b[1]-op.a[1])*p.H);
    if(L>=8){visPush();VIS.walls.push([op.a[0],op.a[1],op.b[0],op.b[1],VIS.tool]);visSave()}else visDrawWalls()};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
function visBar(){const b=$('wallBar');if(!VIS.edit){b.hidden=true;return}b.hidden=false;const m=visMeta();
  const T=[['w','🧱 Pared'],['r','⛰️ Roca'],['a','🌳 Árboles'],['d','🚪 Puerta'],['v','🪟 Ventana'],['o','🔓 Abrir/cerrar'],['x','🧽 Borrar']];
  b.innerHTML=T.map(t=>`<button data-vt="${t[0]}" class="${VIS.tool===t[0]?'on':''}">${t[1]}</button>`).join('')+`<button data-vu="1">↩️</button><button data-vauto="1">🪄 Detectar de la imagen</button>
  <label>📏 Casillas a lo ancho <input id="visGrid" type="number" min="5" max="200" value="${m.grid&&+m.grid.w||''}" placeholder="30"></label>
  <label>🌫️ <select id="visFog"><option value="0">Sin niebla</option><option value="1">Niebla: solo paredes (de día)</option><option value="2">Niebla y oscuridad (rango de visión)</option></select></label>
  <button data-vok="1" class="ok">✅ Listo</button><span class="vh">Arrastrá para dibujar sobre las paredes de la imagen. Las ventanas dejan ver; las puertas cerradas no.</span>`;
  $('visFog').value=String(visFogOf(m));
  b.querySelectorAll('[data-vt]').forEach(x=>x.onclick=()=>{VIS.tool=x.dataset.vt;visBar()});
  b.querySelector('[data-vu]').onclick=()=>{if(!VIS.undo.length)return toast('Nada para deshacer');VIS.walls=JSON.parse(VIS.undo.pop());visSave()};
  b.querySelector('[data-vok]').onclick=()=>visEdit(false);{const va=b.querySelector('[data-vauto]');if(va)va.onclick=()=>{try{rfDetect()}catch(e){toast('No pude analizar la imagen')}}}
  $('visGrid').onchange=()=>{const n=Math.max(5,Math.min(200,Math.round(+$('visGrid').value||0)));if(!n)return;const A=visAspect();const g={w:n,h:Math.max(1,Math.round(n/A))};const id=VIS.editId;
    MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{grid:g});if(MESA.db)MESA.db.doc('mapameta/'+id).set({grid:g},{merge:true}).catch(()=>{});visApply();toast('📏 Escala: '+n+' casillas de 5 pies a lo ancho')};
  $('visFog').onchange=()=>{const f=+$('visFog').value;const id=VIS.editId;MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{fog:f});if(MESA.db)MESA.db.doc('mapameta/'+id).set({fog:f},{merge:true}).catch(()=>{});visApply();
    toast(['☀️ Sin niebla: todos ven todo','🌫️ Los jugadores no ven a través de las paredes','🌙 Oscuridad: cada uno ve solo hasta su rango'][f])}}
function visEdit(on){if(on&&!mapBoss())return;if(on&&!(MAP.bg&&MAP.bgOf===MAP.view))return toast('Primero poné una imagen en este mapa');
  VIS.edit=!!on;VIS.editId=MAP.view||'main';VIS.walls=null;if(on)VIS.walls=(Array.isArray(visMeta().walls)?visMeta().walls:[]).map(w=>w.slice());VIS.undo=[];VIS.op=null;
  $('mapStage').classList.toggle('wallEdit',VIS.edit);if(on)try{closeMini()}catch(e){}visBar();visApply();if(on)toast('🧱 Dibujá las paredes. Cuando termines tocá ✅ Listo')}
$('mapWalls').onclick=()=>visEdit(!VIS.edit);
$('mapImg').addEventListener('load',()=>{try{visApply()}catch(e){}});addEventListener('resize',()=>{if(MAP.open)try{visApply()}catch(e){}});
visBind();
setInterval(()=>{if(VIS.edit&&(VIS.editId!==(MAP.view||'main')||!MAP.open||!mapBoss()))visEdit(false)},1000);
