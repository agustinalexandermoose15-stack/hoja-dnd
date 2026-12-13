/* =================== rules_f: paredes desde la imagen, trepar/saltar, sigilo e invisibilidad =================== */
const RF={det:null};
(function(){const css=`
.tok.rfGhost .tim{opacity:.45;filter:saturate(.4)}.tok.rfHide{display:none!important}
.tok[data-rfb]::after{content:attr(data-rfb);position:absolute;top:-6px;left:calc(50% - 26px);font-size:10px;line-height:1;padding:2px 3px;border-radius:6px;background:#1b1b26;color:#fff;border:1px solid #555;pointer-events:none;z-index:3;white-space:nowrap}
.rfDet canvas{width:100%;height:auto;border-radius:8px;display:block;touch-action:manipulation;cursor:pointer}
.rfCl{display:flex;flex-direction:column;gap:6px;margin:8px 0}.rfCl div{display:flex;align-items:center;gap:8px}.rfCl i{width:26px;height:20px;border-radius:5px;border:1px solid #0006;flex:0 0 auto}
.rfCl small{width:42px;color:var(--mut);flex:0 0 auto}.rfCl select{flex:1}.rfLeg{font-size:.82em;color:var(--mut);margin:4px 0}
.rfLeg b{padding:1px 5px;border-radius:5px;color:#111}
.rfBt{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}.rfBt button{padding:7px 6px;border-radius:9px;border:1px solid var(--line);background:transparent;color:inherit;font-size:.9em}.rfBt button.on{background:var(--acc);color:#fff;border-color:var(--acc);font-weight:700}`;const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();

/* ---------- 1) detectar paredes, rocas y árboles en la imagen del mapa ---------- */
const RF_T={p:['Piso (se camina)','rgba(0,0,0,0)'],w:['🧱 Pared / edificio','rgba(245,197,66,.62)'],r:['⛰️ Roca / montaña','rgba(192,138,90,.66)'],a:['🌳 Árboles / arbustos','rgba(79,191,90,.6)']};
function rfAnalyze(C,R){const im=$('mapImg');const k=6;const cv=document.createElement('canvas');cv.width=C*k;cv.height=R*k;const x=cv.getContext('2d');x.drawImage(im,0,0,cv.width,cv.height);
  const px=x.getImageData(0,0,cv.width,cv.height).data;const F=new Array(C*R);
  for(let j=0;j<R;j++)for(let i=0;i<C;i++){let sr=0,sg=0,sb=0,sl=0,sl2=0,n=0;for(let yy=j*k;yy<j*k+k;yy++)for(let xx=i*k;xx<i*k+k;xx++){const o=(yy*cv.width+xx)*4;const a=px[o],b=px[o+1],c=px[o+2];sr+=a;sg+=b;sb+=c;const l=.299*a+.587*b+.114*c;sl+=l;sl2+=l*l;n++}
    const ml=sl/n;F[j*C+i]=[sr/n,sg/n,sb/n,Math.sqrt(Math.max(0,sl2/n-ml*ml))]}
  return F}
function rfKmeans(F,K){const d=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2+((a[3]-b[3])*1.3)**2;
  const lum=f=>.299*f[0]+.587*f[1]+.114*f[2];const ord=F.map((f,i)=>[lum(f),i]).sort((a,b)=>a[0]-b[0]);const cen=[F[ord[Math.floor(ord.length/2)][1]].slice()];
  while(cen.length<K){let bi=0,bd=-1;F.forEach((f,i)=>{let m=Infinity;cen.forEach(c=>{const q=d(f,c);if(q<m)m=q});if(m>bd){bd=m;bi=i}});cen.push(F[bi].slice())}
  let A=new Array(F.length).fill(0);for(let it=0;it<12;it++){F.forEach((f,i)=>{let b=0,bm=Infinity;cen.forEach((c,ci)=>{const q=d(f,c);if(q<bm){bm=q;b=ci}});A[i]=b});
    const S=cen.map(()=>[0,0,0,0,0]);F.forEach((f,i)=>{const s=S[A[i]];s[0]+=f[0];s[1]+=f[1];s[2]+=f[2];s[3]+=f[3];s[4]++});S.forEach((s,ci)=>{if(s[4])cen[ci]=[s[0]/s[4],s[1]/s[4],s[2]/s[4],s[3]/s[4]]})}
  return{A,cen,n:cen.map((c,ci)=>A.filter(a=>a===ci).length)}}
function rfLum(c){return .299*c[0]+.587*c[1]+.114*c[2]}
function rfGuess(c,share,fl){const[r,g,b]=c;const l=rfLum(c);if(share>=.15)return'p';if(g>r+12&&g>b+4&&l<160)return'a';if(fl>40&&l<fl*.5&&c[3]<fl*.5)return'w';return'p'}
function rfComp(L,C,R,i0){const want=L[i0];const seen=new Set([i0]);const st=[i0];while(st.length){const p=st.pop();const i=p%C,j=(p-i)/C;[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].forEach(([a,b])=>{if(a<0||b<0||a>=C||b>=R)return;const q=b*C+a;if(!seen.has(q)&&L[q]===want){seen.add(q);st.push(q)}})}return seen}
function rfWand(p0){const D=RF.det;const f0=D.F[p0];const t2=(D.tol*1.25)**2,s2=t2*.45;const d=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2+((a[3]-b[3])*.8)**2;const seen=new Set([p0]),st=[p0];
  while(st.length){const p=st.pop();const i=p%D.C,j=(p-i)/D.C;[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].forEach(([a,b])=>{if(a<0||b<0||a>=D.C||b>=D.R)return;const q=b*D.C+a;if(!seen.has(q)&&d(D.F[q],f0)<t2&&d(D.F[q],D.F[p])<s2){seen.add(q);st.push(q)}})}return seen}
function rfLabels(){const D=RF.det;const L=D.km.A.map(a=>D.map[a]);D.ovr.forEach((v,k)=>L[k]=v);
  const done=new Set();for(let p=0;p<L.length;p++){if(L[p]==='p'||done.has(p))continue;const c=rfComp(L,D.C,D.R,p);c.forEach(q=>done.add(q));if(c.size<D.min&&!D.ovr.has(p))c.forEach(q=>L[q]='p')}return L}
function rfSegs(L,C,R){const out=[];const at=(i,j)=>i<0||j<0||i>=C||j>=R?'p':L[j*C+i];const f=v=>+v.toFixed(4);
  ['w','r','a'].forEach(T=>{for(let j=0;j<=R;j++){let s=-1;for(let i=0;i<=C;i++){const e=i<C&&((at(i,j-1)===T)!==(at(i,j)===T));if(e&&s<0)s=i;if(!e&&s>=0){out.push([f(s/C),f(j/R),f(i/C),f(j/R),T,0,1]);s=-1}}}
    for(let i=0;i<=C;i++){let s=-1;for(let j=0;j<=R;j++){const e=j<R&&((at(i-1,j)===T)!==(at(i,j)===T));if(e&&s<0)s=j;if(!e&&s>=0){out.push([f(i/C),f(s/R),f(i/C),f(j/R),T,0,1]);s=-1}}}});return out}
function rfDetect(){if(!mapBoss())return;if(!VIS.edit)return toast('Abrí 🧱 Paredes y visión primero');const im=$('mapImg');if(!im||!im.naturalWidth)return toast('Primero poné una imagen en este mapa');
  const g=cmbGrid();RF.det={hi:false,min:2,ovr:new Map(),tol:16,mode:'w',tool:'wand'};RF.det.hi=cmbGrid().gw<=45;rfRun();rfDetUI()}
function rfRun(){const D=RF.det;const g=cmbGrid();D.C=Math.max(8,Math.min(160,g.gw*(D.hi?2:1)));D.R=Math.max(6,Math.min(160,g.gh*(D.hi?2:1)));
  D.F=rfAnalyze(D.C,D.R);D.km=rfKmeans(D.F,8);const N=D.F.length;let big=0;D.km.n.forEach((n,ci)=>{if(n>D.km.n[big])big=ci});const fl=rfLum(D.km.cen[big]);D.map=D.km.cen.map((c,ci)=>rfGuess(c,D.km.n[ci]/N,fl));D.ovr=new Map()}
function rfDetUI(){const D=RF.det;const N=D.F.length;const ord=D.km.cen.map((c,ci)=>ci).filter(ci=>D.km.n[ci]).sort((a,b)=>D.km.n[b]-D.km.n[a]);
  const b=xModal('🪄 Paredes desde la imagen',`<div class="rfDet"><canvas id="rfPrev"></canvas></div>
    <p style="margin:6px 0 4px"><b>Tocá en la imagen</b> los edificios, árboles y rocas para marcarlos:</p>
    <div class="rfBt">${Object.entries(RF_T).map(([k,v])=>`<button type="button" data-rfm="${k}" class="${D.mode===k?'on':''}">${k==='p'?'🧽 Borrar':v[0]}</button>`).join('')}</div>
    <div class="rfBt"><button type="button" data-rft="wand" class="${D.tool==='wand'?'on':''}">🪄 Zona del mismo color</button><button type="button" data-rft="one" class="${D.tool==='one'?'on':''}">✏️ De a una casilla</button></div>
    <label style="font-size:.85em">Qué tan parecido tiene que ser el color <input type="range" id="rfTol" min="10" max="80" value="${D.tol}"></label>
    <details style="margin:8px 0"><summary style="font-size:.88em">🎨 O marcá por color en todo el mapa (${ord.length} colores)</summary>
    <div class="rfCl">${ord.map(ci=>{const c=D.km.cen[ci];return`<div><i style="background:rgb(${c.slice(0,3).map(Math.round).join(',')})"></i><small>${Math.round(100*D.km.n[ci]/N)}%</small><select data-rfc="${ci}">${Object.entries(RF_T).map(([k,v])=>`<option value="${k}"${D.map[ci]===k?' selected':''}>${v[0]}</option>`).join('')}</select></div>`}).join('')}</div></details>
    <label style="font-size:.88em"><input type="checkbox" id="rfHi"${D.hi?' checked':''}> Más detalle (más preciso, pero puede andar más lento en el celu)</label>
    <div class="cab"><button type="button" data-v="clr">🗑️ Borrar las automáticas</button><button class="go" type="button" id="rfOk">✅ Usar estas paredes</button></div>
    <p class="muted" style="font-size:.8em">Es automático: revisalo. Después podés borrar o agregar paredes a mano con las herramientas de siempre.</p>`,{wide:1});
  b.querySelectorAll('[data-rfc]').forEach(s=>s.onchange=()=>{D.map[+s.dataset.rfc]=s.value;D.ovr=new Map();rfPrev()});
  b.querySelector('#rfHi').onchange=e=>{D.hi=e.target.checked;rfRun();rfDetUI()};
  b.querySelector('[data-v=clr]').onclick=()=>{visPush();const n0=VIS.walls.length;VIS.walls=VIS.walls.filter(w=>!w[6]);visSave();xClose();toast('🗑️ Saqué '+(n0-VIS.walls.length)+' paredes automáticas')};
  b.querySelector('#rfOk').onclick=rfApply;b.querySelectorAll('[data-rfm]').forEach(x=>x.onclick=()=>{D.mode=x.dataset.rfm;b.querySelectorAll('[data-rfm]').forEach(y=>y.classList.toggle('on',y===x))});
  b.querySelectorAll('[data-rft]').forEach(x=>x.onclick=()=>{D.tool=x.dataset.rft;b.querySelectorAll('[data-rft]').forEach(y=>y.classList.toggle('on',y===x))});b.querySelector('#rfTol').oninput=e=>{D.tol=+e.target.value};const cv=$('rfPrev');cv.onclick=e=>{const R=cv.getBoundingClientRect();const i=Math.floor((e.clientX-R.left)/R.width*D.C),j=Math.floor((e.clientY-R.top)/R.height*D.R);if(i<0||j<0||i>=D.C||j>=D.R)return;
    const p=j*D.C+i;(D.tool==='one'?new Set([p]):rfWand(p)).forEach(q=>D.ovr.set(q,D.mode));rfPrev()};rfPrev()}
function rfPrev(){const D=RF.det;const cv=$('rfPrev');if(!cv)return;const im=$('mapImg');const W=Math.min(900,im.naturalWidth),H=Math.round(W/(im.naturalWidth/im.naturalHeight));cv.width=W;cv.height=H;const x=cv.getContext('2d');x.drawImage(im,0,0,W,H);
  const L=rfLabels();const cw=W/D.C,ch=H/D.R;for(let j=0;j<D.R;j++)for(let i=0;i<D.C;i++){const t=L[j*D.C+i];if(t==='p')continue;x.fillStyle=RF_T[t][1];x.fillRect(i*cw,j*ch,cw+.5,ch+.5)}
  const segs=rfSegs(L,D.C,D.R);x.lineWidth=2;segs.forEach(s=>{x.strokeStyle=s[4]==='w'?'#f5c542':s[4]==='r'?'#c08a5a':'#4fbf5a';x.beginPath();x.moveTo(s[0]*W,s[1]*H);x.lineTo(s[2]*W,s[3]*H);x.stroke()})}
function rfApply(){const D=RF.det;const segs=rfSegs(rfLabels(),D.C,D.R);visPush();VIS.walls=VIS.walls.filter(w=>!w[6]).concat(segs);visSave();xClose();
  const id=VIS.editId;const m=MAP.metas[id]||{};if(!visFogOf(m)){MAP.metas[id]=Object.assign({},m,{fog:1});if(MESA.db)MESA.db.doc('mapameta/'+id).set({fog:1},{merge:true}).catch(()=>{});try{visBar()}catch(e){}visApply()}
  const n={w:0,r:0,a:0};segs.forEach(s=>n[s[4]]++);toast('🪄 Listo: '+segs.length+' tramos de pared'+(visFogOf(m)?'':' · activé la niebla para que los jugadores no vean a través')+'. Tocá ✅ Listo para cerrar')}
/* el cálculo de visión con muchas paredes: no repetir puntas iguales */
visPoly=function(ox,oy,segs){const seen=new Set(),ang=[];segs.forEach(s=>{for(const p of[[s[0],s[1]],[s[2],s[3]]]){const k=p[0].toFixed(5)+','+p[1].toFixed(5);if(seen.has(k))continue;seen.add(k);const a=Math.atan2(p[1]-oy,p[0]-ox);ang.push(a-1e-4,a,a+1e-4)}});
  const pts=[];ang.forEach(a=>{const dx=Math.cos(a),dy=Math.sin(a);let best=Infinity;for(const s of segs){const t=visRaySeg(ox,oy,dx,dy,s);if(t!==null&&t<best)best=t}if(best<Infinity)pts.push([a,ox+dx*best,oy+dy*best])});
  pts.sort((p,q)=>p[0]-q[0]);return pts};

/* ---------- 2) trepar, saltar o pasar con magia ---------- */
const RF_DC={w:15,r:12,v:10};
function rfCross(a,b){const A=visAspect();const ox=a.x*A,oy=a.y,dx=b.x*A-ox,dy=b.y-oy,L=Math.hypot(dx,dy);if(L<1e-9)return[];const out=[];
  visWalls().forEach(w=>{if(!mvBlocks(w))return;const t=visRaySeg(ox,oy,dx/L,dy/L,[w[0]*A,w[1],w[2]*A,w[3]]);if(t!==null&&t<=L+1e-9)out.push(w)});return out}
function rfBonus(c,id,ab){if(!VIEW&&S&&S.id===c.id){try{return skillTot(SKILLS.find(s=>s[0]===id))}catch(e){}}const at=c.attrs||{};const m=Math.floor(((+at[ab]||10)-10)/2);const pbv=Math.ceil(totLvl(c)/4)+1;return m+((c.prof||{})[id]?pbv:0)+((c.exp||{})[id]?pbv:0)}
function rfClimbAsk(t,p,inCmb){if(!t||t.t!=='c'||!t.mine||mapBoss())return false;const X=rfCross(t.p,p);if(!X.length)return false;
  if(X.some(w=>w[4]==='d'))return false;const typ=X.some(w=>w[4]==='w')?'w':X.some(w=>w[4]==='r')?'r':'v';const dc=RF_DC[typ];const c=t.c;
  const what={w:'una pared o un edificio',r:'rocas o una montaña',v:'una ventana'}[typ];const bA=rfBonus(c,'ath','str'),bC=rfBonus(c,'acro','dex');
  (async()=>{const v=await cmbForm('🧗 Hay '+what+' en el camino',`<p>Para pasar tenés que superar una prueba (CD ${dc}), o usar algo que te deje pasar.</p>
    <label>¿Cómo?<select name="how"><option value="ath">🧗 Trepar (Atletismo ${sg(bA)})</option><option value="acro">🤸 Saltar o colarte (Acrobacias ${sg(bC)})</option><option value="mag">✨ Con magia o un poder (Paso brumoso, volar, Trepar cual arácnido…)</option></select></label>
    ${inCmb?'<p class="muted" style="font-size:.82em">En combate, trepar gasta el doble de movimiento: descontalo vos.</p>':''}`,'Intentar');if(!v)return;
    const go=()=>{setPos(t.key,t.id,Object.assign({},t.p,{x:p.x,y:p.y,m:MAP.view}))};
    if(v.how==='mag'){go();xMsg('✨ '+(c.name||'')+' pasa '+what+' con magia o un poder');return}
    const sk=v.how==='ath'?['ath','Atletismo','str',bA,'🧗 Trepar']:['acro','Acrobacias','dex',bC,'🤸 Saltar'];const n=r(20),tot=n+sk[3];const ok=tot>=dc;
    postRoll({k:'roll',l:sk[4]+' ('+sk[1]+') CD '+dc+(ok?' ✔':' ✘'),t:tot,d:`[${n}] ${sg(sk[3])}`,dice:[[20,n]],c:c.name||'',g:[]});
    if(ok){go();toast(sk[4]+': '+tot+' ✔ ¡Pasaste!')}else toast(sk[4]+': '+tot+' ✘ No llegaste (CD '+dc+')')})();return true}

/* ---------- 3) sigilo (esconderse) e invisibilidad ---------- */
if(!XC.escondido){XCOND.splice(7,0,['escondido','🥷','Escondido','Hizo Sigilo y no lo vieron. Sus ataques tienen ventaja; al atacar se descubre.']);XC.escondido=XCOND[7]}
function rfConds(t){try{return Object.fromEntries(xConds(t.p))}catch(e){return{}}}
function rfEnemies(t){if(t.t!=='c')return[];return tokList().filter(o=>o.t==='f'&&!o.f.own&&!(+o.f.hpMax>0&&+o.f.hp<=0))}
function rfPP(f){const m=f.mon?monById(f.mon):null;if(m&&+m.pp)return+m.pp;const w=m&&Array.isArray(m.ab)?+m.ab[4]:10;return 10+Math.floor(((w||10)-10)/2)}
function rfSeen(t){const A=visAspect();const segs=visSegs();return rfEnemies(t).filter(o=>visSees({x:o.p.x*A,y:o.p.y,r:0},t.p.x*A,t.p.y,segs))}
async function rfHide(key,id){const t=tokList().find(x=>x.t==='c'&&x.key===key&&x.id===id);if(!t)return toast('Poné tu personaje en el mapa primero');if(!t.mine&&!mapBoss())return;const c=t.c;
  const race=String((c.race||'')+' '+(c.sub||'')).toLowerCase();const nat=/elfo de los bosques|elfo silvano|wood|elfo de ramaje/.test(race)?'Máscara de la naturaleza: te podés esconder entre follaje, lluvia o niebla':/mediano|halfling/.test(race)&&/pies ligeros|piesligeros|lightfoot/.test(race)?'Sigiloso por naturaleza: te podés esconder detrás de alguien más grande':'';
  const seen=rfSeen(t);if(seen.length){const ok=await cmbForm('🥷 Esconderse',`<p>Te están viendo: ${esc(seen.map(o=>o.f.name||'Ficha').join(', '))}. Para esconderte necesitás algo que te tape (una pared, árboles, oscuridad o niebla).</p>${nat?`<p>🌿 ${esc(nat)}.</p>`:''}<p class="muted" style="font-size:.85em">Si el master dice que hay algo que te tapa, probá igual.</p>`,'Probar igual');if(!ok)return}
  const rogue=/p[ií]caro|rogue/i.test(c.cls||'');const b=rfBonus(c,'ste','dex');const n=r(20),tot=n+b;
  const P=Object.assign({},t.p);const cn=Object.assign({},P.cn||{});cn.escondido=0;P.cn=cn;P.sg=tot;setPos(key,id,P);
  const en=rfEnemies(t);const see=en.filter(o=>rfPP(o.f)>=tot),miss=en.filter(o=>rfPP(o.f)<tot);
  postRoll({k:'roll',l:'🥷 Sigilo (esconderse)'+(rogue?' · acción adicional':''),t:tot,d:`[${n}] ${sg(b)}`,dice:[[20,n]],c:c.name||'',g:[]});
  if(en.length)xMsg('🥷 '+(c.name||'')+' se esconde (Sigilo '+tot+')'+(miss.length?' · no lo ven: '+miss.map(o=>(o.f.name||'Ficha')+' ('+rfPP(o.f)+')').join(', '):'')+(see.length?' · lo notan: '+see.map(o=>(o.f.name||'Ficha')+' ('+rfPP(o.f)+')').join(', '):''));
  toast('🥷 Te escondiste con Sigilo '+tot+(rogue?' (como pícaro: acción adicional)':'')+'. Al atacar te descubrís, con ventaja');try{if(MAP.mini)openMini(key,id)}catch(e){}}
function rfReveal(t,why){const P=Object.assign({},t.p);const cn=Object.assign({},P.cn||{});if(!('escondido' in cn))return;delete cn.escondido;P.cn=cn;delete P.sg;
  if(t.t==='c')setPos(t.key,t.id,P);else setFicha(t.id,{cn,sg:null});toast('🥷 '+(t.t==='c'?t.c.name:t.f.name||'')+' se descubre'+(why?' '+why:''))}
function rfAdv(o,want,why){const m=String(o.d||'').match(/^\[(\d+)(?:,\s*(\d+))?\]\s*(ventaja|desventaja)?/);if(!m)return;const a=+m[1],b=m[2]?+m[2]:null,mode=m[3]||'';const rest=String(o.d).slice(m[0].length);
  if(mode===want)return;if(mode){const keep=a;o.t=(+o.t||0)+(keep-(mode==='ventaja'?Math.max(a,b):Math.min(a,b)));o.nat=keep;o.d=`[${keep}] (${why} anula la ${mode}) ${rest}`;o.dice=[[20,keep]];return}
  const n2=r(20);const pick=want==='ventaja'?Math.max(a,n2):Math.min(a,n2);o.t=(+o.t||0)+(pick-a);o.nat=pick;o.d=`[${a}, ${n2}] ${want} (${why}) ${rest}`;o.dice=[[20,a],[20,n2]]}
const _rfVer=xVerdict;xVerdict=function(o){try{if(o&&o.k==='atk'&&!o.rfa&&!(o.u&&o.u!==MESA.uid)&&Array.isArray(o.g)&&o.g.length===1){o.rfa=1;const s=rxSrcTok(o);const tg=tokList().find(t=>xTk(t)===xTk(o.g[0]));
    const sc=s?rfConds(s):{},tc=tg?rfConds(tg):{};const up=('escondido' in sc)||('invisible' in sc),dn=('invisible' in tc)||('escondido' in tc);
    if(up&&!dn)rfAdv(o,'ventaja',('invisible' in sc)?'invisible':'escondido');else if(dn&&!up)rfAdv(o,'desventaja',('invisible' in tc)?'no lo ve':'no lo ve');
    if(s&&('escondido' in sc))setTimeout(()=>rfReveal(s,'al atacar'),50);if(s&&('invisible' in sc))setTimeout(()=>toast('👻 Si tu invisibilidad es el conjuro Invisibilidad, se termina al atacar: sacala en 🩹 Estados'),400)}}catch(e){}return _rfVer(o)};
/* cómo se ve cada ficha: invisible = los demás jugadores no la ven; escondido = el master ve el número de Sigilo */
function rfTokFx(){const boss=mapBoss();document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;if(!t)return;const cn=rfConds(t);const inv='invisible' in cn,hid='escondido' in cn;
  const own=t.t==='c'?t.mine:(t.f.own===MESA.uid);const see=boss||own;let hide=false,ghost=false,badge='';
  if(inv){if(see){ghost=true;badge='👻'}else hide=true}
  if(hid){if(see){ghost=true;badge=(badge?badge+' ':'')+'🥷'+(+t.p.sg?+t.p.sg:'')}else if(t.t==='f')hide=true;else ghost=true}
  el.classList.toggle('rfHide',hide);el.classList.toggle('rfGhost',ghost&&!hide);if(badge)el.dataset.rfb=badge;else delete el.dataset.rfb})}
