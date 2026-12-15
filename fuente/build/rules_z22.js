/* ===== ✨ Efectos de las áreas y colocación en 3D (dic 2026) =====
   - Cada área de hechizo o poder (la que queda en el mapa y la que se apunta al lanzar) se ve con un efecto
     según el hechizo o su tipo de daño: luna que alumbra, muro de piedra, fuego, hielo, rayos, nubes, plantas…
     En 2D se pinta en una capa propia (no toca las reglas); en 3D se arman piezas que no se pueden tocar.
   - Vista 3D: tocar el piso para poner o mover un área (📍 Mover) ya no mueve tu personaje; Paso brumoso también se elige en 3D.
   No cambia reglas, daños, salvaciones ni quién queda adentro: solo cómo se ve y dónde cae el toque. */
const Z22={on:true,last:0,raf:0,seen:'',T3:null,tex:{}};
const Z22TH={
  luna:{em:'🌙',a:[236,244,255],b:[150,185,255],p:'luna',L:0xcfe0ff},
  luz:{em:'☀️',a:[255,244,190],b:[255,196,70],p:'motas',L:0xffe2a0},
  sagrado:{em:'✨',a:[255,240,180],b:[240,190,90],p:'motas',L:0xffe6a8},
  fuego:{em:'🔥',a:[255,226,120],b:[255,88,20],p:'fuego',L:0xff8a3a},
  hielo:{em:'❄️',a:[235,250,255],b:[110,195,255],p:'hielo',L:0xbfe6ff},
  rayo:{em:'⚡',a:[235,240,255],b:[110,140,255],p:'rayo',L:0xa9c0ff},
  tormenta:{em:'⛈️',a:[175,185,215],b:[60,70,110],p:'tormenta',L:0xb8c8ff},
  trueno:{em:'💥',a:[210,225,255],b:[110,125,215],p:'ondas'},
  acido:{em:'🧪',a:[205,255,120],b:[80,170,40],p:'burbujas'},
  gas:{em:'☠️',a:[200,230,120],b:[95,140,40],p:'nube'},
  niebla:{em:'🌫️',a:[235,238,244],b:[165,172,186],p:'nube'},
  oscuridad:{em:'🌑',a:[70,45,95],b:[15,8,25],p:'nube',dark:1},
  necro:{em:'💀',a:[150,90,170],b:[35,15,45],p:'nube',dark:1},
  psiquico:{em:'🧠',a:[255,175,232],b:[200,80,200],p:'ondas'},
  fuerza:{em:'🔷',a:[195,222,255],b:[85,140,255],p:'brillo'},
  feerico:{em:'🧚',a:[255,205,255],b:[180,110,255],p:'brillo',L:0xe9b8ff},
  arcano:{em:'🌀',a:[222,185,255],b:[150,90,240],p:'brillo'},
  piedra:{em:'🧱',a:[160,150,134],b:[92,84,74],p:'piedra'},
  plantas:{em:'🌿',a:[130,200,85],b:[45,110,40],p:'plantas'},
  tela:{em:'🕸️',a:[245,245,245],b:[175,175,175],p:'tela'},
  cura:{em:'💚',a:[200,255,200],b:[80,215,140],p:'motas',L:0xb8ffcf},
  silencio:{em:'🔇',a:[205,212,232],b:[120,130,165],p:'ondas'},
  insectos:{em:'🦗',a:[130,120,70],b:[60,50,20],p:'enjambre'},
  grasa:{em:'🛢️',a:[125,100,62],b:[70,55,30],p:'burbujas'},
  viento:{em:'🌪️',a:[220,235,240],b:[140,170,180],p:'ondas'},
  agua:{em:'🌊',a:[170,215,255],b:[40,110,200],p:'ondas'},
  fisico:{em:'💨',a:[215,205,185],b:[130,118,98],p:'nube'}};
const Z22ID={'moonbeam':'luna','daylight':'luz','sunbeam':'luz','sunburst':'luz','spirit-guardians':'sagrado','guardian-of-faith':'sagrado','holy-aura':'sagrado','magic-circle':'sagrado',
  'wall-of-stone':'piedra','earthquake':'piedra','move-earth':'piedra','wall-of-fire':'fuego','incendiary-cloud':'fuego','flaming-sphere':'fuego','fire-storm':'fuego','wall-of-ice':'hielo','sleet-storm':'hielo','ice-storm':'hielo',
  'wall-of-force':'fuerza','forcecage':'fuerza','globe-of-invulnerability':'fuerza','antimagic-field':'arcano','blade-barrier':'fuerza','wall-of-thorns':'plantas','entangle':'plantas','spike-growth':'plantas','plant-growth':'plantas',
  'wind-wall':'viento','gust-of-wind':'viento','reverse-gravity':'arcano','web':'tela','fog-cloud':'niebla','stinking-cloud':'gas','cloudkill':'gas','poison-spray':'gas','darkness':'oscuridad','black-tentacles':'oscuridad',
  'circle-of-death':'necro','call-lightning':'tormenta','storm-of-vengeance':'tormenta','grease':'grasa','silence':'silencio','insect-plague':'insectos','faerie-fire':'feerico','hypnotic-pattern':'feerico',
  'prismatic-wall':'feerico','color-spray':'feerico','mirage-arcane':'arcano','hallucinatory-terrain':'arcano','mass-cure-wounds':'cura','mass-heal':'cura','mass-healing-word':'cura','prayer-of-healing':'cura','control-water':'agua'};
