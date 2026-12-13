/* ================= 🚀 Proyectiles mágicos en 3D: un controlador general con configuración por hechizo ================= */
/* Lo visual va aparte de las reglas: cada cliente lo calcula solo con el origen, los objetivos, el hechizo y el momento en que llega la tirada. */
const Z3P={list:[],glow:{},frames:new Map(),q:[],last:0,lights:0};
/* configuraciones de fábrica (lo que no está acá usa un orbe según el tipo de daño) */
const Z3P_SP=[
  [/proyectil m[aá]gico|magic missile/i,(L)=>({n:3+Math.max(0,L-1),path:'curva',spd:9,size:.42,trail:12,delay:110,wob:1,imp:'chispa',c:['#b892ff','#efe6ff']})],
  [/rayo abrasador|scorching ray/i,(L)=>({n:3+Math.max(0,L-2),path:'recta',spd:16,size:.28,trail:16,delay:170,imp:'chispa'})],
  [/descarga sobrenatural|eldritch blast/i,(L,lv)=>({n:lv>=17?4:lv>=11?3:lv>=5?2:1,path:'recta',spd:15,size:.32,trail:14,delay:190,imp:'chispa',c:['#a4ff6b','#7a3cff']})],
  [/bola de fuego|fireball/i,()=>({n:1,path:'curva',spd:8,size:.42,trail:16,arc:1.4,imp:'explosion',aoe:20})],
  [/descarga de fuego|fire bolt/i,()=>({n:1,path:'curva',spd:12,size:.34,trail:12,imp:'chispa'})],
  [/rayo de escarcha|ray of frost/i,()=>({n:1,path:'recta',spd:17,size:.26,trail:18,imp:'chispa'})],
  [/saeta gu[ií]a|guiding bolt/i,()=>({n:1,path:'guiada',spd:12,size:.36,trail:14,imp:'chispa'})],
  [/orbe crom[aá]tico|chromatic orb/i,()=>({n:1,path:'curva',spd:10,size:.38,trail:12,imp:'chispa'})],
  [/flecha [aá]cida|acid arrow|melf/i,()=>({n:1,path:'recta',spd:14,size:.24,trail:10,imp:'chispa'})],
  [/rayo de luna|moonbeam|onda atronadora|thunderwave|manos ardientes|burning hands|cono de fr[ií]o|cone of cold|nube|cloud|espíritus guardianes|spirit guardians|terremoto/i,()=>({n:0})]];
function z3pCfg(ctx,ty,big){const d=ctx.d||{},sp=ctx.sp||{};const nm=String(sp.n||'')+' '+String(sp.e||'')+' '+String(d.spf||d.l||'');
  let L=+sp.l||0;const m=String(d.l||'').match(/nivel\s*(\d)/i);if(m)L=+m[1];let lv=1;try{const e=mapChars().find(x=>x.char&&x.char.name===d.c);if(e)lv=+e.char.level||1}catch(x){}
  let cfg=null;for(const[re,f]of Z3P_SP)if(re.test(nm)){cfg=f(L,lv);break}
  const self=/^\s*(personal|self)/i.test(String(sp.r||''));if(!cfg){if(big&&self)return null;cfg={n:1,path:'curva',spd:11,size:.46,trail:12,imp:big?'explosion':'chispa',aoe:big?(+String(sp.r||'').match(/(\d+)\s*pies/i)?.[1]||15):0}}
  const C=(SFX_C[ty]||SFX_C.arcane);cfg=Object.assign({c:[C[0],C[1]],h:1,tex:null},cfg);
  /* lo que el jugador eligió en 🎆 Efecto → 🚀 Proyectil */
  const fx=d.fxu||null;if(fx){if(/^#/.test(fx.c1||''))cfg.c=[fx.c1,/^#/.test(fx.c2||'')?fx.c2:cfg.c[1]];const pj=fx.pj;if(pj){if(pj.on==='no')return null;['n','path','spd','size','h','trail','delay','aoe','arc'].forEach(k=>{if(pj[k]!=null&&pj[k]!=='')cfg[k]=+pj[k]||pj[k]});if(pj.imp)cfg.imp=pj.imp;
      if(pj.tex&&fx.img)cfg.tex={id:fx.img,cols:+pj.cols||0,rows:+pj.rows||0,ph:pj.ph||'auto'};if(pj.nL&&L)cfg.n=Math.max(1,+pj.n+(L-(+sp.l||L)))}}
  return cfg.n>0?cfg:null}
/* texturas */
function z3pGlowTex(col){if(Z3P.glow[col])return Z3P.glow[col];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.95)');g.addColorStop(.36,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return Z3P.glow[col]=t}
function z3pRingTex(col){const k='r'+col;if(Z3P.glow[k])return Z3P.glow[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,30,64,64,64);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.6,col);g.addColorStop(.75,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return Z3P.glow[k]=t}
/* cuadros de tu animación: GIF o varias imágenes, o una hoja de cuadros (por defecto 4×3: fila 1 generación, fila 2 vuelo, fila 3 impacto) */
async function z3pFrames(tex){const key=tex.id+'|'+tex.cols+'x'+tex.rows+'|'+tex.ph;if(Z3P.frames.has(key))return Z3P.frames.get(key);
  const p=(async()=>{const v=await zFxLib(tex.id);const ims=await Promise.all(v.fr.map(u=>new Promise(ok=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=u})));let fr=ims.filter(Boolean);
    let cols=tex.cols,rows=tex.rows;if(fr.length===1&&!cols){const im=fr[0];const r=im.naturalWidth/im.naturalHeight;if(Math.abs(r-4/3)<.08){cols=4;rows=3}}
    if(fr.length===1&&cols>0&&rows>0){const im=fr[0];const w=Math.floor(im.naturalWidth/cols),h=Math.floor(im.naturalHeight/rows);const out=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,i*w,j*h,w,h,0,0,w,h);out.push(c)}fr=out}
    const n=fr.length;let sp=[],fl=fr,hit=[];
    if(tex.ph!=='todo'&&n>=6){if(rows===3&&cols>0&&n===rows*cols){sp=fr.slice(0,cols);fl=fr.slice(cols,cols*2);hit=fr.slice(cols*2)}else{const a=Math.max(1,Math.round(n/4)),b=Math.max(1,Math.round(n/4));sp=fr.slice(0,a);hit=fr.slice(n-b);fl=fr.slice(a,n-b)}}
    return{sp,fl:fl.length?fl:fr,hit}})();Z3P.frames.set(key,p);p.catch(()=>Z3P.frames.delete(key));return p}
/* dónde está cada cosa en 3D */
function z3pTokAt(fx,fy){let best=null,bd=.8;const w=z3W(fx,fy);Object.values(Z3.toks||{}).forEach(o=>{const d=Math.hypot(o.g.position.x-w[0],o.g.position.z-w[1]);if(d<bd){bd=d;best=o}});return best}
function z3pPos(o,fx,fy,hk){const T=THREE;if(o)return new T.Vector3(o.g.position.x,(o.FH||1.2)*hk,o.g.position.z);const w=z3W(fx,fy);return new T.Vector3(w[0],.8*hk,w[1])}
/* lanzar: src y tgs en píxeles del escenario 2D (como los usa el resto de los efectos) */
function z3pLaunch(src,tgs,cfg){const T=THREE,Q=Z3.T;if(!Q)return 0;const[sx,sy]=z3Px(src);const so=z3pTokAt(sx,sy);const now=performance.now();let maxT=0;
  const tg=tgs.map(p=>{const[fx,fy]=z3Px(p);return{fx,fy,o:z3pTokAt(fx,fy)}});
  /* el que lanza mira hacia el objetivo */
  try{if(so&&tg[0]){const t0=z3pPos(tg[0].o,tg[0].fx,tg[0].fy,.6);const dx=t0.x-so.g.position.x,dz=t0.z-so.g.position.z;const rx=Math.cos(Z3.az||0)*dx-Math.sin(Z3.az||0)*dz;if(Math.abs(rx)>.02)so.face=rx<0?-1:1;if(so.mdl)so.mdl.rotation.y=Math.atan2(dx,dz)}}catch(e){}
  const texP=cfg.tex?z3pFrames(cfg.tex).catch(()=>null):Promise.resolve(null);
  for(let i=0;i<cfg.n;i++){const t=tg[i%tg.length];const delay=i*(+cfg.delay||120);
    const from=z3pPos(so,sx,sy,.62*(+cfg.h||1));const to0=z3pPos(t.o,t.fx,t.fy,.55);const dir=new T.Vector3().subVectors(to0,from);const dist=Math.max(.5,dir.length());dir.normalize();from.addScaledVector(dir,.35);
    const dur=Math.max(260,dist/(+cfg.spd||10)*1000);const spawn=cfg.tex?380:220;
    const mat=new T.SpriteMaterial({map:z3pGlowTex(cfg.c[0]),color:0xffffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending});const core=new T.Sprite(mat);core.scale.set(.01,.01,1);core.position.copy(from);core.renderOrder=11;Q.fxG.add(core);const halo=new T.Sprite(new T.SpriteMaterial({map:z3pGlowTex(cfg.c[0]),color:new T.Color(cfg.c[0]),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.55}));halo.scale.set(.01,.01,1);halo.position.copy(from);halo.renderOrder=10;Q.fxG.add(halo);
    const trail=[];const NT=Math.max(0,Math.round(+cfg.trail||10));for(let k=0;k<NT;k++){const m2=new T.SpriteMaterial({map:z3pGlowTex(cfg.c[1]||cfg.c[0]),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0});const s=new T.Sprite(m2);s.renderOrder=10;s.position.copy(from);Q.fxG.add(s);trail.push(s)}
    let light=null;if(Z3P.lights<4){light=new T.PointLight(new T.Color(cfg.c[0]),0,4.5,2);light.position.copy(from);Q.fxG.add(light);Z3P.lights++}
    const side=(Math.random()<.5?-1:1)*(cfg.wob?(.5+Math.random()*.9):0);const P={core,halo,trail,hist:[],light,from:from.clone(),to:to0,t:t,cfg,t0:now+delay,spawn,dur,phase:'wait',side,arc:cfg.path==='curva'?(+cfg.arc||Math.min(1.2,dist*.12)):cfg.path==='guiada'?Math.min(.8,dist*.08):0,fr:null};
    texP.then(F=>{if(F&&F.fl&&F.fl.length){P.fr=F;const c=document.createElement('canvas');c.width=c.height=128;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;P.cv=c;P.ctex=tx;core.material.map=tx;core.material.blending=T.NormalBlending;core.material.needsUpdate=true}});
    Z3P.list.push(P);maxT=Math.max(maxT,delay+spawn+dur)}
  return maxT}
