/* ================= 🧱 Figuras de cartón en 3D: toda imagen se recorta sola y queda como miniatura con base ================= */
const ZCB={cut:new Map()};
function zStOn(){try{return localStorage.getItem('zStand')!=='0'}catch(e){return true}}
function zStBaseOn(){try{return localStorage.getItem('zStBase')==='1'}catch(e){return false}}
function zStKey(s){s=String(s||'');return s.length+':'+s.slice(0,40)+s.slice(-80)}
/* el recorte se hace una sola vez por imagen (queda guardado en el equipo) y de a uno, cuando el equipo está libre: así no traba */
function zStIdb(){if(ZCB.db)return ZCB.db;ZCB.db=new Promise(ok=>{try{const r=indexedDB.open('mesa5e-recortes',1);r.onupgradeneeded=()=>r.result.createObjectStore('c');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}});return ZCB.db}
async function zStIdbGet(k){const db=await zStIdb();if(!db)return undefined;return new Promise(ok=>{try{const q=db.transaction('c').objectStore('c').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(undefined)}catch(e){ok(undefined)}})}
async function zStIdbPut(k,v){const db=await zStIdb();if(!db)return;try{db.transaction('c','readwrite').objectStore('c').put(v,k)}catch(e){}}
ZCB.q=Promise.resolve();
function zStIdle(){return new Promise(ok=>{if(window.requestIdleCallback)requestIdleCallback(()=>ok(),{timeout:1500});else setTimeout(ok,60)})}
function zStCutOf(src){const k=zStKey(src);if(ZCB.cut.has(k))return ZCB.cut.get(k);
  const p=(async()=>{try{if(!zBgOn())return null;const hit=await zStIdbGet(k);if(hit!==undefined)return hit||null;
    const run=ZCB.q.then(async()=>{await zStIdle();const r=await zBgCut(src,560,false);const u=r&&r.u;const ok=u?await zStCutOk(u):false;await new Promise(z=>setTimeout(z,80));return ok?u:''});ZCB.q=run.catch(()=>{});
    const u=await run;zStIdbPut(k,u||'');return u||null}catch(e){return null}})();ZCB.cut.set(k,p);return p}
/* si el recorte deja la figura rota (fondo oscuro como la ropa, por ejemplo), mejor la tarjeta entera */
function zStCutOk(u){return new Promise(ok=>{const im=new Image();im.onload=()=>{try{const W=64,H=96;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});const s=Math.min(W/im.width,H/im.height);x.drawImage(im,(W-im.width*s)/2,(H-im.height*s)/2,im.width*s,im.height*s);const d=x.getImageData(0,0,W,H).data;
    const m=new Uint8Array(W*H);let fg=0;for(let i=0;i<W*H;i++)if(d[i*4+3]>100){m[i]=1;fg++}if(fg<W*H*.06)return ok(false);const lab=new Int32Array(W*H);let best=0,id=0;const st=[];let by0=0,by1=0,bx0=0,bx1=0;
    for(let s0=0;s0<W*H;s0++){if(!m[s0]||lab[s0])continue;id++;let n=0,y0=H,y1=0,x0=W,x1=0;st.push(s0);lab[s0]=id;while(st.length){const q=st.pop();n++;const qy=(q/W)|0,qx=q%W;if(qy<y0)y0=qy;if(qy>y1)y1=qy;if(qx<x0)x0=qx;if(qx>x1)x1=qx;for(const o of[1,-1,W,-W]){const r2=q+o;if(r2>=0&&r2<W*H&&m[r2]&&!lab[r2]&&!(o===1&&r2%W===0)&&!(o===-1&&q%W===0)){lab[r2]=id;st.push(r2)}}}if(n>best){best=n;by0=y0;by1=y1;bx0=x0;bx1=x1}}
    const solid=best/Math.max(1,(by1-by0+1)*(bx1-bx0+1));ok(best/fg>.85&&solid>.28&&(by1-by0+1)>H*.45)}catch(e){ok(false)}};im.onerror=()=>ok(false);im.src=u})}
