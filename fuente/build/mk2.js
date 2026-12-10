/* ======= 🧭 Creador de mapas, herramientas libres: terreno a mano, caminos y ríos, lagos, paredes libres, cuevas, sembrar y luces ======= */
const MK2={terM:'g',terR:1,terS:.5,pk:'tierra',pw:1,caveM:'c',caveW:true,scat:'bosque',scR:2,ltC:'#ffb054',ltR:5,fw:null,hov:null};
const mk2rd=v=>Math.round(v*100)/100;
const MK2_PK={tierra:['🟫','Camino de tierra',1.1,'t'],sendero:['👣','Sendero',.55,'t'],piedra:['🧱','Empedrado',1.2,'p'],arena:['🏖️','Camino de arena',1,'r'],
  rio:['🌊','Río',1.6,'a'],arroyo:['💧','Arroyo',.7,'a'],lava:['🌋','Río de lava',1.2,'l']};
const MK2_SC=[['bosque','🌲','Bosque',['pino','pino','arbol','arbusto']],['arboles','🌳','Árboles',['arbol','arbol','arbusto']],['palmas','🌴','Palmeras',['palmera','palmera','arbusto']],
  ['rocas','🪨','Rocas',['roca','piedras','roca']],['plantas','🌿','Plantas',['arbusto','flores','hongos','arbusto']],['tumbas','🪦','Cementerio',['tumba','tumba','calavera','huesos']],['uno','🎯','El objeto elegido',null]];
const MK2_LC=[['#ffb054','Cálida'],['#ff7426','Fuego'],['#fff1c4','Día'],['#8fd3ff','Fría'],['#b48cff','Mágica'],['#7dff9a','Verde'],['#ff4d6d','Roja']];
const MK2_T=new Set(['ter','pth','lake','fwall','cave','scat','light']);
/* --- texturas --- */
function mk2Tex(code){MK.mtx=MK.mtx||{};if(MK.mtx[code])return MK.mtx[code];let c=null;
  if(MK_HARD.has(code)||code==='.'){c=mkTileCv(code,1)}else{const D=mkMat(code);if(D){c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext&&c.getContext('2d');if(x){const im=x.createImageData(256,256);im.data.set(D);x.putImageData(im,0,0)}else c=null}}
  MK.mtx[code]=c;return c}
function mk2Pat(cx,code){const t=mk2Tex(code);return t&&cx.createPattern?cx.createPattern(t,'repeat'):null}
function mk2Sk(cx){try{return Math.abs(cx.getTransform().a)||1}catch(e){return 1}}
function mk2Blur(cx,px){try{cx.filter=px>.4?`blur(${px.toFixed(1)}px)`:'none'}catch(e){}}
/* curva suave que pasa cerca de los puntos (en casillas) */
function mk2Path(cx,P,closed){const C=MK_C,n=P.length/2;cx.beginPath();if(n<1)return;if(n<3){cx.moveTo(P[0]*C,P[1]*C);for(let i=1;i<n;i++)cx.lineTo(P[i*2]*C,P[i*2+1]*C);if(n===1)cx.lineTo(P[0]*C+.01,P[1]*C);if(closed)cx.closePath();return}
  const pt=i=>{i=closed?(i+n)%n:Math.max(0,Math.min(n-1,i));return[P[i*2]*C,P[i*2+1]*C]};
  if(closed){const a=pt(0),b=pt(1);cx.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);for(let i=1;i<=n;i++){const p=pt(i),q=pt(i+1);cx.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}cx.closePath();return}
  const a=pt(0);cx.moveTo(a[0],a[1]);for(let i=1;i<n-1;i++){const p=pt(i),q=pt(i+1);cx.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}const z=pt(n-1);cx.lineTo(z[0],z[1])}
function mk2Simp(P,tol){const n=P.length/2;if(n<3)return P.slice();const keep=new Uint8Array(n);keep[0]=keep[n-1]=1;const st=[[0,n-1]];
  while(st.length){const[a,b]=st.pop();let md=0,mi=-1;const ax=P[a*2],ay=P[a*2+1],bx=P[b*2],by=P[b*2+1];const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1e-9;
    const same=Math.hypot(dx,dy)<1e-6;for(let i=a+1;i<b;i++){const d=same?Math.hypot(P[i*2]-ax,P[i*2+1]-ay):Math.abs(dy*P[i*2]-dx*P[i*2+1]+bx*ay-by*ax)/L;if(d>md){md=d;mi=i}}if(md>tol&&mi>0){keep[mi]=1;st.push([a,mi],[mi,b])}}
  const o=[];for(let i=0;i<n;i++)if(keep[i])o.push(mk2rd(P[i*2]),mk2rd(P[i*2+1]));return o}