const Z22DT=[[/fuego/,'fuego'],[/fr[ií]o/,'hielo'],[/rel[aá]mpago|el[eé]ctric/,'rayo'],[/trueno/,'trueno'],[/[aá]cido/,'acido'],[/veneno/,'gas'],[/necr[oó]tico/,'necro'],[/radiante/,'luz'],[/ps[ií]quico/,'psiquico'],[/fuerza/,'fuerza'],[/contundente|cortante|perforante/,'fisico']];
const Z22NM=[[/luna/,'luna'],[/muro de piedra|piedra|roca|tierra/,'piedra'],[/fuego|\bllamas?\b(?!\s+sagrada)|llamarad|llamea|ardiente|incendi|aliento.*(rojo|dorado|bronce|oro|lat[oó]n)/,'fuego'],[/hielo|fr[ií]o|escarcha|nieve|aliento.*(blanco|plata)/,'hielo'],
  [/rel[aá]mpago|rayo(?! de luna)|tormenta|aliento.*(azul|bronce)/,'rayo'],[/trueno|atronador/,'trueno'],[/[aá]cido|aliento.*(negro|cobre)/,'acido'],[/veneno|aliento.*verde|apestos|t[oó]xic/,'gas'],[/niebla|bruma|humo/,'niebla'],
  [/oscuridad|sombra|tinieblas/,'oscuridad'],[/luz|sol|sagrad|divin|bendic/,'luz'],[/cura|sana/,'cura'],[/planta|enreda|espina|zarza/,'plantas'],[/telara/,'tela'],[/viento|r[aá]faga/,'viento'],[/agua|ola/,'agua']];