function z3pDraw(P,img){const c=P.cv;if(!c||!img)return;const x=c.getContext('2d');x.clearRect(0,0,128,128);const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;const k=Math.min(128/w,128/h);x.drawImage(img,(128-w*k)/2,(128-h*k)/2,w*k,h*k);P.ctex.needsUpdate=true}
function z3pTick(){const Q=Z3.T;if(!Q||!Z3P.list.length)return;const T=THREE;const now=performance.now();const cam=Q.cam;
  Z3P.list=Z3P.list.filter(P=>{const cfg=P.cfg;if(P.halo){P.halo.position.copy(P.core.position);const hs=P.core.scale.x*(P.fr?1.1:2.6);P.halo.scale.set(hs,hs,1);P.halo.material.opacity=P.core.material.opacity*.55}const sz=(+cfg.size||.32);if(now<P.t0)return true;const el=now-P.t0;
    if(P.phase==='wait')P.phase='spawn';
    if(P.phase==='spawn'){const k=Math.min(1,el/P.spawn);const s=sz*(.2+.8*k)*(1+Math.sin(now/60)*.08);P.core.scale.set(s*(P.fr?2.2:1),s*(P.fr?2.2:1),1);if(P.light)P.light.intensity=2.5*k;
      if(P.fr&&P.fr.sp.length)z3pDraw(P,P.fr.sp[Math.min(P.fr.sp.length-1,Math.floor(k*P.fr.sp.length))]);if(k>=1){P.phase='fly';P.tf=now}return true}
    if(P.phase==='fly'){/* guiada: sigue al objetivo aunque se mueva */if(cfg.path==='guiada'&&P.t.o)P.to=z3pPos(P.t.o,0,0,.55);
      const k=Math.min(1,(now-P.tf)/P.dur);const e=cfg.path==='recta'?k:k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const pos=new T.Vector3().lerpVectors(P.from,P.to,cfg.path==='recta'?k:e);
      pos.y+=Math.sin(Math.PI*k)*P.arc;if(P.side){const d=new T.Vector3().subVectors(P.to,P.from);const perp=new T.Vector3(-d.z,0,d.x).normalize();pos.addScaledVector(perp,Math.sin(Math.PI*k)*P.side)}
      const prev=P.core.position.clone();P.core.position.copy(pos);if(P.light)P.light.position.copy(pos);
      /* gira hacia donde va (en pantalla) */const a=prev.clone().project(cam),b=pos.clone().project(cam);const ang=Math.atan2(b.y-a.y,b.x-a.x);if(isFinite(ang)&&(Math.abs(b.x-a.x)+Math.abs(b.y-a.y))>1e-5)P.core.material.rotation=ang;
      const s=sz*(1+Math.sin(now/50)*.12)*(P.fr?2.2:1);P.core.scale.set(s,s,1);if(P.fr&&P.fr.fl.length)z3pDraw(P,P.fr.fl[Math.floor(now/70)%P.fr.fl.length]);
      P.hist.unshift(pos.clone());if(P.hist.length>P.trail.length*2+2)P.hist.length=P.trail.length*2+2;P.trail.forEach((t,i)=>{const h=P.hist[Math.min(P.hist.length-1,(i+1)*2)];if(h)t.position.copy(h);const f=1-(i+1)/(P.trail.length+1);t.material.opacity=.75*f;const ts=sz*.85*f+.02;t.scale.set(ts,ts,1)});
      if(k>=1){P.phase='hit';P.th=now;z3pImpact(P)}return true}
    if(P.phase==='hit'){const k=Math.min(1,(now-P.th)/450);P.core.material.opacity=1-k;P.trail.forEach(t=>t.material.opacity*=.8);if(P.light)P.light.intensity=Math.max(0,3*(1-k));
      if(P.fr&&P.fr.hit.length){z3pDraw(P,P.fr.hit[Math.min(P.fr.hit.length-1,Math.floor(k*P.fr.hit.length))]);P.core.material.opacity=1-Math.max(0,k-.7)/.3}
      if(k>=1){z3pFree(P);return false}return true}return true});
  Z3P.fxl=(Z3P.fxl||[]).filter(f=>{const k=(now-f.t0)/f.d;if(k>=1){Q.fxG.remove(f.s);f.s.material.dispose();if(f.L){Q.fxG.remove(f.L);Z3P.lights--}return false}const s=f.s0+(f.s1-f.s0)*(1-Math.pow(1-k,2));f.s.scale.set(s,s,1);f.s.material.opacity=f.o*(1-k);if(f.L)f.L.intensity=f.li*(1-k);return true})}
function z3pImpact(P){const T=THREE,Q=Z3.T;const cfg=P.cfg;const at=P.core.position.clone();const big=cfg.imp==='explosion';const R=big?Math.max(1,(+cfg.aoe||15)/5):.7;
  const add=(tex,s0,s1,d,o,col)=>{const m=new T.SpriteMaterial({map:tex,color:col?new T.Color(col):0xffffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:o});const s=new T.Sprite(m);s.position.copy(at);s.renderOrder=12;Q.fxG.add(s);const f={s,s0,s1,d,o,t0:performance.now()};Z3P.fxl=Z3P.fxl||[];Z3P.fxl.push(f);return f};
  add(z3pGlowTex(cfg.c[0]),.2,big?R*2.2:.9,big?700:380,1);add(z3pRingTex(cfg.c[1]||cfg.c[0]),.3,big?R*2.6:1.3,big?650:420,.9);
  if(Z3P.lights<5){const L=new T.PointLight(new T.Color(cfg.c[0]),big?6:3,big?R*3:3,2);L.position.copy(at);Q.fxG.add(L);Z3P.lights++;const f=add(z3pGlowTex(cfg.c[1]||cfg.c[0]),.1,.1,big?650:350,0);f.L=L;f.li=L.intensity}
  try{const d=z3Dim();z3Burst((at.x+d.gw/2)/d.gw,(at.z+d.gh/2)/d.gh,[cfg.c[0],cfg.c[1]||'#fff','#ffffff'],big?60:14,big?.06:.03)}catch(e){}}
function z3pFree(P){const Q=Z3.T;if(!Q)return;Q.fxG.remove(P.core);if(P.halo){Q.fxG.remove(P.halo);P.halo.material.dispose()}if(P.core.material.map&&P.ctex)P.ctex.dispose();P.core.material.dispose();P.trail.forEach(t=>{Q.fxG.remove(t);t.material.dispose()});if(P.light){Q.fxG.remove(P.light);Z3P.lights--}}
{const _l=z3Loop;z3Loop=function(){try{if(Z3.on&&Z3.T)z3pTick()}catch(e){console.warn(e)}return _l.apply(this,arguments)}}
{const _c=z3Close;z3Close=function(){try{Z3P.list.forEach(z3pFree);Z3P.list=[];Z3P.fxl=[];Z3P.lights=0}catch(e){}return _c.apply(this,arguments)}}
/* enganche: cuando llega una tirada de hechizo, en 3D salen proyectiles del que lo lanza; la explosión 2D/3D se dispara al llegar */
{const _so=sfxOnRoll;sfxOnRoll=function(d){try{const sp=sfxSpell(d);if(sp)Z3P.q.push({d,sp,at:Date.now()});Z3P.q=Z3P.q.filter(x=>Date.now()-x.at<4000).slice(-6)}catch(e){}return _so.apply(this,arguments)}}
{const _sk=z3Shot;z3Shot=function(a,b,col,kind){if(kind==='orb'&&Z3P.skip)return;return _sk.apply(this,arguments)}}
{const _sp=sfxPlay;sfxPlay=function(ty,src,tgs,big,atk){try{const Q=Z3.T;if(Z3.on&&Q&&Q.box.style.display!=='none'&&src&&tgs&&tgs.length&&ty!=='heal'&&!tgs.every(p=>Math.abs(p.x-src.x)<2&&Math.abs(p.y-src.y)<2)){const ctx=Z3P.q.pop()||{d:{},sp:{}};const cfg=z3pCfg(ctx,ty,big);
      if(cfg){const ms=z3pLaunch(src,tgs,cfg);const self=this;setTimeout(()=>{Z3P.skip=1;try{_sp.call(self,ty,null,tgs,big,atk)}finally{Z3P.skip=0}},Math.max(0,ms-60));return}}}catch(e){console.warn(e)}return _sp.apply(this,arguments)}}
