/* ================= 🪄 Casa automática: se fija en el dibujo del mapa, saca el contorno, la puerta y el material, y la levanta estilo medieval ================= */
/* ---- texturas hechas a mano (madera, entramado, piedra, tejas, paja, pizarra) ---- */
function zBldCv(kind){Z3.bcv=Z3.bcv||{};if(Z3.bcv[kind])return Z3.bcv[kind];const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');let sd=kind.length*977+13;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const noise=(n,a)=>{for(let i=0;i<n;i++){x.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},${a*(.5+rnd())})`;x.fillRect(rnd()*N,rnd()*N,1+rnd()*2,1+rnd()*3)}};
  if(kind==='madera'){/* tablas verticales */const n=8,w=N/n;for(let i=0;i<n;i++){x.fillStyle=`hsl(${24+rnd()*8},${32+rnd()*12}%,${24+rnd()*9}%)`;x.fillRect(i*w,0,w,N);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;for(let k=0;k<6;k++){x.beginPath();const xx=i*w+3+rnd()*(w-6);x.moveTo(xx,0);x.bezierCurveTo(xx+rnd()*4-2,N/3,xx+rnd()*4-2,N*2/3,xx+rnd()*3-1,N);x.stroke()}
      x.fillStyle='rgba(0,0,0,.55)';x.fillRect(i*w,0,2,N);if(rnd()<.6){x.fillStyle='rgba(30,18,8,.55)';x.beginPath();x.ellipse(i*w+w/2,rnd()*N,3,5,0,0,7);x.fill()}}
    x.fillStyle='rgba(20,12,6,.6)';x.fillRect(0,N*.12,N,7);x.fillRect(0,N*.82,N,7);noise(900,.04)}
  else if(kind==='entramado'){/* yeso con vigas de madera (casa medieval) */x.fillStyle='#d8cdb4';x.fillRect(0,0,N,N);noise(2600,.05);for(let i=0;i<40;i++){x.fillStyle=`rgba(120,100,70,${.04+rnd()*.05})`;x.beginPath();x.arc(rnd()*N,rnd()*N,6+rnd()*18,0,7);x.fill()}
    const beam=(x0,y0,x1,y1,w)=>{x.strokeStyle='#4a2f1a';x.lineWidth=w;x.lineCap='butt';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;x.beginPath();x.moveTo(x0,y0+w/3);x.lineTo(x1,y1+w/3);x.stroke()};
    beam(0,6,N,6,12);beam(0,N-6,N,N-6,12);beam(0,N/2,N,N/2,10);beam(6,0,6,N,12);beam(N/2,0,N/2,N,10);beam(N-6,0,N-6,N,12);beam(12,N/2-4,N/2-6,10,9);beam(N/2+6,N/2+4,N-12,N-10,9)}
  else if(kind==='piedra'){const S0=zStoneCv();x.drawImage(S0,0,0,N,N);x.fillStyle='rgba(140,130,115,.18)';x.fillRect(0,0,N,N)}
  else if(kind==='tejas'){/* tejas de barro */x.fillStyle='#5a2a18';x.fillRect(0,0,N,N);const rows=8,rh=N/rows,tw=N/8;for(let r=0;r<rows;r++){const off=r%2?tw/2:0;for(let i=-1;i<9;i++){const xx=i*tw+off;const l=34+rnd()*12;const g=x.createLinearGradient(xx,0,xx+tw,0);g.addColorStop(0,`hsl(${12+rnd()*8},55%,${l-10}%)`);g.addColorStop(.5,`hsl(${14+rnd()*8},58%,${l+6}%)`);g.addColorStop(1,`hsl(${12+rnd()*8},55%,${l-12}%)`);
      x.fillStyle=g;x.beginPath();x.moveTo(xx+1,r*rh);x.lineTo(xx+tw-1,r*rh);x.lineTo(xx+tw-1,r*rh+rh-3);x.quadraticCurveTo(xx+tw/2,r*rh+rh+3,xx+1,r*rh+rh-3);x.closePath();x.fill()}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,r*rh+rh-2,N,2)}noise(700,.04)}
  else if(kind==='madera_t'){/* tejuelas de madera */x.fillStyle='#3a2b1f';x.fillRect(0,0,N,N);const rows=10,rh=N/rows;for(let r=0;r<rows;r++){const off=r%2?12:0;let xx=-off;while(xx<N){const w=18+rnd()*16;x.fillStyle=`hsl(${26+rnd()*10},${18+rnd()*14}%,${26+rnd()*12}%)`;x.fillRect(xx+1,r*rh,w-2,rh-2);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(xx+1,r*rh+rh-3,w-2,2);xx+=w}}noise(900,.05)}
  else if(kind==='paja'){/* techo de paja */x.fillStyle='#8a6a32';x.fillRect(0,0,N,N);for(let i=0;i<2600;i++){const xx=rnd()*N,yy=rnd()*N;x.strokeStyle=`hsla(${38+rnd()*12},${40+rnd()*25}%,${30+rnd()*30}%,.7)`;x.lineWidth=1;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+rnd()*2-1,yy+8+rnd()*14);x.stroke()}
    for(let r=0;r<5;r++){x.fillStyle='rgba(40,25,8,.25)';x.fillRect(0,r*N/5+N/5-6,N,6)}}
  else if(kind==='pizarra'){x.fillStyle='#22262c';x.fillRect(0,0,N,N);const rows=9,rh=N/rows;for(let r=0;r<rows;r++){const off=r%2?14:0;let xx=-off;while(xx<N){const w=24+rnd()*14;x.fillStyle=`hsl(${208+rnd()*14},${8+rnd()*8}%,${24+rnd()*12}%)`;x.fillRect(xx+1,r*rh,w-2,rh-2);xx+=w}}noise(700,.05)}
  return Z3.bcv[kind]=c}
