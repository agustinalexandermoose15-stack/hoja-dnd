/* ===== ✨ Efectos más vistosos (dic 2026) =====
   Código propio, dibujado a mano con canvas (sin imágenes de afuera):
   - Muro de piedra con bloques de distinto tamaño, junta, luz, grietas, musgo y sombra; en 3D con relieve.
   - Fuego con brasas que suben, hielo con nieve, rayos con ramas y destello, chispas y brillo en el resto.
   - Los poderes de clase y raza salen con una onda, rayos de luz y chispas que vuelan.
   Solo cambia cómo se ve. No toca reglas, daños ni tiradas. */
const Z26={pat:{},bump:null};
function z26Lite(){try{return !!(window.matchMedia&&matchMedia('(pointer:coarse)').matches)}catch(e){return false}}
/* bloques de piedra: un dibujo de 256x128 que se repite */
function z26StoneCanvas(bumpOnly){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');const rnd=z22R('z26stone');
  x.fillStyle=bumpOnly?'#202020':'rgb(58,52,46)';x.fillRect(0,0,256,128);
  const rows=[0,30,58,90,128];for(let r=0;r<rows.length-1;r++){const y0=rows[r],y1=rows[r+1];let xx=-Math.round(rnd()*40);
    while(xx<256){const w=34+Math.round(rnd()*46);const bx=xx+2,by=y0+2,bw=w-4,bh=y1-y0-4;const v=rnd();
      const draw=(ox)=>{if(bumpOnly){const gg=x.createLinearGradient(0,by,0,by+bh);gg.addColorStop(0,'#f0f0f0');gg.addColorStop(1,'#9a9a9a');x.fillStyle=gg}else{const sh=112+Math.round(v*58);const gg=x.createLinearGradient(bx+ox,by,bx+ox+bw*.6,by+bh);gg.addColorStop(0,`rgb(${sh+22},${sh+14},${sh})`);gg.addColorStop(1,`rgb(${sh-24},${sh-30},${sh-40})`);x.fillStyle=gg}
        const rr=4;x.beginPath();x.moveTo(bx+ox+rr,by);x.lineTo(bx+ox+bw-rr,by);x.quadraticCurveTo(bx+ox+bw,by,bx+ox+bw,by+rr);x.lineTo(bx+ox+bw,by+bh-rr);x.quadraticCurveTo(bx+ox+bw,by+bh,bx+ox+bw-rr,by+bh);x.lineTo(bx+ox+rr,by+bh);x.quadraticCurveTo(bx+ox,by+bh,bx+ox,by+bh-rr);x.lineTo(bx+ox,by+rr);x.quadraticCurveTo(bx+ox,by,bx+ox+rr,by);x.fill();
        if(!bumpOnly){x.fillStyle='rgba(255,255,255,.16)';x.fillRect(bx+ox+3,by+1,bw-6,2);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(bx+ox+3,by+bh-3,bw-6,2);
          for(let q=0;q<14;q++){x.fillStyle=rnd()<.5?'rgba(0,0,0,.10)':'rgba(255,255,255,.08)';x.fillRect(bx+ox+rnd()*bw,by+rnd()*bh,1+rnd()*2,1+rnd()*2)}
          if(rnd()<.35){x.strokeStyle='rgba(30,25,20,.55)';x.lineWidth=1;x.beginPath();let cx0=bx+ox+bw*(.2+.6*rnd()),cy0=by+2;x.moveTo(cx0,cy0);for(let q=0;q<4;q++){cx0+=(rnd()-.5)*8;cy0+=bh/4;x.lineTo(cx0,Math.min(by+bh-1,cy0))}x.stroke()}
          if(rnd()<.25){x.fillStyle='rgba(70,110,50,.45)';for(let q=0;q<6;q++){x.beginPath();x.arc(bx+ox+rnd()*bw*.5,by+bh-2-rnd()*4,1.5+rnd()*2,0,7);x.fill()}}}};
      draw(0);if(xx+w>256)draw(-256);if(xx<0)draw(256);xx+=w}}
  return c}
function z26Pat(cx){const key=cx.canvas===Z26.cv?'p':'p';if(!Z26.pat.c)Z26.pat.c=z26StoneCanvas(false);try{return cx.createPattern(Z26.pat.c,'repeat')}catch(e){return null}}
/* 2D: el muro se ve como piedra de verdad (devuelve true si lo dibujó) */
function z26Stone(cx,G,X,Y,R,s,k){const p=z26Pat(cx);if(!p)return false;let ang=0;if(!G.c&&G.p.length===4)ang=Math.atan2(G.p[1][1]-G.p[0][1],G.p[1][0]-G.p[0][0]);
  const sc=Math.max(.12,(2.6*s)/30);cx.save();cx.translate(X,Y);cx.rotate(ang);cx.scale(sc,sc);cx.fillStyle=p;const ext=R*1.6/sc;cx.fillRect(-ext,-ext,2*ext,2*ext);cx.restore();
  /* luz de arriba y sombra abajo, para que tenga volumen */
  cx.save();cx.translate(X,Y);cx.rotate(ang);const g=cx.createLinearGradient(0,-R*.5,0,R*.5);g.addColorStop(0,'rgba(255,245,225,.18)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.28)');cx.fillStyle=g;cx.fillRect(-R*1.6,-R*1.6,R*3.2,R*3.2);cx.restore();return true}
