/* ======= 🛠️ Creador de mapas (para todos) ======= */
const MK={open:false,d:null,tool:'floor',tile:'p',brush:1,obj:'arbol',sel:-1,z:1,ox:0,oy:0,undo:[],redo:[],ptr:new Map(),op:null,pinch:null,tiles:{},floorCv:null,saveT:0,remote:{}};
const MK_C=40;
const MK_TILES=[['p','Piedra','#6d6c70'],['b','Baldosa','#8f8a82'],['m','Madera','#8a5a2e'],['t','Tierra','#7a5a3a'],['g','Pasto','#4c7d3a'],['r','Arena','#d3bb82'],['n','Nieve','#e4ebf1'],['a','Agua','#2f6fa8'],['l','Lava','#c4420e'],['c','Cueva','#403a34'],['.','Vacío','#121214']];
const MK_OBJS=[['pino','Pino',null,2,'🌲'],['arbol','Árbol',null,2,'🌳'],['palmera','Palmera',null,1,'🌴'],['arbusto','Arbusto',null,1,'🌿'],['cactus','Cactus',null,1,'🌵'],['flores','Flores',null,1,'🌸'],['hongos','Hongos',null,1,'🍄'],['roca','Roca',null,1,'🪨'],['tronco','Tronco',null,1,'🪵'],
 ['mesa','Mesa',null,2],['mesar','Mesa redonda',null,2],['silla','Silla','🪑',1],['cama','Cama','🛏️',2],['cofre','Cofre',null,1],['barril','Barril',null,1,'🛢️'],['caja','Caja',null,1,'📦'],['alfombra','Alfombra',null,3],['libros','Libros','📚',1],
 ['columna','Columna',null,1],['escalera','Escaleras',null,2],['escalerita','Escalera de mano','🪜',1],['fogata','Fogata',null,1,'🔥'],['vela','Vela','🕯️',1],['fuente','Fuente','⛲',2],['estatua','Estatua','🗿',1],['tumba','Tumba','🪦',1],['ataud','Ataúd','⚰️',1],
 ['calavera','Calavera','💀',1],['huesos','Huesos','🦴',1],['telarana','Telaraña','🕸️',1],['tesoro','Tesoro','💰',1],['vasija','Vasija','🏺',1],['pocion','Poción','🧪',1],['orbe','Orbe','🔮',1],['armas','Armas','⚔️',1],['escudo','Escudo','🛡️',1],['jarra','Jarra','🍺',1],
 ['tocon','Tocón',null,1,'🪵'],['piedras','Piedras',null,1,'🪨'],['saco','Saco de dormir',null,1,'🛏️'],['puente','Puente',null,3,'🌉'],['trampa','Trampa','🪤',1],['carpa','Carpa',null,2,'⛺'],['bote','Bote','🛶',2],['casa','Casa','🏠',3],['castillo','Castillo','🏰',4],['templo','Templo','⛪',3]];