/* --- capa de terreno pintado a mano --- */
function mk2TerCv(d){const T=d.ter||[];if(!T.length)return null;const key=d.id+'|'+d.w+'x'+d.h+'|'+JSON.stringify(T);if(MK.terKey===key&&MK.terCv)return MK.terCv;
  const C=MK_C,W=d.w*C,H=d.h*C;const c=MK.terCv||(MK.terCv=document.createElement('canvas'));c.width=W;c.height=H;const x=c.getContext&&c.getContext('2d');if(!x)return null;
  const m=MK.terMk||(MK.terMk=document.createElement('canvas'));if(m.width!==W||m.height!==H){m.width=W;m.height=H}const mx=m.getContext('2d');
  T.forEach(s=>{if(!Array.isArray(s))return;const mat=s[0],r=+s[1]||0,soft=+s[2]||0,P=s.slice(3);if(P.length<2)return;
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<P.length;i+=2){x0=Math.min(x0,P[i]);x1=Math.max(x1,P[i]);y0=Math.min(y0,P[i+1]);y1=Math.max(y1,P[i+1])}
    const bl=r>0?r*C*soft*.55:5;const pad=(r||.6)*C+bl*2+4;const bx=Math.max(0,Math.floor(x0*C-pad)),by=Math.max(0,Math.floor(y0*C-pad)),bw=Math.min(W,Math.ceil(x1*C+pad))-bx,bh=Math.min(H,Math.ceil(y1*C+pad))-by;if(bw<=0||bh<=0)return;
    mx.setTransform(1,0,0,1,0,0);mx.globalCompositeOperation='source-over';mx.clearRect(bx,by,bw,bh);mx.save();mx.beginPath();mx.rect(bx,by,bw,bh);mx.clip();mk2Blur(mx,bl);mx.fillStyle=mx.strokeStyle='#fff';
    if(r>0){mx.lineWidth=2*r*C*(1-soft*.3);mx.lineCap=mx.lineJoin='round';mx.beginPath();mx.moveTo(P[0]*C,P[1]*C);for(let i=2;i<P.length;i+=2)mx.lineTo(P[i]*C,P[i+1]*C);if(P.length===2)mx.lineTo(P[0]*C+.01,P[1]*C);mx.stroke()}
    else{mk2Path(mx,P,true);mx.fill()}
    mk2Blur(mx,0);mx.restore();
    if(!mat){x.globalCompositeOperation='destination-out';x.drawImage(m,bx,by,bw,bh,bx,by,bw,bh);x.globalCompositeOperation='source-over';return}
    mx.globalCompositeOperation='source-in';mx.fillStyle=mk2Pat(mx,mat)||((MK_TILES.find(t=>t[0]===mat)||[0,0,'#777'])[2]);mx.fillRect(bx,by,bw,bh);mx.globalCompositeOperation='source-over';
    x.drawImage(m,bx,by,bw,bh,bx,by,bw,bh)});
  MK.terKey=key;return c}
/* --- lagos --- */
function mk2Lake(cx,P,sk){const C=MK_C;cx.save();cx.lineJoin=cx.lineCap='round';
  mk2Path(cx,P,true);cx.strokeStyle='rgba(58,44,28,.55)';cx.lineWidth=C*.55;mk2Blur(cx,4*sk);cx.stroke();mk2Blur(cx,0);
  mk2Path(cx,P,true);cx.fillStyle=mk2Pat(cx,'a')||'#2f6fa8';cx.fill();
  cx.save();mk2Path(cx,P,true);cx.clip();cx.fillStyle='rgba(4,22,48,.3)';cx.fill();mk2Path(cx,P,true);cx.strokeStyle='rgba(150,215,225,.42)';cx.lineWidth=C*1.3;mk2Blur(cx,7*sk);cx.stroke();mk2Blur(cx,0);cx.restore();
  mk2Path(cx,P,true);cx.strokeStyle='rgba(235,250,255,.65)';cx.lineWidth=2;cx.stroke();cx.restore()}
/* --- caminos y ríos --- */
function mk2DrawPath(cx,s,sk){const K=MK2_PK[s[0]]||MK2_PK.tierra;const C=MK_C,P=s.slice(2),w=K[2]*(+s[1]||1)*C;if(P.length<4)return;cx.save();cx.lineJoin=cx.lineCap='round';const st=(col,lw,bl)=>{mk2Path(cx,P,false);cx.strokeStyle=col;cx.lineWidth=lw;mk2Blur(cx,(bl||0)*sk);cx.stroke();mk2Blur(cx,0)};
  if(K[3]==='a'){st('rgba(70,52,30,.6)',w+C*.45,4);st('rgba(225,242,245,.7)',w+3);st(mk2Pat(cx,'a')||'#2f6fa8',w);st('rgba(4,22,48,.22)',w*.55,3);st('rgba(170,225,235,.22)',w*.22,2)}
  else if(K[3]==='l'){cx.save();cx.globalCompositeOperation='lighter';st('rgba(255,110,20,.35)',w+C*.9,10);cx.restore();st('rgba(30,10,5,.85)',w+C*.25,2);st(mk2Pat(cx,'l')||'#c4420e',w);st('rgba(255,210,90,.35)',w*.3,3)}
  else{st('rgba(40,28,14,.42)',w+C*.25,4);st(mk2Pat(cx,K[3])||'#7a5a3a',w);if(K[3]==='t'){st('rgba(0,0,0,.08)',w*.35,3)}}
  cx.restore()}