/* la imagen sin fondo reemplaza a la tarjeta (si el recorte no sale, queda la tarjeta: también se ve de cartón) */
{const _tt=z3TokTex;z3TokTex=function(t){const tex=_tt.apply(this,arguments);try{if(!zStOn()||!t)return tex;let src='';
    if(t.t==='f')src=okImg(t.f.img)?t.f.img:'';else{const c=t.c||{};src=(c.fig&&c.figM==='cut'&&typeof kfgOn==='function'&&kfgOn(c)&&!/^data:image\/(webp|png)/.test(c.portrait||''))?c.fig:(okImg(c.portrait)?c.portrait:'')}
    if(!src)return tex;const self=this;
    zStCutOf(src).then(cut=>{if(!cut)return;const t2=t.t==='f'?Object.assign({},t,{f:Object.assign({},t.f,{img:cut})}):Object.assign({},t,{c:Object.assign({},t.c,{portrait:cut,fig:null,figM:null})});
      const tex2=_tt.call(self,t2);let n=0;const iv=setInterval(()=>{n++;if(tex2.version>=2||n>40){clearInterval(iv);try{if(tex2.version>=2){const cx=tex.image.getContext('2d');cx.clearRect(0,0,tex.image.width,tex.image.height);cx.drawImage(tex2.image,0,0);tex.needsUpdate=true;tex.userData.rev=(tex.userData.rev||0)+1}}catch(e){}try{tex2.dispose()}catch(e){}}},100)})}catch(e){}return tex}}
/* contorno de la figura a partir de la transparencia */
function zStOutline(cv){const W=96,H=144;const k=document.createElement('canvas');k.width=W;k.height=H;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(cv,0,0,W,H);let d;try{d=x.getImageData(0,0,W,H).data}catch(e){return null}
  const P=W+2,Q=H+2;const m=new Uint8Array(P*Q);let any=0;for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>100){m[(y+1)*P+i+1]=1;any++}if(any<30)return null;
  /* nos quedamos con la mancha más grande */
  const lab=new Int32Array(P*Q);let best=0,bestN=0,id=0;const st=[];for(let s=0;s<P*Q;s++){if(!m[s]||lab[s])continue;id++;let n=0;st.push(s);lab[s]=id;while(st.length){const q=st.pop();n++;for(const o of[1,-1,P,-P]){const r=q+o;if(m[r]&&!lab[r]){lab[r]=id;st.push(r)}}}if(n>bestN){bestN=n;best=id}}
  for(let s=0;s<P*Q;s++)m[s]=lab[s]===best?1:0;
  /* seguimiento del borde (Moore) */
  let start=-1;for(let s=0;s<P*Q;s++)if(m[s]){start=s;break}if(start<0)return null;
  const dirs=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];const pts=[];let cx0=start%P,cy0=(start/P)|0,cx=cx0,cy=cy0,bd=4;let guard=0;
  do{pts.push([cx,cy]);let found=false;for(let i=0;i<8;i++){const dd=(bd+1+i)%8;const nx=cx+dirs[dd][0],ny=cy+dirs[dd][1];if(m[ny*P+nx]){cx=nx;cy=ny;bd=(dd+4)%8;found=true;break}}if(!found)break;if(++guard>20000)break}while(!(cx===cx0&&cy===cy0));
  if(pts.length<8)return null;
  /* simplificar (Douglas-Peucker) */
  const dp=(a,e)=>{if(a.length<3)return a;let mx=0,ix=0;const[x1,y1]=a[0],[x2,y2]=a[a.length-1];const L=Math.hypot(x2-x1,y2-y1)||1;for(let i=1;i<a.length-1;i++){const dd=Math.abs((y2-y1)*a[i][0]-(x2-x1)*a[i][1]+x2*y1-y2*x1)/L;if(dd>mx){mx=dd;ix=i}}if(mx>e){const l=dp(a.slice(0,ix+1),e),r=dp(a.slice(ix),e);return l.slice(0,-1).concat(r)}return[a[0],a[a.length-1]]};
  const half=Math.floor(pts.length/2);const sp=dp(pts.slice(0,half+1),.7).slice(0,-1).concat(dp(pts.slice(half).concat([pts[0]]),.7).slice(0,-1));
  return sp.map(([px,py])=>[(px-1)/W-.5,1-(py-1)/H])}