const MK_FLAT=new Set(['alfombra','escalera']);
const MK_SIZES=[['Chico',20,15],['Mediano',30,20],['Grande',40,30],['Enorme',60,40]];
const mkObj=k=>MK_OBJS.find(o=>o[0]===k)||MK_OBJS[0];
const mkEmojiFont=px=>`${Math.round(px)}px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`;
function mkRng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mkTileCv(code,v){const key=code+v;if(MK.tiles[key])return MK.tiles[key];const c=document.createElement('canvas');c.width=c.height=MK_C;const x=c.getContext&&c.getContext('2d');if(!x)return null;
  const T=MK_TILES.find(t=>t[0]===code)||MK_TILES[0];const R=mkRng(code.charCodeAt(0)*977+v*131+7);const C=MK_C;x.fillStyle=T[2];x.fillRect(0,0,C,C);
  const dots=(n,cols,sz)=>{for(let i=0;i<n;i++){x.fillStyle=cols[Math.floor(R()*cols.length)];const s=sz*(.5+R());x.fillRect(R()*C,R()*C,s,s)}};
  const line=(a,b,c2,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2,d);x.stroke()};
  if(code==='p'){dots(45,['rgba(0,0,0,.13)','rgba(255,255,255,.08)'],2);x.strokeStyle='rgba(0,0,0,.42)';x.lineWidth=1.5;const o=Math.floor(R()*3)*5;x.strokeRect(.75,.75,C-1.5,C-1.5);line(0,15+o,C,15+o);line(12+o,0,12+o,15+o);line(28-o,15+o,28-o,C)}
  else if(code==='b'){for(let i=0;i<2;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j+v)%2?'rgba(0,0,0,.08)':'rgba(255,255,255,.06)';x.fillRect(i*20,j*20,20,20)}x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.strokeRect(.5,.5,C-1,C-1);line(20,0,20,C);line(0,20,C,20);dots(12,['rgba(0,0,0,.1)'],1.5)}
  else if(code==='m'){for(let i=0;i<4;i++){x.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${(R()*.1).toFixed(3)})`;x.fillRect(0,i*10,C,10)}
    x.strokeStyle='rgba(40,20,5,.55)';x.lineWidth=1;for(let i=1;i<=4;i++)line(0,i*10-.5,C,i*10-.5);for(let i=0;i<4;i++){const jx=Math.floor(R()*C);line(jx,i*10,jx,i*10+10)}
    x.strokeStyle='rgba(40,20,5,.18)';for(let i=0;i<8;i++){const yy=R()*C;line(R()*C*.5,yy,C*.5+R()*C*.5,yy+R()-.5)}}
  else if(code==='t')dots(70,['rgba(0,0,0,.16)','rgba(255,220,170,.10)','#6a4d31'],2.2);
  else if(code==='g'){dots(60,['#5d9146','#3f6b30','#6ea455','#456f35'],2.4);x.strokeStyle='rgba(30,60,20,.55)';x.lineWidth=1;for(let i=0;i<10;i++){const a=R()*C,b=R()*C;line(a,b,a+R()*3-1.5,b-3-R()*3)}}
  else if(code==='r')dots(70,['#c8ae72','#e2cc96','#bda166'],1.6);
  else if(code==='n')dots(40,['#ffffff','#d5e0ea','#cfdbe6'],2.2);
  else if(code==='a'){dots(25,['rgba(255,255,255,.08)','rgba(0,0,40,.12)'],3);x.strokeStyle='rgba(200,230,255,.35)';x.lineWidth=1.3;for(let i=0;i<3;i++){const a=R()*C,b=R()*C;x.beginPath();x.arc(a,b,5+R()*4,Math.PI*1.1,Math.PI*1.9);x.stroke()}}
  else if(code==='l'){dots(30,['#f59e0b','#fbbf24','#7c2d12'],3);x.strokeStyle='rgba(60,15,5,.7)';x.lineWidth=2;for(let i=0;i<3;i++){let a=R()*C,b=R()*C;x.beginPath();x.moveTo(a,b);for(let k=0;k<3;k++){a+=R()*14-7;b+=R()*14-7;x.lineTo(a,b)}x.stroke()}}
  else if(code==='c'){dots(55,['rgba(0,0,0,.25)','rgba(255,255,255,.05)','#4b443d'],3)}
  else{x.fillStyle='rgba(255,255,255,.02)';x.fillRect(0,0,C,C)}
  MK.tiles[key]=c;return c}
const mkVar=(x,y)=>((x*73856093)^(y*19349663))&3;
function mkBuildFloor(){MK.floorVer=(MK.floorVer||0)+1;const d=MK.d;const c=document.createElement('canvas');c.width=d.w*MK_C;c.height=d.h*MK_C;MK.floorCv=c;const x=c.getContext&&c.getContext('2d');if(!x)return;
  MK.cRnd=null;try{mkFloorRegion(0,0,d.w-1,d.h-1)}catch(e){for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)mkFloorCell0(i,j,x)}}
function mkFloorCell(i,j,x){if(MK.floorCv&&!x){try{mkFloorRegion(i-1,j-1,i+1,j+1);return}catch(e){}}mkFloorCell0(i,j,x)}
function mkFloorCell0(i,j,x){MK.floorVer=(MK.floorVer||0)+1;x=x||(MK.floorCv&&MK.floorCv.getContext&&MK.floorCv.getContext('2d'));if(!x)return;const t=mkTileCv(MK.d.fl[j*MK.d.w+i]||'.',mkVar(i,j));if(t)x.drawImage(t,i*MK_C,j*MK_C)}
/* --- dibujo --- */
function mkDrawObj(cx,o){if(mkNat(cx,o))return;const C=MK_C;const D=mkObj(o.k);const s=+o.s||D[3]||1;cx.save();cx.translate(o.x*C,o.y*C);cx.rotate((+o.r||0)*Math.PI/180);
  if(D[2]){cx.font=mkEmojiFont(s*C*.9);cx.textAlign='center';cx.textBaseline='middle';cx.shadowColor='rgba(0,0,0,.45)';cx.shadowBlur=4;cx.shadowOffsetY=2;cx.fillText(D[2],0,s*C*.04)}
  else{const W=s*C;cx.lineWidth=2;cx.strokeStyle='rgba(20,10,0,.8)';cx.shadowColor='rgba(0,0,0,.4)';cx.shadowBlur=5;cx.shadowOffsetY=2;
    if(o.k==='mesa'){const w=W*.92,h=W*.5;cx.fillStyle='#8b5a2b';cx.fillRect(-w/2,-h/2,w,h);cx.shadowColor='transparent';cx.strokeRect(-w/2,-h/2,w,h);cx.strokeStyle='rgba(255,220,170,.25)';cx.strokeRect(-w/2+4,-h/2+4,w-8,h-8)}
    else if(o.k==='mesar'){cx.fillStyle='#8b5a2b';cx.beginPath();cx.arc(0,0,W*.4,0,7);cx.fill();cx.shadowColor='transparent';cx.stroke();cx.strokeStyle='rgba(255,220,170,.25)';cx.beginPath();cx.arc(0,0,W*.32,0,7);cx.stroke()}
    else if(o.k==='cofre'){const w=W*.8,h=W*.55;cx.fillStyle='#6b3f1d';cx.fillRect(-w/2,-h/2,w,h);cx.shadowColor='transparent';cx.strokeRect(-w/2,-h/2,w,h);cx.fillStyle='#d4a63a';cx.fillRect(-w/2,-3,w,6);cx.fillRect(-4,-h/2,8,h)}
    else if(o.k==='alfombra'){const w=W*.95,h=W*.62;cx.shadowColor='transparent';cx.fillStyle='#7f1d1d';cx.fillRect(-w/2,-h/2,w,h);cx.strokeStyle='#d4a63a';cx.lineWidth=3;cx.strokeRect(-w/2+5,-h/2+5,w-10,h-10);cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-h/2+12);cx.lineTo(w/2-16,0);cx.lineTo(0,h/2-12);cx.lineTo(-w/2+16,0);cx.closePath();cx.stroke()}
    else if(o.k==='columna'){const g=cx.createRadialGradient(-W*.12,-W*.12,2,0,0,W*.42);g.addColorStop(0,'#c9c5bd');g.addColorStop(1,'#6b6760');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,W*.42,0,7);cx.fill();cx.shadowColor='transparent';cx.stroke()}
    else if(o.k==='escalera'){const w=W*.5,h=W;cx.shadowColor='transparent';for(let i=0;i<8;i++){const sh=Math.round(150-i*12);cx.fillStyle=`rgb(${sh},${sh-6},${sh-14})`;cx.fillRect(-w/2,-h/2+i*h/8,w,h/8)}cx.strokeRect(-w/2,-h/2,w,h);cx.lineWidth=1;for(let i=1;i<8;i++){cx.beginPath();cx.moveTo(-w/2,-h/2+i*h/8);cx.lineTo(w/2,-h/2+i*h/8);cx.stroke()}}}
  cx.restore()}
function mkDrawWall(cx,w){const C=MK_C;const[x1,y1,x2,y2,t]=w;const seg=(col,lw,cap)=>{cx.lineCap=cap||'round';cx.strokeStyle=col;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x1*C,y1*C);cx.lineTo(x2*C,y2*C);cx.stroke()};
  if(t==='d'){seg('#1d1712',10,'butt');seg('#9a6330',6,'butt');const mx=(x1+x2)/2*C,my=(y1+y2)/2*C;cx.fillStyle='#d4a63a';cx.beginPath();cx.arc(mx,my,2.2,0,7);cx.fill();cx.fillStyle='#1d1712';[[x1,y1],[x2,y2]].forEach(p=>cx.fillRect(p[0]*C-4,p[1]*C-4,8,8))}
  else if(t==='v'){seg('#1d1712',8,'butt');seg('#a7dcf5',3,'butt');cx.fillStyle='#1d1712';[[x1,y1],[x2,y2]].forEach(p=>cx.fillRect(p[0]*C-4,p[1]*C-4,8,8))}
  else{seg('#1a1410',10);seg('#7f776c',5)}}
function mkPaint(cx,d,grid,fast){mkPaint0(cx,d,grid,fast);if(typeof mkLights==='function')try{mkLights(cx,d,fast)}catch(e){}if(!fast)try{mkStyleFx(cx,d)}catch(e){}}
function mkPaint0(cx,d,grid,fast){if(!d.flat&&typeof mkPaint3==='function')return mkPaint3(cx,d,grid,fast);if(MK.floorCv&&d===MK.d)cx.drawImage(MK.floorCv,0,0);if(typeof mkLayers==='function')try{mkLayers(cx,d,fast)}catch(e){}
  const C=MK_C;if(grid){cx.strokeStyle=`rgba(0,0,0,${grid})`;cx.lineWidth=1;cx.beginPath();for(let i=0;i<=d.w;i++){cx.moveTo(i*C,0);cx.lineTo(i*C,d.h*C)}for(let j=0;j<=d.h;j++){cx.moveTo(0,j*C);cx.lineTo(d.w*C,j*C)}cx.stroke()}
  d.objs.forEach(o=>{if(MK_FLAT.has(o.k))mkDrawObj(cx,o)});d.walls.forEach(w=>mkDrawWall(cx,w));d.objs.forEach(o=>{if(!MK_FLAT.has(o.k))mkDrawObj(cx,o)})}
function mkDraw(){const cv=$('mkCv');const cx=cv&&cv.getContext&&cv.getContext('2d');if(!cx||!MK.d)return;const dpr=MK.dpr||1;
  cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#0b0b0d';cx.fillRect(0,0,cv.width,cv.height);cx.setTransform(dpr*MK.z,0,0,dpr*MK.z,dpr*MK.ox,dpr*MK.oy);
  const cc=mkCacheCv();if(cc)cx.drawImage(cc,0,0,MK.d.w*MK_C,MK.d.h*MK_C);else mkPaint(cx,MK.d,.22);const C=MK_C,op=MK.op;
  if(op&&op.t==='room'){const[x0,y0,x1,y1]=mkRect(op);cx.fillStyle='rgba(212,166,58,.18)';cx.fillRect(x0*C,y0*C,(x1-x0+1)*C,(y1-y0+1)*C);cx.strokeStyle='#d4a63a';cx.lineWidth=3/MK.z;cx.strokeRect(x0*C,y0*C,(x1-x0+1)*C,(y1-y0+1)*C)}
  if(op&&op.t==='seg'){cx.globalAlpha=.75;mkDrawWall(cx,[op.a[0],op.a[1],op.b[0],op.b[1],op.wt]);cx.globalAlpha=1;cx.fillStyle='#d4a63a';[op.a,op.b].forEach(p=>{cx.beginPath();cx.arc(p[0]*C,p[1]*C,5/MK.z+2,0,7);cx.fill()})}
  const o=MK.d.objs[MK.sel];if(o){const s=(+o.s||mkObj(o.k)[3])*C;cx.strokeStyle='#d4a63a';cx.setLineDash([6/MK.z,4/MK.z]);cx.lineWidth=2/MK.z;cx.strokeRect(o.x*C-s/2,o.y*C-s/2,s,s);cx.setLineDash([])}}
function mkCacheCv(){const d=MK.d;const base=(d.flat?'f':'3')+(d.style||'')+MK.floorVer+'a'+(MK.asVer||0)+'L'+(MK.lv||0)+'|'+d.w+'x'+d.h+JSON.stringify(d.walls)+JSON.stringify(d.objs);
  if(MK.cBase===base&&MK.cCv&&(MK.cFull||MK.op))return MK.cCv;const fast=!!MK.op;const W=d.w*MK_C,H=d.h*MK_C;const k=Math.max(1,Math.min(2,4096/Math.max(W,H)));
  const c=MK.cCv||(MK.cCv=document.createElement('canvas'));c.width=Math.round(W*k);c.height=Math.round(H*k);const x=c.getContext&&c.getContext('2d');if(!x)return null;
  x.setTransform(k,0,0,k,0,0);mkPaint(x,d,.22,fast);MK.cBase=base;MK.cFull=!fast;return c}
/* --- geometría y edición --- */
function mkWorld(sx,sy){return{x:(sx-MK.ox)/MK.z/MK_C,y:(sy-MK.oy)/MK.z/MK_C}}
function mkRect(op){return[Math.min(op.a[0],op.b[0]),Math.min(op.a[1],op.b[1]),Math.max(op.a[0],op.b[0]),Math.max(op.a[1],op.b[1])]}
const mkClampC=(v,n)=>Math.max(0,Math.min(n-1,v));
function mkSnapV(p){return[Math.max(0,Math.min(MK.d.w,Math.round(p.x))),Math.max(0,Math.min(MK.d.h,Math.round(p.y)))]}
function mkSnapD(d){return JSON.stringify({fl:d.fl,walls:d.walls,objs:d.objs,ter:d.ter||[],pth:d.pth||[],wat:d.wat||[],lt:d.lt||[],amb:+d.amb||0})}
function mkPush(){const d=MK.d;MK.undo.push(mkSnapD(d));if(MK.undo.length>60)MK.undo.shift();MK.redo=[]}
function mkRestore(js){const o=JSON.parse(js);Object.assign(MK.d,o);MK.sel=-1;mkBuildFloor();mkChanged()}
function mkUndo(dir){const from=dir>0?MK.redo:MK.undo,to=dir>0?MK.undo:MK.redo;if(!from.length)return toast(dir>0?'Nada para rehacer':'Nada para deshacer');const d=MK.d;to.push(mkSnapD(d));mkRestore(from.pop())}
function mkSetCell(i,j,t){const d=MK.d;if(i<0||j<0||i>=d.w||j>=d.h)return;const k=j*d.w+i;if(d.fl[k]===t)return;d.fl=d.fl.slice(0,k)+t+d.fl.slice(k+1);mkFloorCell(i,j)}
function mkPaintAt(p){const r=MK.brush===3?1:0;const ci=Math.floor(p.x),cj=Math.floor(p.y);for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)mkSetCell(ci+a,cj+b,MK.tile)}
function mkPaintLine(p0,p1){const n=Math.ceil(Math.max(Math.abs(p1.x-p0.x),Math.abs(p1.y-p0.y))*2)+1;for(let i=0;i<=n;i++)mkPaintAt({x:p0.x+(p1.x-p0.x)*i/n,y:p0.y+(p1.y-p0.y)*i/n})}
function mkSegDist(p,w){const[x1,y1,x2,y2]=w;const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1;const t=Math.max(0,Math.min(1,((p.x-x1)*dx+(p.y-y1)*dy)/L));return Math.hypot(p.x-x1-t*dx,p.y-y1-t*dy)}
function mkHitObj(p){const L=MK.d.objs;for(let i=L.length-1;i>=0;i--){const o=L[i];const s=(+o.s||mkObj(o.k)[3])/2;if(Math.abs(p.x-o.x)<=s&&Math.abs(p.y-o.y)<=s)return i}return -1}
function mkCut(seg){const[a1,b1,a2,b2]=seg;const out=[];MK.d.walls.forEach(w=>{if(w[4]==='d'||w[4]==='v'){const same=(w[0]===a1&&w[1]===b1&&w[2]===a2&&w[3]===b2)||(w[0]===a2&&w[1]===b2&&w[2]===a1&&w[3]===b1);if(!same)out.push(w);return}
    const[x1,y1,x2,y2]=w;const dx=x2-x1,dy=y2-y1;const cr=(px,py)=>dx*(py-y1)-dy*(px-x1);if(Math.abs(cr(a1,b1))>1e-6||Math.abs(cr(a2,b2))>1e-6){out.push(w);return}
    const L=dx*dx+dy*dy;if(!L)return;const tp=(px,py)=>((px-x1)*dx+(py-y1)*dy)/L;let t1=tp(a1,b1),t2=tp(a2,b2);if(t1>t2)[t1,t2]=[t2,t1];if(t2<=0||t1>=1){out.push(w);return}
    if(t1>1e-6)out.push([x1,y1,x1+dx*t1,y1+dy*t1,'w'].concat(w.slice(5)));if(t2<1-1e-6)out.push([x1+dx*t2,y1+dy*t2,x2,y2,'w'].concat(w.slice(5)))});MK.d.walls=out.map(w=>w.slice(0,4).map(v=>Math.round(v*1000)/1000).concat(w.slice(4)))}
function mkAddSeg(a,b,t){const w=[a[0],a[1],b[0],b[1],t];mkPush();mkCut(w);if(t==='w'){MK.d.walls=MK.d.walls.filter(x=>!(x[4]==='w'&&mkCover(x,w)))}MK.d.walls.push(w);mkChanged()}
function mkCover(x,w){const[x1,y1,x2,y2]=w;const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy;if(!L)return false;const on=(px,py)=>Math.abs(dx*(py-y1)-dy*(px-x1))<1e-6&&((px-x1)*dx+(py-y1)*dy)/L>=-1e-6&&((px-x1)*dx+(py-y1)*dy)/L<=1+1e-6;return on(x[0],x[1])&&on(x[2],x[3])}
function mkEdgeAt(p){const i=mkClampC(Math.floor(p.x),MK.d.w),j=mkClampC(Math.floor(p.y),MK.d.h);const fx=p.x-i,fy=p.y-j;const dd=[fy,1-fx,1-fy,fx];const k=dd.indexOf(Math.min(...dd));
  return[[i,j,i+1,j],[i+1,j,i+1,j+1],[i,j+1,i+1,j+1],[i,j,i,j+1]][k]}
function mkEraseAt(p){const d=MK.d;const i=mkHitObj(p);if(i>=0){d.objs.splice(i,1);if(MK.sel===i)MK.sel=-1;return true}
  let best=-1,bd=.32;d.walls.forEach((w,k)=>{const dd=mkSegDist(p,w);if(dd<bd){bd=dd;best=k}});if(best>=0){d.walls.splice(best,1);return true}return false}
function mkSnapObj(p,s){const odd=Math.round(s)%2===1;const f=v=>odd?Math.floor(v)+.5:Math.round(v);return{x:Math.max(s/2,Math.min(MK.d.w-s/2,f(p.x))),y:Math.max(s/2,Math.min(MK.d.h-s/2,f(p.y)))}}
/* --- punteros --- */
function mkXY(e){const r=$('mkCv').getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function mkStart(sx,sy){const d=MK.d;const p=mkWorld(sx,sy);const t=MK.tool;
  if(t==='pan'){MK.op={t:'pan',sx,sy,ox:MK.ox,oy:MK.oy};return}
  if(t==='floor'){mkPush();MK.op={t:'floor',last:p};mkPaintAt(p);mkDraw();return}
  if(t==='room'){const c=[mkClampC(Math.floor(p.x),d.w),mkClampC(Math.floor(p.y),d.h)];MK.op={t:'room',a:c,b:c};mkDraw();return}
  if(t==='wall'||t==='door'||t==='win'){const v=mkSnapV(p);MK.op={t:'seg',a:v,b:v,p0:p,wt:t==='wall'?'w':t==='door'?'d':'v'};mkDraw();return}
  if(t==='obj'){const D=mkObj(MK.obj);const s=D[3];const q=mkSnapObj(p,s);mkPush();d.objs.push({k:D[0],x:q.x,y:q.y,r:0,s});MK.sel=d.objs.length-1;MK.op={t:'move',i:MK.sel,dx:0,dy:0,moved:true};mkChanged();return}
  if(t==='sel'){const i=mkHitObj(p);if(i>=0){MK.sel=i;const o=d.objs[i];MK.op={t:'move',i,dx:p.x-o.x,dy:p.y-o.y,moved:false};mkSelBar();mkDraw();return}
    MK.sel=-1;mkSelBar();MK.op={t:'pan',sx,sy,ox:MK.ox,oy:MK.oy};mkDraw();return}
  if(t==='erase'){mkPush();MK.op={t:'erase',hit:mkEraseAt(p)};mkChanged();return}}
function mkMove(sx,sy){const op=MK.op;if(!op)return;const p=mkWorld(sx,sy),d=MK.d;
  if(op.t==='pan'){MK.ox=op.ox+sx-op.sx;MK.oy=op.oy+sy-op.sy;mkDraw();return}
  if(op.t==='floor'){mkPaintLine(op.last,p);op.last=p;mkDraw();return}
  if(op.t==='room'){op.b=[mkClampC(Math.floor(p.x),d.w),mkClampC(Math.floor(p.y),d.h)];mkDraw();return}
  if(op.t==='seg'){op.b=mkSnapV(p);mkDraw();return}
  if(op.t==='move'){const o=d.objs[op.i];if(!o)return;const s=+o.s||1;const q=mkSnapObj({x:p.x-op.dx,y:p.y-op.dy},s);if(q.x===o.x&&q.y===o.y)return;if(!op.moved){mkPush();op.moved=true}o.x=q.x;o.y=q.y;mkDraw();return}
  if(op.t==='erase'){if(mkEraseAt(p)){op.hit=true;mkDraw()}}}
function mkEnd(){const op=MK.op;MK.op=null;if(!op)return;const d=MK.d;
  if(op.t==='floor'){mkChanged();return}
  if(op.t==='room'){const[x0,y0,x1,y1]=mkRect(op);mkPush();const tl=MK.tile==='.'?'p':MK.tile;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)mkSetCell(i,j,tl);
    const W=[[x0,y0,x1+1,y0],[x1+1,y0,x1+1,y1+1],[x0,y1+1,x1+1,y1+1],[x0,y0,x0,y1+1]];d.walls=d.walls.filter(x=>!(x[4]==='w'&&W.some(w=>mkCover(x,w))));W.forEach(w=>d.walls.push(w.concat('w')));mkChanged();return}
  if(op.t==='seg'){let a=op.a,b=op.b;if(a[0]===b[0]&&a[1]===b[1]){const e=mkEdgeAt(op.p0);a=[e[0],e[1]];b=[e[2],e[3]]}mkAddSeg(a,b,op.wt);return}
  if(op.t==='move'){if(op.moved)mkChanged();else{mkSelBar();mkDraw()}return}
  if(op.t==='erase'){if(!op.hit)MK.undo.pop();mkChanged()}}
function mkBindCanvas(){const cv=$('mkCv');
  cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}const q=mkXY(e);MK.ptr.set(e.pointerId,q);
    if(MK.ptr.size===2){if(MK.op){const op=MK.op;MK.op=null;if(op.t==='floor'||op.t==='erase'||(op.t==='move'&&op.moved))mkChanged();else mkDraw()}
      const[a,b]=[...MK.ptr.values()];MK.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,z:MK.z,ox:MK.ox,oy:MK.oy};return}
    if(MK.ptr.size>2||MK.pinch)return;mkStart(q.x,q.y)});
  cv.addEventListener('pointermove',e=>{if(!MK.ptr.has(e.pointerId))return;const q=mkXY(e);MK.ptr.set(e.pointerId,q);
    if(MK.pinch&&MK.ptr.size>=2){const[a,b]=[...MK.ptr.values()];const P=MK.pinch;const z=Math.max(.15,Math.min(4,P.z*(Math.hypot(a.x-b.x,a.y-b.y)||1)/P.d));
      const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;const wx=(P.mx-P.ox)/P.z,wy=(P.my-P.oy)/P.z;MK.z=z;MK.ox=mx-wx*z;MK.oy=my-wy*z;mkDraw();return}
    if(!MK.pinch)mkMove(q.x,q.y)});
  const up=e=>{if(!MK.ptr.has(e.pointerId))return;MK.ptr.delete(e.pointerId);if(MK.pinch){if(MK.ptr.size===0)MK.pinch=null;return}mkEnd()};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();const q=mkXY(e);const z=Math.max(.15,Math.min(4,MK.z*(e.deltaY<0?1.15:1/1.15)));const wx=(q.x-MK.ox)/MK.z,wy=(q.y-MK.oy)/MK.z;MK.z=z;MK.ox=q.x-wx*z;MK.oy=q.y-wy*z;mkDraw()},{passive:false})}
function mkResize(){const cv=$('mkCv');if(!cv||!MK.open)return;const r=$('mkWrap').getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);MK.dpr=dpr;
  cv.width=Math.max(1,Math.round(r.width*dpr));cv.height=Math.max(1,Math.round(r.height*dpr));cv.style.width=r.width+'px';cv.style.height=r.height+'px';mkDraw()}
function mkFit(){const r=$('mkWrap').getBoundingClientRect();const W=r.width||360,H=r.height||400,d=MK.d;if(!d)return;MK.z=Math.max(.15,Math.min(2,Math.min(W/(d.w*MK_C),H/(d.h*MK_C))*.96));
  MK.ox=(W-d.w*MK_C*MK.z)/2;MK.oy=(H-d.h*MK_C*MK.z)/2;mkDraw()}
/* --- interfaz --- */
const MK_TOOLS=[['pan','✋','Mover'],['floor','🖌️','Piso'],['room','🏠','Habitación'],['wall','🧱','Pared'],['door','🚪','Puerta'],['win','🪟','Ventana'],['obj','🌳','Objetos'],['sel','👆','Elegir'],['erase','🧽','Borrar']];
function mkTilePic(code){const c=mkTileCv(code,1);try{return c?c.toDataURL():''}catch(e){return''}}
function mkObjPic(D){if(D[2])return'';const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext&&c.getContext('2d');if(!x)return'';const s=D[3];x.scale(48/(s*MK_C),48/(s*MK_C));mkDrawObj(x,{k:D[0],x:s/2,y:s/2,s,r:0});try{return c.toDataURL()}catch(e){return''}}
function mkRenderTools(){$('mkTools').innerHTML=MK_TOOLS.map(t=>`<button data-t="${t[0]}" class="${MK.tool===t[0]?'on':''}"><span>${t[1]}</span><small>${t[2]}</small></button>`).join('')+
  `<button data-u="-1"><span>↩️</span><small>Deshacer</small></button><button data-u="1"><span>↪️</span><small>Rehacer</small></button><button data-fit="1"><span>🔍</span><small>Ver todo</small></button>`;
  $('mkTools').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{MK.tool=b.dataset.t;if(MK.tool!=='sel'&&MK.tool!=='obj'){MK.sel=-1;mkSelBar()}mkRenderTools();mkRenderPal();mkDraw()});
  $('mkTools').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>mkUndo(+b.dataset.u));$('mkTools').querySelector('[data-fit]').onclick=mkFit}
function mkRenderPal(){const t=MK.tool,P=$('mkPal');let h='';
  const tiles=nv=>MK_TILES.filter(x=>!(nv&&x[0]==='.')).map(x=>`<button class="mkSw${MK.tile===x[0]?' on':''}" data-tile="${x[0]}" title="${x[1]}"><img alt="" src="${MK.tilePics[x[0]]}"><small>${x[1]}</small></button>`).join('');
  if(t==='floor')h=tiles()+`<span class="mkSep"></span><button class="mkOpt${MK.brush===1?' on':''}" data-br="1">▪️ Fino</button><button class="mkOpt${MK.brush===3?' on':''}" data-br="3">⬛ Grueso</button><button class="mkOpt" data-fill="1">🪣 Llenar todo</button>`;
  else if(t==='room')h=`<span class="mkHint">Arrastrá para marcar la habitación: se pinta el piso y se le ponen paredes.</span>`+tiles(true);
  else if(t==='obj')h=MK_OBJS.map(o=>`<button class="mkOb${MK.obj===o[0]?' on':''}" data-ob="${o[0]}" title="${o[1]}">${o[2]?`<span>${o[2]}</span>`:`<img alt="" src="${MK.objPics[o[0]]}">`}<small>${o[1]}</small></button>`).join('');
  else h=`<span class="mkHint">${{pan:'Arrastrá para moverte por el mapa. Con dos dedos acercás o alejás.',wall:'Arrastrá de una esquina a otra para hacer una pared. Tocá un borde para poner una sola casilla.',door:'Tocá el borde de una casilla (o arrastrá) para poner una puerta. Si hay pared, la corta.',win:'Tocá el borde de una casilla para poner una ventana.',sel:'Tocá un objeto para moverlo, girarlo, agrandarlo o borrarlo.',erase:'Tocá o pasá el dedo por encima de paredes, puertas u objetos para borrarlos.'}[t]||''}</span>`;
  P.innerHTML=h;
  P.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>{MK.tile=b.dataset.tile;mkRenderPal()});
  P.querySelectorAll('[data-br]').forEach(b=>b.onclick=()=>{MK.brush=+b.dataset.br;mkRenderPal()});
  P.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>{mkPush();MK.d.fl=MK.tile.repeat(MK.d.w*MK.d.h);mkBuildFloor();mkChanged();toast('🪣 Todo el piso cambiado (podés deshacer)')});
  P.querySelectorAll('[data-ob]').forEach(b=>b.onclick=()=>{MK.obj=b.dataset.ob;mkRenderPal();toast('Tocá en el mapa dónde lo ponés')})}
function mkSelBar(){const b=$('mkSelBar');const o=MK.d&&MK.d.objs[MK.sel];if(!o){b.hidden=true;return}b.hidden=false;const D=mkObj(o.k);
  b.innerHTML=`<b>${D[2]||D[4]||''} ${esc(D[1])}</b><button data-s="rot">⟳ Girar</button><button data-s="small">➖</button><button data-s="big">➕</button><button data-s="del">🗑️</button><button data-s="x">✕</button>`;
  b.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{const o=MK.d.objs[MK.sel];if(!o)return;const a=x.dataset.s;if(a==='x'){MK.sel=-1;mkSelBar();mkDraw();return}mkPush();
    if(a==='rot')o.r=((+o.r||0)+90)%360;else if(a==='del'){MK.d.objs.splice(MK.sel,1);MK.sel=-1}
    else{o.s=Math.max(.5,Math.min(8,(+o.s||1)+(a==='big'?.5:-.5)));const q=mkSnapObj(o,o.s);o.x=q.x;o.y=q.y}mkChanged()})}
function mkChanged(){mkSelBar();mkDraw();const d=MK.d;if(!d)return;d.at=Date.now();clearTimeout(MK.saveT);MK.saveT=setTimeout(()=>mkSave(d),700)}
/* --- guardado: en el teléfono y en tu cuenta --- */
const MK_MEM={};function mkLS(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){if(v===undefined)return MK_MEM[k]??null;MK_MEM[k]=v}}
function mkAll(){try{return JSON.parse(mkLS('mkMaps')||'{}')||{}}catch(e){return{}}}
function mkSave(d){const all=mkAll();all[d.id]=d;try{localStorage.setItem('mkMaps',JSON.stringify(all));localStorage.setItem('mkLast',d.id)}catch(e){MK_MEM.mkMaps=JSON.stringify(all);MK_MEM.mkLast=d.id;if(e&&e.name==='QuotaExceededError')toast('No hay más lugar en este dispositivo para mapas')}
  if(MESA.db&&MESA.uid)MESA.db.doc(`data/users/${MESA.uid}/mapas/${d.id}`).set({json:JSON.stringify(d),at:d.at}).catch(()=>{})}
function mkSync(){if(MK.synced||!MESA.db||!MESA.uid)return;MK.synced=true;try{MESA.db.collection(`data/users/${MESA.uid}/mapas`).onSnapshot(s=>{const all=mkAll();let ch=false;
    s.docs.forEach(doc=>{if(!doc.exists)return;let v=null;try{v=JSON.parse(doc.data().json)}catch(e){}if(!v||!v.id)return;
      if(v.gone){if(all[v.id]){delete all[v.id];ch=true}return}if(!all[v.id]||(+all[v.id].at||0)<(+v.at||0)){all[v.id]=v;ch=true;if(MK.d&&MK.d.id===v.id&&!MK.op&&(+MK.d.at||0)<(+v.at||0))mkOpen(v,true)}});
    if(ch){mkLS('mkMaps',JSON.stringify(all));if(!$('mkList').hidden)mkRenderList()}},()=>{})}catch(e){}}
function mkNew(w,h,base,name){const all=mkAll();return{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:name||('Mapa '+(Object.keys(all).length+1)),w,h,fl:base.repeat(w*h),walls:[],objs:[],at:Date.now()}}
function mkOpen(d,keepView){MK.d=d;setTimeout(mk3dBtn,0);MK.sel=-1;MK.op=null;if(!keepView){MK.undo=[];MK.redo=[]}mkBuildFloor();$('mkName').value=d.name||'';mkLS('mkLast',d.id);if(!keepView)mkFit();else mkDraw();mkSelBar()}
function mkRenderList(){const all=Object.values(mkAll()).sort((a,b)=>(+b.at||0)-(+a.at||0));const L=$('mkList');
  L.innerHTML=`<div class="mkLH"><b>📂 Mis mapas</b><button data-l="x">✕</button></div>
  <div class="mkNew"><b>➕ Mapa nuevo</b><div class="mkRow"><select id="mkSz">${MK_SIZES.map((s,i)=>`<option value="${i}"${i===1?' selected':''}>${s[0]} (${s[1]}×${s[2]} casillas)</option>`).join('')}</select>
  <select id="mkBase">${MK_TILES.map(t=>`<option value="${t[0]}"${t[0]==='g'?' selected':''}>Piso: ${t[1]}</option>`).join('')}</select><button data-l="new">Crear</button></div></div>`+
  (all.length?all.map(d=>`<div class="mkIt${MK.d&&MK.d.id===d.id?' on':''}"><span><b>${esc(d.name||'Sin nombre')}</b><small>${d.w}×${d.h} · ${new Date(+d.at||0).toLocaleDateString('es-AR')}${d.sent?' · 📤 en Mapas':''}</small></span>
    <button data-o="${d.id}">Abrir</button><button data-dup="${d.id}" title="Duplicar">📄</button><button data-del="${d.id}" title="Borrar">🗑️</button></div>`).join(''):'<p class="muted">Todavía no hiciste ningún mapa.</p>');
  L.querySelector('[data-l="x"]').onclick=()=>{L.hidden=true};
  L.querySelector('[data-l="new"]').onclick=()=>{const s=MK_SIZES[+$('mkSz').value]||MK_SIZES[1];const d=mkNew(s[1],s[2],$('mkBase').value||'g');mkSave(d);mkOpen(d);L.hidden=true;toast('🗺️ Mapa nuevo: '+d.w+'×'+d.h+' casillas')};
  L.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const d=mkAll()[b.dataset.o];if(d){mkOpen(d);L.hidden=true}});
  L.querySelectorAll('[data-dup]').forEach(b=>b.onclick=()=>{const o=mkAll()[b.dataset.dup];if(!o)return;const d=JSON.parse(JSON.stringify(o));d.id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);d.name=(o.name||'Mapa')+' (copia)';delete d.sent;d.at=Date.now();mkSave(d);mkRenderList()});
  L.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='¿Seguro?';setTimeout(()=>{b.dataset.arm='';b.textContent='🗑️'},3000);return}
    const id=b.dataset.del;const all=mkAll();delete all[id];mkLS('mkMaps',JSON.stringify(all));
    if(MESA.db&&MESA.uid)MESA.db.doc(`data/users/${MESA.uid}/mapas/${id}`).set({json:JSON.stringify({id,gone:1,at:Date.now()}),at:Date.now()}).catch(()=>{});
    if(MK.d&&MK.d.id===id){const rest=Object.values(all).sort((a,b)=>(+b.at||0)-(+a.at||0));const d=rest[0]||mkNew(30,20,'g');if(!rest[0])mkSave(d);mkOpen(d)}mkRenderList()})}
/* --- mandar a la mesa como una solapa más del mapa --- */
function mkExport(d,px){const c=document.createElement('canvas');c.width=d.w*px;c.height=d.h*px;const x=c.getContext&&c.getContext('2d');if(!x)return null;x.scale(px/MK_C,px/MK_C);mkPaint(x,d,.16);return c}
async function mkSend(){const d=MK.d;if(!d)return;if(!MESA.db||!MESA.uid)return toast('Entrá con tu cuenta de Google para mandarlo a la mesa');
  const b=$('mkSend');if(b.disabled)return;b.disabled=true;toast('📤 Preparando el mapa…');
  try{const px0=Math.max(16,Math.min(72,Math.floor(4096/Math.max(d.w,d.h)),Math.floor(Math.sqrt(16e6/(d.w*d.h)))));
    let u=cvEncFit(k=>mkExport(d,Math.max(12,Math.floor(px0*k))),[[1,.9],[1,.82],[.85,.8],[.7,.78],[.55,.75]]);if(!u)throw new Error('canvas');
    const cid=d.sent||('c_'+MESA.uid+'_'+d.id);try{mapSub()}catch(e){}
    const orders=Object.entries(MAP.metas||{}).filter(([k])=>k[0]!=='_').map(([k,m])=>+m.order||0);const old=MAP.metas&&MAP.metas[cid];
    const meta={name:(d.name||'Mapa').slice(0,40),order:old?+old.order||0:(orders.length?Math.max(...orders)+1:1),at:Date.now(),by:MESA.uid,src:d.id,grid:{w:d.w,h:d.h},fog:old&&old.fog!=null?+old.fog:1,walls:d.walls.map(w=>{const n=[+(w[0]/d.w).toFixed(4),+(w[1]/d.h).toFixed(4),+(w[2]/d.w).toFixed(4),+(w[3]/d.h).toFixed(4),w[4]];
      const ow=old&&Array.isArray(old.walls)&&old.walls.find(x=>x[4]==='d'&&Math.abs(x[0]-n[0])<1e-3&&Math.abs(x[1]-n[1])<1e-3&&Math.abs(x[2]-n[2])<1e-3&&Math.abs(x[3]-n[3])<1e-3);return ow?n.concat(ow.slice(5)):n})};
    try{await MESA.db.doc('mapa/'+cid).set({bg:u,at:Date.now(),by:MESA.uid})}catch(e1){if(u.length<=880000)throw e1;u=cvEncFit(k=>mkExport(d,Math.max(12,Math.floor(px0*k))),[[.8,.8],[.6,.75],[.45,.72],[.35,.7]],880000);await MESA.db.doc('mapa/'+cid).set({bg:u,at:Date.now(),by:MESA.uid})}await MESA.db.doc('mapameta/'+cid).set(meta);
    if(MAP.metas)MAP.metas[cid]=meta;d.sent=cid;mkSave(d);
    /* cada cofre del mapa se puede abrir, forzar o romper en la mesa */
    try{const pre='k_'+String(cid).replace(/[^a-z0-9]/gi,'').slice(-24)+'_';d.objs.forEach((o,i)=>{if(o.k!=='cofre')return;const id=pre+i;const ex=MAP.fichas&&MAP.fichas[id];
      setFicha(id,Object.assign({name:'Cofre',em:'🧰',img:'',hs:1,m:cid,x:+(o.x/d.w).toFixed(4),y:+(o.y/d.h).toFixed(4),s:Math.max(.02,(+o.s||1)/d.w)},ex?{}:{lk:{dc:12,br:15,open:0},at:Date.now()}))});
      Object.keys(MAP.fichas||{}).filter(k=>k.startsWith(pre)&&!d.objs[+k.slice(pre.length)]||k.startsWith(pre)&&d.objs[+k.slice(pre.length)].k!=='cofre').forEach(k=>setFicha(k,null))}catch(e){}
    toast(old?'📤 Mapa actualizado en la mesa':'📤 ¡Listo! Ya está en 🗺️ Mapa como “'+meta.name+'”');
    const go=$('mkGo');go.hidden=false;go.onclick=()=>{closeMk();openMap();try{setView(cid)}catch(e){}}}
  catch(e){toast('No se pudo mandar el mapa. Probá de nuevo')}finally{b.disabled=false}}
function openMk(){try{closeMap()}catch(e){}MK.open=true;$('mkView').hidden=false;document.body.style.overflow='hidden';
  if(!MK.tilePics){MK.tilePics={};MK_TILES.forEach(t=>MK.tilePics[t[0]]=mkTilePic(t[0]));MK.objPics={};MK_OBJS.forEach(o=>MK.objPics[o[0]]=mkObjPic(o))}
  if(!MK.bound){MK.bound=true;mkBindCanvas();addEventListener('resize',()=>{if(MK.open)mkResize()})}
  mkSync();mkRenderTools();mkRenderPal();$('mkGo').hidden=!(MK.d&&MK.d.sent);
  if(!MK.d){const all=mkAll();let d=all[mkLS('mkLast')||'']||Object.values(all).sort((a,b)=>(+b.at||0)-(+a.at||0))[0];if(!d){d=mkNew(30,20,'g','Mi primer mapa');mkSave(d)}MK.d=d;mkBuildFloor();$('mkName').value=d.name||''}
  mk3dBtn();mkResize();mkFit()}
function closeMk(){if(!MK.open)return;MK.open=false;$('mkView').hidden=true;document.body.style.overflow='';if(MK.d){clearTimeout(MK.saveT);mkSave(MK.d)}}
$('mk3d').onclick=()=>{if(!MK.d)return;MK.d.flat=!MK.d.flat;mk3dBtn();mkChanged();toast(MK.d.flat?'🗺️ Vista plana':'🧊 Vista 3D: paredes con altura y sombras')};
function mk3dBtn(){const st=$('mkSty');if(st&&MK.d)st.value=MK.d.style||'pint';const b=$('mk3d');if(b&&MK.d)b.classList.toggle('on',!MK.d.flat)}
$('mkBack').onclick=closeMk;$('mkMine').onclick=()=>{const L=$('mkList');L.hidden=!L.hidden;if(!L.hidden)mkRenderList()};$('mkSend').onclick=mkSend;
$('mkName').onchange=()=>{if(!MK.d)return;MK.d.name=$('mkName').value.trim().slice(0,40)||'Mapa';mkChanged()};
/* --- vista 3D (relieve): paredes con altura, sombras, volumen --- */
const MK_HV=32,MK_T=12;
function mkPat(key,w,h,fn){MK.pats=MK.pats||{};if(MK.pats[key])return MK.pats[key];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext&&c.getContext('2d');if(!x)return null;fn(x,w,h);MK.pats[key]=c;return c}
function mkBrick(){return mkPat('brick2',80,32,(x,w,h)=>{x.fillStyle='#3b342d';x.fillRect(0,0,w,h);const R=mkRng(11);
  for(let r=0;r<4;r++){const off=r%2?-10:0;for(let k=-1;k<5;k++){const bx=off+k*20,by=r*8;const l=Math.round(105+R()*40);x.fillStyle=`rgb(${l+14},${l+2},${l-14})`;x.fillRect(bx+1,by+1,18,6.5);x.fillStyle='rgba(255,255,255,.13)';x.fillRect(bx+1,by+1,18,1.2);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(bx+1,by+6,18,1.5)}}})}
function mkStoneTop(){return mkPat('stop',40,40,(x,w,h)=>{x.fillStyle='#b9ad98';x.fillRect(0,0,w,h);const R=mkRng(5);for(let i=0;i<40;i++){x.fillStyle=R()<.5?'rgba(0,0,0,.08)':'rgba(255,255,255,.08)';x.fillRect(R()*w,R()*h,2+R()*3,2+R()*3)}})}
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
    cx.fillStyle=front;cx.fill();if(z1-z0>14){const ay=Math.max(a[1],b[1])-z0;const g=cx.createLinearGradient(0,ay-(z1-z0),0,ay);g.addColorStop(0,'rgba(255,255,255,.06)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');cx.fillStyle=g;cx.fill()}const shade=Math.max(0,Math.min(.35,(1-ny/Math.hypot(nx,ny))*.35));if(shade>.01){cx.fillStyle=`rgba(0,0,0,${shade.toFixed(3)})`;cx.fill()}
    if(line){cx.strokeStyle=line;cx.lineWidth=1;cx.stroke()}}
  mkPoly(cx,P,z1);cx.fillStyle=top;cx.fill();if(line){cx.strokeStyle=line;cx.lineWidth=1.2;cx.stroke()}}
function mkCW(P){let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=(b[0]-a[0])*(b[1]+a[1])}return s<0?P:P.slice().reverse()}
function mkWall3(cx,w){const t=w[4];const C=MK_C;
  if(t==='d'){if(w[3]<w[1]||(w[3]===w[1]&&w[2]<w[0]))w=[w[2],w[3],w[0],w[1],w[4]];const L=Math.hypot(w[2]-w[0],w[3]-w[1])||1,ux=(w[2]-w[0])/L,uy=(w[3]-w[1])/L,pt=.12;
    const post=(px,py)=>mkPrism(cx,mkCW(mkFoot([px-ux*pt/2,py-uy*pt/2,px+ux*pt/2,py+uy*pt/2],MK_T+2)),0,MK_HV+2,mkFill(cx,mkBrick(),'#6f665b'),mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.75)');
    const panel=[w[0]+ux*pt/2,w[1]+uy*pt/2,w[2]-ux*pt/2,w[3]-uy*pt/2];post(w[0],w[1]);
    mkPrism(cx,mkCW(mkFoot(panel,8)),0,MK_HV*.9,mkFill(cx,mkWood(),'#8a5328'),mkFill(cx,mkWood(),'#8a5328'),'rgba(30,14,4,.9)');
    const mx=(w[0]+w[2])/2*C,my=(w[1]+w[3])/2*C;cx.fillStyle='#e0b44a';cx.beginPath();cx.arc(mx+(Math.abs(uy)>.5?0:4),my-MK_HV*.45,2.2,0,7);cx.fill();
    post(w[2],w[3]);return}
  if(t==='v'){const P=mkCW(mkFoot(w,MK_T));mkPrism(cx,P,0,MK_HV*.42,mkFill(cx,mkBrick(),'#6f665b'),mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.7)');
    cx.save();cx.beginPath();const a=[w[0]*C,w[1]*C],b=[w[2]*C,w[3]*C];cx.moveTo(a[0],a[1]-MK_HV*.42);cx.lineTo(b[0],b[1]-MK_HV*.42);cx.lineTo(b[0],b[1]-MK_HV);cx.lineTo(a[0],a[1]-MK_HV);cx.closePath();
    const gr=cx.createLinearGradient(0,Math.min(a[1],b[1])-MK_HV,0,Math.max(a[1],b[1]));gr.addColorStop(0,'rgba(190,230,255,.85)');gr.addColorStop(1,'rgba(90,170,220,.7)');cx.fillStyle=gr;cx.fill();cx.strokeStyle='rgba(225,245,255,.9)';cx.lineWidth=1.5;cx.stroke();cx.restore();
    mkPrism(cx,mkCW(mkFoot(w,MK_T)),MK_HV-3,MK_HV,'#5d554b',mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.7)');return}
  mkPrism(cx,mkCW(mkFoot(w,MK_T)),0,MK_HV,mkFill(cx,mkBrick(),'#6f665b'),mkFill(cx,mkStoneTop(),'#a39a8c'),'rgba(20,14,10,.75)')}
function mkObj3(cx,o){if(mkNat(cx,o))return;const C=MK_C;const D=mkObj(o.k);const s=+o.s||D[3]||1;const W=s*C;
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
  if(MK.floorCv&&d===MK.d)cx.drawImage(MK.floorCv,0,0);if(typeof mkLayers==='function')try{mkLayers(cx,d,fast)}catch(e){}
  if(grid){cx.strokeStyle=`rgba(0,0,0,${grid})`;cx.lineWidth=1;cx.beginPath();for(let i=0;i<=d.w;i++){cx.moveTo(i*C,0);cx.lineTo(i*C,H)}for(let j=0;j<=d.h;j++){cx.moveTo(0,j*C);cx.lineTo(W,j*C)}cx.stroke()}
  d.objs.forEach(o=>{if(MK_FLAT.has(o.k))mkDrawObj(cx,o)});
  // sombras: proyectadas (luz arriba a la izquierda) + oclusión al pie de las paredes
  const sc=mkShadowCv(W,H),s=sc.getContext&&sc.getContext('2d');
  if(s){const sk=cx.getTransform?Math.abs(cx.getTransform().a)||1:1;const pass=(fn,alpha,blur)=>{s.setTransform(1,0,0,1,0,0);s.clearRect(0,0,W,H);s.fillStyle='#000';s.strokeStyle='#000';s.lineJoin='round';s.lineCap='round';fn();cx.save();cx.globalAlpha=alpha;if(!fast&&blur)try{cx.filter=`blur(${(blur*sk).toFixed(1)}px)`}catch(e){}cx.drawImage(sc,0,0);cx.restore()};
    pass(()=>{d.walls.forEach(w=>{const hh=(w[4]==='v'?MK_HV*.42:MK_HV)*.9;const dx=hh*.6,dy=hh*.5;const a=[w[0]*C,w[1]*C],b=[w[2]*C,w[3]*C];s.lineWidth=MK_T;s.beginPath();s.moveTo(a[0],a[1]);s.lineTo(b[0],b[1]);s.lineTo(b[0]+dx,b[1]+dy);s.lineTo(a[0]+dx,a[1]+dy);s.closePath();s.fill();s.stroke()});
      d.objs.forEach(o=>{if(MK_FLAT.has(o.k)||MK_NAT.has(o.k))return;const D=mkObj(o.k),z=(+o.s||D[3]||1)*C;s.beginPath();s.ellipse(o.x*C+z*.14,o.y*C+z*.26,z*.4,z*.2,0,0,7);s.fill()})},.3,5);
    pass(()=>{s.lineWidth=MK_T+10;d.walls.forEach(w=>{s.beginPath();s.moveTo(w[0]*C,w[1]*C);s.lineTo(w[2]*C,w[3]*C);s.stroke()})},.28,6)}
  // paredes y objetos ordenados por profundidad (lo de más abajo tapa lo de arriba)
  const L=[];d.walls.forEach(w=>L.push([Math.max(w[1],w[3])+(w[1]===w[3]?0:-.001),0,w]));if(typeof mkObjKeys==='function')mkObjKeys(d).forEach(e=>L.push(e));else d.objs.forEach(o=>{if(!MK_FLAT.has(o.k))L.push([o.y+.2,1,o])});
  L.sort((a,b)=>a[0]-b[0]);L.forEach(([,k,v])=>k?mkObj3(cx,v):mkWall3(cx,v));
  // luz: viñeta suave
  if(!fast){const g=cx.createRadialGradient(W*.42,H*.38,Math.min(W,H)*.2,W/2,H/2,Math.hypot(W,H)*.62);g.addColorStop(0,'rgba(255,240,200,.05)');g.addColorStop(1,'rgba(0,0,0,.30)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}}

/* ======= 🎨 Estilo pintado: terreno orgánico y objetos dibujados de arriba ======= */
const MK_HARD=new Set(['p','b','m']);
function mkNz(seed,per){const P=new Float32Array(65536);const R=mkRng(seed);for(let i=0;i<65536;i++)P[i]=R();const m=(per||256)-1;
  return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const x0=xi&m,x1=(xi+1)&m,y0=(yi&m)<<8,y1=((yi+1)&m)<<8;
    const a=P[x0+y0],b=P[x1+y0],c=P[x0+y1],d=P[x1+y1];const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}}
const MKN={a:mkNz(91),b:mkNz(173),c:mkNz(311)};
const mkHex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function mkMat(code){MK.mat=MK.mat||{};if(MK.mat[code])return MK.mat[code];const S=256;const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext&&c.getContext('2d');if(!x)return null;
  const R=mkRng(code.charCodeAt(0)*7919+13);const n1=mkNz(code.charCodeAt(0)*31+1,16),n2=mkNz(code.charCodeAt(0)*31+2,32),n3=mkNz(code.charCodeAt(0)*31+3,64);
  const fbm=(px,py)=>n1(px/16,py/16)*.5+n2(px/8,py/8)*.3+n3(px/4,py/4)*.2;
  const base={g:['#3f6a2c','#6f9444'],t:['#6b4c30','#937049'],r:['#c9ae74','#e6d3a0'],n:['#d9e3ec','#fbfdff'],a:['#1f5f7a','#3b8ea6'],l:['#2b0f06','#4a1a0a'],c:['#36302b','#57504a'],'.':['#0f0f11','#18181b']}[code]||['#555','#777'];
  const A=mkHex(base[0]),B=mkHex(base[1]);const im=x.createImageData(S,S);const D=im.data;
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){let f=fbm(i,j);if(code==='l'){const v=n2(i/8,j/8);f=v>.6?2+(v-.6)*4:f*.6}const k=(j*S+i)*4;
    if(f>1){D[k]=255;D[k+1]=Math.min(255,120+(f-2)*300);D[k+2]=30;D[k+3]=255;continue}
    D[k]=A[0]+(B[0]-A[0])*f;D[k+1]=A[1]+(B[1]-A[1])*f;D[k+2]=A[2]+(B[2]-A[2])*f;D[k+3]=255}
  x.putImageData(im,0,0);
  const wrap=fn=>{for(const ox of[-S,0,S])for(const oy of[-S,0,S]){x.save();x.translate(ox,oy);fn();x.restore()}};
  const pts=(n)=>{const L=[];for(let i=0;i<n;i++)L.push([R()*S,R()*S,R(),R(),R()]);return L};
  if(code==='g'){const L=pts(1400),cols=['rgba(38,66,24,.55)','rgba(98,140,58,.5)','rgba(125,165,72,.45)','rgba(30,52,20,.5)'];
    const leaves=pts(70);wrap(()=>{x.lineCap='round';L.forEach(([a,b,c,d,e])=>{x.strokeStyle=cols[Math.floor(c*4)];x.lineWidth=.8+d*.8;const an=-Math.PI/2+(e-.5)*1.4,l=2.5+d*4;x.beginPath();x.moveTo(a,b);x.lineTo(a+Math.cos(an)*l,b+Math.sin(an)*l);x.stroke()});
      leaves.forEach(([a,b,c,d])=>{x.fillStyle=c<.5?'rgba(150,110,45,.55)':'rgba(120,80,35,.5)';x.beginPath();x.ellipse(a,b,2+d*2,1+d,c*6,0,7);x.fill()})})}
  else if(code==='t'){const P=pts(160),S2=pts(500);wrap(()=>{S2.forEach(([a,b,c])=>{x.fillStyle=c<.5?'rgba(40,25,12,.35)':'rgba(190,150,105,.25)';x.fillRect(a,b,1.6,1.6)});
      P.forEach(([a,b,c,d])=>{const r=1+d*2.6;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(a+.8,b+.8,r,r*.8,0,0,7);x.fill();const l=Math.round(110+c*60);x.fillStyle=`rgb(${l},${l-12},${l-28})`;x.beginPath();x.ellipse(a,b,r,r*.8,c*3,0,7);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.arc(a-r*.3,b-r*.3,r*.35,0,7);x.fill()});
      pts(40).forEach(([a,b,c,d])=>{x.fillStyle='rgba(140,95,40,.6)';x.beginPath();x.ellipse(a,b,2+d*2,1+d,c*6,0,7);x.fill()})})}
  else if(code==='r'){const L=pts(700);wrap(()=>{L.forEach(([a,b,c])=>{x.fillStyle=c<.5?'rgba(120,95,50,.3)':'rgba(255,245,215,.35)';x.fillRect(a,b,1.3,1.3)});x.strokeStyle='rgba(150,120,70,.18)';x.lineWidth=1.2;for(let k=0;k<14;k++){const yy=k*S/14;x.beginPath();for(let i=0;i<=S;i+=8)x.lineTo(i,yy+Math.sin(i/22+k)*3);x.stroke()}})}
  else if(code==='n'){const L=pts(300);wrap(()=>{L.forEach(([a,b,c])=>{x.fillStyle=c<.7?'rgba(150,175,205,.22)':'rgba(255,255,255,.9)';x.fillRect(a,b,c<.7?2.5:1.2,c<.7?2.5:1.2)})})}
  else if(code==='a'){const L=pts(90);wrap(()=>{x.lineCap='round';L.forEach(([a,b,c,d])=>{x.strokeStyle=`rgba(200,240,255,${(.12+c*.22).toFixed(2)})`;x.lineWidth=1+d*1.5;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+8+d*10,b-3-c*3,a+18+d*20,b);x.stroke()})})}
  else if(code==='c'){const L=pts(220);wrap(()=>{L.forEach(([a,b,c,d])=>{const r=1+d*3;x.fillStyle=c<.5?'rgba(0,0,0,.35)':'rgba(140,130,120,.22)';x.beginPath();x.ellipse(a,b,r,r*.7,c*4,0,7);x.fill()});
      x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;pts(18).forEach(([a,b,c,d])=>{let p=a,q=b;x.beginPath();x.moveTo(p,q);for(let k=0;k<4;k++){p+=(R()-.5)*16;q+=(R()-.5)*16;x.lineTo(p,q)}x.stroke()})})}
  const out=x.getImageData(0,0,S,S).data;MK.mat[code]=out;return out}
function mkTileData(code,v){MK.tdat=MK.tdat||{};const k=code+v;if(MK.tdat[k])return MK.tdat[k];const c=mkTileCv(code,v);if(!c)return null;const d=c.getContext('2d').getImageData(0,0,MK_C,MK_C).data;MK.tdat[k]=d;return d}
function mkFloorRegion(i0,j0,i1,j1){const d=MK.d,C=MK_C;if(!MK.floorCv)return;const x=MK.floorCv.getContext&&MK.floorCv.getContext('2d');if(!x)return;
  i0=Math.max(0,i0);j0=Math.max(0,j0);i1=Math.min(d.w-1,i1);j1=Math.min(d.h-1,j1);if(i1<i0||j1<j0)return;
  const W=d.w,H=d.h,fl=d.fl;const at=(i,j)=>fl[Math.max(0,Math.min(H-1,j))*W+Math.max(0,Math.min(W-1,i))]||'.';
  if(!MK.cRnd||MK.cRnd.length!==W*H||MK.cRndW!==W){const R=mkRng(W*7+H*13);MK.cRnd=new Float32Array(W*H).map(()=>R());MK.cRndW=W}
  const rnd=MK.cRnd;const rv=(u,v)=>{const gx=Math.max(0,Math.min(W-1.001,u-.5)),gy=Math.max(0,Math.min(H-1.001,v-.5));const a=Math.floor(gx),b=Math.floor(gy),fx=gx-a,fy=gy-b;const b1=Math.min(H-1,b+1),a1=Math.min(W-1,a+1);
    return(rnd[b*W+a]*(1-fx)+rnd[b*W+a1]*fx)*(1-fy)+(rnd[b1*W+a]*(1-fx)+rnd[b1*W+a1]*fx)*fy};
  /* distancia a la orilla (en casillas) para la profundidad del agua */
  const dist=new Float32Array(W*H).fill(9);{const q=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(fl[j*W+i]!=='a'){dist[j*W+i]=0;q.push(j*W+i)}}
    for(let h=0;h<q.length;h++){const k=q[h],i=k%W,j=(k-i)/W;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=W||jj>=H)return;const kk=jj*W+ii;if(dist[kk]>dist[k]+1){dist[kk]=dist[k]+1;q.push(kk)}})}}
  const dv=(u,v)=>{const gx=Math.max(0,Math.min(W-1.001,u-.5)),gy=Math.max(0,Math.min(H-1.001,v-.5));const a=Math.floor(gx),b=Math.floor(gy),fx=gx-a,fy=gy-b;const b1=Math.min(H-1,b+1),a1=Math.min(W-1,a+1);
    return(dist[b*W+a]*(1-fx)+dist[b*W+a1]*fx)*(1-fy)+(dist[b1*W+a]*(1-fx)+dist[b1*W+a1]*fx)*fy};
  const PX=(i1-i0+1)*C,PY=(j1-j0+1)*C;const im=x.createImageData(PX,PY);const O=im.data;const mats={};const mat=t=>mats[t]||(mats[t]=mkMat(t));
  const ty=[],wt=[];
  for(let cj=j0;cj<=j1;cj++)for(let ci=i0;ci<=i1;ci++){const own=at(ci,cj);
    if(MK_HARD.has(own)){const td=mkTileData(own,mkVar(ci,cj));const nb=[at(ci-1,cj)!==own,at(ci+1,cj)!==own,at(ci,cj-1)!==own,at(ci,cj+1)!==own];
      for(let y=0;y<C;y++)for(let xx=0;xx<C;xx++){const s=(y*C+xx)*4,o=(((cj-j0)*C+y)*PX+(ci-i0)*C+xx)*4;let k=1;const e=Math.min(nb[0]?xx:99,nb[1]?C-1-xx:99,nb[2]?y:99,nb[3]?C-1-y:99);if(e<3)k=.55+e*.15;
        if(td){O[o]=td[s]*k;O[o+1]=td[s+1]*k;O[o+2]=td[s+2]*k}O[o+3]=255}continue}
    let uni=true;for(let a=-1;a<=1&&uni;a++)for(let b=-1;b<=1;b++){const t=at(ci+a,cj+b);if(t!==own&&!MK_HARD.has(t)){uni=false;break}}
    for(let y=0;y<C;y++)for(let xx=0;xx<C;xx++){const px=ci*C+xx,py=cj*C+y,u=(px+.5)/C,v=(py+.5)/C;let best=own,bw=1,sec=own,sw=0;
      if(!uni){const wx=u+(MKN.a(u*1.1,v*1.1)-.5)*.62+(MKN.c(u*4,v*4)-.5)*.16,wy=v+(MKN.b(u*1.1,v*1.1)-.5)*.62+(MKN.c(u*4+50,v*4)-.5)*.16;
        const gx=Math.max(0,Math.min(W-1.001,wx-.5)),gy=Math.max(0,Math.min(H-1.001,wy-.5));const a=Math.floor(gx),b=Math.floor(gy),fx=gx-a,fy=gy-b;ty.length=0;wt.length=0;
        const add=(t,w)=>{if(MK_HARD.has(t))t=own;const k=ty.indexOf(t);if(k<0){ty.push(t);wt.push(w)}else wt[k]+=w};
        add(at(a,b),(1-fx)*(1-fy));add(at(a+1,b),fx*(1-fy));add(at(a,b+1),(1-fx)*fy);add(at(a+1,b+1),fx*fy);
        bw=-1;sw=-1;for(let k=0;k<ty.length;k++){if(wt[k]>bw){sec=best;sw=bw;best=ty[k];bw=wt[k]}else if(wt[k]>sw){sec=ty[k];sw=wt[k]}}if(sw<0){sec=best;sw=0}}
      const M=mat(best);const ti=((py&255)*256+(px&255))*4;let r=M?M[ti]:80,g=M?M[ti+1]:80,bb=M?M[ti+2]:80;
      const L=.9+rv(u*1.0,v*1.0)*.2;r*=L;g*=L;bb*=L;
      if(best==='a'){const dep=Math.min(1,dv(u,v)/2.5);const k=1-dep*.45;r=r*k;g=g*k;bb=bb*(1-dep*.25);
        if(sec!=='a'&&bw-sw<.2){const f=(.2-(bw-sw))/.2;r+=(225-r)*f*.45;g+=(240-g)*f*.45;bb+=(240-bb)*f*.45}}
      else if(best==='l'){const dep=Math.min(1,dv(u,v));}
      const m=bw-sw;
      if(sec!==best&&m<.24){if(sec==='a'&&best!=='a'){const st=MKN.c(px/5,py/5)>.5;const f=1-m/.24;const sr=st?132:70,sg=st?126:58,sb=st?116:46;r+=(sr-r)*f*.85;g+=(sg-g)*f*.85;bb+=(sb-bb)*f*.85;if(m<.05){r*=.6;g*=.6;bb*=.6}}
        else if(best==='g'&&m<.07){const f=1-m/.07;r+=(34-r)*f*.6;g+=(58-g)*f*.6;bb+=(22-bb)*f*.6}
        else if(sec==='g'&&m<.2){const f=1-m/.2;const k=1-f*.35;r*=k;g*=k;bb*=k}
        else if(best==='.'||sec==='.'){if(best!=='.'&&m<.12){const f=1-m/.12;const k=1-f*.75;r*=k;g*=k;bb*=k}}
        else if(m<.08){const k=.75+m*3;r*=k;g*=k;bb*=k}}
      const o=(((cj-j0)*C+y)*PX+(ci-i0)*C+xx)*4;O[o]=r;O[o+1]=g;O[o+2]=bb;O[o+3]=255}}
  x.putImageData(im,i0*C,j0*C);MK.floorVer=(MK.floorVer||0)+1}

/* ---------- objetos pintados (vista de arriba) ---------- */
const MK_NAT=new Set(['pino','arbol','palmera','arbusto','cactus','flores','hongos','roca','tronco','fogata','barril','caja','carpa','saco','puente','tocon','piedras']);
function mkShadow(cx,x,y,rx,ry,a){const g=cx.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.65,`rgba(0,0,0,${a*.6})`);g.addColorStop(1,'rgba(0,0,0,0)');cx.save();cx.fillStyle=g;cx.translate(x,y);cx.scale(1,ry/rx);cx.translate(-x,-y);cx.beginPath();cx.arc(x,y,rx,0,7);cx.fill();cx.restore()}
function mkBlobs(cx,R,rad,n,pal,out){const B=[[0,0,rad*.58]];for(let i=0;i<n;i++){const a=i/n*6.283+R()*.5,d=rad*(.38+R()*.2);B.push([Math.cos(a)*d,Math.sin(a)*d,rad*(.36+R()*.2)])}
  cx.fillStyle=out;B.forEach(([x,y,r])=>{cx.beginPath();cx.arc(x,y,r+2.2,0,7);cx.fill()});
  B.slice(1).concat([B[0]]).forEach(([x,y,r])=>{const g=cx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,pal[0]);g.addColorStop(.55,pal[1]);g.addColorStop(1,pal[2]);cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()});
  for(let i=0;i<n*9;i++){const b=B[Math.floor(R()*B.length)],a=R()*6.283,d=Math.sqrt(R())*b[2]*.85;const px=b[0]+Math.cos(a)*d,py=b[1]+Math.sin(a)*d;const lt=(px+py)<0;
    cx.fillStyle=lt?'rgba(220,255,170,.22)':'rgba(10,30,5,.25)';cx.beginPath();cx.ellipse(px,py,rad*.06+1,rad*.035+.6,R()*3,0,7);cx.fill()}
  cx.strokeStyle='rgba(10,25,5,.35)';cx.lineWidth=1;B.forEach(([x,y,r])=>{cx.beginPath();cx.arc(x,y,r,.2,1.9);cx.stroke()})}
function mkStoneShape(cx,R,r,col){const n=7+Math.floor(R()*3),P=[];for(let i=0;i<n;i++){const a=i/n*6.283,d=r*(.72+R()*.28);P.push([Math.cos(a)*d,Math.sin(a)*d*.86])}
  cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();const g=cx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);cx.fillStyle=g;cx.fill();cx.strokeStyle='#26231f';cx.lineWidth=Math.max(1,r*.09);cx.stroke();
  cx.save();cx.clip();cx.fillStyle='rgba(255,255,255,.18)';cx.beginPath();cx.moveTo(-r,-r*.1);cx.lineTo(r*.1,-r*.25);cx.lineTo(r*.35,-r);cx.lineTo(-r,-r);cx.closePath();cx.fill();
  cx.strokeStyle='rgba(0,0,0,.28)';cx.lineWidth=Math.max(.8,r*.05);cx.beginPath();cx.moveTo(-r*.2,-r*.15);cx.lineTo(r*.3,r*.2);cx.lineTo(r*.15,r*.6);cx.stroke();cx.restore()}
function mkNat(cx,o){if(!MK_NAT.has(o.k))return false;const C=MK_C;const D=mkObj(o.k);const s=+o.s||D[3]||1;const W=s*C;const R=mkRng(Math.round(o.x*977+o.y*1931+o.k.length*31));
  cx.save();cx.translate(o.x*C,o.y*C);const rot=(+o.r||0)*Math.PI/180;cx.lineJoin='round';cx.lineCap='round';
  if(o.k==='arbol'){const rad=W*.56;mkShadow(cx,rad*.28,rad*.32,rad*1.08,rad*.95,.42);cx.rotate(R()*6);
    const P=[['#9cc15a','#5b8a33','#2d5221'],['#a7c763','#6a9238','#34581f'],['#8fb85a','#4f7e33','#24461d'],['#c2b04f','#8a8a35','#4a5a20']];mkBlobs(cx,R,rad,10,P[Math.floor(R()*(R()<.85?3:4))],'#1c3012')}
  else if(o.k==='arbusto'){const rad=W*.4;mkShadow(cx,rad*.25,rad*.3,rad*1.05,rad*.9,.35);mkBlobs(cx,R,rad,5,['#a9cf6a','#6c9a3d','#365e22'],'#1f3514');
    if(R()<.4)for(let i=0;i<6;i++){cx.fillStyle='#b4362f';cx.beginPath();cx.arc((R()-.5)*rad,(R()-.5)*rad,1.6,0,7);cx.fill()}}
  else if(o.k==='pino'){const rad=W*.5;mkShadow(cx,rad*.3,rad*.35,rad*1.05,rad*.9,.42);cx.rotate(R()*6);const L=[[1,'#1b3a22'],[.8,'#24492a'],[.6,'#2f5c33'],[.38,'#3f7440'],[.18,'#52884d']];
    L.forEach(([k,c],li)=>{const r=rad*k,n=9;cx.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*6.283+li*.3,d=i%2?r*.62:r;cx.lineTo(Math.cos(a)*d,Math.sin(a)*d)}cx.closePath();cx.fillStyle=c;cx.fill();if(li===0){cx.strokeStyle='#0f2414';cx.lineWidth=1.6;cx.stroke()}
      cx.strokeStyle='rgba(180,230,160,.18)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<n;i++){const a=i/n*6.283+li*.3;cx.moveTo(0,0);cx.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.9)}cx.stroke()})}
  else if(o.k==='palmera'){const rad=W*.55;mkShadow(cx,rad*.3,rad*.3,rad,rad*.85,.35);cx.rotate(R()*6);const n=7;
    for(let i=0;i<n;i++){const a=i/n*6.283+R()*.3,ex=Math.cos(a)*rad,ey=Math.sin(a)*rad,nx=-Math.sin(a)*rad*.22,ny=Math.cos(a)*rad*.22;
      cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(ex*.5+nx,ey*.5+ny,ex,ey);cx.quadraticCurveTo(ex*.5-nx,ey*.5-ny,0,0);cx.fillStyle=i%2?'#5e9a3a':'#4c8530';cx.fill();cx.strokeStyle='#22401a';cx.lineWidth=1.2;cx.stroke();
      cx.strokeStyle='rgba(230,255,180,.35)';cx.beginPath();cx.moveTo(0,0);cx.lineTo(ex*.92,ey*.92);cx.stroke()}
    cx.fillStyle='#7a5a35';cx.beginPath();cx.arc(0,0,rad*.12,0,7);cx.fill();cx.strokeStyle='#3a2814';cx.stroke()}
  else if(o.k==='cactus'){const r=W*.3;mkShadow(cx,r*.4,r*.4,r*1.2,r,.35);const g=cx.createRadialGradient(-r*.3,-r*.3,1,0,0,r);g.addColorStop(0,'#8cc069');g.addColorStop(1,'#3c6e2c');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.strokeStyle='#1d3a16';cx.lineWidth=1.5;cx.stroke();
    cx.strokeStyle='rgba(20,50,15,.6)';cx.lineWidth=1;for(let i=0;i<8;i++){const a=i/8*6.283;cx.beginPath();cx.moveTo(Math.cos(a)*r*.25,Math.sin(a)*r*.25);cx.lineTo(Math.cos(a)*r*.95,Math.sin(a)*r*.95);cx.stroke()}
    cx.fillStyle='#f3e7b5';for(let i=0;i<16;i++){const a=i/16*6.283+.2,d=r*(.5+(i%2)*.3);cx.fillRect(Math.cos(a)*d,Math.sin(a)*d,1.2,1.2)}}
  else if(o.k==='flores'){const r=W*.42;for(let i=0;i<14;i++){const a=R()*6.283,d=Math.sqrt(R())*r;cx.fillStyle=R()<.5?'#3f6f2a':'#5a8f3a';cx.beginPath();cx.ellipse(Math.cos(a)*d,Math.sin(a)*d,3,1.6,R()*3,0,7);cx.fill()}
    const cols=['#f2c94c','#e86f8a','#ffffff','#a77de8','#f28b30'];for(let i=0;i<9;i++){const a=R()*6.283,d=Math.sqrt(R())*r*.9,px=Math.cos(a)*d,py=Math.sin(a)*d,c=cols[Math.floor(R()*cols.length)];
      for(let k=0;k<5;k++){const b=k/5*6.283;cx.fillStyle=c;cx.beginPath();cx.arc(px+Math.cos(b)*2,py+Math.sin(b)*2,1.6,0,7);cx.fill()}cx.fillStyle='#d99b1a';cx.beginPath();cx.arc(px,py,1.1,0,7);cx.fill()}}
  else if(o.k==='hongos'){const r=W*.36;for(let i=0;i<5;i++){const px=(R()-.5)*r*1.4,py=(R()-.5)*r*1.4,cr=r*(.22+R()*.18);mkShadow(cx,px+2,py+2,cr*1.2,cr,.35);
      const g=cx.createRadialGradient(px-cr*.3,py-cr*.3,1,px,py,cr);g.addColorStop(0,'#e0574a');g.addColorStop(1,'#8a2018');cx.fillStyle=g;cx.beginPath();cx.arc(px,py,cr,0,7);cx.fill();cx.strokeStyle='#3a0d08';cx.lineWidth=1;cx.stroke();
      cx.fillStyle='#fbefd8';for(let k=0;k<4;k++){cx.beginPath();cx.arc(px+(R()-.5)*cr,py+(R()-.5)*cr,cr*.14,0,7);cx.fill()}}}
  else if(o.k==='roca'){const r=W*.42;mkShadow(cx,r*.3,r*.35,r*1.15,r*.95,.45);cx.rotate(rot+R()*6);mkStoneShape(cx,R,r,['#b2ad9f','#6a655b']);
    if(R()<.5){cx.fillStyle='rgba(95,140,55,.55)';cx.beginPath();cx.ellipse(-r*.3,r*.3,r*.3,r*.15,.5,0,7);cx.fill()}}
  else if(o.k==='piedras'){const r=W*.45;for(let i=0;i<4;i++){cx.save();const px=(R()-.5)*r*1.2,py=(R()-.5)*r*1.2,pr=r*(.2+R()*.16);mkShadow(cx,px+2,py+2,pr*1.2,pr,.35);cx.translate(px,py);mkStoneShape(cx,R,pr,['#a9a496','#6d685e']);cx.restore()}}
  else if(o.k==='tronco'||o.k==='tocon'){if(o.k==='tocon'){const r=W*.3;mkShadow(cx,r*.4,r*.4,r*1.2,r,.4);cx.fillStyle='#4a3019';cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.strokeStyle='#241509';cx.lineWidth=1.6;cx.stroke();
      cx.fillStyle='#c79e66';cx.beginPath();cx.arc(0,0,r*.78,0,7);cx.fill();cx.strokeStyle='rgba(110,70,30,.6)';cx.lineWidth=1;for(let k=1;k<4;k++){cx.beginPath();cx.arc(0,0,r*.78*k/4,0,7);cx.stroke()}}
    else{const L=W*1.5,T=W*.42;cx.rotate(rot);mkShadow(cx,4,6,L*.55,T*.75,.4);const g=cx.createLinearGradient(0,-T/2,0,T/2);g.addColorStop(0,'#9a7146');g.addColorStop(.45,'#6e4a28');g.addColorStop(1,'#3e2814');
      cx.fillStyle=g;cx.beginPath();cx.moveTo(-L/2,-T/2);cx.lineTo(L/2,-T/2);cx.ellipse(L/2,0,T*.22,T/2,0,-Math.PI/2,Math.PI/2);cx.lineTo(-L/2,T/2);cx.closePath();cx.fill();cx.strokeStyle='#22140a';cx.lineWidth=1.6;cx.stroke();
      cx.strokeStyle='rgba(30,15,5,.55)';cx.lineWidth=1;for(let i=0;i<6;i++){const yy=(R()-.5)*T*.8,x0=-L/2+R()*L*.4;cx.beginPath();cx.moveTo(x0,yy);cx.lineTo(x0+L*(.3+R()*.4),yy+(R()-.5)*2);cx.stroke()}
      cx.fillStyle='#c79e66';cx.beginPath();cx.ellipse(-L/2,0,T*.22,T/2,0,0,7);cx.fill();cx.strokeStyle='#4a2e14';cx.lineWidth=1.2;cx.stroke();cx.strokeStyle='rgba(110,70,30,.6)';cx.lineWidth=.8;for(let k=1;k<3;k++){cx.beginPath();cx.ellipse(-L/2,0,T*.22*k/3,T/2*k/3,0,0,7);cx.stroke()}}}
  else if(o.k==='fogata'){const r=W*.42;const gl=cx.createRadialGradient(0,0,r*.2,0,0,r*3);gl.addColorStop(0,'rgba(255,180,80,.6)');gl.addColorStop(.4,'rgba(255,150,50,.25)');gl.addColorStop(1,'rgba(255,120,30,0)');cx.fillStyle=gl;cx.beginPath();cx.arc(0,0,r*3,0,7);cx.fill();
    cx.fillStyle='#2a221c';cx.beginPath();cx.arc(0,0,r*.78,0,7);cx.fill();for(let i=0;i<10;i++){const a=i/10*6.283,px=Math.cos(a)*r*.82,py=Math.sin(a)*r*.82;cx.save();cx.translate(px,py);mkStoneShape(cx,R,r*.2,['#a8a397','#5f5a51']);cx.restore()}
    cx.strokeStyle='#4a2e14';cx.lineWidth=r*.18;[[.6,-.4],[-.5,-.5],[.1,.7]].forEach(([a,b])=>{cx.beginPath();cx.moveTo(-a*r*.6,-b*r*.6);cx.lineTo(a*r*.6,b*r*.6);cx.stroke()});
    const f=cx.createRadialGradient(0,0,1,0,0,r*.6);f.addColorStop(0,'#fff6c2');f.addColorStop(.35,'#ffc23d');f.addColorStop(.75,'#f0641c');f.addColorStop(1,'rgba(200,50,10,0)');cx.fillStyle=f;cx.beginPath();
    for(let i=0;i<14;i++){const a=i/14*6.283,d=i%2?r*.3:r*(.5+R()*.15);cx.lineTo(Math.cos(a)*d,Math.sin(a)*d)}cx.closePath();cx.fill()}
  else if(o.k==='barril'){const r=W*.36;mkShadow(cx,r*.35,r*.4,r*1.2,r,.45);cx.fillStyle='#6e4523';cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.strokeStyle='#2a2a2a';cx.lineWidth=r*.16;cx.beginPath();cx.arc(0,0,r*.92,0,7);cx.stroke();
    cx.fillStyle='#9a6a3a';cx.beginPath();cx.arc(0,0,r*.72,0,7);cx.fill();cx.strokeStyle='rgba(50,25,8,.6)';cx.lineWidth=1;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(i*r*.26,-Math.sqrt(Math.max(0,r*r*.5-i*i*r*r*.07)));cx.lineTo(i*r*.26,Math.sqrt(Math.max(0,r*r*.5-i*i*r*r*.07)));cx.stroke()}
    cx.strokeStyle='#3a3a3a';cx.lineWidth=r*.1;cx.beginPath();cx.arc(0,0,r*.72,0,7);cx.stroke();cx.fillStyle='#2a1a0c';cx.beginPath();cx.arc(r*.3,-r*.2,r*.08,0,7);cx.fill()}
  else if(o.k==='caja'){const w=W*.74;cx.rotate(rot);mkShadow(cx,w*.15,w*.2,w*.7,w*.6,.45);cx.fillStyle='#a77a45';cx.fillRect(-w/2,-w/2,w,w);cx.strokeStyle='rgba(60,35,12,.55)';cx.lineWidth=1;for(let i=1;i<4;i++){cx.beginPath();cx.moveTo(-w/2,-w/2+i*w/4);cx.lineTo(w/2,-w/2+i*w/4);cx.stroke()}
    cx.strokeStyle='#5a3a1a';cx.lineWidth=w*.1;cx.strokeRect(-w/2+w*.05,-w/2+w*.05,w*.9,w*.9);cx.beginPath();cx.moveTo(-w*.4,-w*.4);cx.lineTo(w*.4,w*.4);cx.stroke();cx.strokeStyle='#2a1a0a';cx.lineWidth=1.4;cx.strokeRect(-w/2,-w/2,w,w)}
  else if(o.k==='carpa'){const w=W*.8,h=W*.62;cx.rotate(rot);mkShadow(cx,w*.12,h*.25,w*.62,h*.62,.4);cx.strokeStyle='rgba(60,40,20,.7)';cx.lineWidth=1;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{cx.beginPath();cx.moveTo(a*w*.45,b*h*.45);cx.lineTo(a*w*.6,b*h*.62);cx.stroke();cx.fillStyle='#3a2a1a';cx.fillRect(a*w*.6-1.5,b*h*.62-1.5,3,3)});
    cx.fillStyle='#d4b47a';cx.beginPath();cx.moveTo(-w/2,-h/2);cx.lineTo(w/2,-h/2);cx.lineTo(w/2,0);cx.lineTo(-w/2,0);cx.closePath();cx.fill();cx.fillStyle='#a8854c';cx.beginPath();cx.moveTo(-w/2,0);cx.lineTo(w/2,0);cx.lineTo(w/2,h/2);cx.lineTo(-w/2,h/2);cx.closePath();cx.fill();
    cx.strokeStyle='#3e2a12';cx.lineWidth=1.6;cx.strokeRect(-w/2,-h/2,w,h);cx.beginPath();cx.moveTo(-w/2,0);cx.lineTo(w/2,0);cx.stroke();cx.strokeStyle='rgba(80,55,25,.35)';cx.lineWidth=1;for(let i=1;i<6;i++){cx.beginPath();cx.moveTo(-w/2+i*w/6,-h/2);cx.lineTo(-w/2+i*w/6,h/2);cx.stroke()}
    cx.fillStyle='#2a1c0e';cx.beginPath();cx.moveTo(-w/2,-h*.18);cx.lineTo(-w/2-w*.08,0);cx.lineTo(-w/2,h*.18);cx.closePath();cx.fill()}
  else if(o.k==='saco'){const w=W*.5,h=W*1.05;cx.rotate(rot);mkShadow(cx,3,5,w*.75,h*.55,.4);const rr=(x0,y0,ww,hh,rd)=>{cx.beginPath();cx.moveTo(x0+rd,y0);cx.arcTo(x0+ww,y0,x0+ww,y0+hh,rd);cx.arcTo(x0+ww,y0+hh,x0,y0+hh,rd);cx.arcTo(x0,y0+hh,x0,y0,rd);cx.arcTo(x0,y0,x0+ww,y0,rd);cx.closePath()};
    const cols=[['#a8552a','#7a3a1a'],['#4f6a8a','#33475e'],['#6b7a3a','#4a5626']][Math.floor(R()*3)];rr(-w/2,-h/2,w,h,w*.25);cx.fillStyle=cols[0];cx.fill();cx.strokeStyle='#2a160a';cx.lineWidth=1.5;cx.stroke();
    cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=1;for(let i=1;i<4;i++){cx.beginPath();cx.moveTo(-w/2+3,-h/2+h*.3+i*h*.16);cx.lineTo(w/2-3,-h/2+h*.3+i*h*.16);cx.stroke()}
    rr(-w/2+1,-h/2+1,w-2,h*.28,w*.22);cx.fillStyle='#e6d2a8';cx.fill();cx.strokeStyle='#6a5232';cx.stroke();rr(-w*.32,-h/2+h*.04,w*.64,h*.17,w*.12);cx.fillStyle='#f4ead2';cx.fill();cx.strokeStyle='rgba(0,0,0,.25)';cx.stroke()}
  else if(o.k==='puente'){const w=W*.42,h=W;cx.rotate(rot);mkShadow(cx,6,0,w*.85,h*.55,.45);cx.fillStyle='#8f8a80';cx.fillRect(-w/2,-h/2,w,h);
    const bh=w*.2;for(let yy=-h/2,r=0;yy<h/2;yy+=bh,r++){const off=r%2?w*.18:0;for(let xx=-w/2-off;xx<w/2;xx+=w*.36){const l=Math.round(130+((r*7+Math.round(xx))%5)*8);cx.fillStyle=`rgb(${l},${l-4},${l-12})`;cx.fillRect(Math.max(-w/2,xx)+1,yy+1,Math.min(w/2,xx+w*.36)-Math.max(-w/2,xx)-2,bh-2)}}
    [-1,1].forEach(sd=>{const g=cx.createLinearGradient(sd*w/2,0,sd*(w/2+w*.16),0);g.addColorStop(0,'#bcb6a8');g.addColorStop(1,'#6e695f');cx.fillStyle=g;cx.fillRect(sd>0?w/2-w*.02:-w/2-w*.14,-h/2,w*.16,h);cx.strokeStyle='#2a2723';cx.lineWidth=1.4;cx.strokeRect(sd>0?w/2-w*.02:-w/2-w*.14,-h/2,w*.16,h);
      [-1,1].forEach(e=>{cx.fillStyle='#a19b8e';cx.fillRect(sd*(w/2+w*.05)-w*.13,e*h/2-w*.13,w*.26,w*.26);cx.strokeRect(sd*(w/2+w*.05)-w*.13,e*h/2-w*.13,w*.26,w*.26)})});
    cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=1.2;cx.strokeRect(-w/2,-h/2,w,h)}
  cx.restore();return true}

/* ======= 🖌️ Estilos de mapa: pintado, pergamino, mazmorra oscura, plano azul, tinta ======= */
const MK_STY=[['pint','🎨 Pintado'],['perg','📜 Pergamino'],['dark','🕯️ Mazmorra oscura'],['blue','📘 Plano azul'],['ink','✒️ Tinta']];
function mkStyleFx(cx,d){const st=d.style;if(!st||st==='pint')return;const cv=cx.canvas;if(!cv||!cv.width||cv.id==='mkCv')return;const W=cv.width,H=cv.height;let im;try{im=cx.getImageData(0,0,W,H)}catch(e){return}
  const P=im.data,k=W/(d.w*MK_C),C=MK_C;const lerp=(a,b,t)=>a+(b-a)*t;
  if(st==='perg'){const ink=[58,38,20],mid=[176,138,88],pap=[239,224,188];const em=Math.min(W,H)*.06;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;const l=(P[i]*.3+P[i+1]*.59+P[i+2]*.11)/255;let t=Math.max(0,Math.min(1,(l-.1)*1.45));
      const A=t<.5?ink:mid,B=t<.5?mid:pap,u=t<.5?t*2:(t-.5)*2;const n=.93+MKN.a(x/(k*7),y/(k*7))*.09+MKN.c(x/(k*1.6),y/(k*1.6))*.05;
      let r=lerp(A[0],B[0],u)*n,g=lerp(A[1],B[1],u)*n,b=lerp(A[2],B[2],u)*n;const e=Math.min(x,y,W-1-x,H-1-y)/em;if(e<1){const f=.45+.55*Math.pow(e,.7);r*=f;g*=f*.92;b*=f*.8}
      P[i]=r;P[i+1]=g;P[i+2]=b}
    cx.putImageData(im,0,0);return}
  if(st==='blue'||st==='ink'){const L=new Float32Array(W*H),Wm=new Uint8Array(W*H);for(let i=0,j=0;i<P.length;i+=4,j++){L[j]=(P[i]*.3+P[i+1]*.59+P[i+2]*.11)/255;Wm[j]=P[i+2]>P[i]+22&&P[i+2]>=P[i+1]-4?1:P[i]>190&&P[i+1]<150&&P[i+2]<80?2:0}const blue=st==='blue';
    const cellOf=(x,y)=>{const ci=Math.min(d.w-1,Math.floor(x/k/C)),cj=Math.min(d.h-1,Math.floor(y/k/C));return d.fl[cj*d.w+ci]||'.'};
    const s2=Math.max(1,Math.round(k));for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,j=y*W+x;const xa=Math.max(0,x-s2),xb=Math.min(W-1,x+s2),ya=Math.max(0,y-s2),yb=Math.min(H-1,y+s2);
      const gx=L[y*W+xb]-L[y*W+xa],gy=L[yb*W+x]-L[ya*W+x];const g=Math.sqrt(gx*gx+gy*gy);let e=Math.max(0,Math.min(1,(g-.18)*3.4));const ct=cellOf(x,y);if(L[j]<.17&&ct!=='.')e=Math.max(e,.9);
      const m=Wm[j];if(m!==Wm[y*W+xb]||m!==Wm[yb*W+x])e=1;const t=ct==='.'?'.':m===1?'a':m===2?'l':'x';
      if(blue){let c=t==='.'?[52,110,178]:t==='a'||t==='l'?[160,196,232]:[255,255,255];if(t==='.'){P[i]=c[0];P[i+1]=c[1];P[i+2]=c[2];continue}
        P[i]=lerp(c[0],52,e);P[i+1]=lerp(c[1],110,e);P[i+2]=lerp(c[2],178,e)}
      else{const tone=t==='a'?.86:t==='l'?.7:t==='c'?.92:1;const v=248*tone*(1-e)+20*e;P[i]=v;P[i+1]=v*.985;P[i+2]=v*.95}}
    cx.putImageData(im,0,0);cx.save();cx.strokeStyle=blue?'rgba(52,110,178,.4)':'rgba(30,30,30,.16)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<=d.w;i++){cx.moveTo(i*C,0);cx.lineTo(i*C,d.h*C)}for(let j=0;j<=d.h;j++){cx.moveTo(0,j*C);cx.lineTo(d.w*C,j*C)}cx.stroke();
    const at=(i,j)=>i<0||j<0||i>=d.w||j>=d.h?'.':d.fl[j*d.w+i];const R=mkRng(d.w*31+d.h);cx.lineCap='round';
    if(!blue){/* agua con ondas y vacío rayado, como dibujado a mano */
      cx.strokeStyle='rgba(40,40,40,.45)';cx.lineWidth=1;for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)if(at(i,j)==='a'){const y0=(j+.3+R()*.4)*C,x0=(i+.15)*C;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(x0+C*.18,y0-4,x0+C*.35,y0);cx.quadraticCurveTo(x0+C*.52,y0+4,x0+C*.7,y0);cx.stroke()}
      cx.strokeStyle='rgba(25,25,25,.75)';cx.lineWidth=1.1;
      for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++){if(at(i,j)!=='.')continue;let near=false;for(let a=-1;a<=1&&!near;a++)for(let b=-1;b<=1;b++)if(at(i+a,j+b)!=='.'){near=true;break}if(!near)continue;
        for(let q=0;q<3;q++){const cx0=(i+R())*C,cy0=(j+R())*C,an=R()*3.14,ln=C*.32;cx.beginPath();for(let m=-1;m<=1;m++){const ox=Math.cos(an+1.57)*m*4,oy=Math.sin(an+1.57)*m*4;cx.moveTo(cx0+ox-Math.cos(an)*ln/2,cy0+oy-Math.sin(an)*ln/2);cx.lineTo(cx0+ox+Math.cos(an)*ln/2,cy0+oy+Math.sin(an)*ln/2)}cx.stroke()}}}
    cx.restore();return}
  if(st==='dark'){const lw=Math.max(1,Math.ceil(W/6)),lh=Math.max(1,Math.ceil(H/6));const lc=document.createElement('canvas');lc.width=lw;lc.height=lh;const lx=lc.getContext('2d');if(!lx)return;
    const sx=lw/(d.w*C),sy=lh/(d.h*C);lx.globalCompositeOperation='lighter';const light=(x,y,r,a)=>{const g=lx.createRadialGradient(x*sx,y*sy,0,x*sx,y*sy,r*sx);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.5,`rgba(255,255,255,${a*.45})`);g.addColorStop(1,'rgba(255,255,255,0)');lx.fillStyle=g;lx.fillRect(0,0,lw,lh)};
    const LR={fogata:[6,1],vela:[2.5,.8],orbe:[2.2,.7],pocion:[1,.4],fuente:[2,.35],tesoro:[1.2,.35]};d.objs.forEach(o=>{const v=LR[o.k];if(v)light(o.x*C,o.y*C,v[0]*C,v[1])});
    for(let j=0;j<d.h;j++)for(let i=0;i<d.w;i++)if(d.fl[j*d.w+i]==='l')light((i+.5)*C,(j+.5)*C,1.8*C,.35);
    const LD=lx.getImageData(0,0,lw,lh).data;const LA=(fx,fy)=>{const x0=Math.max(0,Math.min(lw-1,Math.floor(fx))),y0=Math.max(0,Math.min(lh-1,Math.floor(fy))),x1=Math.min(lw-1,x0+1),y1=Math.min(lh-1,y0+1),u=Math.max(0,Math.min(1,fx-x0)),v=Math.max(0,Math.min(1,fy-y0));const a=n=>LD[n*4+3];return((a(y0*lw+x0)*(1-u)+a(y0*lw+x1)*u)*(1-v)+(a(y1*lw+x0)*(1-u)+a(y1*lw+x1)*u)*v)/255};
    for(let y=0;y<H;y++){const fy=y/H*lh-.5;for(let x=0;x<W;x++){const i=(y*W+x)*4;const lv=Math.min(1,LA(x/W*lw-.5,fy)*1.15);
      const r=P[i],g=P[i+1],b=P[i+2],gr=(r+g+b)/3;const amb=.34;const dr=lerp(gr,r,.6)*amb*.9,dg=lerp(gr,g,.6)*amb*.95,db=lerp(gr,b,.6)*amb*1.15;
      P[i]=lerp(dr,Math.min(255,r*1.12),lv);P[i+1]=lerp(dg,g*.98,lv);P[i+2]=lerp(db,b*.78,lv)}}
    cx.putImageData(im,0,0);cx.save();cx.setTransform(1,0,0,1,0,0);const g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.hypot(W,H)*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.restore()}}
(function(){const b=$('mk3d');if(!b||$('mkSty'))return;const s=document.createElement('select');s.id='mkSty';s.title='Estilo del mapa';s.innerHTML=MK_STY.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('');b.after(s);
  s.onchange=()=>{if(!MK.d)return;MK.d.style=s.value;mkChanged();toast('Estilo: '+MK_STY.find(x=>x[0]===s.value)[1]+' (así se manda a la mesa)')}})();

/* ======= 🖼️ Imágenes propias (PNG) para el creador de mapas ======= */
MK.as={};MK.asImg={};MK.asVer=0;
function mkAsKey(id){return'u:'+id}
function mkAsLocal(){try{return JSON.parse(localStorage.getItem('mkAssets')||'{}')||{}}catch(e){return{}}}
function mkAsStore(){try{localStorage.setItem('mkAssets',JSON.stringify(MK.as))}catch(e){}}
function mkAsReg(id,a){if(!a||!a.img)return;MK.as[id]=a;const k=mkAsKey(id);const D=[k,a.n||'Imagen',null,+a.s||1,'🖼️'];const i=MK_OBJS.findIndex(o=>o[0]===k);if(i>=0)MK_OBJS[i]=D;else MK_OBJS.push(D);
  if(MK.objPics)MK.objPics[k]=a.img;if(!MK.asImg[id]||MK.asImg[id]._src!==a.img){const im=new Image();im._src=a.img;im.onload=()=>{MK.asVer++;try{if(MK.open&&MK.d)mkDraw()}catch(e){}};im.src=a.img;MK.asImg[id]=im}}
function mkAsUnreg(id){delete MK.as[id];delete MK.asImg[id];const i=MK_OBJS.findIndex(o=>o[0]===mkAsKey(id));if(i>=0)MK_OBJS.splice(i,1);MK.asVer++}
function mkAsDraw(cx,o){const id=String(o.k).slice(2);const im=MK.asImg[id];const C=MK_C;const D=mkObj(o.k);const s=+o.s||D[3]||1;const W=s*C;
  cx.save();cx.translate(o.x*C,o.y*C);cx.rotate((+o.r||0)*Math.PI/180);
  if(im&&im.complete&&im.naturalWidth){const ar=im.naturalWidth/im.naturalHeight;const w=ar>=1?W:W*ar,h=ar>=1?W/ar:W;cx.shadowColor='rgba(0,0,0,.4)';cx.shadowBlur=W*.06;cx.shadowOffsetY=W*.03;cx.drawImage(im,-w/2,-h/2,w,h)}
  else{cx.strokeStyle='rgba(255,255,255,.5)';cx.setLineDash([4,4]);cx.strokeRect(-W/2+2,-W/2+2,W-4,W-4)}cx.restore();return true}
const _mkNatA=mkNat;mkNat=function(cx,o){if(o&&String(o.k).startsWith('u:'))return mkAsDraw(cx,o);return _mkNatA(cx,o)};
function mkAsSave(id){const a=MK.as[id];mkAsStore();if(MESA.db&&MESA.uid){const ref=MESA.db.doc(`data/users/${MESA.uid}/mkassets/${id}`);(a?ref.set(a):ref.set({gone:1,at:Date.now()})).catch(()=>toast('No se pudo guardar la imagen en tu cuenta'))}}
function mkAsShrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{let mx=512;const go=()=>{const k=Math.min(1,mx/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
      const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);let u=c.toDataURL('image/png');if(u.length>650000){const w=c.toDataURL('image/webp',.9);if(w.startsWith('data:image/webp')&&w.length<u.length)u=w}
      if(u.length>650000&&mx>160){mx=Math.round(mx*.7);return go()}res(u)};go()};im.src=fr.result};fr.readAsDataURL(file)})}
function mkAsUpload(){const i=document.createElement('input');i.type='file';i.accept='image/png,image/webp,image/gif,image/*';i.multiple=true;
  i.onchange=async()=>{const fs=[...(i.files||[])].slice(0,30);if(!fs.length)return;let ok=0,last='';
    for(const f of fs){try{const img=await mkAsShrink(f);const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);const n=String(f.name||'Imagen').replace(/\.[a-z0-9]+$/i,'').replace(/[_-]+/g,' ').trim().slice(0,30)||'Imagen';
      mkAsReg(id,{n,img,s:1,at:Date.now()});mkAsSave(id);ok++;last=mkAsKey(id)}catch(e){toast('No pude leer '+(f.name||'la imagen'))}}
    if(!ok)return;MK.tool='obj';MK.obj=last;try{mkRenderTools()}catch(e){}mkRenderPal();
    if(ok===1){const id=last.slice(2);const a=MK.as[id];try{const v=await cmbForm('🖼️ Imagen nueva',`<img src="${a.img}" style="max-width:120px;max-height:120px;display:block;margin:0 auto 8px;background:repeating-conic-gradient(#888 0 25%,#bbb 0 50%) 0 0/16px 16px;border-radius:8px">
        <label>Nombre<input name="n" maxlength="30" value="${esc(a.n)}"></label><label>Tamaño en casillas<select name="s">${[1,2,3,4,5,6].map(n=>`<option value="${n}">${n} × ${n}</option>`).join('')}</select></label>`,'Guardar');
      if(v){a.n=String(v.n||a.n).trim().slice(0,30)||a.n;a.s=+v.s||1;mkAsReg(id,a);mkAsSave(id);mkRenderPal()}}catch(e){}}
    toast(ok===1?'🖼️ Lista: tocá en el mapa dónde la ponés':'🖼️ Subiste '+ok+' imágenes: están al principio de Objetos')};i.click()}
const _mkPalA=mkRenderPal;mkRenderPal=function(){_mkPalA();try{if(MK.tool!=='obj')return;const P=$('mkPal');P.querySelectorAll('[data-ob^="u:"]').forEach(b=>b.remove());const ids=Object.keys(MK.as).sort((a,b)=>(+MK.as[a].at||0)-(+MK.as[b].at||0));
    const own=ids.map(id=>{const k=mkAsKey(id),a=MK.as[id];return`<button class="mkOb mkAs${MK.obj===k?' on':''}" data-ob="${k}" title="${esc(a.n)}"><img alt="" src="${a.img}"><small>${esc(a.n)}</small><i data-asdel="${id}" title="Borrar imagen">✕</i></button>`}).join('');
    P.insertAdjacentHTML('afterbegin',`<button class="mkOb mkAsUp" data-asup="1" title="Subir imágenes PNG"><span>➕</span><small>Subir PNG</small></button>${own}${own?'<span class="mkSep"></span>':''}`);
    P.querySelector('[data-asup]').onclick=mkAsUpload;
    P.querySelectorAll('[data-ob^="u:"]').forEach(b=>b.onclick=e=>{const del=e.target.closest('[data-asdel]');if(del){e.stopPropagation();const id=del.dataset.asdel;const a=MK.as[id];
        if(!b.classList.contains('armDel')){b.classList.add('armDel');toast('Tocá ✕ otra vez para borrar “'+(a&&a.n||'')+'”');setTimeout(()=>b.classList.remove('armDel'),3000);return}
        mkAsUnreg(id);mkAsSave(id);if(MK.d){MK.d.objs=MK.d.objs.filter(o=>o.k!==mkAsKey(id));mkChanged()}mkRenderPal();toast('Imagen borrada');return}
      MK.obj=b.dataset.ob;mkRenderPal();toast('Tocá en el mapa dónde la ponés')})}catch(e){}};
const _mkSyncA=mkSync;mkSync=function(){const first=!MK.asSynced&&MESA.db&&MESA.uid;_mkSyncA();if(!first)return;MK.asSynced=true;
  try{MESA.db.collection(`data/users/${MESA.uid}/mkassets`).onSnapshot(s=>{let ch=false;s.docs.forEach(doc=>{if(!doc.exists)return;const v=doc.data()||{};const id=doc.id;
      if(v.gone){if(MK.as[id]){mkAsUnreg(id);ch=true}return}if(!MK.as[id]||(+MK.as[id].at||0)<(+v.at||0)){mkAsReg(id,v);ch=true}});if(ch){mkAsStore();try{if(MK.open&&MK.tool==='obj')mkRenderPal();if(MK.open)mkDraw()}catch(e){}}},()=>{})}catch(e){}};
(function(){const L=mkAsLocal();Object.entries(L).forEach(([id,a])=>mkAsReg(id,a))})();