function mkLayers(cx,d,fast){const sk=mk2Sk(cx);const tc=mk2TerCv(d);if(tc)cx.drawImage(tc,0,0);
  (d.wat||[]).forEach(P=>{if(Array.isArray(P)&&P.length>=6)mk2Lake(cx,P,fast?0:sk)});(d.pth||[]).forEach(s=>{if(Array.isArray(s))mk2DrawPath(cx,s,fast?0:sk)})}
/* --- luces --- */
function mkLights(cx,d,fast){const L=(d.lt||[]).filter(Array.isArray),amb=Math.max(0,Math.min(.9,+d.amb||0));if(!L.length&&!amb)return;const C=MK_C,W=d.w*C,H=d.h*C;
  if(amb>0){const k=.5;const c=MK.ltCv||(MK.ltCv=document.createElement('canvas'));c.width=Math.ceil(W*k);c.height=Math.ceil(H*k);const x=c.getContext&&c.getContext('2d');if(x){x.setTransform(k,0,0,k,0,0);
      x.fillStyle=`rgba(6,8,20,${amb})`;x.fillRect(0,0,W,H);x.globalCompositeOperation='destination-out';L.forEach(l=>{const R=(+l[2]||4)*C;const g=x.createRadialGradient(l[0]*C,l[1]*C,0,l[0]*C,l[1]*C,R);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.45,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(l[0]*C-R,l[1]*C-R,2*R,2*R)});
      cx.drawImage(c,0,0,W,H)}}
  cx.save();cx.globalCompositeOperation='screen';L.forEach(l=>{const R=(+l[2]||4)*C,col=String(l[3]||'#ffb054');const g=cx.createRadialGradient(l[0]*C,l[1]*C,0,l[0]*C,l[1]*C,R);g.addColorStop(0,col+'99');g.addColorStop(.35,col+'40');g.addColorStop(1,col+'00');cx.fillStyle=g;cx.fillRect(l[0]*C-R,l[1]*C-R,2*R,2*R)});cx.restore()}
/* --- paredes de roca (cuevas) --- */
const _mk2DW=mkDrawWall;mkDrawWall=function(cx,w){if(w&&w[5]==='c'){const C=MK_C;const seg=(col,lw)=>{cx.lineCap='round';cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(w[0]*C,w[1]*C);cx.lineTo(w[2]*C,w[3]*C);cx.stroke()};seg('#17130f',14);seg('#57534c',8);seg('rgba(255,255,255,.07)',2);return}return _mk2DW.apply(this,arguments)};
const _mk2W3=mkWall3;mkWall3=function(cx,w){if(w&&w[5]==='c'){const C=MK_C;const R=mkRng(Math.round(w[0]*97+w[1]*311+w[2]*53));const seg=(col,lw,dx,dy)=>{cx.lineCap=cx.lineJoin='round';cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(w[0]*C+(dx||0),w[1]*C+(dy||0));cx.lineTo(w[2]*C+(dx||0),w[3]*C+(dy||0));cx.stroke()};
    seg('rgba(0,0,0,.35)',22,5,6);seg('#1b1612',20);seg('#45413b',15,0,-3);seg('#6a655d',10,-1,-6);seg('rgba(255,240,220,.1)',3,-2,-8);
    const L=Math.hypot(w[2]-w[0],w[3]-w[1]);const n=Math.max(1,Math.round(L*2));for(let i=0;i<n;i++){const t=(i+R())/n;const x=(w[0]+(w[2]-w[0])*t)*C,y=(w[1]+(w[3]-w[1])*t)*C-5;const r=2+R()*3.5;cx.fillStyle=R()<.5?'#7a756c':'#55514a';cx.beginPath();cx.ellipse(x+(R()-.5)*6,y+(R()-.5)*6,r,r*.8,R()*3,0,7);cx.fill()}return}return _mk2W3.apply(this,arguments)};
/* --- objetos sin imán --- */
MK.snap=(()=>{try{return localStorage.getItem('mkSnap')!=='0'}catch(e){return true}})();
const _mk2Snap=mkSnapObj;mkSnapObj=function(p,s){if(MK.snap)return _mk2Snap.apply(this,arguments);const d=MK.d,h=Math.min(s/2,.5);return{x:mk2rd(Math.max(h,Math.min(d.w-h,p.x))),y:mk2rd(Math.max(h,Math.min(d.h-h,p.y)))}};
/* --- cueva: contorno irregular con piso y paredes de roca --- */
function mk2Cave(P0){const d=MK.d;let P=mk2Simp(P0,.3);if(P.length<6)return false;const n0=P.length/2;const Q=[];const R=mkRng(Math.round(P[0]*131+P[1]*977));
  for(let i=0;i<n0;i++){const ax=P[i*2],ay=P[i*2+1],bx=P[((i+1)%n0)*2],by=P[((i+1)%n0)*2+1];const L=Math.hypot(bx-ax,by-ay);const k=Math.max(1,Math.round(L/.7));
    for(let j=0;j<k;j++){const t=j/k;let x=ax+(bx-ax)*t,y=ay+(by-ay)*t;const nx=-(by-ay)/(L||1),ny=(bx-ax)/(L||1);const off=(R()-.5)*.5;x+=nx*off;y+=ny*off;Q.push(mk2rd(Math.max(0,Math.min(d.w,x))),mk2rd(Math.max(0,Math.min(d.h,y))))}}
  d.ter=d.ter||[];d.ter.push([MK2.caveM,0,0].concat(Q));
  if(MK2.caveW){const n=Q.length/2;for(let i=0;i<n;i++){const j=(i+1)%n;d.walls.push([Q[i*2],Q[i*2+1],Q[j*2],Q[j*2+1],'w','c'])}}return true}