function zStBuild(o){const T=THREE,Q=Z3.T;if(!Q||!o||!o.sp||o.mdl)return;const tex=o.mat&&o.mat.map;if(!tex||!(tex.version>=2)||!tex.image)return;const rev=tex.userData.rev||0;if(o.st&&o.stRev===rev)return;
  const P=zStOutline(tex.image);if(!P)return;if(o.st){o.g.remove(o.st);o.st.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&m.material!==ZCB.mBase&&m.material!==ZCB.mRim)m.material.dispose()});o.st=null}
  const sh=new T.Shape(P.map(p=>new T.Vector2(p[0],p[1])));
  const depth=.045;let geo;try{geo=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:1})}catch(e){return}
  const pa=geo.attributes.position,uv=geo.attributes.uv;for(let i=0;i<pa.count;i++){uv.setXY(i,pa.getX(i)+.5,pa.getY(i))}uv.needsUpdate=true;geo.translate(0,0,-depth/2);geo.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({map:tex,alphaTest:.45,side:T.DoubleSide,roughness:.9,metalness:0});const fig=new T.Mesh(geo,mat);fig.userData.k=o.sp.userData.k;fig.userData.zst=1;
  if(!ZCB.mBase){ZCB.mBase=new T.MeshStandardMaterial({color:0x2a211c,roughness:.6,metalness:.1});ZCB.mRim=new T.MeshStandardMaterial({color:0xb08a48,roughness:.45,metalness:.35})}
  const r=Math.max(.22,(o.sz||1)*.3);const base=new T.Mesh(new T.CylinderGeometry(r,r*1.04,.07,40),ZCB.mBase);base.position.y=.035;base.userData.k=o.sp.userData.k;base.receiveShadow=true;
  const rim=new T.Mesh(new T.RingGeometry(r*.9,r*1.03,48),ZCB.mRim);rim.rotation.x=-Math.PI/2;rim.position.y=.072;rim.userData.k=o.sp.userData.k;
  const grp=new T.Group();const fw=new T.Group();fw.add(fig);if(zStBaseOn()){grp.add(base);grp.add(rim)}grp.add(fw);grp.userData.fw=fw;o.st=grp;o.stRev=rev;o.g.add(grp);try{z3MatFix(fw)}catch(e){}
  o.sp.layers.set(1);o.gm=null}
function zStDrop(o){if(!o)return;if(o.st){o.g.remove(o.st);o.st=null}if(o.sp)o.sp.layers.set(0)}
{const _l=z3Loop;let tt=0;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q){const on=zStOn();const now=performance.now();const scan=now-tt>300;if(scan)tt=now;const v=new THREE.Vector3();Q.cam.getWorldDirection(v);const yaw=Math.atan2(-v.x,-v.z);
    let built=0;Object.values(Z3.toks).forEach(o=>{if(!on||o.mdl){if(o.st)zStDrop(o);return}if(scan&&built<2){const had=o.st,rv=o.stRev;zStBuild(o);if(o.st!==had||o.stRev!==rv)built++}if(!o.st)return;const fw=o.st.userData.fw;
      const sx=o.sp.scale.x,sy=o.sp.scale.y;fw.scale.set(sx,sy,1);fw.position.y=zStBaseOn()?o.sp.position.y-.02:.01;let d=yaw-fw.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));fw.rotation.y+=d*.18;
      o.st.visible=o.sp.visible!==false;const op=o.sp.material.opacity==null?1:o.sp.material.opacity;fw.children[0].material.transparent=op<1;fw.children[0].material.opacity=op})}}catch(e){}return _l.apply(this,arguments)}}