function zBldMat(kind,side){const T=THREE;Z3.bmat=Z3.bmat||{};const k=kind+(side?'s':'r');if(Z3.bmat[k])return Z3.bmat[k];const tex=new T.CanvasTexture(zBldCv(kind));tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(.5,.5);tex.anisotropy=4;
  const m=new T.MeshStandardMaterial({map:tex,roughness:.92,metalness:0,vertexColors:!!side,side:T.DoubleSide});return Z3.bmat[k]=m}
const ZB_WS=[['pared','Con la textura de pared del mapa'],['entramado','Entramado: yeso con vigas de madera'],['madera','Tablas de madera'],['piedra','Piedra']];
const ZB_RS=[['mapa','El dibujo del mapa (como se ve desde arriba)'],['tejas','Tejas de barro'],['madera_t','Tejuelas de madera'],['paja','Paja'],['pizarra','Pizarra']];

/* ---- geometría: paredes con hueco de puerta, aleros y techos con textura propia ---- */
{const _geo=zBldGeo;zBldGeo=function(b){if(b.c||!b.p)return _geo.apply(this,arguments);const T=THREE;const out={top:[],side:[]};const n0=b.p.length;
  let P=b.p.map(q=>z3W(q[0],q[1]));let area=0;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];area+=a[0]*c[1]-c[0]*a[1]}const rev=area<0;if(rev)P=P.slice().reverse();const n=P.length;
  const orig=k=>rev?(k===n-1?n-1:n-2-k):k;const H=b.h;const DH=Math.min(1.5,H*.86);
  if(b.sd!=='no'){const pos=[],uv=[];let acc=0;const quad=(a,c,y0,y1,u0,u1)=>{pos.push(a[0],y0,a[1],c[0],y0,c[1],c[0],y1,c[1],a[0],y0,a[1],c[0],y1,c[1],a[0],y1,a[1]);uv.push(u0,y0,u1,y0,u1,y1,u0,y0,u1,y1,u0,y1)};
    for(let k=0;k<n;k++){const a=P[k],c=P[(k+1)%n];const L=Math.hypot(c[0]-a[0],c[1]-a[1]);const lp=t=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t];
      if(b.dr&&b.dr[0]===orig(k)){let t0=b.dr[1],t1=b.dr[2];if(rev){const u=1-t1;t1=1-t0;t0=u}const p0=lp(t0),p1=lp(t1);quad(a,p0,0,H,acc,acc+L*t0);quad(p1,c,0,H,acc+L*t1,acc+L);quad(p0,p1,DH,H,acc+L*t0,acc+L*t1)}
      else quad(a,c,0,H,acc,acc+L);acc+=L}
    const gs=new T.BufferGeometry();gs.setAttribute('position',new T.Float32BufferAttribute(pos,3));gs.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gs.computeVertexNormals();const cnt=gs.attributes.position.count;const col=new Float32Array(cnt*3);for(let i=0;i<cnt;i++){const v=.58+.42*gs.attributes.position.getY(i)/H;col[i*3]=col[i*3+1]=col[i*3+2]=v}gs.setAttribute('color',new T.Float32BufferAttribute(col,3));out.side.push(gs)}
  if(b.rf==='no')return out;const own=b.rs&&b.rs!=='mapa';
  /* alero: el techo sobresale un poco */const cx=P.reduce((s,q)=>s+q[0],0)/n,cz=P.reduce((s,q)=>s+q[1],0)/n;const ov=own&&n===4?.22:0;const R=P.map(q=>{const dx=q[0]-cx,dz=q[1]-cz,d=Math.hypot(dx,dz)||1;return[q[0]+dx/d*ov,q[1]+dz/d*ov]});
  const uvOwn=(g,o,dir)=>{const p=g.attributes.position;const uv=new Float32Array(p.count*2);const px=-dir[1],pz=dir[0];for(let i=0;i<p.count;i++){const X=p.getX(i)-o[0],Z=p.getZ(i)-o[1],Y=p.getY(i);uv[i*2]=X*dir[0]+Z*dir[1];uv[i*2+1]=(X*px+Z*pz)+Y*.9}g.setAttribute('uv',new T.BufferAttribute(uv,2))};
  if(b.rf==='dos'&&n===4){const L01=Math.hypot(R[1][0]-R[0][0],R[1][1]-R[0][1]),L12=Math.hypot(R[2][0]-R[1][0],R[2][1]-R[1][1]);const O=L01>=L12?[0,1,2,3]:[1,2,3,0];const p0=R[O[0]],p1=R[O[1]],p2=R[O[2]],p3=R[O[3]];
    const mid=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];const m12=mid(p1,p2),m30=mid(p3,p0);const rh=Math.min(1.8,Math.max(.5,Math.min(L01,L12)*.5));const v=(q,y)=>[q[0],y,q[1]];const eh=own?H-.12:H;
    const tri=(arr,a,c,e)=>arr.push(...a,...c,...e);const roof=[];const A=v(p0,eh),B=v(p1,eh),C=v(p2,eh),D=v(p3,eh),M1=v(m12,eh+rh),M0=v(m30,eh+rh);
    tri(roof,A,M1,B);tri(roof,A,M0,M1);tri(roof,C,M0,D);tri(roof,C,M1,M0);const gr=new T.BufferGeometry();gr.setAttribute('position',new T.Float32BufferAttribute(roof,3));gr.computeVertexNormals();
    if(gr.attributes.normal.getY(0)<0){const a=gr.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let k=0;k<3;k++){const t=a[i+3+k];a[i+3+k]=a[i+6+k];a[i+6+k]=t}gr.computeVertexNormals()}
    if(own){const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1])||1;uvOwn(gr,p0,[(p1[0]-p0[0])/L,(p1[1]-p0[1])/L])}else zBldUV(gr);out.top.push(gr);
    /* hastiales (triángulos de las puntas), con las paredes */const q0=P[O[0]],q1=P[O[1]],q2=P[O[2]],q3=P[O[3]];const Bq=v(q1,H),Cq=v(q2,H),Dq=v(q3,H),Aq=v(q0,H),N1=v(mid(q1,q2),H+rh*(own?.92:1)),N0=v(mid(q3,q0),H+rh*(own?.92:1));
    const gab=[];tri(gab,Bq,N1,Cq);tri(gab,Dq,N0,Aq);tri(gab,Cq,N1,Bq);tri(gab,Aq,N0,Dq);const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gab,3));const uvg=[];for(let i=0;i<12;i++)uvg.push(i%3===1?.5:i%3?1:0,i%3===1?rh:0);gg.setAttribute('uv',new T.Float32BufferAttribute(uvg,2));
    const cc=new Float32Array(36).fill(1);gg.setAttribute('color',new T.Float32BufferAttribute(cc,3));gg.computeVertexNormals();out.side.push(gg);return out}
  const tris=T.ShapeUtils.triangulateShape(R.map(q=>new T.Vector2(q[0],q[1])),[]);const pos=[];tris.forEach(t=>{const a=R[t[0]],c=R[t[1]],e=R[t[2]];pos.push(a[0],H,a[1],c[0],H,c[1],e[0],H,e[1])});
  const gt=new T.BufferGeometry();gt.setAttribute('position',new T.Float32BufferAttribute(pos,3));gt.computeVertexNormals();if(gt.attributes.normal.getY(0)<0){const a=gt.attributes.position.array;for(let i=0;i<a.length;i+=9)for(let k=0;k<3;k++){const t=a[i+3+k];a[i+3+k]=a[i+6+k];a[i+6+k]=t}gt.computeVertexNormals()}
  if(own)uvOwn(gt,R[0],[1,0]);else zBldUV(gt);out.top.push(gt);
  /* almenas si es de piedra y techo plano (torre o castillo) */
  if(b.ws==='piedra'&&b.sd!=='no'){const pos2=[],uv2=[];const cw=.35;for(let k=0;k<n;k++){const a=P[k],c=P[(k+1)%n];const L=Math.hypot(c[0]-a[0],c[1]-a[1]);const m=Math.max(1,Math.floor(L/(cw*2)));for(let j=0;j<m;j++){const t0=(j*2+.5)/(m*2),t1=(j*2+1.5)/(m*2);const s=[a[0]+(c[0]-a[0])*t0,a[1]+(c[1]-a[1])*t0],e=[a[0]+(c[0]-a[0])*t1,a[1]+(c[1]-a[1])*t1];
      pos2.push(s[0],H,s[1],e[0],H,e[1],e[0],H+.3,e[1],s[0],H,s[1],e[0],H+.3,e[1],s[0],H+.3,s[1]);uv2.push(0,0,.3,0,.3,.3,0,0,.3,.3,0,.3)}}
    if(pos2.length){const g2=new T.BufferGeometry();g2.setAttribute('position',new T.Float32BufferAttribute(pos2,3));g2.setAttribute('uv',new T.Float32BufferAttribute(uv2,2));g2.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(pos2.length).fill(1),3));g2.computeVertexNormals();out.side.push(g2)}}
  return out}}