/* --- sembrar --- */
function mk2ScatAt(p,op){const d=MK.d;const set=MK2_SC.find(s=>s[0]===MK2.scat)||MK2_SC[0];const keys=set[3]||[MK.obj];const R=Math.random;const rad=MK2.scR;const n=Math.max(1,Math.round(rad*rad*.6));
  for(let k=0;k<n;k++){const a=R()*Math.PI*2,rr=Math.sqrt(R())*rad;const x=p.x+Math.cos(a)*rr,y=p.y+Math.sin(a)*rr;if(x<.3||y<.3||x>d.w-.3||y>d.h-.3)continue;
    const D=mkObj(keys[Math.floor(R()*keys.length)]);const s=mk2rd((+D[3]||1)*(.7+R()*.55));if(d.objs.some(o=>Math.hypot(o.x-x,o.y-y)<Math.max(.55,(s+(+o.s||1))*.32)))continue;
    d.objs.push({k:D[0],x:mk2rd(x),y:mk2rd(y),r:MK_NAT.has(D[0])?Math.round(R()*359):Math.round(R()*8)*45-180,s});op.n++}}
/* --- punteros --- */
const mk2Fp=p=>MK.snap?{x:Math.round(p.x*2)/2,y:Math.round(p.y*2)/2}:{x:mk2rd(p.x),y:mk2rd(p.y)};
const mk2Cl=p=>({x:Math.max(0,Math.min(MK.d.w,p.x)),y:Math.max(0,Math.min(MK.d.h,p.y))});
const _mk2St=mkStart;mkStart=function(sx,sy){const t=MK.tool;if(t!=='fwall')MK2.fw=null;if(!MK2_T.has(t))return _mk2St.apply(this,arguments);const d=MK.d;const p=mk2Cl(mkWorld(sx,sy));
  if(t==='ter'){mkPush();MK.op={t:'ter',s:[MK2.terM,MK2.terR,MK2.terS,mk2rd(p.x),mk2rd(p.y)]};mkDraw();return}
  if(t==='pth'){mkPush();MK.op={t:'pth',P:[mk2rd(p.x),mk2rd(p.y)]};mkDraw();return}
  if(t==='lake'||t==='cave'){MK.op={t:'lasso',k:t,P:[mk2rd(p.x),mk2rd(p.y)]};mkDraw();return}
  if(t==='fwall'){const q=mk2Fp(p);if(!MK2.fw)MK2.fw=[[q.x,q.y]];MK.op={t:'fw',a:q,b:q};mkDraw();return}
  if(t==='scat'){mkPush();MK.op={t:'scat',last:p,n:0};mk2ScatAt(p,MK.op);mkDraw();return}
  if(t==='light'){const L=d.lt=d.lt||[];const i=L.findIndex(l=>Math.hypot(l[0]-p.x,l[1]-p.y)<.6);mkPush();if(i>=0){MK.op={t:'ltm',i,moved:false};return}
    L.push([mk2rd(p.x),mk2rd(p.y),MK2.ltR,MK2.ltC]);MK.op={t:'ltm',i:L.length-1,moved:true};mkChanged();return}};
const _mk2Mv=mkMove;mkMove=function(sx,sy){const op=MK.op;if(!op||!['ter','pth','lasso','fw','scat','ltm'].includes(op.t))return _mk2Mv.apply(this,arguments);const p=mk2Cl(mkWorld(sx,sy));
  const lastOf=A=>[A[A.length-2],A[A.length-1]];
  if(op.t==='ter'){const[lx,ly]=lastOf(op.s);if(Math.hypot(p.x-lx,p.y-ly)>=Math.max(.12,op.s[1]*.3)){op.s.push(mk2rd(p.x),mk2rd(p.y));mkDraw()}return}
  if(op.t==='pth'||op.t==='lasso'){const[lx,ly]=lastOf(op.P);if(Math.hypot(p.x-lx,p.y-ly)>=.2){op.P.push(mk2rd(p.x),mk2rd(p.y));mkDraw()}return}
  if(op.t==='fw'){op.b=mk2Fp(p);mkDraw();return}
  if(op.t==='scat'){if(Math.hypot(p.x-op.last.x,p.y-op.last.y)>=Math.max(.8,MK2.scR*.8)){op.last=p;mk2ScatAt(p,op);mkDraw()}return}
  if(op.t==='ltm'){const l=MK.d.lt[op.i];if(!l)return;l[0]=mk2rd(p.x);l[1]=mk2rd(p.y);op.moved=true;mkDraw()}};
