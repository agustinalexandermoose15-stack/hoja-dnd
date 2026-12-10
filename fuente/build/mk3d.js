/* --- vista 3D (relieve): paredes con altura, sombras, volumen --- */
const MK_HV=26,MK_T=11;
function mkPat(key,w,h,fn){MK.pats=MK.pats||{};if(MK.pats[key])return MK.pats[key];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext&&c.getContext('2d');if(!x)return null;fn(x,w,h);MK.pats[key]=c;return c}
function mkBrick(){return mkPat('brick',40,20,(x,w,h)=>{x.fillStyle='#6f665b';x.fillRect(0,0,w,h);const R=mkRng(11);
  for(let r=0;r<2;r++){const off=r%2?-10:0;for(let k=-1;k<3;k++){const bx=off+k*20,by=r*10;const l=Math.round(92+R()*28);x.fillStyle=`rgb(${l+8},${l},${l-12})`;x.fillRect(bx+1,by+1,18,8);x.fillStyle='rgba(255,255,255,.10)';x.fillRect(bx+1,by+1,18,1.5);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(bx+1,by+7.5,18,1.5)}}})}
function mkStoneTop(){return mkPat('stop',40,40,(x,w,h)=>{x.fillStyle='#a39a8c';x.fillRect(0,0,w,h);const R=mkRng(5);for(let i=0;i<40;i++){x.fillStyle=R()<.5?'rgba(0,0,0,.08)':'rgba(255,255,255,.08)';x.fillRect(R()*w,R()*h,2+R()*3,2+R()*3)}})}
function mkWood(){return mkPat('wood',24,24,(x,w,h)=>{x.fillStyle='#8a5328';x.fillRect(0,0,w,h);x.strokeStyle='rgba(50,22,5,.55)';x.lineWidth=1;for(let i=0;i<w;i+=6){x.beginPath();x.moveTo(i+.5,0);x.lineTo(i+.5,h);x.stroke()}
  x.strokeStyle='rgba(255,210,150,.12)';for(let i=3;i<w;i+=6){x.beginPath();x.moveTo(i+.5,0);x.lineTo(i+.5,h);x.stroke()}})}
function mkFill(cx,img,fallback){const p=img&&cx.createPattern?cx.createPattern(img,'repeat'):null;return p||fallback}
// footprint of a wall segment as a polygon (rectangle with square caps)
function mkFoot(w,t){const C=MK_C;const x1=w[0]*C,y1=w[1]*C,x2=w[2]*C,y2=w[3]*C;let dx=x2-x1,dy=y2-y1;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const h=t/2;const nx=-dy*h,ny=dx*h,ex=dx*h,ey=dy*h;
  return[[x1-ex+nx,y1-ey+ny],[x2+ex+nx,y2+ey+ny],[x2+ex-nx,y2+ey-ny],[x1-ex-nx,y1-ey-ny]]}
function mkPoly(cx,P,dy){cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]-(dy||0)):cx.moveTo(p[0],p[1]-(dy||0)));cx.closePath()}
// a prism: footprint P raised from z0 to z1 (pixels up); front faces (facing +y) are drawn, then the top
function mkPrism(cx,P,z0,z1,front,top,line){const n=P.length;
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];const ex=b[0]-a[0],ey=b[1]-a[1];const nx=ey,ny=-ex;// outward normal for clockwise polygon on screen
    if(ny<=0.01)continue;
    cx.beginPath();cx.moveTo(a[0],a[1]-z0);cx.lineTo(b[0],b[1]-z0);cx.lineTo(b[0],b[1]-z1);cx.lineTo(a[0],a[1]-z1);cx.closePath();
    cx.fillStyle=front;cx.fill();const shade=Math.max(0,Math.min(.35,(1-ny/Math.hypot(nx,ny))*.35));if(shade>.01){cx.fillStyle=`rgba(0,0,0,${shade.toFixed(3)})`;cx.fill()}
    if(line){cx.strokeStyle=line;cx.lineWidth=1;cx.stroke()}}
  mkPoly(cx,P,z1);cx.fillStyle=top;cx.fill();if(line){cx.strokeStyle=line;cx.lineWidth=1.2;cx.stroke()}}