z3Blds=function(){const Q=Z3.T,T=THREE;if(!Q||!Q.root)return;const L=zBlds(MAP.view||'main');const k=JSON.stringify(L)+'|'+Z3.gk+'|'+zWallT()+'|'+((visMeta()||{}).wtex||'').length+'|'+z3Skin();if(k===Z3.bk)return;Z3.bk=k;
  if(Q.bldG){Q.bldG.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.userData.own)o.material.dispose()}});Q.root.remove(Q.bldG)}Q.bldG=new T.Group();Q.root.add(Q.bldG);Q.bldR=[];
  const tex=Q.skinTex||(Q.ground&&Q.ground.material.map);const wm=zWallMat();
  L.forEach(b=>{let G;try{G=zBldGeo(b)}catch(e){console.warn('edificio',e);return}const sm=b.ws&&b.ws!=='pared'?zBldMat(b.ws,true):wm;
    G.side.forEach(g=>{const m=new T.Mesh(g,sm);m.castShadow=true;m.receiveShadow=true;m.userData.bid=b.id;Q.bldG.add(m)});
    const own=b.rs&&b.rs!=='mapa'&&!b.c;G.top.forEach(g=>{const base=own?zBldMat(b.rs,false):null;const mt=new T.MeshStandardMaterial({map:own?base.map:(tex||null),color:own||tex?0xffffff:0x6a4a33,roughness:.9,metalness:0,side:T.DoubleSide,transparent:true,opacity:1});
      const m=new T.Mesh(g,mt);m.castShadow=true;m.receiveShadow=true;m.userData.own=1;m.userData.bid=b.id;m.userData.roof=1;m.visible=b.v!==0;m.raycast=()=>{};Q.bldG.add(m);Q.bldR.push({m,b})})})};