const _mk2En=mkEnd;mkEnd=function(){const op=MK.op;if(!op||!['ter','pth','lasso','fw','scat','ltm'].includes(op.t))return _mk2En.apply(this,arguments);MK.op=null;const d=MK.d;
  if(op.t==='ter'){d.ter=d.ter||[];d.ter.push(op.s);mkChanged();return}
  if(op.t==='pth'){const P=mk2Simp(op.P,.08);if(P.length<4){MK.undo.pop();toast('Arrastrá el dedo para dibujar el camino');mkDraw();return}d.pth=d.pth||[];d.pth.push([MK2.pk,MK2.pw].concat(P));mkChanged();return}
  if(op.t==='lasso'){if(op.P.length<8){toast(op.k==='cave'?'Dibujá el contorno de la cueva con el dedo':'Dibujá el contorno del lago con el dedo');mkDraw();return}mkPush();
    if(op.k==='lake'){const P=mk2Simp(op.P,.12);if(P.length<6){MK.undo.pop();mkDraw();return}d.wat=d.wat||[];d.wat.push(P);mkChanged();return}
    if(!mk2Cave(op.P)){MK.undo.pop();mkDraw();return}mkChanged();toast('🕳️ Cueva lista'+(MK2.caveW?' con paredes de roca':''));return}
  if(op.t==='fw'){const c=MK2.fw;if(!c){mkDraw();return}const last=c[c.length-1],b=op.b;
    if(Math.hypot(b.x-op.a.x,b.y-op.a.y)<.2&&c.length>1&&Math.hypot(b.x-last[0],b.y-last[1])<.3){MK2.fw=null;mkRenderPal();mkDraw();toast('📐 Pared terminada');return}
    if(Math.hypot(b.x-last[0],b.y-last[1])<.2){mkRenderPal();mkDraw();return}
    const f=c[0];const close=c.length>=3&&Math.hypot(b.x-f[0],b.y-f[1])<.35;const e=close?{x:f[0],y:f[1]}:b;mkPush();d.walls.push([last[0],last[1],e.x,e.y,'w']);
    if(close){MK2.fw=null;toast('📐 Forma cerrada')}else c.push([e.x,e.y]);mkChanged();mkRenderPal();return}
  if(op.t==='scat'){if(!op.n)MK.undo.pop();mkChanged();return}
  if(op.t==='ltm'){if(!op.moved)MK.undo.pop();mkChanged()}};
/* --- borrar también caminos, lagos y luces --- */
function mk2PDist(p,P){let b=1e9;for(let i=0;i+3<P.length;i+=2)b=Math.min(b,mkSegDist(p,[P[i],P[i+1],P[i+2],P[i+3]]));return b}
function mk2In(p,P){let c=false;const n=P.length/2;for(let i=0,j=n-1;i<n;j=i++){const xi=P[i*2],yi=P[i*2+1],xj=P[j*2],yj=P[j*2+1];if((yi>p.y)!==(yj>p.y)&&p.x<(xj-xi)*(p.y-yi)/(yj-yi)+xi)c=!c}return c}
const _mk2Er=mkEraseAt;mkEraseAt=function(p){const d=MK.d;const L=d.lt||[];const li=L.findIndex(l=>Math.hypot(l[0]-p.x,l[1]-p.y)<.6);if(li>=0){L.splice(li,1);return true}
  if(_mk2Er.apply(this,arguments))return true;
  const T=d.pth||[];for(let i=T.length-1;i>=0;i--){const K=MK2_PK[T[i][0]]||MK2_PK.tierra;if(mk2PDist(p,T[i].slice(2))<K[2]*(+T[i][1]||1)/2+.2){T.splice(i,1);return true}}
  const Wt=d.wat||[];for(let i=Wt.length-1;i>=0;i--)if(mk2In(p,Wt[i])){Wt.splice(i,1);return true}return false};