/* prueba desde el editor de efectos (solo la ve quien prueba) */
function z3pTest(cid,cfg0){if(!(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'))return false;const p=sfxTokXY(t=>t.t==='c'&&t.key===MESA.uid&&t.id===cid)||sfxTokXY(t=>t.t==='c'&&t.key===MESA.uid);if(!p)return false;
  const others=tokList().filter(t=>!(t.t==='c'&&t.key===MESA.uid));const st=$('mapStage');const tg=others.length?others.slice(0,3).map(t=>({x:t.p.x*st.clientWidth,y:t.p.y*st.clientHeight,r:p.r})):[{x:p.x+p.r*5,y:p.y-p.r*2,r:p.r}];z3pLaunch(p,tg,cfg0);return true}

/* ---- en 🎆 Efecto: sección 🚀 Proyectil ---- */
{const _fe=zFxEdit;zFxEdit=function(cid,i,kind){const r=_fe.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const c=DB.chars.find(y=>y.id===cid);const x=c&&(kind==='a'?(c.attacks||[])[i]:(c.spells||[])[i]);if(!b||!x||b.querySelector('.zpjB'))return r;
  const pj=Object.assign({on:'auto',n:'',path:'',spd:'',size:'',h:'',trail:'',delay:'',aoe:'',imp:'',tex:0,cols:'',rows:'',ph:'auto'},(x.fx&&x.fx.pj)||{});const d=document.createElement('div');d.className='zpjB';
  const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([k,t])=>`<option value="${k}"${String(v)===String(k)?' selected':''}>${t}</option>`).join('')}</select>`;
  d.innerHTML=`<div class="msH" style="margin-top:10px">🚀 Proyectil (vista 3D)</div><p class="muted" style="margin:2px 0 6px;font-size:.84em">Sale de tu mano hacia el objetivo y explota al llegar. En automático usa lo de fábrica del hechizo (Proyectil mágico tira 3 dardos, Rayo abrasador 3 rayos, Bola de fuego explota…).</p>
    <div class="kgF3"><label>Proyectil ${sel('zpOn',[['auto','Automático'],['si','Sí, como lo configuro'],['no','Sin proyectil']],pj.on)}</label><label>Cantidad ${sel('zpN',[['','Automática'],...[1,2,3,4,5,6,8,10].map(n=>[n,n])],pj.n)}</label><label>Trayectoria ${sel('zpPath',[['','Automática'],['recta','Recta'],['curva','Curva (parábola)'],['guiada','Guiada (sigue al objetivo)']],pj.path)}</label></div>
    <div class="kgF3"><label>Velocidad ${sel('zpSpd',[['','Automática'],[6,'Lenta'],[11,'Normal'],[18,'Rápida']],pj.spd)}</label><label>Tamaño ${sel('zpSz',[['','Automático'],[.2,'Chico'],[.34,'Normal'],[.5,'Grande'],[.8,'Enorme']],pj.size)}</label><label>Altura de salida ${sel('zpH',[['','Normal'],[.7,'Baja'],[1.3,'Alta']],pj.h)}</label></div>
    <div class="kgF3"><label>Estela ${sel('zpTr',[['','Automática'],[0,'Sin estela'],[6,'Corta'],[12,'Normal'],[22,'Larga']],pj.trail)}</label><label>Entre proyectiles ${sel('zpDl',[['','Automático'],[0,'Todos juntos'],[120,'Uno atrás del otro'],[300,'Despacio']],pj.delay)}</label><label>Al llegar ${sel('zpImp',[['','Automático'],['chispa','Chispazo'],['explosion','Explosión de área']],pj.imp)}</label></div>
    <label class="zpA">Radio de la explosión (pies)<input id="zpAoe" type="number" min="0" max="120" step="5" value="${esc(pj.aoe)}" placeholder="ej: 20"></label>
    <label style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" id="zpTex"${pj.tex?' checked':''}> Usar mi animación (🖼️ de arriba) como proyectil</label>
    <div class="kgF3 zpS"><label>Hoja de cuadros: columnas<input id="zpC" type="number" min="0" max="16" value="${esc(pj.cols)}" placeholder="auto (4)"></label><label>filas<input id="zpR" type="number" min="0" max="16" value="${esc(pj.rows)}" placeholder="auto (3)"></label><label>Fases ${sel('zpPh',[['auto','Generación, vuelo e impacto'],['todo','Toda la animación en vuelo']],pj.ph)}</label></div>
    <p class="muted zpS" style="font-size:.8em;margin:2px 0">Una hoja de 12 cuadros (4 columnas × 3 filas): la 1ª fila es la generación, la 2ª el vuelo (se repite hasta llegar) y la 3ª el impacto. Un GIF de varios cuadros se reparte igual.</p>`;
  const cab=b.querySelector('.cab');b.insertBefore(d,cab);const q=id=>d.querySelector('#'+id);const sync=()=>{d.querySelectorAll('.zpS').forEach(e=>e.style.display=q('zpTex').checked?'':'none');d.querySelector('.zpA').style.display=q('zpImp').value==='explosion'?'':'none'};q('zpTex').onchange=sync;q('zpImp').onchange=sync;sync();
  const read=()=>{const o={on:q('zpOn').value,n:q('zpN').value,path:q('zpPath').value,spd:q('zpSpd').value,size:q('zpSz').value,h:q('zpH').value,trail:q('zpTr').value,delay:q('zpDl').value,imp:q('zpImp').value,aoe:q('zpAoe').value,tex:q('zpTex').checked?1:0,cols:q('zpC').value,rows:q('zpR').value,ph:q('zpPh').value};Object.keys(o).forEach(k=>{if(o[k]===''||o[k]==null)delete o[k]});if(!o.tex)delete o.tex;return o};
  const ok=b.querySelector('#zfOk');const o0=ok.onclick;ok.onclick=()=>{const v=read();o0&&o0();try{const fx=x.fx||(x.fx={b:kind==='a'?'force':'arcane'});const auto=v.on==='auto'&&Object.keys(v).length<=2;if(auto)delete fx.pj;else fx.pj=v;save()}catch(er){}};
  const t=b.querySelector('#zfT');if(t){const t0=t.onclick;t.onclick=()=>{const v=read();const s=kind==='a'?{n:x.name}:spData(x);const ty=zFxOf(s)||'arcane';const fake={d:{l:s.n,spf:s.n,fxu:Object.assign({},x.fx||{},{pj:v,c1:(b.querySelector('#zfC1')||{}).value,c2:(b.querySelector('#zfC2')||{}).value})},sp:s};const cfg=z3pCfg(fake,SFX_C[ty]?ty:'arcane',false)||{n:1,path:'curva',spd:11,size:.34,trail:12,imp:'chispa',c:SFX_C.arcane};
      if(cfg.tex==null&&v.tex&&x.fx&&x.fx.img)cfg.tex={id:x.fx.img,cols:+v.cols||0,rows:+v.rows||0,ph:v.ph||'auto'};if(z3pTest(cid,cfg)){toast('▶️ Así sale en 3D (solo vos lo ves)');return}t0&&t0()}}}catch(e){console.warn(e)}return r}}

/* ---- elegir los objetivos tocándolos en el mapa (2D o 3D) ---- */
function zPickOnMap(){return new Promise(res=>{const sel=new Map();const bar=document.createElement('div');bar.id='zPkBar';bar.innerHTML=`<div><b>🎯 Tocá a quién apuntás</b><small id="zPkH">Tocá las fichas (otra vez para sacarla). Clic derecho o Esc cancela.</small></div><button type="button" class="go" data-p="ok">✅ Listo (0)</button><button type="button" data-p="no">✖</button>`;document.body.appendChild(bar);
  const upd=()=>{bar.querySelector('[data-p=ok]').textContent='✅ Listo ('+sel.size+')';const h=bar.querySelector('#zPkH');if(h)h.textContent=sel.size?[...sel.values()].map(x=>x.n).join(', '):'Tocá las fichas (otra vez para sacarla). Clic derecho o Esc cancela.';
    XS.areas._pk={sh:'esf',ft:0,pv:1,x:-1,y:-1,hit:[...sel.keys()],m:MAP.view||'main'};try{xDraw()}catch(e){}try{Object.entries(Z3.toks||{}).forEach(([k,o])=>{if(o.ring)o.ring.material.color.set(sel.has(k)?0xffe14a:(k.startsWith('f')&&!(o.t&&o.t.f&&o.t.f.ow)?0xff4d4d:0x3aa0ff))})}catch(e){}};
  const tog=t=>{const k=tkey(t);if(sel.has(k))sel.delete(k);else sel.set(k,t.t==='c'?{t:'c',key:t.key,id:t.id,n:t.c.name||'Personaje'}:{t:'f',id:t.id,n:t.f.name||'Ficha'});upd()};
  const on2d=e=>{const el=e.target.closest&&e.target.closest('#mapTokens .tok');if(!el||!el._t)return;e.preventDefault();e.stopImmediatePropagation();tog(el._t)};
  const on3d=e=>{if(e.button!==0)return;try{const h=z3Pick(e);if(h&&h.tok){const t=tokList().find(q=>tkey(q)===h.tok);if(t){e.preventDefault();e.stopImmediatePropagation();tog(t)}}}catch(x){}};
  const key=e=>{if(e.key==='Escape')end(null)};const ctx=e=>{if(e.target.closest&&(e.target.closest('#mapStage')||e.target.closest('#z3d'))){e.preventDefault();end(null)}};
  document.addEventListener('pointerdown',on2d,true);const cv=$('z3cv');if(cv)cv.addEventListener('pointerdown',on3d,true);document.addEventListener('keydown',key);document.addEventListener('contextmenu',ctx,true);
  const end=v=>{document.removeEventListener('pointerdown',on2d,true);if(cv)cv.removeEventListener('pointerdown',on3d,true);document.removeEventListener('keydown',key);document.removeEventListener('contextmenu',ctx,true);bar.remove();delete XS.areas._pk;try{xDraw()}catch(e){}sel.clear();upd2();res(v)};
  const upd2=()=>{try{Object.entries(Z3.toks||{}).forEach(([k,o])=>{if(o.ring)o.ring.material.color.set(k.startsWith('f')&&!(o.t&&o.t.f&&o.t.f.ow)?0xff4d4d:0x3aa0ff)})}catch(e){}};
  bar.querySelector('[data-p=ok]').onclick=()=>end([...sel.values()]);bar.querySelector('[data-p=no]').onclick=()=>end(null);upd()})}
/* 📐 hechizo de área (Bola de fuego, Relámpago, Ola atronadora…): «Elegir en el mapa» abre la plantilla que sigue al mouse o al dedo */
/* conjuros propios o copiados (custom): se busca el área en el alcance, en el conjuro del libro con el mismo nombre o en la descripción */
function zSpNorm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function zPkCands(x){const L=[];if(x.custom)L.push({n:x.n,r:x.r,desc:[String(x.desc||'')]});else if(SPI[x.i])L.push(SPI[x.i]);const n=zSpNorm(x.n||(SPI[x.i]||{}).n);if(n){const b=Object.values(SPI).find(q=>q&&zSpNorm(q.n)===n);if(b&&!L.includes(b))L.push(b)}return L}
function zPkArea(ctx){try{if(!ctx||!ctx.x)return null;const x=ctx.x;const C=zPkCands(x);if(!C.length)return null;let sp=null,s=C[0];
  for(const c of C){const z=zAimSpec(c);if(z){sp=z;s=c;break}}
  if(!sp&&typeof zShapeOf==='function')for(const c of C){const z=zShapeOf(String(c.r||'')+' '+[].concat(c.desc||[]).join(' '));if(z){const per=/^\s*personal/i.test(String(c.r||''));const m=String(c.r||'').match(/^\s*(\d+)\s*pies/i);const rng=per?0:(m?+m[1]:z.rng);
      sp={sh:z.sh,ft:z.ft,w:z.w,rng,so:!rng&&z.sh!=='esf'?1:0,sc:!rng&&z.sh==='esf'?1:0,sp:c.n||x.n||''};s=c;break}}
  if(!sp)return null;if(!sp.sp)sp.sp=x.n||s.n||'';return{sp,tk:ctx.tk,self:/^\s*personal/i.test(String(s.r||''))}}catch(e){return null}}
async function zPkAim(ar){const toks=await zAim(ar.sp,ar.tk);if(toks===false)return null;if(toks===null)return zPickOnMap();
  return toks.filter(t=>!(ar.self&&xTk(t)===ar.tk)).map(t=>t.t==='c'?{t:'c',key:t.key,id:t.id,n:t.c.name||'Personaje'}:{t:'f',id:t.id,n:t.f.name||'Ficha'})}
function zPkAdd(ar){const box=$('tgtPick');if(box&&!box.hidden&&MAP.open&&!box.querySelector('#zPkMap')){const b=document.createElement('button');b.type='button';b.id='zPkMap';b.className='go';b.textContent=ar?'📐 Elegir el área en el mapa ('+ar.sp.sp+')':'🗺️ Elegir tocando en el mapa';b.style.cssText='width:100%;margin:6px 0';
    const L=$('tpList');L.before(b);b.onclick=async()=>{box.style.visibility='hidden';const g=ar?await zPkAim(ar):await zPickOnMap();box.style.visibility='';if(g===null)return;
      $('tpList').querySelectorAll('label[data-t]').forEach(l=>{let t=null;try{t=JSON.parse(l.dataset.t)}catch(e){}const on=!!(t&&g.some(x=>x.t===t.t&&x.id===t.id&&(x.key||'')===(t.key||'')));const cb=l.querySelector('input');if(cb.checked!==on){cb.checked=on;l.classList.toggle('on',on)}});$('tpGo').click()};
    const tidy=setInterval(()=>{if(box.hidden){clearInterval(tidy);const x=$('zPkMap');if(x)x.remove()}},400)}}
/* si el conjuro tiene área pero el apuntador de siempre no lo agarra (conjuro propio o copiado), la plantilla sale sola pegada al mouse antes de la lista, igual que con los del libro */
function zPkInnerAims(x){try{const s=!x.custom&&SPI[x.i];return!!(s&&xAreaFromSpell(s)&&(s.sv||s.ds))}catch(e){return false}}
{const _pa=pickTargets;pickTargets=async function(kind,title,pcFirst){const ctx=window.SPCTX;
  if(ctx&&ctx.x&&kind==='dmg'&&!VIEW&&MAP.open&&!zPkInnerAims(ctx.x)){const ar=zPkArea(ctx);if(ar){const toks=await zAim(ar.sp,ar.tk);if(toks===false){window.SPCTX=null;return null}
      if(toks){const L=toks.filter(t=>!(ar.self&&xTk(t)===ar.tk));XS.pre={at:Date.now(),tks:L.map(xTk)};
        toast(L.length?'🎯 El área agarra a '+L.length+(L.length===1?' criatura':' criaturas')+'. Quitá o sumá a quien quieras y tocá 🎲 Tirar':'El área no agarra a nadie. Podés sumar a mano.');title=title||'📐 '+ar.sp.sp+': ¿a quiénes agarra?'}
      window.SPCTX=ctx}}
  return _pa.call(this,kind,title,pcFirst)}}
{const _pt=pickTargets;pickTargets=function(kind,title,pcFirst){const ar=kind==='roll'?null:zPkArea(window.SPCTX);const pr=_pt.apply(this,arguments);let n=0;const iv=setInterval(()=>{n++;try{const box=$('tgtPick');if(box&&!box.hidden){zPkAdd(ar);clearInterval(iv)}}catch(e){}if(n>1200)clearInterval(iv)},100);Promise.resolve(pr).finally(()=>clearInterval(iv));return pr}}
{const st=document.createElement('style');st.textContent=`#zPkBar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9998;display:flex;gap:8px;align-items:center;background:var(--card,#1d1a24);color:inherit;border:1px solid var(--acc,#c8902e);border-radius:14px;padding:8px 12px;box-shadow:0 6px 24px rgba(0,0,0,.45);max-width:94vw}#zPkBar small{display:block;opacity:.75;font-size:.78em}
.zpjB select,.zpjB input{width:100%}`;document.head.appendChild(st)}
GD_N.unshift(['🚀','Proyectiles mágicos en 3D','En la vista 3D los hechizos a distancia salen de la mano de tu personaje (que se da vuelta hacia el objetivo) y viajan por el aire con su estela y su luz hasta el objetivo: recto, en parábola o guiados si el objetivo se mueve. Proyectil mágico tira un dardo por cada uno (3 a nivel 1, uno más por nivel), Rayo abrasador 3 rayos, Descarga sobrenatural un rayo por nivel de personaje, Bola de fuego explota en su radio al llegar. Se pueden repartir entre varios objetivos. En ✏️ Mis hechizos y efectos → 🎆 Efecto → 🚀 Proyectil elegís cantidad, trayectoria, velocidad, tamaño, altura, estela, explosión y si usa tu propia animación (GIF o una hoja de 4×3 cuadros: generación, vuelo e impacto). Al elegir objetivos, 🗺️ Elegir tocando en el mapa te deja tocarlos directo en 2D o 3D.']);

/* 📌 apuntador con mouse: el clic deja la plantilla donde lo hiciste (ya no se va atrás del mouse) y, si no se puede lanzar ahí, dice por qué */
{const _za=zAim;zAim=function(spec,srcTk){const pr=_za.apply(this,arguments);try{const pad=$('zAimPad');const A=XS.areas&&XS.areas._me;if(pad&&A){let pin=false;
    const blk=e=>{if(!document.body.contains(pad)){document.removeEventListener('pointermove',blk,true);return}if(pin&&e.target===pad&&e.pointerType==='mouse'&&!e.buttons)e.stopPropagation()};document.addEventListener('pointermove',blk,true);
    pad.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)pin=false},true);
    pad.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;pin=true;setTimeout(()=>{try{if(!document.body.contains(pad))return;const h=$('zAimH');const why=h?String(h.textContent||''):'';
        if(A.bad){toast(why.split(' · ')[0]||'No se puede lanzar ahí');if(h)h.textContent=why.split(' · ')[0]+' · 📌 quedó donde hiciste clic: hacé clic en otro lugar para moverla'}}catch(x){}},90)},true)}}catch(e){}return pr}}

/* 🛡️ salvación que pide un jugador: al master le aparece el mismo cartel con 🎲 Tirar salvación para sus fichas, con los dados */
function zMsvDice(fn){const L=[];const _k=kFbf,_b=kSvB,_m=Math.random;let arm=false,sb=0;
  kSvB=function(){sb=_b.apply(this,arguments);return sb};kFbf=function(fid,k){const v=_k.apply(this,arguments);if(k==='sv'){arm=true;L.push({fid,b:(+sb||0)+(+v||0)})}return v};
  Math.random=function(){const v=_m.call(Math);if(arm){arm=false;const o=L[L.length-1];if(o)o.n=Math.floor(v*20)+1}return v};
  try{fn()}finally{kFbf=_k;kSvB=_b;Math.random=_m}return L.filter(o=>o.n)}
{const _s=xSvResolve;xSvResolve=function(S1,mine){try{if(!mine&&S1&&Array.isArray(S1.tg)&&mapBoss()&&cmbPrimary()){
      const fT=S1.tg.filter(t=>t.t==='f'&&MAP.fichas[t.id]&&!(Array.isArray(MAP.fichas[t.id].ap)&&MAP.fichas[t.id].ap.includes(S1.id)));
      const t0=parseInt(String(S1.id||'').slice(2,-3),36);const fresh=!(t0>1e12)||Date.now()-t0<10*60000;
      if(fT.length&&fresh){const rest=S1.tg.filter(t=>t.t!=='f');if(rest.length)_s.call(this,Object.assign({},S1,{tg:rest}),mine);const self=this;
        (async()=>{if(!(await xOnce(S1.id+'_master')))return;
          await xAsk1('🛡️ Salvación de '+xAbName[S1.ab],`${esc(S1.by||'Un jugador')} pide una salvación de ${xAbName[S1.ab]} CD ${S1.dc}${S1.why?' por '+esc(S1.why):''} a <b>${fT.map(t=>esc((MAP.fichas[t.id]||{}).name||t.n||'Ficha')).join(', ')}</b>.${S1.dmg?` Daño: <b>${S1.dmg}</b>${S1.half?' (mitad si la superan)':' (nada si la superan)'}.`:''}`,'🎲 Tirar salvación');
          const D=zMsvDice(()=>_s.call(self,Object.assign({},S1,{tg:S1.tg.filter(t=>t.t==='f')}),mine));
          D.forEach(o=>{try{const f=MAP.fichas[o.fid]||{};const tot=o.n+o.b;postRoll({k:'roll',l:'Salvación de '+xAbName[S1.ab]+(S1.why?' ('+S1.why+')':''),t:tot,d:`[${o.n}] ${sg(o.b)} vs CD ${S1.dc}`,g:[],dice:[[20,o.n]],c:f.name||'Ficha'})}catch(x){}})})();
        return}}}catch(e){console.warn(e)}return _s.apply(this,arguments)}}

/* 🧹 el área de un hechizo se borra sola del mapa (para todos) cuando termina de usarse el hechizo; la 📐 Plantilla de área del menú sigue quedando hasta que la borres */
{const _za=zAim;zAim=function(){return _za.apply(this,arguments).then(t=>{if(Array.isArray(t))XS.zLaunch=Date.now();return t})}}
setTimeout(()=>{const _pt=pickTargets;pickTargets=async function(){const t0=Date.now();try{return await _pt.apply(this,arguments)}finally{try{if((XS.zLaunch||0)>=t0){const me=XS.areas&&XS.areas._me;if(me&&(+me.at||0)>=t0)setTimeout(()=>{try{if(XS.areas._me===me)xAreaClear()}catch(e){}},2500)}}catch(e){}}}},0);

/* 💤 inconsciente o ☠️ muerto: el muerto no tira salvaciones; el inconsciente falla solas todas las salvaciones (regla de la mesa: no solo Fuerza y Destreza) y recibe el daño entero */
{const _s=xSvResolve;xSvResolve=function(S1,mine){try{if(S1&&Array.isArray(S1.tg)){const out=[];
      const keep=S1.tg.filter(t=>{if(t.t!=='c'||t.key!==MESA.uid)return true;const c=xMyChar(t.key,t.id);const p=cmbP('c:'+t.key+':'+t.id);if(!c)return true;
        const dead=!!(p&&xHas(p,'muerto'));const unc=!dead&&((p&&xHas(p,'inconsciente'))||(+c.hpMax>0&&+c.hpCur<=0));
        if(dead){out.push({t,c,k:'dead'});return false}if(unc){out.push({t,c,k:'unc'});return false}return true});
      if(out.length){out.forEach(async o=>{try{if(!(await xOnce(S1.id+'_'+o.t.id)))return;const c=o.c;
          if(o.k==='dead'){xMsg(`☠️ ${c.name} está muerto: no tira la salvación de ${xAbName[S1.ab]}`);return}
          let dmg=+S1.dmg||0;const ex=[];if(dmg){try{const a=rxAdj(dmg,S1.dt,true,rxDefC(c));dmg=a.v;if(a.n)ex.push(a.n)}catch(e){}}
          if(dmg&&+c.hpTmp>0){const u=Math.min(+c.hpTmp,dmg);c.hpTmp=+c.hpTmp-u;dmg-=u;ex.push(u+' a PG temporales')}
          if(dmg){const prev=+c.hpCur||0;c.hpCur=Math.max(0,prev-dmg);xSave();xRefreshMine(c);try{xHurt(o.t,c,-dmg,{},prev)}catch(e){}}
          xMsg(`❌ ${c.name} está inconsciente: falla sola la salvación de ${xAbName[S1.ab]}`+(dmg?` y recibe ${dmg}`:'')+(ex.length?' · '+ex.join(', '):''));toast('💤 '+c.name+' está inconsciente: falla sola la salvación')}catch(e){console.warn(e)}});
        if(!keep.length)return;return _s.call(this,Object.assign({},S1,{tg:keep}),mine)}}}catch(e){console.warn(e)}return _s.apply(this,arguments)}}

/* 🩸 vida negativa: a 0 PG los golpes siguen restando; al llegar a menos la vida máxima del personaje, muere.
   Se suma a lo que ya había (fallos de muerte y daño masivo), no lo reemplaza. Curar desde negativo arranca de 0 (regla 5e). */
function zNegOf(key,id,c){try{if(!c||!(+c.hpMax>0)||+c.hpCur>0)return 0;let n=+c.hpNeg||0;try{const p=posOf(key,id);if(p&&+p.neg>n)n=+p.neg}catch(e){}return n>0?Math.min(n,+c.hpMax):0}catch(e){return 0}}
/* la vida negativa se guarda en la hoja (hpNeg), así vale para todos los personajes aunque no estén en el mapa; si está en el mapa también se marca ahí */
function zNegHit(t,c,dmg,prev,wasDead){if(!c||wasDead)return false;const mx=+c.hpMax||0;if(!(mx>0)||!(dmg>0)||+c.hpCur>0)return false;const tk='c:'+t.key+':'+t.id;let p=null;try{p=cmbP(tk)}catch(e){}
  const base=Math.max(+c.hpNeg||0,(p&&+p.neg)||0);if(base>=mx)return false;const neg=Math.min(mx,(+prev||0)>0?Math.max(0,dmg-(+prev||0)):base+dmg);if(!neg)return false;c.hpNeg=neg;
  const massive=!!(p&&xHas(p,'muerto'));
  if(p){const o={neg};if(neg>=mx&&!massive){o.cn=xCnSet(p.cn,'muerto',0);o.dsv=null}cmbPatch(tk,o)}
  if(neg>=mx){if(!massive){toast('☠️ '+c.name+' llegó a −'+mx+' de vida y murió');try{xMsg('☠️ '+c.name+' llegó a −'+mx+' de vida y murió')}catch(e){}}}
  else try{xMsg('🩸 '+c.name+' está en −'+neg+' de vida (muere en −'+mx+')')}catch(e){}
  return true}
function zNegClear(t,c){if(!c||!(+c.hpCur>0))return false;let ch=false;if(c.hpNeg){delete c.hpNeg;ch=true}try{const tk='c:'+t.key+':'+t.id;const p=cmbP(tk);if(p&&p.neg)cmbPatch(tk,{neg:null})}catch(e){}return ch}
function zNegSave(c){try{if(DB&&Array.isArray(DB.chars)&&DB.chars.includes(c)){clearTimeout(ZNEG.t);ZNEG.t=setTimeout(()=>{try{xSave()}catch(e){}},250)}}catch(e){}}
const ZNEG={t:0};
{const _h=xHurt;xHurt=function(t,c,delta,d,prev){const tk='c:'+t.key+':'+t.id;let wasDead=false;try{const p0=cmbP(tk);wasDead=!!(p0&&xHas(p0,'muerto'))}catch(e){}
  const r=_h.apply(this,arguments);
  try{let ch=false;if(delta<0)ch=zNegHit(t,c,-delta,prev,wasDead);else if(+c.hpCur>0)ch=zNegClear(t,c);if(ch)zNegSave(c)}catch(e){console.warn(e)}
  return r}}
/* los botones −5/−1/💥 del panel: en la hoja propia también suman vida negativa; el master la ve al instante en la de otro */
{const _mh=manualHp;manualHp=function(e,v){let own=null,prev=0,tmp0=0,wasDead=false,oprev=null;
  try{own=e&&e.mine?DB.chars.find(x=>x.id===e.char.id):null;if(own){prev=+own.hpCur||0;tmp0=+own.hpTmp||0;const p0=cmbP('c:'+e.key+':'+own.id);wasDead=!!(p0&&xHas(p0,'muerto'))}else if(e&&e.char)oprev=+e.char.hpCur||0}catch(x){}
  const r=_mh.apply(this,arguments);
  try{const t={key:e.key,id:e.char.id};let ch=false;
    if(own){if(v<0)ch=zNegHit(t,own,-v-(tmp0-(+own.hpTmp||0)),prev,wasDead);else if(v>0)ch=zNegClear(t,own);if(ch){xSave();e.char.hpNeg=own.hpNeg;if(!own.hpNeg)delete e.char.hpNeg}}
    else if(oprev!==null&&v<0&&mapBoss()&&MESA.db){const c=e.char;const mx=+c.hpMax||0;if(mx>0&&+c.hpCur<=0){const base=+zNegOf(e.key,c.id,Object.assign({},c,{hpCur:0}))||0;
        if(base<mx){const neg=Math.min(mx,oprev>0?Math.max(0,-v-oprev):base-v);if(neg>0){c.hpNeg=neg;ch=true;
          try{const d=MESA.docs[e.key];const str=typeof d.chars==='string';const cs=parseJ(d.chars)||[];const cc=cs.find(x=>x&&x.id===c.id);if(cc){cc.hpNeg=neg;d.chars=str?JSON.stringify(cs):cs}}catch(x){}}}}}
    if(ch){const roll=($('msRoll')||{}).innerHTML||'';try{openMini(e.key,e.char.id);if($('msRoll'))$('msRoll').innerHTML=roll}catch(x){}try{renderTokens()}catch(x){}}}catch(x){console.warn(x)}
  return r}}
/* si un personaje propio volvió a tener vida (curado a mano en la hoja), se borra la vida negativa vieja */
setInterval(()=>{try{if(!DB||!Array.isArray(DB.chars))return;let ch=false;DB.chars.forEach(c=>{if(c&&c.hpNeg&&+c.hpCur>0){delete c.hpNeg;ch=true}});if(ch)xSave()}catch(e){}},5000);
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{document.querySelectorAll('#mapTokens .tok').forEach(el=>{const t=el._t;const tn=el.querySelector(':scope>.tn');if(!tn)return;let b=tn.querySelector('.zNeg');
  const n=t&&t.t==='c'?zNegOf(t.key,t.id,t.c):0;if(!n){if(b)b.remove();return}if(!b){b=document.createElement('b');b.className='zNeg';b.style.cssText='color:#ff6b6b;margin-left:3px';tn.appendChild(b)}const s='−'+n;if(b.textContent!==s)b.textContent=s;b.title='Vida negativa: '+s+' de −'+(+t.c.hpMax)})}catch(e){}return r}}
{const _ms=miniSheetHtml;miniSheetHtml=function(e){let h=_ms.apply(this,arguments);try{const c=e&&e.char;const n=c?zNegOf(e.key,c.id,c):0;if(n){const a='❤️ '+(+c.hpCur||0)+' / '+(+c.hpMax||0)+'</b>';h=h.replace(a,'❤️ '+(+c.hpCur||0)+' / '+(+c.hpMax||0)+' <span style="color:#ff6b6b">· −'+n+' (muere en −'+(+c.hpMax)+')</span></b>')}}catch(x){}return h}}
{const _sy=sync;sync=function(){const r=_sy.apply(this,arguments);try{const mxI=document.querySelector('input[data-f="hpMax"]');if(mxI&&typeof S!=='undefined'&&S){let s=document.getElementById('zNegHp');const n=(typeof MESA!=='undefined'&&MESA&&MESA.uid&&typeof MAP!=='undefined'&&MAP&&MAP.pos)?zNegOf(MESA.uid,S.id,S):0;
  if(!n){if(s)s.remove()}else{if(!s){s=document.createElement('b');s.id='zNegHp';s.style.cssText='color:#ff6b6b;margin-left:6px;white-space:nowrap';mxI.insertAdjacentElement('afterend',s)}s.textContent='🩸 −'+n+' (muere en −'+(+S.hpMax)+')'}}}catch(e){}return r}}

/* ✨ espacios de conjuro para todos los personajes que usan hechizos (viejos y nuevos)
   1) si la hoja nunca tuvo espacios cargados, se completan solos según la clase y el nivel (no toca hojas que ya los tienen)
   2) si el master lanza un conjuro con la hoja de un jugador, el espacio se le descuenta al jugador */
function zSlFill(c){try{if(!c||slotsOn(c))return false;if(!(c.spells||[]).some(x=>{const s=spData(x);return s&&+s.l>0}))return false;return mcApplySlots(c)}catch(e){return false}}
{const _sp=spSpend;spSpend=function(idx,L,c){try{const cc=c||S;if(L>0&&cc&&zSlFill(cc)){try{if(cc===S)buildSlots()}catch(e){}toast('✨ Cargué los espacios de conjuro de '+(cc.name||'tu personaje')+' según su clase y nivel')}}catch(e){}return _sp.apply(this,arguments)}}
function zSlBoot(){try{if(!DB||!Array.isArray(DB.chars))return;let ch=false;DB.chars.forEach(c=>{if(zSlFill(c))ch=true});if(ch){try{if(S&&!VIEW)buildSlots()}catch(e){}save()}}catch(e){}}
setTimeout(zSlBoot,4000);setTimeout(()=>{const _pt=pickTargets;pickTargets=function(){return Promise.resolve(_pt.apply(this,arguments)).then(g=>{if(g==null)ZSL.pend=null;return g})}},0);setTimeout(zSlBoot,20000);
const ZSL={pend:null};
{const _pl=msPickLvl;msPickLvl=function(e,i){return _pl.apply(this,arguments).then(L=>{try{ZSL.pend=null;if(L>0&&e&&!e.mine&&e.char&&zIsBoss()){const x=(e.char.spells||[])[i];const s=x&&spData(x);ZSL.pend={key:e.key,id:e.char.id,cn:e.char.name||'',idx:i,L,sn:(s&&s.n)||'',at:Date.now()}}}catch(x){}return L})}}
{const _pr=postRoll;postRoll=function(o){const r=_pr.apply(this,arguments);try{const p=ZSL.pend;if(p&&o&&o.k!=='msg'&&Date.now()-p.at<120000&&String(o.c||'')===String(p.cn)&&(!p.sn||String(o.l||'').indexOf(p.sn)===0)){ZSL.pend=null;
  const c=(mapChars().find(q=>q.key===p.key&&q.char.id===p.id)||{}).char;if(c&&c.slots&&c.slots[p.L])c.slots[p.L].used=(+c.slots[p.L].used||0)+1;
  _pr.call(this,{k:'msg',m:'✨ '+p.cn+' gasta un espacio de nivel '+p.L+(p.sn?' ('+p.sn+')':'')+' · lo lanzó el master',ev:'zslot',to:p.key,cid:p.id,idx:p.idx,L:p.L,sn:p.sn,sid:MESA.uid+'_'+p.at})
  /* también queda guardado, así se le descuenta aunque el jugador no tenga la app abierta ahora */
  try{const sid=MESA.uid+'_'+p.at;MESA.db.doc('medit/zs__'+String(p.key+'__'+sid).replace(/[^\w-]/g,'_')).set({ev:'zslot',to:p.key,cid:p.id,idx:p.idx,L:p.L,sn:p.sn,sid,u:MESA.uid,at:Date.now()}).catch(()=>{})}catch(x){}}}catch(e){}return r}}
{const _om=xOnMsg;xOnMsg=function(d){if(d&&d.ev==='zslot'){try{if(d.to===MESA.uid){const own=DB.chars.find(c=>c.id===d.cid);const m=salaMaster();
    if(own&&(!m||d.u===m))xOnce('zslot_'+d.sid).then(ok=>{if(!ok)return;let i=+d.idx;const x=(own.spells||[])[i];if(d.sn&&!(x&&(spData(x)||{}).n===d.sn)){const j=(own.spells||[]).findIndex(y=>(spData(y)||{}).n===d.sn);if(j>=0)i=j}
      try{delete SPW[(own.id||'')+':'+i]}catch(e){}if(spSpend(i,+d.L,own)){try{if(S&&S.id===own.id&&!VIEW){buildSlots();spLvlRefresh()}}catch(e){}save();toast('🛡️ El master lanzó '+(d.sn||'un conjuro')+' con '+(own.name||'tu personaje'))}})}}catch(e){console.warn(e)}return true}
  return _om.apply(this,arguments)}}

/* el jugador lee los espacios que gastó el master mientras no estaba */
const ZSD={db:null,off:null};
function zSlDocSub(){try{if(!MESA.db||!MESA.uid){return}if(ZSD.db===MESA.db)return;if(ZSD.off)try{ZSD.off()}catch(e){}ZSD.db=MESA.db;const db=MESA.db;
  const off=db.collection('medit').onSnapshot(s=>{try{if(ZSD.db!==db)return;(s.docs||[]).forEach(x=>{const d=x.exists&&(typeof x.data==='function'?x.data():null);if(!d||d.to!==MESA.uid||d.ev!=='zslot')return;
      if(Date.now()-(+d.at||0)>14*864e5)return;if(!DB.chars.some(c=>c.id===d.cid))return;xOnMsg(Object.assign({},d));setTimeout(()=>{try{db.doc('medit/'+x.id).delete().catch(()=>{})}catch(e){}},4000)})}catch(e){}},()=>{ZSD.db=null});
  ZSD.off=typeof off==='function'?off:null}catch(e){ZSD.db=null}}
setInterval(zSlDocSub,3000);
/* cartel del master en la mini hoja de otro: ahora sí se descuentan los espacios */
{const _omZ=openMini;openMini=function(){const r=_omZ.apply(this,arguments);try{const d=document.querySelector('#mapMini .zMsAs');if(d&&/No se le descuentan/.test(d.innerHTML))d.innerHTML=d.innerHTML.replace(/No se le descuentan espacios de conjuro de su hoja\./,'Si lanzás un hechizo, el espacio se le descuenta de su hoja.')}catch(x){}return r}}

/* ✏️ el master abre la hoja completa del jugador para editarla, desde la mini hoja del mapa */
{const _ms2=miniSheetHtml;miniSheetHtml=function(e){let h=_ms2.apply(this,arguments);try{if(e&&!e.mine&&e.char&&zIsBoss()&&MESA.db&&!/data-zmed/.test(h)){const b='<div class="xbtns" style="margin:4px 0"><button type="button" class="go" data-zmed="'+esc(e.key)+'|'+esc(e.char.id)+'">✏️ Editar su hoja (master)</button></div>';const i=h.indexOf('<div class="msRoll"');h=i>=0?h.slice(0,i)+b+h.slice(i):h+b}}catch(x){}return h}}
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-zmed]');if(!b)return;ev.preventDefault();ev.stopPropagation();try{const [key,id]=b.dataset.zmed.split('|');
  const en=mesaEntries().find(q=>q.src==='mesa'&&q.key===key&&q.char.id===id);if(!en)return toast('No encontré su hoja en la mesa');try{closeMini()}catch(e){}try{closeMap()}catch(e){}openView(en);zMeditStart()}catch(e){console.warn(e)}},true);

/* 🔔 si un jugador cambia algo importante de su hoja, al master le sale un aviso para autorizar o rechazar */
const ZAL={seen:{},busy:false};try{ZAL.seen=JSON.parse(localStorage.getItem('zalSeen')||'{}')}catch(e){}
function zAlSnapSet(id,c){const k=keyOf(id);const val={snap:JSON.stringify(c),at:Date.now(),name:String(c.name||'')};const p=ctrlDoc('control',k);if(!p)return Promise.resolve();return MESA.db.doc(p).set(val).then(()=>{MESA.ctrl=Object.assign({},MESA.ctrl,{[k]:val});try{renderMesa()}catch(e){}try{renderBanner()}catch(e){}})}
function zAlRevert(snap,cur){const o=JSON.parse(JSON.stringify(cur)),s=normalize(JSON.parse(JSON.stringify(snap)));
  ['name','race','cls','sub','level','ac','armor','shield','speed','hpMax','castStat','attrs','saves','prof','exp','attacks','spells'].forEach(k=>{if(k in s)o[k]=JSON.parse(JSON.stringify(s[k]))});
  const ru={};(cur.res||[]).forEach(r=>{ru[String(r.name||'')]=+r.used||0});o.res=(s.res||[]).map(r=>Object.assign({},r,{used:Math.min(+r.max||0,ru[String(r.name||'')]??(+r.used||0))}));
  o.slots={};for(let L=1;L<=9;L++){const a=(s.slots||{})[L],b=(cur.slots||{})[L];if(a||b){const m=+((a||{}).max)||0;o.slots[L]={max:m,used:Math.min(m,+((b||{}).used)||0)}}}
  const bud={};(s.inv||[]).forEach(it=>{const n=String(it.name||'').trim().toLowerCase();if(n)bud[n]=(bud[n]||0)+(+it.qty||0)});
  o.inv=(cur.inv||[]).map(it=>Object.assign({},it)).filter(it=>{const n=String(it.name||'').trim().toLowerCase();if(!n)return true;const b=bud[n]||0;if(b<=0)return false;const q=Math.min(+it.qty||0,b);bud[n]=b-q;it.qty=q;return q>0});
  o.coins=Object.assign({},cur.coins||{});Object.keys(o.coins).forEach(k=>{o.coins[k]=Math.min(+o.coins[k]||0,+((s.coins||{})[k])||0)});
  if(+o.hpCur>+o.hpMax)o.hpCur=+o.hpMax;return o}
function zAlShow(e,df,sig){const k=keyOf(e.char.id);ZAL.busy=true;const done=()=>{ZAL.busy=false;ZAL.seen[k]=sig;try{localStorage.setItem('zalSeen',JSON.stringify(ZAL.seen))}catch(x){}};
  const li=df.slice(0,12).map(([t,s])=>`<li>${t==='+'?'➕':t==='-'?'➖':'✏️'} ${esc(s)}</li>`).join('')+(df.length>12?`<li>… y ${df.length-12} más</li>`:'');
  const b=xModal('🔔 Cambios en una hoja',`<p><b>${esc(e.player)}</b> cambió la hoja de <b>${esc(e.char.name||'su personaje')}</b>:</p><ul class="diff">${li}</ul><p class="muted">Si rechazás, lo agregado o cambiado vuelve a como estaba la última vez que la aprobaste. Lo que gastó o usó (vida, espacios, objetos, monedas) y las notas no se tocan.</p><div class="cab"><button class="go" data-zal="ok">✔ Autorizar</button> <button class="ghost" data-zal="no">✖ Rechazar</button></div>`,{onClose:done});
  b.querySelectorAll('[data-zal]').forEach(x=>x.onclick=async()=>{const v=x.dataset.zal;const m=$('xModal');m.hidden=true;m.innerHTML='';m._close=null;done();
    const cur=(mesaEntries().find(q=>q.src==='mesa'&&q.key===e.key&&q.char.id===e.char.id)||e).char;
    try{if(v==='ok'){await zAlSnapSet(cur.id,cur);toast('✔ Autorizaste los cambios de '+(cur.name||''))}
      else{const snap=ctrlOf(cur);if(!snap)return;const c=zAlRevert(snap,cur);await MESA.db.doc('medit/'+e.key+'__'+cur.id).set({c,at:Date.now(),by:MESA.uid,bn:myName()});
        toast('✖ Rechazaste los cambios: la hoja de '+(cur.name||'')+' vuelve a como estaba');try{xMsg('🛡️ El master no autorizó los cambios en la hoja de '+(cur.name||''))}catch(x){}}}catch(er){toast('No se pudo: '+(er.message||er))}})}
function zAlScan(){if(ZAL.busy||!MESA.db||!MESA.uid)return;try{if(!isMaster()||!ctrlBase()||MEDIT)return}catch(e){return}const m=$('xModal');if(m&&!m.hidden)return;
  for(const e of mesaEntries()){if(e.src!=='mesa'||e.mine||!e.char||!e.char.id)continue;const snap=ctrlOf(e.char);if(!snap){zAlSnapSet(e.char.id,e.char).catch(()=>{});continue}
    const df=charDiff(snap,e.char).filter(q=>!/^Notas:/.test(q[1]));const k=keyOf(e.char.id);const sig=JSON.stringify(df);if(!df.length){if(ZAL.seen[k]){delete ZAL.seen[k];try{localStorage.setItem('zalSeen',JSON.stringify(ZAL.seen))}catch(x){}}continue}
    if(ZAL.seen[k]===sig||!df.some(q=>q[0]!=='-'))continue;zAlShow(e,df,sig);return}}
setInterval(()=>{try{zAlScan()}catch(e){}},5000);
/* lo que cambia el master con ✏️ Editar como master queda aprobado solo, así no se avisa a sí mismo */
{const _mx=zMeditSend;zMeditSend=function(){const r=_mx.apply(this,arguments);try{if(MEDIT&&S&&S.id===MEDIT.id&&!DB.chars.includes(S)&&ctrlBase()){const c=JSON.parse(JSON.stringify(S));clearTimeout(ZAL.mt);ZAL.mt=setTimeout(()=>{zAlSnapSet(c.id,c).catch(()=>{})},900)}}catch(e){}return r}}
/* 🙈 mapas ocultos a los jugadores y 📂 mapas agrupados en una sección (pisos, capítulos de una historia) */
const ZMG={last:{},nw:null};
function zMgM(id){return(MAP.metas&&MAP.metas[id])||{}}
function zMgHid(id){return!!zMgM(id).hid}
function zMgGrp(id){return String(zMgM(id).grp||'').trim().slice(0,40)}
function zMgBoss(){try{return!!mapBoss()}catch(e){return false}}
/* los jugadores no ven los mapas ocultos, salvo el mapa donde está el grupo */
{const _ml=mapList;mapList=function(){const l=_ml.apply(this,arguments);l.forEach(m=>{m.hid=zMgHid(m.id);m.grp=zMgGrp(m.id)});if(zMgBoss())return l;
  const r=l.filter(m=>!m.hid||m.id===MAP.active);return r.length?r:[{id:'_nomap',name:'Sin mapa',order:0,virtual:true,grp:''}]}}
async function zMgSet(id,o){if(!MESA.db||!zMgBoss())return false;await ensureMainMeta();MAP.metas[id]=Object.assign({},MAP.metas[id]||{name:'Mapa 1',order:0},o);renderTabs();
  try{await MESA.db.doc('mapameta/'+id).set(o,{merge:true});return true}catch(e){toast('No se pudo guardar: solo el master o el dueño pueden');return false}}
async function zMgToggleHid(){const id=MAP.view||'main';if(zMgHid(id)){if(await zMgSet(id,{hid:0}))toast('👁️ '+mapName(id)+': ahora lo ven todos');return}
  if(id===MAP.active){toast('📍 El grupo está en este mapa. Llevalos a otro antes de ocultarlo');return}
  if(await zMgSet(id,{hid:1}))toast('🙈 '+mapName(id)+': los jugadores ya no lo ven. Tocá 👁️ cuando quieras mostrarlo')}
function zMgGroups(){const s=new Set();mapList().forEach(m=>{if(m.grp)s.add(m.grp)});return[...s]}
function zMgPickGrp(){if(!zMgBoss())return;const id=MAP.view||'main';const cur=zMgGrp(id);const gs=zMgGroups().filter(g=>g!==cur);
  const b=xModal('📂 Sección del mapa',`<p>Juntá en una sección los mapas que van juntos, como los pisos de un edificio o los capítulos de una historia. Arriba queda una sola pestaña y adentro una fila para pasar de uno a otro.</p>`+
    (gs.length?`<p>${gs.map(g=>`<button class="ghost" data-zg="${esc(g)}">📂 ${esc(g)}</button>`).join(' ')}</p>`:'')+
    `<p><input id="zMgIn" maxlength="40" placeholder="Nombre de una sección nueva" value="${esc(cur)}" style="width:100%"></p><div class="cab"><button class="go" data-zg-ok="1">Guardar</button>${cur?' <button class="ghost" data-zg-out="1">Sacar de la sección</button>':''}</div>`,{});
  const put=async g=>{xClose();g=String(g||'').trim().slice(0,40);if(g===cur)return;if(await zMgSet(id,{grp:g}))toast(g?'📂 '+mapName(id)+' quedó en la sección '+g:'📂 '+mapName(id)+' quedó suelto, como antes')};
  b.querySelectorAll('[data-zg]').forEach(x=>x.onclick=()=>put(x.dataset.zg));
  const ok=b.querySelector('[data-zg-ok]');if(ok)ok.onclick=()=>put($('zMgIn').value);const out=b.querySelector('[data-zg-out]');if(out)out.onclick=()=>put('')}
function zMgNewInGrp(g){newMap();try{if(pendingNew)ZMG.nw={id:pendingNew.id,g,t:Date.now()}}catch(e){}}
function zMgBar(){const ed=$('mapEdit');if(!ed||$('zMapHid'))return;const go=$('mapGo');
  const h=document.createElement('button');h.id='zMapHid';h.onclick=zMgToggleHid;const g=document.createElement('button');g.id='zMapGrp';g.onclick=zMgPickGrp;
  if(go&&go.parentNode===ed){go.after(h);h.after(g)}else{ed.append(h,g)}}
function zMgSub(){let s=$('zMapSub');if(!s){const t=$('mapTabs');if(!t)return null;s=document.createElement('div');s.id='zMapSub';t.after(s)}return s}
{const _rt=renderTabs;renderTabs=function(){const r=_rt.apply(this,arguments);try{zMgTabs()}catch(e){}return r}}
function zMgTabs(){const box=$('mapTabs');if(!box)return;const list=mapList();const boss=zMgBoss();const sub=zMgSub();
  /* un mapa nuevo creado desde "＋ Agregar a la sección" entra en esa sección */
  if(ZMG.nw){const n=ZMG.nw;if(Date.now()-n.t>600000)ZMG.nw=null;else if(MAP.metas[n.id]&&!MAP.metas[n.id].gone){ZMG.nw=null;if(!zMgGrp(n.id))zMgSet(n.id,{grp:n.g})}}
  const vg=zMgGrp(MAP.view);if(vg)ZMG.last[vg]=MAP.view;
  const any=list.some(m=>m.grp)||(boss&&list.some(m=>m.hid));
  if(any){let h='';const done=new Set();
    list.forEach(m=>{if(!m.grp){h+=`<button data-m="${esc(m.id)}" class="${m.id===MAP.view?'cur':''}">${m.id===MAP.active?'📍 ':''}${boss&&m.hid?'🙈 ':''}${esc(m.name)}</button>`;return}
      if(done.has(m.grp))return;done.add(m.grp);const ms=list.filter(x=>x.grp===m.grp);const act=ms.some(x=>x.id===MAP.active);const allHid=boss&&ms.every(x=>x.hid);
      h+=`<button data-zgo="${esc(m.grp)}" class="${m.grp===vg?'cur':''}">${act?'📍 ':''}${allHid?'🙈 ':''}📂 ${esc(m.grp)} <small>(${ms.length})</small></button>`});
    if(boss)h+='<button class="add" id="mapNew" title="Agregar otro mapa">＋ Mapa</button>';
    if(box._z!==h||box._zh!==box._h){box.innerHTML=h;box._z=h;box._zh=box._h;
      box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>setView(b.dataset.m));
      box.querySelectorAll('[data-zgo]').forEach(b=>b.onclick=()=>{const g=b.dataset.zgo;const ms=mapList().filter(x=>x.grp===g);if(!ms.length)return;
        const t=ms.find(x=>x.id===ZMG.last[g])||ms.find(x=>x.id===MAP.active)||ms[0];setView(t.id)});
      const nb=$('mapNew');if(nb)nb.onclick=newMap}}
  else if(box._z){box._z='';box._zh='';box._h='';box.innerHTML='';_zMgRedo()}
  if(sub){let sh='';if(vg){const ms=list.filter(x=>x.grp===vg);
      sh=ms.map(m=>`<button data-m="${esc(m.id)}" class="${m.id===MAP.view?'cur':''}">${m.id===MAP.active?'📍 ':''}${boss&&m.hid?'🙈 ':''}${esc(m.name)}</button>`).join('')+(boss?`<button class="add" data-zadd="1" title="Agregar otro mapa a esta sección">＋ Agregar a ${esc(vg)}</button>`:'')}
    if(sub._z!==sh){sub._z=sh;sub.innerHTML=sh;sub.hidden=!sh;sub.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>setView(b.dataset.m));const a=sub.querySelector('[data-zadd]');if(a)a.onclick=()=>zMgNewInGrp(vg)}}
  if(boss&&MESA.db){zMgBar();const hb=$('zMapHid'),gb=$('zMapGrp');const id=MAP.view||'main';
    if(hb)hb.textContent=zMgHid(id)?'👁️ Mostrar a los jugadores':'🙈 Ocultar a los jugadores';if(gb)gb.textContent=vg?'📂 Sección: '+vg:'📂 Poner en una sección'}}
/* si se saca la última sección, la barra vuelve a armarse como siempre */
function _zMgRedo(){try{const b=$('mapTabs');b._h='';setTimeout(()=>{try{renderTabs()}catch(e){}},0)}catch(e){}}
/* llevar al grupo a un mapa oculto lo muestra a todos */
setTimeout(()=>{try{const go=$('mapGo');if(!go||go._zmg)return;const _g=go.onclick;go._zmg=1;go.onclick=async function(ev){const id=MAP.view||'main';
  if(zMgBoss()&&zMgHid(id)){await zMgSet(id,{hid:0});toast('👁️ '+mapName(id)+' ya no está oculto: el grupo va para allá')}return _g?_g.call(this,ev):undefined}}catch(e){}},0);
/* el jugador no baja la imagen de un mapa oculto (ni antes de saber cuáles están ocultos) */
{const _co=cmbOnMeta;cmbOnMeta=function(){ZMG.metaIn=true;return _co.apply(this,arguments)}}
{const _sb=subBg;subBg=function(){try{if(MAP.view&&MESA.db&&MAP.open&&!zMgBoss()&&(!ZMG.metaIn||(zMgHid(MAP.view)&&MAP.view!==MAP.active))){
    if(MAP.bgUnsub){try{MAP.bgUnsub()}catch(e){}MAP.bgUnsub=null}MAP.bgFor='';MAP.bg='';MAP.bgOf='';const v=MAP.view;clearTimeout(ZMG.bt);ZMG.bt=setTimeout(()=>{if(MAP.view===v&&MAP.open&&MAP.bgFor!==v)subBg()},800);return}}catch(e){}
  return _sb.apply(this,arguments)}}
(function(){try{const st=document.createElement('style');st.textContent='#zMapSub{display:flex;gap:4px;overflow-x:auto;padding:5px 8px;background:var(--bg);border-bottom:1px solid var(--line);flex:none;scrollbar-width:thin}#zMapSub[hidden],#mapView.kFull #zMapSub{display:none!important}#zMapSub button{flex:none;padding:5px 10px;border:1px solid var(--line);border-radius:999px;background:var(--chip);color:inherit;font:inherit;font-size:.82em;cursor:pointer;opacity:.8;white-space:nowrap}#zMapSub button.cur{opacity:1;border-color:var(--acc);font-weight:700}#zMapSub button.add{border-style:dashed}';document.head.appendChild(st)}catch(e){}})();
/* ⚡ la vida se ve al instante: el jugador manda sus PG en un dato chico junto a su posición en el mapa
   (la hoja entera tarda más porque es grande) y el master usa ese dato si es más nuevo que la hoja */
const ZHP={last:{}};
function zHpTuple(c){return[+c.hpCur||0,+c.hpTmp||0,+c.hpNeg||0]}
function zHpPush(){try{if(!MESA.db||!MESA.uid||!DB||!Array.isArray(DB.chars)||VIEW)return;DB.chars.forEach(c=>{if(!c||!c.id)return;const p=posOf(MESA.uid,c.id);if(!p)return;
    const t=zHpTuple(c);const cur=Array.isArray(p.hp)?p.hp:null;if(cur&&cur[0]===t[0]&&cur[1]===t[1]&&cur[2]===t[2])return;
    const k=c.id+':'+t.join(',');if(ZHP.last[c.id]===k)return;ZHP.last[c.id]=k;setPos(MESA.uid,c.id,Object.assign({},p,{hp:t.concat(Date.now())}))})}catch(e){}}
setInterval(zHpPush,400);
{const _me=mesaEntries;mesaEntries=function(){const L=_me.apply(this,arguments);try{L.forEach(e=>{if(!e||e.src!=='mesa'||e.key===MESA.uid||!e.char)return;const p=posOf(e.key,e.char.id);const h=p&&Array.isArray(p.hp)?p.hp:null;
    if(!h||!(+h[3]>(+e.updated||0)))return;e.char.hpCur=+h[0]||0;e.char.hpTmp=+h[1]||0;if(+h[2]>0)e.char.hpNeg=+h[2];else delete e.char.hpNeg})}catch(er){}return L}}
/* lo que cambia por un golpe o una salvación se comparte enseguida, no a los 1,5 s */
{const _xs=xSave;xSave=function(){const r=_xs.apply(this,arguments);try{if(MESA.db&&MESA.uid&&MESA.canWrite!==false&&typeof mesaT!=='undefined'){clearTimeout(mesaT);mesaT=setTimeout(mesaPush,200)}}catch(e){}return r}}
/* si la mini hoja está abierta, se actualiza sola cuando cambia la vida de ese personaje */
{const _rtk=renderTokens;renderTokens=function(){const r=_rtk.apply(this,arguments);try{const m=MAP.mini;const box=$('mapMini');if(m&&box&&!box.hidden&&!box.contains(document.activeElement)){
    const e=mapChars().find(x=>x.key===m.key&&x.char.id===m.id);if(e){const sg=zHpTuple(e.char).join(',');if(box._zhp&&box._zhp.k===m.key+m.id&&box._zhp.s!==sg){box._zhp={k:m.key+m.id,s:sg};const roll=($('msRoll')||{}).innerHTML||'';openMini(m.key,m.id);if($('msRoll'))$('msRoll').innerHTML=roll}else if(!box._zhp||box._zhp.k!==m.key+m.id)box._zhp={k:m.key+m.id,s:sg}}}}catch(e){}return r}}
/* el ajuste del master sobre otro personaje manda sobre el dato chico viejo */
{const _mhz=manualHp;manualHp=function(e,v){const r=_mhz.apply(this,arguments);try{if(e&&!e.mine&&mapBoss()&&MESA.docs&&MESA.docs[e.key])MESA.docs[e.key].updated=Date.now()}catch(x){}return r}}

/* 🧬 pasivas de raza: las que son reglas claras las hace sola la app (para todos los personajes, nuevos y viejos, según el texto de la raza).
   Cada personaje tiene un interruptor en la hoja (al lado de la raza) para apagarlas. Lo que ya existía (resistencias, visión en la oscuridad) sigue igual. */
const ZRP={arm:null,askAt:0,pend:[],note:null};
function zRpTxt(c){try{return String(((c&&c.race)||'')+' '+((c&&c.sub)||'')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}catch(e){return''}}
function zRpOn(c){return !!c&&!c.zRacOff}
/* qué pasivas tiene la raza: imp=Resistencia implacable, luck=Afortunado; ventajas en salvaciones: fear, charm, poison, para (paralizado), illu (ilusiones), magic (contra magia), mag3 (Int/Sab/Car contra magia), wis (todas las de Sab), m3 (todas las de Int/Sab/Car) */
function zRpOf(c){const r=zRpTxt(c);const o={};if(!r)return o;
  if(/semiorco|half-?orc|(^|\s)orco|(^|\s)orc(\s|$)|sangre de colmillo/.test(r))o.imp=1;
  if(/mediano|halfling/.test(r)){o.luck=1;o.fear=1}
  if(/elf|drow/.test(r))o.charm=1;
  if(/enano|dwarf|duergar/.test(r))o.poison=1;
  if(/duergar|enano de hollin/.test(r)){o.charm=1;o.para=1;o.illu=1}
  if(/(^|\s)gnomo|(^|\s)gnome/.test(r)&&!/pequenos de engranaje/.test(r))o.mag3=1;
  if(/sangre de aspid|pezuna festiva/.test(r))o.magic=1;
  if(/armazon despierto/.test(r))o.poison=1;
  if(/mente quieta|gigantes mansos/.test(r)){o.charm=1;o.fear=1}
  if(/doble alma/.test(r))o.wis=1;
  if(/pensadores serenos/.test(r))o.m3=1;
  return o}
const ZRP_N={imp:'Resistencia implacable',luck:'Afortunado',fear:'Valiente',charm:'contra hechizos de encantar',poison:'contra veneno',para:'contra parálisis',illu:'contra ilusiones',magic:'Resistencia mágica',mag3:'Astucia gnoma',wis:'Mente doble',m3:'Desapasionado'};
/* ¿tiene ventaja en esta salvación? devuelve el nombre de la pasiva o '' */
function zRpSvAdv(c,S1){if(!zRpOn(c)||!S1)return'';const o=zRpOf(c);const ab=S1.ab;const t=String((S1.why||'')+' '+(S1.dt||'')+' '+(S1.dtx||'')).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  let mg=S1.mg===true;try{if(!mg&&S1.why&&typeof SPELLS!=='undefined'&&SPELLS.some(q=>q&&q.n&&String(q.n).toLowerCase()===String(S1.why).toLowerCase()))mg=true}catch(e){}
  if(o.wis&&ab==='wis')return'Mente doble (Doble Alma)';if(o.m3&&/^(int|wis|cha)$/.test(ab))return'Desapasionado (Pensadores Serenos)';
  if(o.magic&&mg)return'Resistencia mágica';if(o.mag3&&mg&&/^(int|wis|cha)$/.test(ab))return'Astucia gnoma';
  if(o.poison&&/venen|veneno|poison/.test(t))return'Resiliencia contra veneno';
  if(o.fear&&/asust|miedo|terror|aterr|pavor|espant|fear/.test(t))return'Valiente';
  if(o.charm&&/hechiz|encant|embeles|sugest|dominar|amistad|charm/.test(t))return'Ancestría feérica';
  if(o.para&&/paraliz|inmoviliz/.test(t))return'Resiliencia duergar';if(o.illu&&/ilusi/.test(t))return'Resiliencia duergar';return''}

/* 💪 Resistencia implacable (semiorco y orco): al caer a 0 PG sin morir en el acto, queda en 1 PG. Una vez por descanso largo. */
function zRpImp(t,c,dmg,prev){try{if(!c||!t||t.key!==MESA.uid||!zRpOn(c)||!zRpOf(c).imp||c.implUsed)return false;if(!(+prev>0)||+c.hpCur>0||!(dmg>0))return false;
  const mx=+c.hpMax||0;if(mx>0&&dmg-(+prev)>=mx)return false;try{const p=cmbP('c:'+t.key+':'+t.id);if(p&&xHas(p,'muerto'))return false}catch(e){}
  c.hpCur=1;c.implUsed=Date.now();delete c.hpNeg;try{xMsg('💪 '+(c.name||'Personaje')+' usa Resistencia implacable: queda en 1 PG en vez de caer (vuelve con un descanso largo)')}catch(e){}try{toast('💪 Resistencia implacable: quedás en 1 PG')}catch(e){}return true}catch(e){console.warn(e);return false}}
{const _h=xHurt;xHurt=function(t,c,delta,d,prev){let used=false;try{if(delta<0)used=zRpImp(t,c,-delta,prev)}catch(e){}const r=_h.apply(this,arguments);if(used){try{xSave();xRefreshMine(c)}catch(e){}}return r}}
{const _mh=manualHp;manualHp=function(e,v){let own=null,prev=0,tmp0=0;try{own=e&&e.mine?DB.chars.find(x=>x.id===e.char.id):null;if(own){prev=+own.hpCur||0;tmp0=+own.hpTmp||0}}catch(x){}
  const r=_mh.apply(this,arguments);
  try{if(own&&v<0){const dmg=-v-(tmp0-(+own.hpTmp||0));const t={key:e.key,id:own.id};if(zRpImp(t,own,dmg,prev)){try{zNegClear(t,own)}catch(x){}xSave();e.char.hpCur=own.hpCur;delete e.char.hpNeg;
        try{if(!VIEW&&S&&S.id===own.id)sync()}catch(x){}const roll=($('msRoll')||{}).innerHTML||'';try{openMini(e.key,own.id);if($('msRoll'))$('msRoll').innerHTML=roll}catch(x){}try{renderTokens()}catch(x){}}}}catch(x){console.warn(x)}
  return r}}
setTimeout(()=>{try{$('longRest').addEventListener('click',()=>{try{if(S&&!VIEW&&S.implUsed){delete S.implUsed;save()}}catch(e){}})}catch(e){}},900);

/* 🍀 Afortunado (mediano): un 1 natural en el d20 se vuelve a tirar (tiradas de la hoja y salvaciones que piden en el mapa) */
{const _d=d20;d20=function(mode){const me=(!VIEW&&S&&zRpOn(S)&&zRpOf(S).luck);if(!me)return _d.apply(this,arguments);const m0=Math.random;let re=0;
  Math.random=function(){let v=m0.call(Math);if(v<.05){re++;v=m0.call(Math)}return v};let x;try{x=_d.apply(this,arguments)}finally{Math.random=m0}
  try{if(re&&x){x=Object.assign({},x,{txt:x.txt+' · 🍀 Afortunado: el 1 se volvió a tirar'})}}catch(e){}return x}}
/* salvaciones que piden en el mapa: ventaja por raza y Afortunado. Se avisa en el cartel y en la tirada. */
{const _a=xAsk1;xAsk1=function(){const p=_a.apply(this,arguments);try{return p.then(v=>{ZRP.askAt=Date.now();return v})}catch(e){return p}}}
{const _w=withChar;withChar=function(c){try{if(c&&ZRP.pend.length&&Date.now()-ZRP.askAt<40){const i=ZRP.pend.findIndex(o=>o.cid===c.id);if(i>=0){const o=ZRP.pend.splice(i,1)[0];ZRP.arm=o;setTimeout(()=>{if(ZRP.arm===o)ZRP.arm=null},0)}}}catch(e){}return _w.apply(this,arguments)}}
{const _m=Math.random;Math.random=function(){const v=_m.call(Math);try{const o=ZRP.arm;if(!o||RX.ctx!=='sv')return v;ZRP.arm=null;let a=v,txt=[];
    if(o.luck&&a<.05){a=_m.call(Math);txt.push('🍀 Afortunado: el 1 se volvió a tirar')}
    if(o.adv&&!(o.exh>=3)){let b=_m.call(Math);if(o.luck&&b<.05)b=_m.call(Math);const n1=Math.floor(a*20)+1,n2=Math.floor(b*20)+1;txt.push('🧬 ventaja por '+o.adv+' ('+n1+' y '+n2+')');a=Math.max(a,b)}
    if(txt.length)ZRP.note={name:o.name,txt:txt.join(' · '),at:Date.now()};return a}catch(e){return v}}}
{const _pr=postRoll;postRoll=function(o){try{const n=ZRP.note;if(n&&o&&o.k==='roll'&&/^Salvaci/.test(String(o.l||''))&&String(o.c||'')===String(n.name||'')&&Date.now()-n.at<3000){ZRP.note=null;o.d=String(o.d||'')+' · '+n.txt}}catch(e){}return _pr.apply(this,arguments)}}
{const _s=xSvResolve;xSvResolve=function(S1,mine){try{if(S1&&Array.isArray(S1.tg))S1.tg.filter(t=>t.t==='c'&&t.key===MESA.uid).forEach(t=>{const c=xMyChar(t.key,t.id);if(!c||!zRpOn(c))return;const o=zRpOf(c);const adv=zRpSvAdv(c,S1);
      if(!adv&&!o.luck)return;if(ZRP.pend.some(x=>x.sid===S1.id&&x.cid===c.id))return;ZRP.pend.push({sid:S1.id,cid:c.id,name:c.name||'',adv,luck:!!o.luck,exh:+c.exh||0,at:Date.now()});ZRP.pend=ZRP.pend.filter(x=>Date.now()-x.at<30*60000).slice(-20);
      if(adv){let k=0;const tick=()=>{try{const b=document.querySelector('#xModal .xmb');if(b&&!b.querySelector('.zRpAdv')&&b.textContent.indexOf('Salvaci')>=0&&b.textContent.indexOf(c.name||'\u0000')>=0){const p=b.querySelector('p');if(p){p.insertAdjacentHTML('beforeend','<br><span class="zRpAdv">🧬 <b>'+esc(adv)+'</b>: tirás con ventaja.</span>');return}}}catch(e){}if(++k<25)setTimeout(tick,150)};setTimeout(tick,60)}})}catch(e){console.warn(e)}return _s.apply(this,arguments)}}

/* 🛡️ resistencias de raza que faltaban (razas elementales, guardián de arrecife, armazón despierto y dracónido si la hoja dice el color) */
{const _dc=rxDefC;rxDefC=function(c){const o=_dc.apply(this,arguments);try{if(!zRpOn(c))return o;const r=zRpTxt(c);
  if(/brasa viva/.test(r))o.r.add('fuego');if(/hijo de la marea/.test(r))o.r.add('ácido');if(/soplo errante/.test(r))o.r.add('relámpago');
  if(/guardian de arrecife/.test(r))o.r.add('frío');if(/armazon despierto/.test(r))o.r.add('veneno');
  if(/draconid|dragonborn/.test(r)){const m=[[/rojo|oro|dorado|laton|(?!redor de estepa)red|gold|brass/,'fuego'],[/azul|bronce|blue|bronze/,'relámpago'],[/negro|cobre|black|copper/,'ácido'],[/verde|green/,'veneno'],[/blanco|plata|white|silver/,'frío']].find(x=>x[0].test(r));if(m)o.r.add(m[1])}}catch(e){}return o}}

/* interruptor en la hoja, al lado de la raza */
function zRpBox(){try{const sel=$('raceSel');if(!sel||!S)return;const lab=sel.closest('label')||sel;let b=$('zRpBox');const o=zRpOf(S);const ks=Object.keys(o);
  if(!ks.length){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='zRpBox';b.style.cssText='font-size:.82em;opacity:.9;margin:4px 0 2px';lab.insertAdjacentElement('afterend',b)}
  const nm=[...new Set(ks.map(k=>ZRP_N[k]))];const h='<label style="display:flex;gap:6px;align-items:center;cursor:pointer"><input type="checkbox" id="zRpOn"'+(S.zRacOff?'':' checked')+(VIEW?' disabled':'')+'> 🧬 La app aplica sola: '+esc(nm.join(', '))+(S.implUsed?' (Resistencia implacable ya usada: vuelve con un descanso largo)':'')+'</label>';
  if(b._h!==h){b._h=h;b.innerHTML=h;const ck=b.querySelector('#zRpOn');ck.onchange=()=>{if(VIEW)return;if(ck.checked)delete S.zRacOff;else S.zRacOff=1;save();b._h='';zRpBox();toast(ck.checked?'🧬 Pasivas de raza activadas':'🧬 Pasivas de raza apagadas para este personaje')}}}catch(e){}}
{const _bi=buildIdentity;buildIdentity=function(){const r=_bi.apply(this,arguments);try{zRpBox()}catch(e){}return r}}
{const _ba=buildAll;buildAll=function(){const r=_ba.apply(this,arguments);try{zRpBox()}catch(e){}return r}}

/* 🎲 iniciativa: el master elige quiénes entran (personajes y fichas del mapa) y después puede sumar o sacar a alguien sin reiniciar el combate */
const ZIN={off:new Set((()=>{try{return JSON.parse(localStorage.getItem('zInOff')||'[]')}catch(e){return[]}})())};
function zInSaveOff(){try{localStorage.setItem('zInOff',JSON.stringify([...ZIN.off].slice(-200)))}catch(e){}}
function zInCands(){return tokList().filter(t=>!(t.t==='f'&&(t.f.lk||t.f.hd||t.f.li||t.f.hs)))}
function zInName(t){return String(t.t==='f'?(t.f.name||'Ficha'):(t.c.name||'Personaje')).slice(0,40)}
function zInRoll(t){let dm=0;if(t.t==='c'){try{dm=withChar(t.c,()=>mod('dex'))}catch(e){}}else{const m=t.f.mon&&monById(t.f.mon);if(m)dm=Math.floor(((+m.ab[1]||10)-10)/2)}const d=r(20);return{tk:tkey(t),n:zInName(t),i:d+dm,dm,f:t.t==='f'?1:0}}
function zInRow(t,on){const k=tkey(t);const ic=t.t==='c'?'🧙':'👹';const hid=t.t==='f'&&VIS.hid&&VIS.hid.has(t.id)?' 🙈':'';
  return'<label class="zInR"><input type="checkbox" data-ztk="'+esc(k)+'"'+(on?' checked':'')+'> '+ic+' '+esc(zInName(t))+hid+'</label>'}
const ZIN_CSS='<style>.zInL{max-height:46vh;overflow:auto;display:flex;flex-direction:column;gap:4px;margin:6px 0}.zInR{display:flex;gap:8px;align-items:center;cursor:pointer}.zInB{display:flex;gap:6px;margin:4px 0}.zInB button{font-size:.85em}</style>';
async function zInPick(title,rows,yes,note){let F=null;const v=await cmbForm(title,ZIN_CSS+(note?'<p class="muted" style="margin:0 0 4px;font-size:.88em">'+note+'</p>':'')+'<div class="zInB"><button type="button" data-zall="1">Todos</button><button type="button" data-zall="0">Ninguno</button></div><div class="zInL">'+rows.join('')+'</div>',yes,f=>{if(F)return;F=f;f.querySelectorAll('[data-zall]').forEach(b=>b.onclick=()=>f.querySelectorAll('[data-ztk]').forEach(i=>i.checked=b.dataset.zall==='1'))});
  if(!v||!F)return null;const on=new Set(),offs=new Set();F.querySelectorAll('[data-ztk]').forEach(i=>(i.checked?on:offs).add(i.dataset.ztk));return{on,off:offs}}
{const _ci=cmbInit;cmbInit=async function(){try{if(mapBoss()&&MESA.db){const L=zInCands();if(L.length>1){
      const res=await zInPick('🎲 ¿Quiénes entran en la iniciativa?',L.map(t=>zInRow(t,!ZIN.off.has(tkey(t)))),'🎲 Tirar iniciativa','Destildá a los que no están en esta pelea. Después la podés cambiar con 👥 en la barra de turnos.');
      if(!res)return;if(!res.on.size)return toast('No elegiste a nadie');res.off.forEach(k=>ZIN.off.add(k));res.on.forEach(k=>ZIN.off.delete(k));zInSaveOff();
      const tl=tokList;tokList=function(){return tl.apply(this,arguments).filter(t=>t.t==='c'||t.t==='f'?res.on.has(tkey(t)):true)};let p;try{p=_ci.apply(this,arguments)}finally{tokList=tl}return p}}}catch(e){console.warn(e)}return _ci.apply(this,arguments)}}
async function zInEdit(){const T=cmbT();if(!T||!mapBoss()||!MESA.db)return;const L=zInCands();const inT=new Set(T.order.map(o=>o.tk));const byTk=new Map(L.map(t=>[tkey(t),t]));
  const rows=T.order.map(o=>{const t=byTk.get(o.tk);return t?zInRow(t,true):'<label class="zInR"><input type="checkbox" data-ztk="'+esc(o.tk)+'" checked> '+esc(o.n||'?')+' <small class="muted">(no está en este mapa)</small></label>'}).concat(L.filter(t=>!inT.has(tkey(t))).map(t=>zInRow(t,false)));
  const res=await zInPick('👥 ¿Quiénes están en este combate?',rows,'✅ Listo','Tildá para sumar (tira su iniciativa y entra en su lugar) y destildá para sacar. El turno de ahora no se pierde.');if(!res)return;
  const T2=cmbT();if(!T2||T2.cid!==T.cid)return toast('El combate cambió mientras elegías: probá de nuevo');
  const cur=T2.order[cmbCurI(T2)];let order=T2.order.filter(o=>res.on.has(o.tk));const out=T2.order.filter(o=>!res.on.has(o.tk));const add=[...res.on].filter(k=>!T2.order.some(o=>o.tk===k)&&byTk.has(k)).map(k=>zInRoll(byTk.get(k)));
  if(!out.length&&!add.length)return;if(!order.length&&!add.length)return toast('No podés dejar el combate vacío: usá ⏹️ para terminarlo');
  add.forEach(a=>{let i=order.findIndex(o=>(+o.i||0)<a.i);if(i<0)i=order.length;order.splice(i,0,{tk:a.tk,n:a.n,i:a.i,f:a.f})});
  let ci=order.findIndex(o=>cur&&o.tk===cur.tk);let round=+T2.round||1;
  if(ci<0){const old=cmbCurI(T2);const after=T2.order.slice(old+1).find(o=>order.some(x=>x.tk===o.tk));ci=after?order.findIndex(o=>o.tk===after.tk):0;if(!after)round++}
  out.forEach(o=>{try{ZIN.off.add(o.tk)}catch(e){}});add.forEach(a=>ZIN.off.delete(a.tk));zInSaveOff();
  await cmbSetTurn(Object.assign({},T2,{order,cur:ci,round,at:Date.now()}));
  const hidN=o=>o.f&&VIS.hid&&VIS.hid.has(cmbSplit(o.tk).id)?'❓':o.n;const parts=[];if(add.length)parts.push('➕ Entran: '+add.map(a=>a.i+' '+hidN(a)).join(', '));if(out.length)parts.push('➖ Salen: '+out.map(hidN).join(', '));
  try{postRoll({k:'msg',m:('👥 Combate: '+parts.join(' · ')).slice(0,600)+(cur&&!order.some(o=>o.tk===cur.tk)?' — 🔔 Turno de '+hidN(order[ci]):'')})}catch(e){}}
{const _cr=cmbRender;cmbRender=function(){const r=_cr.apply(this,arguments);try{const bar=$('turnBar');const T=cmbT();if(!bar||bar.hidden||!T||T.map!==(MAP.view||'main')||!mapBoss()){const b=$('zInWho');if(b&&!(mapBoss()&&T))b.remove();return r}
  if(!bar.querySelector('#zInWho')){const b=document.createElement('button');b.id='zInWho';b.type='button';b.textContent='👥';b.title='Sumar o sacar a alguien del combate';b.onclick=()=>zInEdit();const st=bar.querySelector('[data-cm="stop"]');if(st)st.insertAdjacentElement('beforebegin',b);else bar.appendChild(b)}}catch(e){}return r}}

/* ➖ restas en las fórmulas: "1d8-1", "2d6 - 2" o "1d10-1d4" daban 0 o perdían la parte restada. Se pasan como lo hacen ya los monstruos (−N como +−N); los dados restados se tiran aparte y se restan. Nunca baja de 0. */
{const _rf=rollFormula;rollFormula=function(s,c){try{let str=String(s==null?'':s);if(str.indexOf('-')<0&&str.indexOf('−')<0)return _rf.apply(this,arguments);
    str=str.replace(/−/g,'-').replace(/MOD/g,String(castMod())).replace(/\s+/g,'').replace(/-/g,'+-');const parts=str.split('+').filter(Boolean);const isNegD=p=>/^-\d*d\d+$/i.test(p);
    const neg=parts.filter(isNegD);const pos=parts.filter(p=>!isNegD(p)).join('+');const a=pos?_rf.call(this,pos,c):{t:0,txt:''};let t=+a.t||0,txt=a.txt||'';
    neg.forEach(p=>{const b=_rf.call(this,p.slice(1),c);t-=+b.t||0;txt+=(txt?' − ':'−')+b.txt});if(t<0&&/d\d/i.test(str))t=0;return Object.assign({},a,{t,txt})}catch(e){return _rf.apply(this,arguments)}}}