const _rfRT=renderTokens;renderTokens=function(){const r0=_rfRT.apply(this,arguments);try{rfTokFx()}catch(e){}return r0};
/* botón 🥷 Esconderse en la hoja chica de tu personaje */
const _rfOM=openMini;openMini=function(key,id){const r0=_rfOM.apply(this,arguments);try{const box=$('mapMini');const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!box||!e||!(e.mine||mapBoss()))return r0;
    const t=tokList().find(x=>x.t==='c'&&x.key===key&&x.id===id);if(!t)return r0;const cn=rfConds(t);const hid='escondido' in cn;const ctl=box.querySelector('.msHpCtl');if(!ctl||box.querySelector('[data-rfhide]'))return r0;
    ctl.insertAdjacentHTML('afterend',`<div class="msHpCtl"><button type="button" data-rfhide="${hid?'out':'in'}" style="flex:1">${hid?'👀 Dejar de esconderme (Sigilo '+(+t.p.sg||'?')+')':'🥷 Esconderme (Sigilo)'}</button></div>`);
    box.querySelector('[data-rfhide]').onclick=ev=>{ev.stopPropagation();if(ev.currentTarget.dataset.rfhide==='out'){rfReveal(t);setTimeout(()=>openMini(key,id),100)}else rfHide(key,id)}}catch(e){}return r0};