/* --- vista previa mientras dibujás --- */
const _mk2Dr=mkDraw;mkDraw=function(){_mk2Dr.apply(this,arguments);const cv=$('mkCv');const cx=cv&&cv.getContext&&cv.getContext('2d');if(!cx||!MK.d)return;const dpr=MK.dpr||1,z=MK.z,C=MK_C;
  try{cx.save();cx.setTransform(dpr*z,0,0,dpr*z,dpr*MK.ox,dpr*MK.oy);const op=MK.op,d=MK.d;
    if(op&&op.t==='ter'){const s=op.s,P=s.slice(3);cx.globalAlpha=.85;cx.lineCap=cx.lineJoin='round';cx.lineWidth=2*s[1]*C*(1-s[2]*.3);cx.strokeStyle=s[0]?(mk2Pat(cx,s[0])||'#888'):'rgba(255,80,80,.45)';cx.beginPath();cx.moveTo(P[0]*C,P[1]*C);for(let i=2;i<P.length;i+=2)cx.lineTo(P[i]*C,P[i+1]*C);if(P.length===2)cx.lineTo(P[0]*C+.01,P[1]*C);cx.stroke()}
    if(op&&op.t==='pth')mk2DrawPath(cx,[MK2.pk,MK2.pw].concat(op.P),0);
    if(op&&op.t==='lasso'){cx.strokeStyle=op.k==='lake'?'#7fd3f5':'#d4a63a';cx.lineWidth=3/z;cx.setLineDash([8/z,5/z]);cx.beginPath();cx.moveTo(op.P[0]*C,op.P[1]*C);for(let i=2;i<op.P.length;i+=2)cx.lineTo(op.P[i]*C,op.P[i+1]*C);cx.closePath();cx.stroke();cx.setLineDash([]);cx.fillStyle=op.k==='lake'?'rgba(80,160,220,.2)':'rgba(60,50,40,.3)';cx.fill()}
    if(MK.tool==='fwall'&&MK2.fw){const c=MK2.fw;cx.strokeStyle='#d4a63a';cx.lineWidth=4/z;if(op&&op.t==='fw'){const l=c[c.length-1];cx.globalAlpha=.8;_mk2DW(cx,[l[0],l[1],op.b.x,op.b.y,'w']);cx.globalAlpha=1}
      cx.fillStyle='#d4a63a';c.forEach((q,i)=>{cx.beginPath();cx.arc(q[0]*C,q[1]*C,(i?5:7)/z+1,0,7);cx.fill()})}
    if(MK.tool==='light')(d.lt||[]).forEach(l=>{cx.strokeStyle=l[3];cx.lineWidth=1.5/z;cx.setLineDash([5/z,5/z]);cx.beginPath();cx.arc(l[0]*C,l[1]*C,l[2]*C,0,7);cx.stroke();cx.setLineDash([]);cx.fillStyle=l[3];cx.strokeStyle='#000';cx.beginPath();cx.arc(l[0]*C,l[1]*C,7/z+2,0,7);cx.fill();cx.stroke()});
    cx.restore()}catch(e){try{cx.restore()}catch(x){}}};
/* --- barra de herramientas y paletas --- */
(function(){const at=(k,arr)=>{const i=MK_TOOLS.findIndex(t=>t[0]===k);MK_TOOLS.splice(i+1,0,...arr)};
  at('floor',[['ter','🎨','Terreno']]);at('wall',[['fwall','📐','Pared libre'],['cave','🕳️','Cueva']]);at('win',[['pth','〰️','Caminos'],['lake','💧','Agua']]);at('obj',[['scat','🌲','Sembrar'],['light','💡','Luces']])})();