/* ---- paredes de colisión con la puerta (la puerta se abre y se cierra como cualquier otra) ---- */
zBldWalls=function(b){if(!VIS.edit)return;VIS.walls=VIS.walls.filter(w=>w[8]!==b.id&&w[9]!==b.id);if(b.p&&b.bl){visPush();const P=b.p;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];
    if(b.dr&&b.dr[0]===i){const lp=t=>[a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t];const p0=lp(b.dr[1]),p1=lp(b.dr[2]);if(b.dr[1]>.001)VIS.walls.push([a[0],a[1],p0[0],p0[1],'w',0,0,0,b.id]);VIS.walls.push([p0[0],p0[1],p1[0],p1[1],'d',0,0,0,0,b.id]);if(b.dr[2]<.999)VIS.walls.push([p1[0],p1[1],c[0],c[1],'w',0,0,0,b.id])}
    else VIS.walls.push([a[0],a[1],c[0],c[1],'w',0,0,0,b.id])}}visSave()};
{const _bd=zBldDel;zBldDel=function(id){try{if(VIS.edit)VIS.walls=VIS.walls.filter(w=>w[9]!==id);else{const mid=MAP.view||'main';const m=MAP.metas[mid]||{};if(Array.isArray(m.walls)&&m.walls.some(w=>w[9]===id)){const walls=m.walls.filter(w=>w[9]!==id);MAP.metas[mid]=Object.assign({},m,{walls});if(MESA.db)MESA.db.doc('mapameta/'+mid).set({walls},{merge:true}).catch(()=>{})}}}catch(e){}return _bd.apply(this,arguments)}}
/* ---- ventana del edificio: también materiales y puerta ---- */
{const _dl=zBldDlg;zBldDlg=function(b0,isNew){const r=_dl.apply(this,arguments);try{const m=document.querySelector('#xModal .xmb');const f=m&&m.querySelector('form');if(!f||!b0.p)return r;const ed=f.querySelector('.kgEd');
  const ws=b0.ws||'pared',rs=b0.rs||'mapa';const d=document.createElement('div');d.className='kgFm';d.style.gap='8px';
  d.innerHTML=`${b0.auto?`<p class="kgI" style="margin:0">🪄 ${esc(b0.auto)}</p>`:''}<label>Paredes de<select name="ws">${ZB_WS.map(([k,t])=>`<option value="${k}"${ws===k?' selected':''}>${t}</option>`).join('')}</select></label>
    <label>Techo de<select name="rs">${ZB_RS.map(([k,t])=>`<option value="${k}"${rs===k?' selected':''}>${t}</option>`).join('')}</select></label>${b0.dr?`<label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" name="dr" checked> Con puerta (donde la encontré en el dibujo)</label>`:''}`;
  ed.before(d);const sd=f.querySelector('[name=sd]');const sub=f.onsubmit;
  f.onsubmit=ev=>{b0.ws=f.ws.value;b0.rs=f.rs.value;if(f.dr&&!f.dr.checked)delete b0.dr;delete b0.auto;
    /* el diálogo original arma el edificio a partir de b0: le pasamos estos datos por zBldSave */const sv=zBldSave;zBldSave=function(list){const L2=list.map(x=>x.p&&JSON.stringify(x.p)===JSON.stringify(b0.p)?Object.assign({},x,{ws:b0.ws,rs:b0.rs,dr:b0.dr,auto:undefined}):x);L2.forEach(x=>{if(x.dr&&!b0.dr&&JSON.stringify(x.p)===JSON.stringify(b0.p))delete x.dr});return sv.call(this,L2)};
    const wl=zBldWalls;zBldWalls=function(bb){return wl.call(this,Object.assign({},bb,{ws:b0.ws,rs:b0.rs,dr:b0.dr}))};try{return sub.call(f,ev)}finally{zBldSave=sv;zBldWalls=wl}}}catch(e){console.warn(e)}return r}}