function z22Clean(s){return String(s||'').replace(/^[^A-Za-zÁÉÍÓÚÑÜáéíóúñü¿¡]+/,'').replace(/\s+(nv|nivel)\s*\d+.*$/i,'').replace(/\s*\(.*$/,'').trim()}
function z22Find(n){n=z22Clean(n).toLowerCase();if(!n)return null;Z22.byN=Z22.byN||(()=>{const m={};try{(SPELLS||[]).forEach(s=>{if(s&&s.n)m[s.n.toLowerCase()]=s})}catch(e){}return m})();return Z22.byN[n]||null}
function z22Theme(A){try{if(A.z22th&&Z22TH[A.z22th])return A.z22th;let id=A.si||'',dt=A.dt||'',nm=A.sp||'';
    let s=id&&typeof SPI!=='undefined'?SPI[id]:null;if(!s){s=z22Find(nm);if(s)id=s.i}if(s&&!dt)dt=s.dt||'';
    if(id&&Z22ID[id])return Z22ID[id];const low=z22Clean(nm).toLowerCase();
    if(!dt){try{const c=(typeof S!=='undefined'&&S&&S.attacks)||[];const at=c.find(a=>a&&a.name&&low&&a.name.toLowerCase().startsWith(low.slice(0,12)));if(at&&at.dt)dt=at.dt}catch(e){}}
    for(const[r,k]of Z22NM)if(r.test(low))return k;
    const d=String(dt).toLowerCase();for(const[r,k]of Z22DT)if(r.test(d))return k;
    if(s&&s.hs&&!(s.ds||s.dc))return 'cura';return 'arcano'}catch(e){return 'arcano'}}
/* el área persistente lleva el hechizo y su daño (para elegir el efecto) */
{const _aa=auA;auA=function(o){const r=_aa.apply(this,arguments);try{if(r&&o&&o.a){r.si=o.a.sp||o.a.i||'';r.dt=o.a.dt||''}}catch(e){}return r}}
/* números al azar que no cambian entre cuadros */
function z22R(seed){let s=0;for(let i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))|0;return()=>{s=(s*1664525+1013904223)|0;return((s>>>0)%100000)/100000}}
const z22C=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${Math.max(0,Math.min(1,a))})`;
/* ---------- qué áreas se ven ahora ---------- */
function z22List(){const out=[];try{if(!MAP.open)return out;const view=MAP.view||'main';const now=Date.now();
  Object.entries(XS.areas||{}).forEach(([k,A])=>{if(!A||k==='_pk'||k==='_pt'||A.bad||!(+A.ft>0))return;if((A.m||view)!==view)return;if(!(k.startsWith('_au')||A.au||A.pv||now-(+A.at||0)<180e3))return;out.push([k,A])});
  /* las persistentes, siempre frescas */
  if(typeof auAll==='function'){const have=new Set(out.filter(([k,A])=>A.au).map(([k,A])=>A.si+'|'+A.x+'|'+A.y));auAll().forEach((o,j)=>{try{const A=auA(o);if((A.m||view)!==view)return;const kk=A.si+'|'+A.x+'|'+A.y;if(have.has(kk))return;have.add(kk);out.push(['_z22au'+j,A])}catch(e){}})}}catch(e){}
  try{out.push(...z22Bursts())}catch(e){}
  return out}
/* ---------- 2D: capa propia arriba de las áreas ---------- */
function z22Cv(){let cv=$('z22Cv');if(cv)return cv;const st=$('mapStage'),x=$('xCv');if(!st)return null;cv=document.createElement('canvas');cv.id='z22Cv';cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';
  if(x&&x.parentNode===st)x.insertAdjacentElement('afterend',cv);else st.appendChild(cv);return cv}
function z22Path(cx,G,fx,fy){cx.beginPath();if(G.c)cx.ellipse(G.c[0]*fx,G.c[1]*fy,G.c[2]*fx,G.c[2]*fy,0,0,7);else G.p.forEach((q,i)=>i?cx.lineTo(q[0]*fx,q[1]*fy):cx.moveTo(q[0]*fx,q[1]*fy));cx.closePath()}
function z22Box(G){if(G.c)return{cx:G.c[0],cy:G.c[1],r:G.c[2],x0:G.c[0]-G.c[2],y0:G.c[1]-G.c[2],x1:G.c[0]+G.c[2],y1:G.c[1]+G.c[2]};let sx=0,sy=0;G.p.forEach(q=>{sx+=q[0];sy+=q[1]});const cx=sx/G.p.length,cy=sy/G.p.length;
  const xs=G.p.map(q=>q[0]),ys=G.p.map(q=>q[1]);return{cx,cy,r:Math.max(...G.p.map(q=>Math.hypot(q[0]-cx,q[1]-cy))),x0:Math.min(...xs),y0:Math.min(...ys),x1:Math.max(...xs),y1:Math.max(...ys)}}
function z22Paint(cx,k,A,t,fx,fy){const th=z22Theme(A),T=Z22TH[th];const G=zGeo(A);const B=z22Box(G);const s=Math.min(fx,fy);const R=B.r*s,X=B.cx*fx,Y=B.cy*fy;if(!(R>0))return;
  const rnd=z22R(k+'|'+th+'|'+A.sh+'|'+A.ft);const pul=.5+.5*Math.sin(t*2.2);const a=T.a,b=T.b;const big=Math.min(40,Math.max(6,Math.round((B.x1-B.x0)*(B.y1-B.y0)/90)));
  const inB=()=>{for(let n=0;n<12;n++){const px=B.x0+(B.x1-B.x0)*rnd(),py=B.y0+(B.y1-B.y0)*rnd();if(G.c?Math.hypot(px-B.cx,py-B.cy)<=B.r:zInPoly(px,py,G.p))return[px*fx,py*fy]}return[X,Y]};
  /* luz que se derrama fuera del área (alumbra) */
  if(T.L&&!A.pv){const h=cx.createRadialGradient(X,Y,R*.4,X,Y,R*2.1);h.addColorStop(0,z22C(a,.28+.12*pul));h.addColorStop(1,z22C(a,0));cx.fillStyle=h;cx.beginPath();cx.arc(X,Y,R*2.1,0,7);cx.fill()}
  cx.save();z22Path(cx,G,fx,fy);cx.clip();
  const base=T.p==='piedra'?.92:T.dark?.62:A.pv?.32:.42;const g=cx.createRadialGradient(X,Y,0,X,Y,R*1.05);g.addColorStop(0,z22C(a,base));g.addColorStop(1,z22C(b,base*.9));cx.fillStyle=g;cx.fillRect(B.x0*fx-2,B.y0*fy-2,(B.x1-B.x0)*fx+4,(B.y1-B.y0)*fy+4);
  const P=T.p;
  if(P==='luna'){const c=cx.createRadialGradient(X,Y,0,X,Y,R*.75);c.addColorStop(0,'rgba(255,255,255,'+(.75+.2*pul)+')');c.addColorStop(1,'rgba(220,235,255,0)');cx.fillStyle=c;cx.fillRect(X-R,Y-R,2*R,2*R);
    for(let i=0;i<10;i++){const[px,py]=inB();const tw=.5+.5*Math.sin(t*3+i*1.7);cx.fillStyle='rgba(255,255,255,'+(.25+.6*tw)+')';cx.beginPath();cx.arc(px,py,1+1.6*tw,0,7);cx.fill()}}
  else if(P==='motas'){for(let i=0;i<big;i++){const[px,py]=inB();const ph=(t*.35+rnd())%1;const yy=py-ph*R*.6;cx.fillStyle=z22C(a,.9*(1-ph));cx.beginPath();cx.arc(px,yy,1.4+2*(1-ph),0,7);cx.fill()}}
  else if(P==='fuego'){for(let i=0;i<big*1.5;i++){const[px,py]=inB();const f=.6+.4*Math.sin(t*9+i*2.3);const h=(6+10*rnd())*f*s/4;const w=h*.45;const fg=cx.createLinearGradient(px,py,px,py-h);fg.addColorStop(0,'rgba(255,70,10,.85)');fg.addColorStop(.5,'rgba(255,160,30,.8)');fg.addColorStop(1,'rgba(255,240,150,0)');
      cx.fillStyle=fg;cx.beginPath();cx.moveTo(px-w,py);cx.quadraticCurveTo(px-w*.6,py-h*.6,px+(rnd()-.5)*w,py-h);cx.quadraticCurveTo(px+w*.6,py-h*.6,px+w,py);cx.closePath();cx.fill()}}
  else if(P==='hielo'){cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1.2;for(let i=0;i<big;i++){const[px,py]=inB();const L=(3+5*rnd())*s/3;cx.beginPath();for(let j=0;j<3;j++){const an=j*Math.PI/3+rnd();cx.moveTo(px-Math.cos(an)*L,py-Math.sin(an)*L);cx.lineTo(px+Math.cos(an)*L,py+Math.sin(an)*L)}cx.stroke()}
    const sh=(t*.4)%1;const lg=cx.createLinearGradient(B.x0*fx,B.y0*fy,B.x1*fx,B.y1*fy);lg.addColorStop(Math.max(0,sh-.1),'rgba(255,255,255,0)');lg.addColorStop(sh,'rgba(255,255,255,.35)');lg.addColorStop(Math.min(1,sh+.1),'rgba(255,255,255,0)');cx.fillStyle=lg;cx.fillRect(B.x0*fx,B.y0*fy,(B.x1-B.x0)*fx,(B.y1-B.y0)*fy)}
  else if(P==='rayo'||P==='tormenta'){if(P==='tormenta'){for(let i=0;i<8;i++){const[px,py]=inB();const dx=Math.sin(t*.3+i)*R*.08;const cg=cx.createRadialGradient(px+dx,py,0,px+dx,py,R*.45);cg.addColorStop(0,'rgba(60,65,95,.55)');cg.addColorStop(1,'rgba(60,65,95,0)');cx.fillStyle=cg;cx.fillRect(px-R,py-R,2*R,2*R)}}
    const fr=Math.floor(t*5);const r2=z22R(k+fr);if(P==='rayo'||r2()<.35){cx.strokeStyle='rgba(235,242,255,.95)';cx.shadowColor=z22C(b,1);cx.shadowBlur=10;cx.lineWidth=2;const n=P==='rayo'?3:1;
      for(let q=0;q<n;q++){let px=B.x0*fx+(B.x1-B.x0)*fx*r2(),py=B.y0*fy;cx.beginPath();cx.moveTo(px,py);while(py<B.y1*fy){py+=6+10*r2();px+=(r2()-.5)*16;cx.lineTo(px,py)}cx.stroke()}cx.shadowBlur=0;
      if(P==='tormenta'){cx.fillStyle='rgba(220,230,255,.18)';cx.fillRect(B.x0*fx,B.y0*fy,(B.x1-B.x0)*fx,(B.y1-B.y0)*fy)}}}
  else if(P==='ondas'){for(let i=0;i<3;i++){const ph=(t*.5+i/3)%1;cx.strokeStyle=z22C(a,.8*(1-ph));cx.lineWidth=2.5;cx.beginPath();cx.arc(X,Y,R*ph,0,7);cx.stroke()}}
  else if(P==='burbujas'){for(let i=0;i<big;i++){const[px,py]=inB();const ph=(t*.6+rnd())%1;cx.strokeStyle=z22C(a,.85*(1-ph));cx.lineWidth=1.3;cx.beginPath();cx.arc(px,py,(1+3*ph)*s/3,0,7);cx.stroke()}}
  else if(P==='nube'){for(let i=0;i<Math.min(14,big);i++){const[px,py]=inB();const dx=Math.sin(t*.25+i*1.3)*R*.12,dy=Math.cos(t*.2+i)*R*.08;const rr=R*(.25+.25*rnd());const cg=cx.createRadialGradient(px+dx,py+dy,0,px+dx,py+dy,rr);
      cg.addColorStop(0,z22C(T.dark?b:a,T.dark?.6:.45));cg.addColorStop(1,z22C(T.dark?b:a,0));cx.fillStyle=cg;cx.fillRect(px+dx-rr,py+dy-rr,2*rr,2*rr)}}
  else if(P==='brillo'){if(G.c){cx.save();cx.translate(X,Y);cx.rotate(t*.35);cx.strokeStyle=z22C(a,.75);cx.lineWidth=1.6;cx.beginPath();cx.arc(0,0,R*.82,0,7);cx.stroke();cx.beginPath();for(let i=0;i<6;i++){const an=i*Math.PI/3;cx.moveTo(Math.cos(an)*R*.82,Math.sin(an)*R*.82);cx.lineTo(Math.cos(an+2.09)*R*.82,Math.sin(an+2.09)*R*.82)}cx.stroke();cx.restore()}
    for(let i=0;i<big;i++){const[px,py]=inB();const tw=.5+.5*Math.sin(t*4+i*2.1);cx.fillStyle='rgba(255,255,255,'+(.15+.7*tw)+')';cx.beginPath();cx.arc(px,py,.8+1.6*tw,0,7);cx.fill()}}
  else if(P==='piedra'&&typeof z26Stone==='function'&&z26Stone(cx,G,X,Y,R,s,k)){}
  else if(P==='piedra'){let ang=0;if(!G.c&&G.p.length===4)ang=Math.atan2(G.p[1][1]-G.p[0][1],G.p[1][0]-G.p[0][0]);cx.save();cx.translate(X,Y);cx.rotate(ang);const bh=Math.max(5,2.2*s),bw=bh*2.1;const ext=R*1.5;
    for(let row=-Math.ceil(ext/bh);row<=Math.ceil(ext/bh);row++){const off=(row&1)?bw/2:0;for(let col=-Math.ceil(ext/bw)-1;col<=Math.ceil(ext/bw);col++){const v=z22R(k+row+'_'+col)();const sh=125+Math.round(v*45);cx.fillStyle=`rgb(${sh},${sh-8},${sh-20})`;cx.fillRect(col*bw+off+1,row*bh+1,bw-2,bh-2);
        cx.fillStyle='rgba(255,255,255,.12)';cx.fillRect(col*bw+off+1,row*bh+1,bw-2,1.5);cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(col*bw+off+1,row*bh+bh-2.5,bw-2,1.5)}}cx.restore()}
  else if(P==='plantas'){cx.lineCap='round';for(let i=0;i<big;i++){const[px,py]=inB();const L=(5+7*rnd())*s/2.5;const sw=Math.sin(t*1.5+i)*2;cx.strokeStyle='rgba(40,110,35,.9)';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(px,py);cx.bezierCurveTo(px+L*.5+sw,py-L*.3,px-L*.4,py-L*.6,px+sw,py-L);cx.stroke();
      cx.fillStyle='rgba(110,190,70,.9)';cx.beginPath();cx.ellipse(px+sw,py-L,2.6,1.4,rnd()*3,0,7);cx.fill()}}
  else if(P==='tela'){cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<12;i++){const an=i*Math.PI/6;cx.moveTo(X,Y);cx.lineTo(X+Math.cos(an)*R*1.5,Y+Math.sin(an)*R*1.5)}for(let r=R*.2;r<R*1.5;r+=R*.2){for(let i=0;i<=12;i++){const an=i*Math.PI/6;const px=X+Math.cos(an)*r,py=Y+Math.sin(an)*r;i?cx.lineTo(px,py):cx.moveTo(px,py)}}cx.stroke()}
  else if(P==='enjambre'){cx.fillStyle='rgba(30,25,10,.85)';for(let i=0;i<big*4;i++){const[px,py]=inB();cx.fillRect(px+Math.sin(t*7+i)*3,py+Math.cos(t*6+i*1.3)*3,1.6,1.6)}}
  if(typeof z26Fx==='function')try{z26Fx(cx,P,T,A,G,B,X,Y,R,s,t,k,inB,fx,fy)}catch(e){}
  cx.restore();
  /* borde que brilla */
  cx.save();z22Path(cx,G,fx,fy);cx.shadowColor=z22C(b,1);cx.shadowBlur=P==='piedra'?2:8+6*pul;cx.strokeStyle=P==='piedra'?'rgba(55,48,40,.95)':z22C(b,.95);cx.lineWidth=P==='piedra'?3:2;cx.stroke();cx.restore();
  if(typeof z26Out==='function')try{z26Out(cx,P,T,A,G,B,X,Y,R,s,t,k)}catch(e){}
  if(P==='luna'&&!A.pv){const mx=X,my=Y-R-14;cx.save();cx.shadowColor='rgba(200,225,255,1)';cx.shadowBlur=14;cx.fillStyle='rgba(250,252,255,.97)';cx.beginPath();cx.arc(mx,my,9,0,7);cx.fill();cx.globalCompositeOperation='destination-out';cx.beginPath();cx.arc(mx+4.5,my-3,8,0,7);cx.fill();cx.restore()}
  /* nombre arriba del efecto */
  const lab=A.bur?(T.em+' '+z22Clean(A.sp||'')).trim():(T.em+' '+z22Clean(A.sp||(XSH[A.sh]||['',''])[1]||'')+' '+A.ft+'′'+(A.mine||k==='_me'?'':' · '+(A.n||''))).trim();cx.font='600 12px system-ui';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.75)';cx.fillStyle='#fff';const lx=A.x*fx*zFt().kx,ly=A.y*fy*zFt().ky;
  cx.strokeText(lab,lx+8,ly-8);cx.fillText(lab,lx+8,ly-8)}
function z22Is3D(){try{const Q=Z3.T;return !!(Z3.on&&Q&&Q.box&&Q.box.style.display!=='none')}catch(e){return false}}
function z22Draw(t){const cv=z22Cv();if(!cv)return 0;const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;const L=(!W||!H||!MAP.open)?[]:z22List();
  if(!L.length){if(!cv.hidden){cv.hidden=true;const c=cv.getContext('2d');c&&c.clearRect(0,0,cv.width,cv.height)}return 0}
  const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}cv.hidden=false;
  const cx=cv.getContext('2d');if(!cx)return L.length;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);const F=zFt();const fx=W/F.kx,fy=H/F.ky;
  L.forEach(([k,A])=>{try{cx.save();if(A.bur)cx.globalAlpha=A.fade;z22Paint(cx,k,A,t,fx,fy)}catch(e){}finally{cx.restore()}});return L.length}
function z22Loop(now){Z22.raf=0;let n=0;try{const fps=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)?14:24;if(now-Z22.last>=1000/fps){Z22.last=now;if(z22Is3D()){n=1;try{z22Sync3D(now/1000)}catch(e){}const cv=$('z22Cv');if(cv&&!cv.hidden)cv.hidden=true}else{n=z22Draw(now/1000);if(Z22.m3&&Z22.m3.size)try{const Q=Z3.T;if(Q)for(const g of Z22.m3.values())z22Drop(Q,g);Z22.m3.clear()}catch(e){}}}else n=1}catch(e){}
  if(n||z22Is3D())Z22.raf=requestAnimationFrame(z22Loop);else setTimeout(z22Kick,600)}
function z22Kick(){if(!Z22.raf)Z22.raf=requestAnimationFrame(z22Loop)}
{const _xd=xDraw;xDraw=function(){const r=_xd.apply(this,arguments);try{z22Kick()}catch(e){}return r}}
setTimeout(z22Kick,1500);
/* ---------- 3D: piezas del efecto ---------- */
function z22Tex(kind){if(Z22.tex[kind])return Z22.tex[kind];const T=THREE;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  if(kind==='piedra'){c.width=256;c.height=128;for(let r=0;r<8;r++)for(let q=-1;q<9;q++){const v=z22R('p'+r+'_'+q)();const s=118+Math.round(v*50);x.fillStyle=`rgb(${s},${s-8},${s-22})`;x.fillRect(q*32+((r&1)?16:0)+1,r*16+1,30,14);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(q*32+((r&1)?16:0)+1,r*16+13,30,2)}}
  else if(kind==='luna'){x.fillStyle='rgba(0,0,0,0)';x.clearRect(0,0,128,128);x.shadowColor='#cfe0ff';x.shadowBlur=18;x.fillStyle='#fbfdff';x.beginPath();x.arc(64,64,36,0,7);x.fill();x.globalCompositeOperation='destination-out';x.shadowBlur=0;x.beginPath();x.arc(82,52,32,0,7);x.fill()}
  else{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}
  const t=new T.CanvasTexture(c);if(kind==='piedra'){t.wrapS=t.wrapT=T.RepeatWrapping}try{t.colorSpace=T.SRGBColorSpace}catch(e){}Z22.tex[kind]=t;return t}
const z22Hex=c=>(c[0]<<16)|(c[1]<<8)|c[2];
function z22Build(A,th){const T=THREE;const Th=Z22TH[th];const d=z3Dim();const G=zGeo(A);const grp=new T.Group();const parts={mats:[],spr:[],fl:[],light:null,pul:[]};
  const W=(fx,fy)=>[fx/5-d.gw/2,fy/5-d.gh/2];const add=m=>{m.raycast=()=>{};m.renderOrder=9;grp.add(m);return m};
  const basic=(col,op,addv)=>{const m=new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide,blending:addv?(T.AdditiveBlending||2):(T.NormalBlending||1)});parts.mats.push(m);return m};
  const B=z22Box(G);const cw=W(B.cx,B.cy);const r=B.r/5;const P=Th.p;const isWall=A.sh==='linea'&&(/^wall-|blade-barrier|wind-wall|prismatic-wall/.test(A.si||'')||/^muro/i.test(z22Clean(A.sp)));
  let h=.35;try{if(isWall)h=P==='piedra'?Math.max(1.2,zWallH()):2.2}catch(e){h=2}
  if(G.c){/* círculo */
    if(P==='luna'||th==='luz'||th==='sagrado'){const H=6.5;const o=add(new T.Mesh(new T.CylinderGeometry(r,r,H,40,1,true),basic(z22Hex(Th.a),.16,1)));o.position.set(cw[0],H/2,cw[1]);parts.pul.push([o.material,.12,.1]);
      const i=add(new T.Mesh(new T.CylinderGeometry(r*.5,r*.5,H,32,1,true),basic(0xffffff,.22,1)));i.position.set(cw[0],H/2,cw[1]);parts.pul.push([i.material,.18,.12]);
      if(P==='luna'){const mm=new T.SpriteMaterial({map:z22Tex('luna'),transparent:true,depthWrite:false});parts.mats.push(mm);const s=new T.Sprite(mm);s.scale.set(1.8,1.8,1);s.position.set(cw[0],H+.9,cw[1]);s.raycast=()=>{};grp.add(s)}}
    else{const sc=P==='nube'?.7:P==='fuego'?.45:.35;const o=add(new T.Mesh(new T.SphereGeometry(r,32,12,0,Math.PI*2,0,Math.PI/2),basic(z22Hex(Th.b),Th.dark?.55:.2,!Th.dark)));o.scale.y=Math.min(1,sc*Math.max(1,3/Math.max(1,r)));o.position.set(cw[0],0,cw[1]);parts.pul.push([o.material,Th.dark?.5:.16,.08])}
    const dg=new T.Mesh(new T.CircleGeometry(r*(Th.L?1.35:1),40),new T.MeshBasicMaterial({map:z22Tex('glow'),color:z22Hex(Th.a),transparent:true,opacity:Th.dark?.0:.75,depthWrite:false,blending:(T.AdditiveBlending||2)}));parts.mats.push(dg.material);dg.rotation.x=-Math.PI/2;dg.position.set(cw[0],.05,cw[1]);add(dg)}
  else{/* polígono: muro, cubo, cono, línea */
    const sh=new T.Shape();G.p.forEach((q,i)=>{const w=W(q[0],q[1]);i?sh.lineTo(w[0],-w[1]):sh.moveTo(w[0],-w[1])});
    const geo=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});let mat;
    if(P==='piedra'&&isWall){const tx=z22Tex('piedra');mat=new T.MeshStandardMaterial({map:tx,color:0xffffff,roughness:.95,metalness:0});try{const bm=typeof z26Bump==='function'?z26Bump():null;if(bm){mat.bumpMap=bm;mat.bumpScale=.06}}catch(e){}parts.mats.push(mat);try{const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.35,uv.getY(i)*.35)}catch(e){}}
    else if(P==='hielo'&&isWall){mat=new T.MeshStandardMaterial({color:0xcdeeff,transparent:true,opacity:.62,roughness:.08,metalness:.1,emissive:0x2a5070,emissiveIntensity:.35,depthWrite:false});parts.mats.push(mat)}
    else mat=basic(z22Hex(isWall?Th.b:Th.a),isWall?.42:(A.sh==='cubo'?.22:.3),!Th.dark&&P!=='piedra');
    const m=new T.Mesh(geo,mat);m.rotation.x=-Math.PI/2;m.castShadow=P==='piedra';m.receiveShadow=P==='piedra';add(m);if(!(P==='piedra'||(P==='hielo'&&isWall)))parts.pul.push([mat,mat.opacity,.08]);
    if(A.sh==='cubo'&&!isWall&&P!=='piedra'){const hh=Math.min(4,(+A.ft||10)/5);const g2=new T.ExtrudeGeometry(sh,{depth:hh,bevelEnabled:false});const m2=new T.Mesh(g2,basic(z22Hex(Th.b),Th.dark?.45:.12,!Th.dark));m2.rotation.x=-Math.PI/2;add(m2);parts.pul.push([m2.material,m2.material.opacity,.05])}}
  /* chispas, llamas o motas que se mueven */
  if(P!=='piedra'){const n=Math.min(P==='fuego'?22:14,Math.max(5,Math.round(B.r*B.r/25)));const rnd=z22R((A.si||A.sp||'')+A.x+A.y);const ins=()=>{for(let q=0;q<12;q++){const px=B.x0+(B.x1-B.x0)*rnd(),py=B.y0+(B.y1-B.y0)*rnd();if(G.c?Math.hypot(px-B.cx,py-B.cy)<=B.r:zInPoly(px,py,G.p))return W(px,py)}return cw};
    for(let i=0;i<n;i++){const sm=new T.SpriteMaterial({map:z22Tex('glow'),color:P==='fuego'?(i%2?0xffa030:0xff5a1a):z22Hex(Th.a),transparent:true,depthWrite:false,blending:Th.dark?(T.NormalBlending||1):(T.AdditiveBlending||2),opacity:.8});parts.mats.push(sm);const s=new T.Sprite(sm);const p=ins();s.position.set(p[0],.2,p[1]);s.raycast=()=>{};grp.add(s);parts.fl.push({s,y0:.15,ph:rnd(),hmax:P==='fuego'?(isWall?h:1.4):P==='luna'?5:1.6,sz:P==='fuego'?.55:.3})}}
  if(Th.L){const L=new T.PointLight(Th.L,P==='luna'?7:5,Math.max(4,r*4+4),1.6);L.position.set(cw[0],2.4,cw[1]);grp.add(L);parts.light=L;parts.li=L.intensity}
  grp.userData.z22=parts;grp.userData.fire=P==='fuego';return grp}
function z22Drop(Q,g){Q.root.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose()});(g.userData.z22.mats||[]).forEach(m=>m.dispose())}
function z22Sync3D(t){const Q=Z3.T;if(!Q||!Q.root)return;const T=THREE;Z22.m3=Z22.m3||new Map();const want=new Map();const d=z3Dim();
  z22List().forEach(([k,A])=>{const th=z22Theme(A);const key=A.bur?'b|'+A.bid:[th,A.sh,A.ft,+A.w||5,(+A.x).toFixed(4),(+A.y).toFixed(4),(+A.dx||1).toFixed(3),(+A.dy||0).toFixed(3),+A.rot||0,A.so?1:0,d.gw,d.gh,A.si||A.sp].join('|');want.set(key,[A,th])});
  for(const[key,g]of Z22.m3)if(!want.has(key)){z22Drop(Q,g);Z22.m3.delete(key)}
  for(const[key,[A,th]]of want)if(!Z22.m3.has(key)){try{const g=z22Build(A,th);if(A.bur){g.userData.bur={t0:A.t0,life:A.life};try{const P=g.userData.z22;if(P.light){g.remove(P.light);P.light=null}}catch(e){}try{const d2=z3Dim(),F=zFt();g.userData.cw=[A.x*F.kx/5-d2.gw/2,A.y*F.ky/5-d2.gh/2]}catch(e){}}Q.root.add(g);Z22.m3.set(key,g)}catch(e){console.warn('z22',e)}}
  const pul=.5+.5*Math.sin(t*2.2);
  for(const g of Z22.m3.values()){const P=g.userData.z22;P.pul.forEach(([m,b,amp])=>{m.opacity=Math.max(0,b+amp*(pul-.5)*2)});
    P.fl.forEach(f=>{const ph=(t*.45+f.ph)%1;f.s.position.y=f.y0+ph*f.hmax;const k=1-ph;f.s.material.opacity=.85*k;const z=f.sz*(.5+.8*k);f.s.scale.set(z,z,1)});
    if(P.light)P.light.intensity=P.li*(.8+.35*Math.sin(t*(g.userData.fire?9:2.2)));
    const B=g.userData.bur;if(B){const k=Math.min(1,(Date.now()-B.t0)/B.life),f=k<.15?k/.15:1-Math.max(0,(k-.45)/.55);const sc=.55+.7*Math.min(1,k*2.2);g.scale.set(sc,1,sc);
      const cw=g.userData.cw;if(cw)g.position.set(cw[0]*(1-sc),0,cw[1]*(1-sc));
      g.traverse(o=>{const m=o.material;if(!m)return;if(m.userData.o0==null)m.userData.o0=m.opacity;m.opacity=m.userData.o0*f});if(P.light)P.light.intensity*=f}}}
{const _c=z3Close;z3Close=function(){try{const Q=Z3.T;if(Q&&Z22.m3){for(const g of Z22.m3.values())z22Drop(Q,g);Z22.m3.clear()}}catch(e){}return _c.apply(this,arguments)}}
/* ---------- 3D: tocar el piso pone o mueve el área (no mueve tu personaje) ---------- */
{const _p=z3Pick;z3Pick=function(ev){try{if(Z3.on&&!document.getElementById('zPkBar')){
      if(AU.plc){const g=z3PickGround(ev);if(g){const P=AU.plc;AU.plc=null;const x=Math.min(1,Math.max(0,g.x)),y=Math.min(1,Math.max(0,g.y));auUpd(P.tk,P.i,{fol:0,x:+x.toFixed(4),y:+y.toFixed(4),m:MAP.view||'main'});try{z3Mark(x,y)}catch(e){}toast('📍 Listo');setTimeout(()=>{try{xDraw();z3Sync()}catch(e){}},80)}return null}
      if(document.getElementById('zMistyB')){const st=$('mapStage');if(st){Z3.aim3d=true;try{st.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:ev.clientX,clientY:ev.clientY,pointerType:ev.pointerType||'mouse',isPrimary:true}))}finally{Z3.aim3d=false}}return null}}}catch(e){}
  return _p.apply(this,arguments)}}
{const _m=auMove;auMove=function(o){const r=_m.apply(this,arguments);try{if(z22Is3D())toast('👆 Tocá el piso donde va el centro de '+o.a.n)}catch(e){}return r}}

/* ================= ✨ efectos para todos los poderes de clases y razas (sin área), en 2D y 3D ================= */
/* Cuando alguien usa un rasgo de clase o de raza (una tirada o un aviso con su nombre), sale un destello con el estilo
   del poder sobre los objetivos o alrededor del que lo usa. Solo se ve: no cambia tiradas, daño ni reglas. */
Z22.bur=[];Z22.bn=0;
const Z22AB=[[/furia|rage/,'fuego'],[/segundo aliento|imposici[oó]n de manos|curar|sanar|cura|aguante|recuperaci/,'cura'],[/inspiraci[oó]n|canci[oó]n|palabras/,'feerico'],
 [/\bki\b|r[aá]faga de golpes|golpe aturdidor|defensa paciente|paso del viento|pu[ñn]o|manos abiertas/,'fuerza'],[/forma salvaje|naturaleza|bestia|druid/,'plantas'],
 [/canalizar divinidad|divin|castigo|sagrad|expulsar|santo|celestial|radiante/,'sagrado'],[/furtivo|sombra|sigilo|astuta|oscur/,'oscuridad'],[/acci[oó]n s[uú]bita|velocidad|carrera|salto/,'viento'],
 [/maniobra|superioridad|ataque extra|golpe|embestida/,'fisico'],[/hechicer|metam|arcano|m[aá]gic|conjur/,'arcano'],[/pacto|brujo|invocaci[oó]n|maldici/,'necro'],[/ps[ií]quic|mente|telep/,'psiquico']];
const Z22CL={'Bárbaro':'fuego','Bardo':'feerico','Clérigo':'sagrado','Druida':'plantas','Guerrero':'fisico','Monje':'fuerza','Paladín':'sagrado','Explorador':'plantas','Pícaro':'oscuridad','Hechicero':'arcano','Brujo':'necro','Mago':'arcano'};
function z22AbTheme(name,dt,c){const low=z22Clean(name).toLowerCase();for(const[r,k]of Z22AB)if(r.test(low))return k;
  const t=z22Theme({sp:name,dt});if(t!=='arcano')return t;const d=String(dt||'').toLowerCase();for(const[r,k]of Z22DT)if(r.test(d))return k;
  const rc=String((c&&c.race)||'').toLowerCase();if(/drac[oó]n/.test(rc))return 'fuego';if(/tiefl|infern/.test(rc))return 'fuego';if(/aasim|celest/.test(rc))return 'luz';if(/enano/.test(rc))return 'piedra';if(/elfo|gnomo|hada/.test(rc)&&!(c&&Z22CL[c.cls]))return 'feerico';
  return (c&&Z22CL[c.cls])||'arcano'}
function z22Bursts(){const now=Date.now(),view=MAP.view||'main';Z22.bur=Z22.bur.filter(b=>now-b.t0<b.life);
  return Z22.bur.filter(b=>(b.m||view)===view).map(b=>{const k=(now-b.t0)/b.life;const f=k<.15?k/.15:1-Math.max(0,(k-.45)/.55);
    return['_z22b'+b.bid,{bur:1,bid:b.bid,t0:b.t0,life:b.life,fade:Math.max(0,f),z22th:b.th,sh:'esf',ft:b.ft*(.55+.7*Math.min(1,k*2.2)),x:b.x,y:b.y,m:b.m,sp:b.nm,si:'',mine:1,at:b.t0}]})}
function z22Burst(x,y,th,nm,ft,m){if(!(x>=0&&y>=0))return;Z22.bur.push({bid:++Z22.bn,t0:Date.now(),life:2300,x:+x,y:+y,th,nm,ft:ft||5,m:m||MAP.view||'main'});if(Z22.bur.length>24)Z22.bur.splice(0,Z22.bur.length-24);z22Kick()}
/* nombres de los poderes del personaje (no hechizos ni armas comunes) */
const Z22WPN=/\b(espada|hacha|cimitarra|alabarda|guja|guada[ñn]a|hoz|l[aá]tigo|katana|sable|machete|cuchill|arco|ballesta|honda|daga|estoque|lanza|pica|tridente|maza|martillo|garrote|bast[oó]n|lucero|mangual|jabalina|dardo|red|cachiporra|desarmad|sin arma)/i;
function z22AbNames(c){const out=[];const add=(n,src)=>{n=z22Clean(String(n||'').replace(/\s*\(.*$/,''));if(n.length>=4)out.push([n,src])};
  try{rxFeats(c).forEach(f=>{if(f[1]!=='p')add(f[2],'cls')})}catch(e){}
  try{(c.res||[]).forEach(r=>add(r.name||r.n,'res'))}catch(e){}
  try{(c.acts||[]).forEach(a=>add(a.n,'own'))}catch(e){}
  try{(c.attacks||[]).forEach(a=>{if(!a||a.hb||Z22WPN.test(a.name||''))return;add(a.name,'atk')})}catch(e){}
  return out.sort((a,b)=>b[0].length-a[0].length)}
function z22FrOf(match){try{const t=tokList().find(match);if(!t||!t.p)return null;return{x:+t.p.x,y:+t.p.y,s:+t.p.s||.05,m:t.p.m||'main'}}catch(e){return null}}
function z22OnUse(d){if(!d||!MAP.open||!d.c)return;if(d.k!=='msg'&&sfxSpell(d))return;const txt=String((d.l||'')+' '+(d.m||''));const low=txt.toLowerCase();
  if(d.k==='msg'&&/sale de|termin|se acab|pierde|ya no|deja de|supera|falla|recibe/.test(low))return;
  const me=tokList().find(t=>t.t==='c'&&t.c&&(t.c.name||'')===d.c&&(!d.u||t.key===d.u))||tokList().find(t=>t.t==='c'&&t.c&&(t.c.name||'')===d.c);if(!me)return;
  const cc=(typeof S!=='undefined'&&S&&d.u===MESA.uid&&(S.name||'')===d.c)?S:me.c;if(d.k==='msg'){try{if(SPELLS.some(s=>s.n&&s.n.length>3&&low.includes(s.n.toLowerCase())))return}catch(e){}}
  const hit=z22AbNames(cc).find(([n])=>low.includes(n.toLowerCase()));const ab=FX2_AB.find(([re])=>re.test(txt));if(!hit&&!ab)return;
  const nm=hit?hit[0]:(txt.match(ab[0])||[''])[0];let dt=d.dt||'';const md=String(d.l||'').match(/\(daño ([^)]+)\)/);if(md)dt=md[1];if(!dt&&hit&&hit[1]==='atk'){try{const a=(cc.attacks||[]).find(a=>z22Clean(a.name||'').startsWith(hit[0]));if(a)dt=a.dt||''}catch(e){}}
  const th=z22AbTheme(nm,dt,cc);const g=Array.isArray(d.g)?d.g:[];
  /* en 2D ya tienen efecto: las de la lista vieja, las curas y el daño elemental en objetivos */
  let old2d=!!ab||d.k==='heal';if(!old2d&&d.k==='dmg'&&g.length){try{const n2=zDtNorm(dt);if(n2&&ZEFX_DT[n2])old2d=true}catch(e){}}
  if(old2d&&!z22Is3D())return;
  const tg=g.map(x=>z22FrOf(t=>tkey(t)===x.t+':'+(x.key||'')+':'+x.id)).filter(Boolean);const self=!tg.length||/fuego|cura|viento|fuerza/.test(th)&&d.k!=='dmg'&&d.k!=='atk';
  const ms=d.k==='dmg'||d.k==='atk'?420:140;
  setTimeout(()=>{try{const sp=z22FrOf(t=>t===me)||{x:me.p.x,y:me.p.y,s:me.p.s||.05,m:me.p.m};
    if(self)z22Burst(sp.x,sp.y,th,nm,10,sp.m);else tg.slice(0,8).forEach((p,i)=>setTimeout(()=>z22Burst(p.x,p.y,th,nm,5,p.m),i*110));
    if(z22Is3D()){try{const C=Z22TH[th];const hx=c=>'#'+((1<<24)|(c[0]<<16)|(c[1]<<8)|c[2]).toString(16).slice(1);(self?[sp]:tg).slice(0,8).forEach(p=>z3Burst(p.x,p.y,[hx(C.a),hx(C.b),'#ffffff'],26,.05))}catch(e){}}}catch(e){}},ms)}
{const _so=sfxOnRoll;sfxOnRoll=function(d){const r=_so.apply(this,arguments);try{z22OnUse(d)}catch(e){}return r}}