const _mk2RT=mkRenderTools;mkRenderTools=function(){if(MK.tool!=='fwall')MK2.fw=null;return _mk2RT.apply(this,arguments)};
function mk2Opt(attr,val,cur,label){return`<button class="mkOpt${cur===val?' on':''}" ${attr}="${val}">${label}</button>`}
function mk2Snap(){return`<button class="mkOpt${MK.snap?' on':''}" data-m2snap="1">🧲 Imán ${MK.snap?'sí':'no'}</button>`}
function mk2Pal(){const t=MK.tool,P=$('mkPal');const tp=c=>MK.tilePics&&MK.tilePics[c]||'';let h='';
  if(t==='ter')h=`<span class="mkHint">Pintá a mano: se mezcla con lo de abajo, sin cuadraditos.</span>`+MK_TILES.filter(x=>x[0]!=='.').map(x=>`<button class="mkSw${MK2.terM===x[0]?' on':''}" data-m2m="${x[0]}" title="${x[1]}"><img alt="" src="${tp(x[0])}"><small>${x[1]}</small></button>`).join('')+
    `<button class="mkSw${MK2.terM===''?' on':''}" data-m2m="" title="Borrar terreno"><span style="font-size:1.4em">🧽</span><small>Borrar</small></button><span class="mkSep"></span>`+
    [[.5,'Pincel chico'],[1,'Mediano'],[2,'Grande'],[3.5,'Enorme']].map(([v,l])=>mk2Opt('data-m2r',v,MK2.terR,l)).join('')+`<span class="mkSep"></span>`+[[.1,'Borde duro'],[.5,'Suave'],[.9,'Muy suave']].map(([v,l])=>mk2Opt('data-m2s',v,MK2.terS,l)).join('');
  else if(t==='pth')h=`<span class="mkHint">Arrastrá el dedo para dibujar el recorrido.</span>`+Object.entries(MK2_PK).map(([k,v])=>mk2Opt('data-m2p',k,MK2.pk,v[0]+' '+v[1])).join('')+`<span class="mkSep"></span>`+[[.6,'Angosto'],[1,'Normal'],[1.6,'Ancho']].map(([v,l])=>mk2Opt('data-m2w',v,MK2.pw,l)).join('');
  else if(t==='lake')h=`<span class="mkHint">💧 Dibujá con el dedo el contorno del lago o laguna: se hace con orilla, poca profundidad en el borde y espuma. Para sacarlo usá 🧽 Borrar tocando el agua.</span>`;
  else if(t==='fwall')h=`<span class="mkHint">${MK2.fw?`Seguí tocando para sumar tramos (${MK2.fw.length-1} hechos). Tocá el primer punto para cerrar la forma.`:'Tocá o arrastrá para empezar: cada toque suma un tramo de pared en cualquier ángulo.'}</span>${MK2.fw?'<button class="mkOpt" data-m2fw="end">✔ Terminar</button>':''}`+mk2Snap();
  else if(t==='cave')h=`<span class="mkHint">🕳️ Dibujá con el dedo el contorno de la cueva: queda con borde irregular, piso de roca y paredes que tapan la vista en la mesa.</span>`+
    [['c','Piso de cueva'],['t','Piso de tierra'],['p','Piso de piedra']].map(([v,l])=>mk2Opt('data-m2c',v,MK2.caveM,l)).join('')+`<button class="mkOpt${MK2.caveW?' on':''}" data-m2cw="1">🧱 Paredes de roca ${MK2.caveW?'sí':'no'}</button>`;
  else if(t==='scat'){const D=mkObj(MK.obj);h=`<span class="mkHint">Pasá el dedo y se siembran solos, girados y de tamaños distintos.</span>`+MK2_SC.map(s=>mk2Opt('data-m2sc',s[0],MK2.scat,s[1]+' '+(s[0]==='uno'?esc(D[1]):s[2]))).join('')+`<span class="mkSep"></span>`+[[1,'Pincel chico'],[2,'Mediano'],[3.5,'Grande']].map(([v,l])=>mk2Opt('data-m2sr',v,MK2.scR,l)).join('')}
  else if(t==='light')h=`<span class="mkHint">Tocá para poner una luz; arrastrá una que ya está para moverla. Con 🧽 Borrar la sacás.</span>`+MK2_LC.map(([c,l])=>`<button class="mkOpt${MK2.ltC===c?' on':''}" data-m2lc="${c}"><i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${c};vertical-align:-1px"></i> ${l}</button>`).join('')+`<span class="mkSep"></span>`+
    [[2.5,'Vela'],[5,'Antorcha'],[8,'Fogata'],[13,'Gran luz']].map(([v,l])=>mk2Opt('data-m2lr',v,MK2.ltR,l)).join('')+`<span class="mkSep"></span><label class="mkOpt">🌙 Oscuridad <input type="range" min="0" max="85" step="5" value="${Math.round((+MK.d.amb||0)*100)}" data-m2amb="1" style="width:110px;vertical-align:middle"></label><button class="mkOpt" data-m2lx="1">Quitar todas</button>`;
  P.innerHTML=h;const set=(sel,fn)=>P.querySelectorAll(sel).forEach(b=>b.onclick=()=>{fn(b);mkRenderPal()});
  set('[data-m2m]',b=>MK2.terM=b.dataset.m2m);set('[data-m2r]',b=>MK2.terR=+b.dataset.m2r);set('[data-m2s]',b=>MK2.terS=+b.dataset.m2s);set('[data-m2p]',b=>MK2.pk=b.dataset.m2p);set('[data-m2w]',b=>MK2.pw=+b.dataset.m2w);
  set('[data-m2c]',b=>MK2.caveM=b.dataset.m2c);set('[data-m2cw]',()=>MK2.caveW=!MK2.caveW);set('[data-m2sc]',b=>MK2.scat=b.dataset.m2sc);set('[data-m2sr]',b=>MK2.scR=+b.dataset.m2sr);
  set('[data-m2lc]',b=>MK2.ltC=b.dataset.m2lc);set('[data-m2lr]',b=>MK2.ltR=+b.dataset.m2lr);set('[data-m2fw]',()=>{MK2.fw=null;mkDraw();toast('📐 Pared terminada')});
  set('[data-m2snap]',()=>{MK.snap=!MK.snap;try{localStorage.setItem('mkSnap',MK.snap?'1':'0')}catch(e){}toast(MK.snap?'🧲 Se acomoda a la cuadrícula':'🧲 Libre: va donde lo soltás')});
  set('[data-m2lx]',()=>{if(!(MK.d.lt||[]).length&&!MK.d.amb)return;mkPush();MK.d.lt=[];MK.d.amb=0;mkChanged()});
  const am=P.querySelector('[data-m2amb]');if(am){am.onclick=e=>e.stopPropagation();am.onpointerdown=()=>{if(!am._p){am._p=1;mkPush()}};am.oninput=()=>{MK.d.amb=+am.value/100;MK.op={t:'slide'};mkDraw()};am.onchange=()=>{am._p=0;MK.op=null;mkChanged()}}}