function mkCW(P){let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=(b[0]-a[0])*(b[1]+a[1])}return s<0?P:P.slice().reverse()}
function mkWall3(cx,w){const t=w[4];const C=MK_C;
  if(t==='d'){const L=Math.hypot(w[2]-w[0],w[3]-w[1])||1,ux=(w[2]-w[0])/L,uy=(w[3]-w[1])/L,pt=.16;
    const post=(px,py)=>mkPrism(cx,mkCW(mkFoot([px-ux*pt/2,py-uy*pt/2,px+ux*pt/2,py+uy*pt/2],MK_T+3)),0,MK_HV+2,mkFill(cx,mkBrick(),'#6f665b'),mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.75)');
    const panel=[w[0]+ux*pt/2,w[1]+uy*pt/2,w[2]-ux*pt/2,w[3]-uy*pt/2];
    mkPrism(cx,mkCW(mkFoot(panel,5)),0,MK_HV*.92,mkFill(cx,mkWood(),'#8a5328'),'#6b3d1c','rgba(30,14,4,.85)');
    const mx=(w[0]+w[2])/2*C,my=(w[1]+w[3])/2*C;cx.fillStyle='#e0b44a';cx.beginPath();cx.arc(mx+(Math.abs(uy)>.5?0:4),my-MK_HV*.45,2.2,0,7);cx.fill();
    post(w[0],w[1]);post(w[2],w[3]);return}
  if(t==='v'){const P=mkCW(mkFoot(w,MK_T));mkPrism(cx,P,0,MK_HV*.42,mkFill(cx,mkBrick(),'#6f665b'),mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.7)');
    cx.save();cx.beginPath();const a=[w[0]*C,w[1]*C],b=[w[2]*C,w[3]*C];cx.moveTo(a[0],a[1]-MK_HV*.42);cx.lineTo(b[0],b[1]-MK_HV*.42);cx.lineTo(b[0],b[1]-MK_HV);cx.lineTo(a[0],a[1]-MK_HV);cx.closePath();
    const gr=cx.createLinearGradient(0,Math.min(a[1],b[1])-MK_HV,0,Math.max(a[1],b[1]));gr.addColorStop(0,'rgba(200,235,255,.55)');gr.addColorStop(1,'rgba(120,190,230,.35)');cx.fillStyle=gr;cx.fill();cx.strokeStyle='rgba(225,245,255,.9)';cx.lineWidth=1.5;cx.stroke();cx.restore();
    mkPrism(cx,mkCW(mkFoot(w,MK_T)),MK_HV-3,MK_HV,'#5d554b',mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.7)');return}
  mkPrism(cx,mkCW(mkFoot(w,MK_T)),0,MK_HV,mkFill(cx,mkBrick(),'#6f665b'),mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.75)')}
function mkObj3(cx,o){const C=MK_C;const D=mkObj(o.k);const s=+o.s||D[3]||1;const W=s*C;
  if(D[2]){cx.save();cx.translate(o.x*C,o.y*C);cx.font=mkEmojiFont(W*.95);cx.textAlign='center';cx.textBaseline='alphabetic';
    if(o.r){cx.rotate((+o.r)*Math.PI/180)}cx.shadowColor='rgba(0,0,0,.35)';cx.shadowBlur=3;cx.shadowOffsetY=1.5;cx.fillText(D[2],0,W*.36);cx.restore();return}
  const line='rgba(25,12,2,.85)';cx.save();cx.translate(o.x*C,o.y*C);
  const rot=(+o.r||0)*Math.PI/180,cs=Math.cos(rot),sn=Math.sin(rot);const R=pts=>mkCW(pts.map(([a,b])=>[a*cs-b*sn,a*sn+b*cs]));const rect=(w,h)=>R([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]);
  if(o.k==='mesa'){const w=W*.92,h=W*.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>mkPrism(cx,R([[a*w*.4-2,b*h*.36-2],[a*w*.4+2,b*h*.36-2],[a*w*.4+2,b*h*.36+2],[a*w*.4-2,b*h*.36+2]]),0,12,'#4a2c12','#4a2c12'));mkPrism(cx,rect(w,h),12,16,'#5e3818','#9a6633',line);
    cx.strokeStyle='rgba(255,220,170,.22)';mkPoly(cx,rect(w-8,h-8),16);cx.stroke()}
  else if(o.k==='mesar'){const r=W*.4;cx.fillStyle='#4a2c12';cx.fillRect(-3,-14,6,14);cx.fillStyle='#5e3818';cx.beginPath();cx.arc(0,-12,r,0,7);cx.fill();cx.fillRect(-r,-16,2*r,4);
    cx.fillStyle='#9a6633';cx.beginPath();cx.arc(0,-16,r,0,7);cx.fill();cx.strokeStyle=line;cx.lineWidth=1.2;cx.stroke();cx.strokeStyle='rgba(255,220,170,.22)';cx.beginPath();cx.arc(0,-16,r*.78,0,7);cx.stroke()}
  else if(o.k==='cofre'){const w=W*.8,h=W*.5;mkPrism(cx,rect(w,h),0,14,'#5a3317','#7a4720',line);mkPrism(cx,rect(w,h),14,18,'#6b3f1d','#8a5428',line);
    cx.fillStyle='#d4a63a';cx.fillRect(-3,-18-h/2,6,h);cx.fillRect(-w/2,-18-2,w,4);cx.fillRect(-3,h/2-14,6,10)}
  else if(o.k==='columna'){const r=W*.36,H=MK_HV+10;cx.fillStyle='#5e5a53';cx.beginPath();cx.ellipse(0,0,r+3,(r+3)*.9,0,0,7);cx.fill();
    const g=cx.createLinearGradient(-r,0,r,0);g.addColorStop(0,'#d7d2c8');g.addColorStop(.45,'#b3aea4');g.addColorStop(1,'#6e6a63');cx.fillStyle=g;cx.beginPath();cx.moveTo(-r,0);cx.lineTo(-r,-H);cx.lineTo(r,-H);cx.lineTo(r,0);cx.ellipse(0,0,r,r*.9,0,0,Math.PI);cx.closePath();cx.fill();cx.strokeStyle=line;cx.lineWidth=1;cx.stroke();
    cx.strokeStyle='rgba(0,0,0,.12)';for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(i*r*.35,-H);cx.lineTo(i*r*.35,0);cx.stroke()}
    cx.fillStyle='#cfcac0';cx.beginPath();cx.ellipse(0,-H,r+2,(r+2)*.9,0,0,7);cx.fill();cx.strokeStyle=line;cx.stroke()}
  cx.restore()}