/* ---- detectar la casa en el dibujo ---- */
function zAutoHouse(P){const im=$('mapImg');if(!im||!im.naturalWidth)return toast('🪄 Primero tiene que haber una imagen de mapa');
  const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]);const x0=Math.max(0,Math.min(...xs)),x1=Math.min(1,Math.max(...xs)),y0=Math.max(0,Math.min(...ys)),y1=Math.min(1,Math.max(...ys));
  const NW=im.naturalWidth,NH=im.naturalHeight;const rw=(x1-x0)*NW,rh=(y1-y0)*NH;if(rw<10||rh<10)return toast('🪄 Marcá un rectángulo más grande alrededor de la casa');
  const k=Math.min(1,320/Math.max(rw,rh));const W=Math.max(8,Math.round(rw*k)),H=Math.max(8,Math.round(rh*k)),N=W*H;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d',{willReadFrequently:true});
  cx.drawImage(im,x0*NW,y0*NH,rw,rh,0,0,W,H);let D;try{D=cx.getImageData(0,0,W,H)}catch(e){return toast('🪄 No pude leer la imagen del mapa')}const p=D.data;const g=cmbGrid();const cell=Math.max(4,NW/g.gw*k);
  const lum=i=>p[i*4]*.3+p[i*4+1]*.59+p[i*4+2]*.11;
  /* afuera: colores del borde del rectángulo */
  const bord=[];for(let x=0;x<W;x++){bord.push(x,W+x,(H-1)*W+x,(H-2)*W+x)}for(let y=2;y<H-2;y++){bord.push(y*W,y*W+1,y*W+W-1,y*W+W-2)}
  const bins=new Map();bord.forEach(i=>{const o=i*4;const q=(p[o]>>4)<<8|(p[o+1]>>4)<<4|(p[o+2]>>4);let b=bins.get(q);if(!b){b=[0,0,0,0];bins.set(q,b)}b[0]++;b[1]+=p[o];b[2]+=p[o+1];b[3]+=p[o+2]});
  const top=[...bins.values()].sort((a,b)=>b[0]-a[0]);const pal=[];let cov=0;for(const b of top){if(pal.length>=6||cov/bord.length>.9)break;if(b[0]<bord.length*.03&&pal.length)break;pal.push([b[1]/b[0],b[2]/b[0],b[3]/b[0]]);cov+=b[0]}
  const dist=i=>{const o=i*4;let m=1e9;for(const c of pal){const dr=p[o]-c[0],dg=p[o+1]-c[1],db=p[o+2]-c[2];const d=dr*dr*.3+dg*dg*.59+db*db*.11;if(d<m)m=d}return Math.sqrt(m)};
  const DS=new Float32Array(N);for(let i=0;i<N;i++)DS[i]=dist(i);let s=0,n=0;bord.forEach(i=>{if(DS[i]<45){s+=DS[i]*DS[i];n++}});const T=Math.max(18,Math.min(46,14+(n?Math.sqrt(s/n):12)*2));
  let fg=new Uint8Array(N).fill(1);
  if(cov/bord.length>=.45){const ext=new Uint8Array(N);const st=[];bord.forEach(i=>{if(!ext[i]&&DS[i]<T){ext[i]=1;st.push(i)}});
    while(st.length){const i=st.pop();const x=i%W,y=(i/W)|0;for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1]){if(j<0||ext[j])continue;if(DS[j]<T){ext[j]=1;st.push(j)}}}
    for(let i=0;i<N;i++)fg[i]=ext[i]?0:1}
  /* nos quedamos con la mancha más grande y le tapamos los agujeros */
  const lab=new Int32Array(N).fill(-1);let best=-1,bs=0;const comps=[];for(let i0=0;i0<N;i0++){if(!fg[i0]||lab[i0]>=0)continue;const id=comps.length;const q=[i0];lab[i0]=id;let h=0;while(h<q.length){const i=q[h++];const x=i%W,y=(i/W)|0;for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1]){if(j<0||!fg[j]||lab[j]>=0)continue;lab[j]=id;q.push(j)}}comps.push(q.length);if(q.length>bs){bs=q.length;best=id}}
  let M=new Uint8Array(N);if(best>=0)for(let i=0;i<N;i++)M[i]=lab[i]===best?1:0;
  {const out=new Uint8Array(N);const st=[];for(let x=0;x<W;x++)for(const y of[0,H-1]){const i=y*W+x;if(!M[i]&&!out[i]){out[i]=1;st.push(i)}}for(let y=0;y<H;y++)for(const x of[0,W-1]){const i=y*W+x;if(!M[i]&&!out[i]){out[i]=1;st.push(i)}}
    while(st.length){const i=st.pop();const x=i%W,y=(i/W)|0;for(const j of[x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1]){if(j<0||out[j]||M[j])continue;out[j]=1;st.push(j)}}for(let i=0;i<N;i++)if(!out[i])M[i]=1}
  let area=0;for(let i=0;i<N;i++)area+=M[i];let fr=area/N;let tight=false;if(fr<.05||fr>.96){M.fill(1);area=N;fr=1;tight=true}
  /* contorno: rectángulo (aunque esté girado) o forma en L hecha de casillas */
  const pts=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!M[i])continue;if(x===0||y===0||x===W-1||y===H-1||!M[i-1]||!M[i+1]||!M[i-W]||!M[i+W])pts.push([x+.5,y+.5])}
  const hull=(()=>{const a=pts.slice().sort((u,v)=>u[0]-v[0]||u[1]-v[1]);const cr=(o,a2,b)=>(a2[0]-o[0])*(b[1]-o[1])-(a2[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const q of a){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}for(let i=a.length-1;i>=0;i--){const q=a[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}up.pop();lo.pop();return lo.concat(up)})();
  let rect=null,ra=1e18;for(let i=0;i<hull.length;i++){const a=hull[i],c=hull[(i+1)%hull.length];const L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<1e-6)continue;const ux=(c[0]-a[0])/L,uy=(c[1]-a[1])/L;let mn1=1e9,mx1=-1e9,mn2=1e9,mx2=-1e9;
    for(const q of hull){const d1=q[0]*ux+q[1]*uy,d2=-q[0]*uy+q[1]*ux;mn1=Math.min(mn1,d1);mx1=Math.max(mx1,d1);mn2=Math.min(mn2,d2);mx2=Math.max(mx2,d2)}const A=(mx1-mn1)*(mx2-mn2);
    if(A<ra){ra=A;const pt=(d1,d2)=>[d1*ux-d2*uy,d1*uy+d2*ux];rect=[pt(mn1,mn2),pt(mx1,mn2),pt(mx1,mx2),pt(mn1,mx2)]}}
  let poly=rect;const ang=rect?Math.atan2(rect[1][1]-rect[0][1],rect[1][0]-rect[0][0]):0;const angDeg=((ang*180/Math.PI)%90+90)%90;
  if(rect&&(angDeg<6||angDeg>84)){let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;pts.forEach(q=>{mnx=Math.min(mnx,q[0]);mny=Math.min(mny,q[1]);mxx=Math.max(mxx,q[0]);mxy=Math.max(mxy,q[1])});poly=[[mnx-.5,mny-.5],[mxx+.5,mny-.5],[mxx+.5,mxy+.5],[mnx-.5,mxy+.5]];ra=(mxx-mnx+1)*(mxy-mny+1)}
  if(!tight&&area/ra<.8){/* forma con entrantes (L, T): por casillas */const cs=Math.max(2,cell/2);const CW=Math.ceil(W/cs),CH=Math.ceil(H/cs);const C=new Uint8Array(CW*CH);
    for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){let a=0,t=0;for(let y=Math.floor(j*cs);y<Math.min(H,Math.floor((j+1)*cs));y++)for(let x=Math.floor(i*cs);x<Math.min(W,Math.floor((i+1)*cs));x++){t++;a+=M[y*W+x]}C[j*CW+i]=t&&a/t>.5?1:0}
    const E=new Map();const add=(a,b)=>{E.set(a.join(','),b)};for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){if(!C[j*CW+i])continue;const on=(ii,jj)=>ii>=0&&jj>=0&&ii<CW&&jj<CH&&C[jj*CW+ii];
      if(!on(i,j-1))add([i,j],[i+1,j]);if(!on(i+1,j))add([i+1,j],[i+1,j+1]);if(!on(i,j+1))add([i+1,j+1],[i,j+1]);if(!on(i-1,j))add([i,j+1],[i,j])}
    let st=E.keys().next().value;if(st){const loop=[];let cur=st;for(let g2=0;g2<5000;g2++){loop.push(cur.split(',').map(Number));const nx=E.get(cur);if(!nx)break;E.delete(cur);cur=nx.join(',');if(cur===st)break}
      const simp=[];for(let i=0;i<loop.length;i++){const a=loop[(i-1+loop.length)%loop.length],b=loop[i],c=loop[(i+1)%loop.length];if((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])!==0)simp.push(b)}
      if(simp.length>=4&&simp.length<=16)poly=simp.map(q=>[Math.min(W,q[0]*cs),Math.min(H,q[1]*cs)])}}
  if(!poly)return toast('🪄 No encontré una casa ahí');
  /* puerta: en las paredes oscuras del dibujo, un tramo claro de más o menos una casilla; si no hay paredes dibujadas, donde llega un camino */
  const inside=(x,y)=>zPolyIn(x,y,poly);const smp=(x,y)=>{const xi=Math.max(0,Math.min(W-1,Math.round(x))),yi=Math.max(0,Math.min(H-1,Math.round(y)));return yi*W+xi};const pn=poly.length;
  const ED=[];let allIn=[];for(let e=0;e<pn;e++){const a=poly[e],c=poly[(e+1)%pn];const L=Math.hypot(c[0]-a[0],c[1]-a[1]);const ux=(c[0]-a[0])/L,uy=(c[1]-a[1])/L;let nx=-uy,ny=ux;const mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2;if(!inside(mx+nx*3,my+ny*3)){nx=-nx;ny=-ny}
    const lin=[],out=[];for(let t=0;t<=L;t+=1){const x=a[0]+ux*t,y=a[1]+uy*t;let s1=0;for(let q=1;q<=4;q++)s1+=lum(smp(x+nx*q,y+ny*q));lin.push(s1/4);let s2=0;for(let q=2;q<=6;q++)s2+=DS[smp(x-nx*q,y-ny*q)];out.push(s2/5)}ED.push({a,c,L,lin,out});allIn=allIn.concat(lin)}
  const sorted=allIn.slice().sort((u,v)=>u-v);const med=sorted[Math.floor(sorted.length/2)]||0;let inn=0,ic=0;for(let i=0;i<N;i++)if(M[i]){inn+=lum(i);ic++}inn=ic?inn/ic:med;const walls=med<inn-22;
  let door=null;
  if(walls){const thr=med+Math.max(26,(inn-med)*.5);ED.forEach((e,ei)=>{let i=0;while(i<e.lin.length){if(e.lin[i]>thr){let j=i;while(j<e.lin.length&&e.lin[j]>thr)j++;const len=j-i;if(len>=cell*.45&&len<=cell*2.6&&i>1&&j<e.lin.length-2){let c2=0;for(let q=i;q<j;q++)c2+=e.lin[q]-med;const sc=c2/len*(1-Math.min(.8,Math.abs(len-cell)/(2*cell)));if(!door||sc>door.sc)door={e:ei,t0:i/e.L,t1:j/e.L,sc}}i=j}else i++}})}
  if(!door){ED.forEach((e,ei)=>{const w=Math.max(2,Math.round(cell));for(let i=1;i+w<e.out.length-1;i+=Math.max(1,Math.round(w/3))){let s2=0;for(let q=i;q<i+w;q++)s2+=e.out[q];s2/=w;if(!door||s2>door.sc)door={e:ei,t0:i/e.L,t1:(i+w)/e.L,sc:s2}}});
    if(door&&door.sc<T*1.15){/* nada que lo indique: al frente (abajo), en el medio */let bi=0,by=-1;ED.forEach((e,ei)=>{const y=(e.a[1]+e.c[1])/2;if(e.L>cell*1.2&&y>by){by=y;bi=ei}});const e=ED[bi];const w=Math.min(e.L*.4,cell)/e.L;door={e:bi,t0:.5-w/2,t1:.5+w/2,sc:0,guess:1}}}
  if(door){const e=ED[door.e];const cw=Math.min(e.L*.45,Math.max(cell*.8,(door.t1-door.t0)*e.L))/e.L;const mid=(door.t0+door.t1)/2;door.t0=Math.max(.04,mid-cw/2);door.t1=Math.min(.96,mid+cw/2)}
  /* material de las paredes por el color del dibujo */
  let R2=0,G2=0,B2=0,nb=0;ED.forEach(e=>{const st2=Math.max(1,Math.floor(e.L/40));for(let t=0;t<e.L;t+=st2){const x=e.a[0]+(e.c[0]-e.a[0])*t/e.L,y=e.a[1]+(e.c[1]-e.a[1])*t/e.L;const i=smp(x,y);R2+=p[i*4];G2+=p[i*4+1];B2+=p[i*4+2];nb++}});R2/=nb||1;G2/=nb||1;B2/=nb||1;
  const L2=R2*.3+G2*.59+B2*.11,mxc=Math.max(R2,G2,B2),mnc=Math.min(R2,G2,B2),sat=mxc?(mxc-mnc)/mxc:0;let ws='entramado';
  if(L2<95)ws=R2>B2+14&&R2>=G2?'madera':'piedra';else if(sat>.22&&R2>B2)ws='madera';else if(L2>165)ws='entramado';else ws='piedra';
  const rs=!walls&&!tight?'mapa':ws==='piedra'?'pizarra':ws==='madera'?'madera_t':'tejas';
  const toN=q=>[+(x0+q[0]/W*(x1-x0)).toFixed(5),+(y0+q[1]/H*(y1-y0)).toFixed(5)];const pN=poly.map(toN);
  const err=zPolyOk(pN);if(err)return toast('🪄 '+err);
  const sq=(i)=>{const a=pN[i],c=pN[(i+1)%pN.length];return Math.hypot((c[0]-a[0])*g.gw,(c[1]-a[1])*g.gh)};const dims=pN.length===4?Math.round(sq(0))+'×'+Math.round(sq(1))+' casillas':pN.length+' esquinas';
  const sides=['arriba','la derecha','abajo','la izquierda'];let dSide='';if(door){const e=ED[door.e];const nx=(e.a[0]+e.c[0])/2/W,ny=(e.a[1]+e.c[1])/2/H;dSide=ny>.8?'abajo':ny<.2?'arriba':nx>.8?'a la derecha':nx<.2?'a la izquierda':'en un costado'}
  const txt=`Encontré una casa de ${dims}${door?`, con la puerta ${dSide}${door.guess?' (no la vi clara: la puse al frente)':''}`:''}. Paredes: ${(ZB_WS.find(x=>x[0]===ws)||[0,ws])[1].split(':')[0].toLowerCase()}; techo: ${(ZB_RS.find(x=>x[0]===rs)||[0,rs])[1].split(' (')[0].toLowerCase()}.${tight?' (El rectángulo estaba muy justo: usé el rectángulo entero.)':''}`;
  VIS.bp=pN.slice();try{visDrawWalls()}catch(e){}
  zBldDlg({p:pN,dr:door?[door.e,+door.t0.toFixed(4),+door.t1.toFixed(4)]:undefined,ws,rs,rf:pN.length===4?'dos':'plano',sd:'pared',bl:1,v:1,h:+(Math.max(1.6,zWallH()+.8)).toFixed(2),n:'Casa '+(zBlds().length+1),auto:txt},true)}