/* la mano (✋) y los proyectiles siguen usando la figura: no cambia nada */
/* opción para volver a las figuras planas */
{const _qd=z3qDlg;z3qDlg=function(){const r=_qd.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');if(b&&!b.querySelector('#zStCk')){const l=document.createElement('label');l.style.cssText='display:flex;gap:8px;align-items:center;margin-top:10px';l.innerHTML=`<input type="checkbox" id="zStCk"${zStOn()?' checked':''}> 🧱 Figuras de cartón (imagen recortada, con grosor y base)`;const l2=document.createElement('label');l2.style.cssText='display:flex;gap:8px;align-items:center;margin-top:6px';l2.innerHTML=`<input type="checkbox" id="zStBk"${zStBaseOn()?' checked':''}> ⚫ Con base redonda debajo`;b.appendChild(l);b.appendChild(l2);
    l2.querySelector('input').onchange=e=>{try{localStorage.setItem('zStBase',e.target.checked?'1':'0')}catch(x){}try{Z3.toks={};Z3.T.tokG.clear();z3Sync()}catch(x){}};
    l.querySelector('input').onchange=e=>{try{localStorage.setItem('zStand',e.target.checked?'1':'0')}catch(x){}try{Z3.toks={};Z3.T.tokG.clear();z3Sync()}catch(x){}toast(e.target.checked?'🧱 Figuras de cartón':'🖼️ Figuras planas')}}}catch(e){}return r}}
GD_N.unshift(['🧱','Figuras de cartón en 3D','En la vista 3D todas las fichas sin figura 3D propia se ven como miniaturas de cartón: la imagen se recorta sola (sin fondo), tiene grosor y queda parada directo sobre el piso (la base redonda se puede activar en 🎚️). Siguen mirando a la cámara, se dan vuelta al caminar y se ven transparentes con sigilo. Si una imagen no se puede recortar (por ejemplo, una escena con mucho fondo), queda como tarjeta de cartón. Se cambia en 🎚️ → 🧱 Figuras de cartón.']);

/* ---------- ☰ menú más corto: lo que se usa menos va agrupado ---------- */
const ZDG=[['zdgLib','📚 Hechizos, objetos y personajes',/grimorio|objetos y hechizos|cargar personaje|importar personaje/i],
  ['zdgCopy','💾 Copias, respaldos y versiones',/copias de seguridad|respaldos|buscar versi[oó]n|para windows|descargar/i],
  ['zdgHelp','❓ Ayuda, errores y privacidad',/gu[ií]a completa|c[oó]mo se usa|tutorial|reportar un error|registro de errores|privacidad/i]];
function zdgTidy(){const dp=document.querySelector('#drawer .dpanel');if(!dp)return;const lic=dp.querySelector('.dlic');
  ZDG.forEach(([id,title,re])=>{let hd=$(id),box=$(id+'B');
    if(!hd){hd=document.createElement('button');hd.type='button';hd.id=id;hd.className='zdgH';box=document.createElement('div');box.id=id+'B';box.className='dsub zdgB';box.hidden=true;
      hd.onclick=e=>{e.stopPropagation();box.hidden=!box.hidden;hd.textContent=title+(box.hidden?' ▸':' ▾')};hd.textContent=title+' ▸';if(lic){lic.before(hd);lic.before(box)}else{dp.appendChild(hd);dp.appendChild(box)}}
    [...dp.children].forEach(el=>{if(el.tagName!=='BUTTON'||el.classList.contains('zdgH')||el.dataset.go==='hoja')return;if(re.test(el.textContent||''))box.appendChild(el)});
    hd.hidden=![...box.children].some(b=>!b.hidden)});
  /* los grupos van al final, en orden */
  ZDG.forEach(([id])=>{const hd=$(id),box=$(id+'B');if(lic){lic.before(hd);lic.before(box)}})}
{const dp=document.querySelector('#drawer .dpanel');if(dp){const opt={childList:true,subtree:true,attributes:true,attributeFilter:['hidden']};let t=null;const ob=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{ob.disconnect();try{zdgTidy()}catch(e){}ob.takeRecords();ob.observe(dp,opt)},80)});zdgTidy();ob.observe(dp,opt)}}
{const st=document.createElement('style');st.textContent=`#drawer .zdgH{opacity:.95}#drawer .zdgB button{font-size:.92em}`;document.head.appendChild(st)}