/* 3D: relieve de los bloques */
function z26Bump(){if(Z26.bump)return Z26.bump;try{const t=new THREE.CanvasTexture(z26StoneCanvas(true));t.wrapS=t.wrapT=THREE.RepeatWrapping;Z26.bump=t}catch(e){Z26.bump=null}return Z26.bump}
(function(){if(typeof z22Tex!=='function')return;const _t=z22Tex;z22Tex=function(kind){if(kind==='piedra'&&!Z22.tex.piedra){try{const T=THREE;const t=new T.CanvasTexture(z26StoneCanvas(false));t.wrapS=t.wrapT=T.RepeatWrapping;try{t.colorSpace=T.SRGBColorSpace}catch(e){}Z22.tex.piedra=t;return t}catch(e){}}return _t.apply(this,arguments)}})();
/* sombra del muro de piedra en el piso (2D) */
(function(){if(typeof z22Paint!=='function')return;const _p=z22Paint;z22Paint=function(cx,k,A,t,fx,fy){try{const T=Z22TH[z22Theme(A)];if(T&&T.p==='piedra'&&!A.bur){const G=zGeo(A);cx.save();cx.translate(3,5);z22Path(cx,G,fx,fy);cx.fillStyle='rgba(0,0,0,.42)';cx.fill();cx.restore()}}catch(e){}return _p.apply(this,arguments)}})();
/* chispas que brillan (se suman a la luz) */
function z26Dot(cx,x,y,r,col,al){if(!(r>0)||!(al>0))return;const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,'+al+')');g.addColorStop(.35,z22C(col,al*.8));g.addColorStop(1,z22C(col,0));cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r)}
/* 2D: vida extra adentro del área (se llama con el área recortada) */
function z26Fx(cx,P,T,A,G,B,X,Y,R,s,t,k,inB,fx,fy){const lite=z26Lite();const n=Math.round(Math.min(lite?14:26,Math.max(5,(B.x1-B.x0)*(B.y1-B.y0)/70)));const rnd=z22R('z26'+k);const a=T.a,b=T.b;
  if(P==='piedra'){cx.fillStyle='rgba(120,110,95,.5)';for(let i=0;i<Math.min(8,n);i++){const[px,py]=inB();const ph=(t*.25+rnd())%1;cx.fillRect(px,py+ph*6,1.4,1.4)}return}
  cx.save();cx.globalCompositeOperation=T.dark?'source-over':'lighter';
  if(P==='fuego'){const c=cx.createRadialGradient(X,Y,0,X,Y,R);const f=.18+.1*Math.sin(t*11)+.06*Math.sin(t*23);c.addColorStop(0,'rgba(255,190,80,'+f+')');c.addColorStop(1,'rgba(255,60,0,0)');cx.fillStyle=c;cx.fillRect(X-R,Y-R,2*R,2*R);
    for(let i=0;i<Math.round(n*.7);i++){const[px,py]=inB();const f=.55+.45*Math.sin(t*8+i*1.9)*Math.sin(t*5.3+i);const h=Math.max(6,Math.min(R*.45,(4+5*rnd())*s))*(.6+.5*f);const w=h*.38;const sw=Math.sin(t*6+i)*w*.5;
      const fg=cx.createLinearGradient(px,py,px,py-h);fg.addColorStop(0,'rgba(255,80,10,.55)');fg.addColorStop(.45,'rgba(255,170,40,.5)');fg.addColorStop(1,'rgba(255,250,200,0)');cx.fillStyle=fg;
      cx.beginPath();cx.moveTo(px-w,py);cx.bezierCurveTo(px-w,py-h*.45,px+sw-w*.3,py-h*.7,px+sw,py-h);cx.bezierCurveTo(px+sw+w*.3,py-h*.7,px+w,py-h*.45,px+w,py);cx.closePath();cx.fill()}
    for(let i=0;i<n;i++){const[px,py]=inB();const ph=(t*(.5+.4*rnd())+rnd())%1;const yy=py-ph*R*.9;const xx=px+Math.sin(t*3+i)*4;z26Dot(cx,xx,yy,(2+3*(1-ph))*s/3,[255,140+Math.round(80*rnd()),40],.9*(1-ph))}}
  else if(P==='hielo'){for(let i=0;i<n;i++){const[px,py]=inB();const ph=(t*.25+rnd())%1;z26Dot(cx,px+Math.sin(t+i)*5,py-R*.4+ph*R*.8,1.6*s/2,[220,240,255],.8*(1-Math.abs(ph-.5)*2))}}
  else if(P==='rayo'||P==='tormenta'){const fr=Math.floor(t*7);const r2=z22R(k+'x'+fr);if(r2()<(P==='rayo'?.6:.3)){cx.strokeStyle='rgba(170,200,255,.75)';cx.lineWidth=1.1;for(let q=0;q<3;q++){let[px,py]=inB();cx.beginPath();cx.moveTo(px,py);for(let j=0;j<5;j++){px+=(r2()-.5)*14;py+=(r2()-.5)*14;cx.lineTo(px,py)}cx.stroke()}
      const fl=cx.createRadialGradient(X,Y,0,X,Y,R*1.2);fl.addColorStop(0,'rgba(200,220,255,.22)');fl.addColorStop(1,'rgba(200,220,255,0)');cx.fillStyle=fl;cx.fillRect(X-R*1.2,Y-R*1.2,2.4*R,2.4*R)}
    for(let i=0;i<Math.round(n/2);i++){const[px,py]=inB();const tw=Math.max(0,Math.sin(t*9+i*3.1));z26Dot(cx,px,py,3*s/3*tw,[160,190,255],.9*tw)}}
  else if(P==='luna'){cx.save();cx.translate(X,Y);cx.rotate(t*.15);for(let i=0;i<8;i++){cx.rotate(Math.PI/4);const g=cx.createLinearGradient(0,0,R,0);g.addColorStop(0,'rgba(230,240,255,.22)');g.addColorStop(1,'rgba(230,240,255,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.lineTo(R,-R*.08);cx.lineTo(R,R*.08);cx.closePath();cx.fill()}cx.restore();
    for(let i=0;i<Math.round(n/2);i++){const[px,py]=inB();const ph=(t*.3+rnd())%1;z26Dot(cx,px,py-ph*R*.5,2.2*s/3,[220,235,255],.8*(1-ph))}}
  else if(!T.dark){const pu=.5+.5*Math.sin(t*2.6);const c=cx.createRadialGradient(X,Y,0,X,Y,R);c.addColorStop(0,z22C(a,.16+.1*pu));c.addColorStop(1,z22C(a,0));cx.fillStyle=c;cx.fillRect(X-R,Y-R,2*R,2*R);
    for(let i=0;i<n;i++){const[px,py]=inB();const ph=(t*(.3+.3*rnd())+rnd())%1;z26Dot(cx,px+Math.sin(t*2+i)*3,py-ph*R*.45,(1.5+2*(1-ph))*s/3,i%3?a:[255,255,255],.85*(1-ph))}}
  else{for(let i=0;i<Math.round(n/2);i++){const[px,py]=inB();const an=t*.8+i;cx.fillStyle=z22C(b,.35);cx.beginPath();cx.arc(px+Math.cos(an)*R*.1,py+Math.sin(an)*R*.1,(2+2*rnd())*s/3,0,7);cx.fill()}}
  cx.restore()}
/* 2D: los poderes de clase y raza salen con una onda, rayos y chispas (fuera del recorte) */
function z26Out(cx,P,T,A,G,B,X,Y,R,s,t,k){if(!A.bur)return;const now=Date.now();const kk=Math.min(1,Math.max(0,(now-(+A.t0||now))/(+A.life||2300)));const a=T.a;const rnd=z22R('z26b'+(A.bid||k));
  cx.save();cx.globalCompositeOperation=T.dark?'source-over':'lighter';
  for(let w=0;w<2;w++){const ph=Math.min(1,kk*1.8-w*.25);if(ph<=0)continue;cx.strokeStyle=z22C(w?[255,255,255]:a,.9*(1-ph));cx.lineWidth=(w?2:4)*(1-ph)+1;cx.beginPath();cx.arc(X,Y,R*(.4+1.6*ph),0,7);cx.stroke()}
  if(kk<.55){const f=1-kk/.55;cx.save();cx.translate(X,Y);cx.rotate(rnd()*6);for(let i=0;i<10;i++){cx.rotate(Math.PI/5);const L=R*(1.2+.9*rnd())*(.5+kk);const g=cx.createLinearGradient(0,0,L,0);g.addColorStop(0,z22C(a,.55*f));g.addColorStop(1,z22C(a,0));cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.lineTo(L,-R*.06);cx.lineTo(L,R*.06);cx.closePath();cx.fill()}cx.restore()}
  const n=z26Lite()?12:22;for(let i=0;i<n;i++){const an=rnd()*6.283,sp=.6+.9*rnd();const d=R*(.3+2.2*kk*sp);const px=X+Math.cos(an)*d,py=Y+Math.sin(an)*d-kk*kk*R*.4;z26Dot(cx,px,py,(2.5+2.5*rnd())*(1-kk)*s/3+1,i%3?a:[255,255,255],(1-kk))}
  cx.restore()}