function mkShadowCv(W,H){let c=MK.shCv;if(!c){c=MK.shCv=document.createElement('canvas')}if(c.width!==W||c.height!==H){c.width=W;c.height=H}return c}
function mkPaint3(cx,d,grid,fast){const C=MK_C,W=d.w*C,H=d.h*C;
  if(MK.floorCv&&d===MK.d)cx.drawImage(MK.floorCv,0,0);
  if(grid){cx.strokeStyle=`rgba(0,0,0,${grid})`;cx.lineWidth=1;cx.beginPath();for(let i=0;i<=d.w;i++){cx.moveTo(i*C,0);cx.lineTo(i*C,H)}for(let j=0;j<=d.h;j++){cx.moveTo(0,j*C);cx.lineTo(W,j*C)}cx.stroke()}
  d.objs.forEach(o=>{if(MK_FLAT.has(o.k))mkDrawObj(cx,o)});
  // sombras: proyectadas (luz arriba a la izquierda) + oclusión al pie de las paredes
  const sc=mkShadowCv(W,H),s=sc.getContext&&sc.getContext('2d');
  if(s){const sk=cx.getTransform?Math.abs(cx.getTransform().a)||1:1;const pass=(fn,alpha,blur)=>{s.setTransform(1,0,0,1,0,0);s.clearRect(0,0,W,H);s.fillStyle='#000';s.strokeStyle='#000';s.lineJoin='round';s.lineCap='round';fn();cx.save();cx.globalAlpha=alpha;if(!fast&&blur)try{cx.filter=`blur(${(blur*sk).toFixed(1)}px)`}catch(e){}cx.drawImage(sc,0,0);cx.restore()};
    pass(()=>{d.walls.forEach(w=>{const hh=(w[4]==='v'?MK_HV*.42:MK_HV)*.9;const dx=hh*.6,dy=hh*.5;const a=[w[0]*C,w[1]*C],b=[w[2]*C,w[3]*C];s.lineWidth=MK_T;s.beginPath();s.moveTo(a[0],a[1]);s.lineTo(b[0],b[1]);s.lineTo(b[0]+dx,b[1]+dy);s.lineTo(a[0]+dx,a[1]+dy);s.closePath();s.fill();s.stroke()});
      d.objs.forEach(o=>{if(MK_FLAT.has(o.k))return;const D=mkObj(o.k),z=(+o.s||D[3]||1)*C;s.beginPath();s.ellipse(o.x*C+z*.14,o.y*C+z*.26,z*.4,z*.2,0,0,7);s.fill()})},.3,5);
    pass(()=>{s.lineWidth=MK_T+10;d.walls.forEach(w=>{s.beginPath();s.moveTo(w[0]*C,w[1]*C);s.lineTo(w[2]*C,w[3]*C);s.stroke()})},.28,6)}
  // paredes y objetos ordenados por profundidad (lo de más abajo tapa lo de arriba)
  const L=[];d.walls.forEach(w=>L.push([Math.max(w[1],w[3])+(w[1]===w[3]?0:-.001),0,w]));d.objs.forEach(o=>{if(!MK_FLAT.has(o.k))L.push([o.y+.2,1,o])});
  L.sort((a,b)=>a[0]-b[0]);L.forEach(([,k,v])=>k?mkObj3(cx,v):mkWall3(cx,v));
  // luz: viñeta suave
  if(!fast){const g=cx.createRadialGradient(W*.42,H*.38,Math.min(W,H)*.2,W/2,H/2,Math.hypot(W,H)*.62);g.addColorStop(0,'rgba(255,240,200,.05)');g.addColorStop(1,'rgba(0,0,0,.30)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}}