const _mk2Pal=mkRenderPal;mkRenderPal=function(){if(MK2_T.has(MK.tool))return mk2Pal();const r=_mk2Pal.apply(this,arguments);try{if(MK.tool==='obj'||MK.tool==='sel'){const P=$('mkPal');P.insertAdjacentHTML('beforeend','<span class="mkSep"></span>'+mk2Snap());
    P.querySelector('[data-m2snap]').onclick=()=>{MK.snap=!MK.snap;try{localStorage.setItem('mkSnap',MK.snap?'1':'0')}catch(e){}toast(MK.snap?'🧲 Se acomoda a la cuadrícula':'🧲 Libre: va donde lo soltás');mkRenderPal()}}}catch(e){}return r};
/* --- girar y agrandar a gusto el objeto elegido --- */
const _mk2SB=mkSelBar;mkSelBar=function(){const r=_mk2SB.apply(this,arguments);try{const b=$('mkSelBar');const o=MK.d&&MK.d.objs[MK.sel];if(!o||b.hidden)return r;
    b.insertAdjacentHTML('beforeend',`<div class="mk2Sl"><label>⟳ <input type="range" min="0" max="355" step="5" value="${((+o.r||0)%360+360)%360}" data-s2="r"><i>${((+o.r||0)%360+360)%360}°</i></label><label>↔ <input type="range" min="0.5" max="8" step="0.25" value="${+o.s||1}" data-s2="s"><i>${+o.s||1}</i></label></div>`);
    b.querySelectorAll('[data-s2]').forEach(x=>{x.onpointerdown=()=>{if(!x._p){x._p=1;mkPush()}};x.oninput=()=>{const o=MK.d.objs[MK.sel];if(!o)return;if(!x._p){x._p=1;mkPush()}o[x.dataset.s2]=+x.value;x.nextElementSibling.textContent=x.value+(x.dataset.s2==='r'?'°':'');MK.op={t:'slide'};mkDraw()};
      x.onchange=()=>{x._p=0;MK.op=null;const o=MK.d.objs[MK.sel];if(o&&x.dataset.s2==='s'){const q=mkSnapObj(o,o.s);o.x=q.x;o.y=q.y}mkChanged()}})}catch(e){}return r};
const _mk2Ch=mkChanged;mkChanged=function(){MK.lv=(MK.lv||0)+1;return _mk2Ch.apply(this,arguments)};
(function(){const st=document.createElement('style');st.textContent=`.mk2Sl{display:flex;gap:10px;flex-wrap:wrap;width:100%;margin-top:4px}.mk2Sl label{display:flex;align-items:center;gap:4px;font-size:.85em}.mk2Sl input{width:110px}.mk2Sl i{font-style:normal;min-width:34px;opacity:.8}`;(document.body||document.head).appendChild(st)})();
/* --- el orden en que ponés los objetos manda: lo último va arriba (una vela sobre la mesa) --- */
const MK2_SURF={mesa:16,mesar:16,cofre:18};
MK.lift=new WeakMap();
function mkObjKeys(d){const C=MK_C,out=[],A=[];d.objs.forEach(o=>{if(MK_FLAT.has(o.k))return;const s=+o.s||mkObj(o.k)[3]||1;let key=o.y+.2,lift=0;
    A.forEach(b=>{if(Math.abs(o.x-b.o.x)<(s+b.s)/2*.85&&Math.abs(o.y-b.o.y)<(s+b.s)/2*.85){key=Math.max(key,b.key+.0001);
      if(MK2_SURF[b.o.k]&&s<b.s&&Math.abs(o.x-b.o.x)<b.s*.5&&Math.abs(o.y-b.o.y)<b.s*.5)lift=Math.max(lift,b.lift+MK2_SURF[b.o.k])}});
    A.push({o,s,key,lift});if(lift)MK.lift.set(o,lift);else MK.lift.delete(o);out.push([key,1,o])});return out}
const _mk2O3=mkObj3;mkObj3=function(cx,o){const l=MK.lift.get(o);if(!l)return _mk2O3.apply(this,arguments);cx.save();cx.translate(0,-l);try{return _mk2O3.apply(this,arguments)}finally{cx.restore()}};
const _mk2SB2=mkSelBar;mkSelBar=function(){const r=_mk2SB2.apply(this,arguments);try{const b=$('mkSelBar');const o=MK.d&&MK.d.objs[MK.sel];if(!o||b.hidden)return r;const sl=b.querySelector('.mk2Sl');
    (sl||b).insertAdjacentHTML('beforeend','<span class="mk2Ord"><button type="button" data-s3="up" title="Que quede arriba de lo demás">⬆️ Adelante</button><button type="button" data-s3="dn" title="Que quede abajo de lo demás">⬇️ Atrás</button></span>');
    b.querySelectorAll('[data-s3]').forEach(x=>x.onclick=()=>{const L=MK.d.objs,i=MK.sel;if(!L[i])return;mkPush();const[o]=L.splice(i,1);if(x.dataset.s3==='up'){L.push(o);MK.sel=L.length-1;toast('⬆️ Ahora queda arriba')}else{L.unshift(o);MK.sel=0;toast('⬇️ Ahora queda abajo')}mkChanged()})}catch(e){}return r};
(function(){const st=document.createElement('style');st.textContent=`.mk2Ord{display:flex;gap:6px}`;(document.body||document.head).appendChild(st)})();