/* botón en la barra de 🏠 Edificio */
{const _vb5=visBar;visBar=function(){const r=_vb5.apply(this,arguments);try{const b=$('wallBar');const w=b&&b.querySelector('.zWopt');if(!w||VIS.tool!=='bld'||w.querySelector('[data-bz=auto]'))return r;
  const x=document.createElement('button');x.type='button';x.dataset.bz='auto';x.className=VIS.bmode==='auto'?'on go':'';x.textContent='🪄 Casa automática';x.title='Arrastrá un rectángulo alrededor de una casa del dibujo y la armo sola';
  w.insertBefore(x,w.firstChild);x.onclick=()=>{VIS.bmode=VIS.bmode==='auto'?'p':'auto';VIS.bp=[];visBar();visDrawWalls();if(VIS.bmode==='auto')toast('🪄 Arrastrá un rectángulo alrededor de la casa del dibujo (con un poquito de pasto o calle alrededor)')};
  const h=b.querySelector('.vh');if(h&&VIS.bmode==='auto')h.textContent='🪄 Arrastrá un rectángulo alrededor de la casa (dejá un poco de lo de afuera): busco el contorno, la puerta y el material, y la levanto.'}catch(e){console.warn(e)}return r}}
{const _fin=zBldFinish;zBldFinish=function(){if(VIS.bmode==='auto'&&VIS.bp.length>=2){const P=VIS.bp.slice();VIS.bp=[];try{zAutoHouse(P)}catch(e){console.warn(e);toast('🪄 No pude armarla sola: marcá el contorno a mano')}return}return _fin.apply(this,arguments)}}
GD_N.unshift(['🪄','Casa automática','En 🧱 Paredes y visión → 🏠 Edificio → 🪄 Casa automática, arrastrás un rectángulo alrededor de una casa del dibujo (con un poco de pasto o calle alrededor). Busca sola el contorno (rectangular, girada o en L), la puerta (el hueco en la pared dibujada, o donde llega el camino) y el material: entramado de madera y yeso, tablas, o piedra; y techo de tejas, tejuelas, paja, pizarra o el mismo dibujo del mapa. Antes de levantarla te muestra lo que encontró y lo podés cambiar. La puerta se abre y se cierra como cualquier otra, y en 3D tiene su hueco.']);
