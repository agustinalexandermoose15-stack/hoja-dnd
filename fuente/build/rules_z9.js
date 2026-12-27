/* ================= Lo que faltaba: apuntar a un punto del suelo, salir de la mano, alturas y sonido de los proyectiles ================= */

/* ---------- 📍 punto del suelo como objetivo ---------- */
const ZPT={p:null};
function zPtMark(){try{XS.areas._pt=ZPT.p?{sh:'esf',ft:2.5,pv:1,x:ZPT.p.x,y:ZPT.p.y,hit:[],sp:'📍 Punto',m:MAP.view||'main'}:undefined;if(!ZPT.p)delete XS.areas._pt;xDraw()}catch(e){}
  try{const Q=Z3.T;if(!Q)return;const T=THREE;if(Q.ptM){Q.root.remove(Q.ptM);Q.ptM.geometry.dispose();Q.ptM.material.dispose();Q.ptM=null}if(ZPT.p){const m=new T.Mesh(new T.RingGeometry(.18,.32,32),new T.MeshBasicMaterial({color:0xffe14a,side:T.DoubleSide,transparent:true,opacity:.95,depthWrite:false}));m.rotation.x=-Math.PI/2;const w=z3W(ZPT.p.x,ZPT.p.y);m.position.set(w[0],.06,w[1]);m.renderOrder=12;m.raycast=()=>{};Q.root.add(m);Q.ptM=m}}catch(e){}}
/* en «Elegir tocando en el mapa»: tocar el piso marca un punto */
{const _pk=zPickOnMap;zPickOnMap=function(){ZPT.p=null;const pr=_pk.apply(this,arguments);try{const bar=$('zPkBar');const h=bar&&bar.querySelector('#zPkH');if(h)h.textContent='Tocá las fichas o un punto del suelo (📍). Clic derecho o Esc cancela.';
    const onG=e=>{if(e.button!==0||!document.body.contains(bar))return;if(e.target.closest&&(e.target.closest('#mapTokens .tok')||e.target.closest('#zPkBar')))return;let p=null;
      if(e.target.closest&&e.target.closest('#z3d')){try{const h3=z3Pick(e);if(h3&&!h3.tok&&h3.x!=null)p={x:h3.x,y:h3.y}}catch(x){}}else if(e.target.closest&&e.target.closest('#mapStage')){try{p=stageXY(e)}catch(x){}}
      if(!p)return;e.preventDefault();e.stopPropagation();ZPT.p=ZPT.p&&Math.hypot(ZPT.p.x-p.x,ZPT.p.y-p.y)<.01?null:{x:+p.x.toFixed(4),y:+p.y.toFixed(4)};zPtMark();
      const hh=bar.querySelector('#zPkH');if(hh&&ZPT.p)hh.textContent='📍 Punto del suelo marcado'+(hh.textContent.includes(',')?'':'')};
    document.addEventListener('pointerup',onG,true);pr.then(g=>{document.removeEventListener('pointerup',onG,true);if(g===null)ZPT.p=null;if(ZPT.p){ZPT.p.at=Date.now();const me=ZPT.p;setTimeout(()=>{if(ZPT.p===me){ZPT.p=null;zPtMark()}},90000)}})}catch(e){}return pr}}
/* la tirada lleva el punto (así todos lo ven igual) */
{const _pr=postRoll;postRoll=function(o){try{if(o&&ZPT.p&&ZPT.p.at&&Date.now()-ZPT.p.at<90000&&(o.k==='atk'||o.k==='dmg')){o.pt=[ZPT.p.x,ZPT.p.y];if(o.k==='dmg'||!(o.g&&o.g.length))setTimeout(()=>{ZPT.p=null;zPtMark()},1500)}}catch(e){}return _pr.apply(this,arguments)}}
{const _so=sfxOnRoll;sfxOnRoll=function(d){try{if(d&&Array.isArray(d.pt)&&!(d.g&&d.g.length)&&MAP.open&&MESA.db){const sp=sfxSpell(d);const st=$('mapStage');if(sp&&st){const ty=sfxType(d,sp);
      try{if(typeof Z3P!=='undefined'){Z3P.q.push({d,sp,at:Date.now()})}}catch(e){}
      const src=sfxTokXY(t=>t.t==='c'?(t.key===d.u&&(t.c.name||'')===d.c):(t.f.name||'')===d.c)||sfxTokXY(t=>(t.t==='c'?t.c.name:t.f.name)===d.c);const big=/esfera|cono|cubo|l[ií]nea|radio|cilindro/i.test(String(sp.r||''));
      const tg=[{x:d.pt[0]*st.clientWidth,y:d.pt[1]*st.clientHeight,r:16,pt:1}];try{wfxOnRoll(d)}catch(e){}setTimeout(()=>sfxPlay(ty,src,tg,big,false),900);return}}}catch(e){}return _so.apply(this,arguments)}}

/* ---------- ✋ de dónde sale: la mano o el bastón ---------- */
/* figuras 3D: se busca solo un hueso de la mano o un bastón; imágenes: tocás la mano una vez y queda guardado */
function zHandOf(t){try{if(t.t==='c'){const c=t.c;return c&&c.hand}return t.f&&t.f.hand}catch(e){return null}}
function z3pHandPos(o,t,toward){const T=THREE;try{const L=[];o.g.traverse(x=>{if(x.isBone||x.isMesh||x.isObject3D){const n=String(x.name||'');if(/staff|wand|bast[oó]n|vara|weapon|arma|sword|espada/i.test(n))L.push([3,x]);else if(/(right|r_|_r\b|\.r\b|der).{0,6}hand|hand.{0,3}(r\b|right|_r)|mano.?der/i.test(n))L.push([2,x]);else if(/hand|wrist|mano/i.test(n))L.push([1,x])}});
    if(L.length){L.sort((a,b)=>b[0]-a[0]);const p=new T.Vector3();L[0][1].getWorldPosition(p);if(isFinite(p.x)&&p.y>.05)return p}}catch(e){}
  const h=t&&zHandOf(t);if(!h||!o.sp)return null;const Q=Z3.T;const sw=Math.abs(o.sp.scale.x),sh=o.sp.scale.y;const iw=+h.iw||1,ih=+h.ih||1;const s=Math.min(244/iw,372/ih);
  let tx,ty;if(h.a===0){const k=Math.max(244/iw,372/ih);tx=(128-iw*k/2+h.u*iw*k)/256;ty=((384-ih*k)*.25+h.v*ih*k)/384}else{tx=(128-iw*s/2+h.u*iw*s)/256;ty=(380-ih*s+h.v*ih*s)/384}const face=o.sp.scale.x<0?-1:1;const right=new T.Vector3().setFromMatrixColumn(Q.cam.matrixWorld,0);right.y=0;right.normalize();
  const p=o.g.position.clone().add(new T.Vector3(0,o.sp.position.y+(1-ty)*sh,0)).addScaledVector(right,(tx-.5)*sw*face);return p}
{const _pos=z3pPos;z3pPos=function(o,fx,fy,hk){const p=_pos.apply(this,arguments);try{if(o&&o.g)p.y+=o.g.position.y}catch(e){}return p}}
{const _ln=z3pLaunch;z3pLaunch=function(src,tgs,cfg){const T=THREE;const[sx,sy]=z3Px(src);const so=z3pTokAt(sx,sy);let hand=null;
  if(so){const ek=Object.entries(Z3.toks).find(([k,o])=>o===so);const t=ek&&tokList().find(q=>tkey(q)===ek[0]);/* primero se da vuelta (lo hace el original), después medimos la mano */hand=()=>z3pHandPos(so,t)}
  if(!hand)return _ln.apply(this,arguments);const keep=z3pPos;let first=true;
  z3pPos=function(o,fx,fy,hk){if(o===so&&first){const p=hand();if(p)return p}return keep.apply(this,arguments)};
  try{return _ln.apply(this,arguments)}finally{z3pPos=keep}}}
function zHandDlg(t){const img=t.t==='c'?((t.c.fig&&t.c.figM==='cut'&&typeof kfgOn==='function'&&kfgOn(t.c)&&!/^data:image\/(webp|png)/.test(t.c.portrait||''))?t.c.fig:t.c.portrait):t.f.img;if(!okImg(img))return toast('Esta ficha no tiene imagen: con figura 3D la mano se busca sola');
  const b=xModal('✋ ¿De dónde salen tus hechizos?',`<p class="muted" style="margin:0 0 8px;font-size:.88em">Tocá la mano (o la punta del bastón) en la imagen. Desde ahí salen los proyectiles en la vista 3D.</p><div class="zHd"><img src="${esc(img)}" alt=""><i hidden></i></div><div class="cab"><button type="button" class="ghost" id="zHdX">Quitar</button><button type="button" class="go" id="zHdOk" disabled>💾 Guardar</button></div>`,{});
  const box=b.querySelector('.zHd'),im=box.querySelector('img'),dot=box.querySelector('i');let pick=null;const cur=zHandOf(t);
  const show=()=>{if(!pick)return;dot.hidden=false;dot.style.left=(pick.u*100)+'%';dot.style.top=(pick.v*100)+'%';b.querySelector('#zHdOk').disabled=false};
  im.onload=()=>{if(cur){pick={u:cur.u,v:cur.v};show()}};if(im.complete&&cur){pick={u:cur.u,v:cur.v};setTimeout(show,0)}
  box.onclick=e=>{const r=im.getBoundingClientRect();pick={u:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),v:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))};show()};
  const put=v=>{if(t.t==='c'){const c=t.key===MESA.uid?DB.chars.find(x=>x.id===t.id):null;if(!c)return toast('Solo el dueño marca la mano de su personaje');if(v)c.hand=v;else delete c.hand;if(S&&S.id===c.id)save();else xSave()}else{setFicha(t.id,{hand:v||null})}xClose();toast(v?'✋ Listo: tus hechizos salen de ahí':'✋ Vuelve a salir del pecho')};
  b.querySelector('#zHdOk').onclick=()=>{if(!pick)return;let a=1;try{const k=document.createElement('canvas');k.width=k.height=16;const kx=k.getContext('2d');kx.drawImage(im,0,0,16,16);const dd=kx.getImageData(0,0,16,16).data;let n=0;for(let q=3;q<dd.length;q+=4)if(dd[q]<40)n++;a=n>16?1:0}catch(e){}put({u:+pick.u.toFixed(3),v:+pick.v.toFixed(3),iw:im.naturalWidth,ih:im.naturalHeight,a})};b.querySelector('#zHdX').onclick=()=>put(null)}

/* ---------- 🪽 alturas: volar, estar en un balcón o en un pozo ---------- */
/* la altura ya existía (🪽 en la barra de la ficha, guarda p.alt): acá se usa en 3D y en las áreas */
function zEl(t){try{return rdAlt(t.p)}catch(e){return 0}}
{const _rs=renderSel;renderSel=function(){const r=_rs.apply(this,arguments);try{const box=$('mapSel');const t=curSelTok();if(!box||box.hidden||!t||box.querySelector('[data-zhd]'))return r;const can=(t.t==='c'&&t.mine)||(t.t==='f'&&mapBoss());if(!can)return r;const x=box.querySelector('[data-a="x"]');
    const d=document.createElement('button');d.type='button';d.dataset.zhd='1';d.title='De dónde salen los hechizos (mano o bastón)';d.textContent='✋ Mano';
    (x||box.lastChild).before(d);d.onclick=()=>{const cur=curSelTok();if(cur)zHandDlg(cur)}}catch(e){}return r}}
/* 3D: la figura sube o baja; una línea la une con el suelo */
{const _l=z3Loop;let tt=0;z3Loop=function(){try{const Q=Z3.T;if(Z3.on&&Q){const now=performance.now();const L=now-tt>250?tokList():null;if(L)tt=now;
    Object.entries(Z3.toks).forEach(([k,o])=>{if(L){const t=L.find(q=>tkey(q)===k);o.elT=t?Math.max(-1.1,Math.min(zEl(t),200)/5):0}/* zdY: apoyada en agua o lava, un poco más abajo */const zy=o.zdY||0;const want=o.elT||zy;const y=o.g.position.y;if(Math.abs(want-y)>.005)o.g.position.y=y+(want-y)*.15;else o.g.position.y=want;
      if(o.elT&&Math.abs(o.g.position.y)>.05){if(!o.elL){const T=THREE;o.elL=new T.Mesh(new T.CylinderGeometry(.025,.025,1,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false}));o.elL.raycast=()=>{};o.g.add(o.elL)}const h=o.g.position.y;o.elL.visible=true;o.elL.scale.y=Math.abs(h);o.elL.position.y=-h/2}else if(o.elL)o.elL.visible=false})}}catch(e){}return _l.apply(this,arguments)}}
/* áreas: se cuenta la altura (una esfera es una esfera; conos y líneas tienen su alto) */
{const _xa=xAreaToks;xAreaToks=function(A){const L=_xa.apply(this,arguments);try{const F=zFt();const src=A.self?tokList().find(q=>xTk(q)===A.self):null;const ez=src?zEl(src):0;const ox=A.x*F.kx,oy=A.y*F.ky;
    return L.filter(t=>{const e=zEl(t);if(!e&&!ez)return true;const r=zTokR(t)||2.5;const dz=Math.abs(e-ez);const d=Math.hypot(t.p.x*F.kx-ox,t.p.y*F.ky-oy);
      if(A.sh==='esf')return Math.hypot(Math.max(0,d-r),dz)<=(+A.ft||5);if(A.sh==='cono')return dz<=d/2+r;if(A.sh==='linea')return dz<=(+A.w||5)/2+r;return dz<=(+A.ft||5)})}catch(e){return L}}}

/* ---------- 🔊 sonido de los proyectiles ---------- */
function z3pSnd(kind,cfg){try{if(cfg&&cfg.snd==='no')return;const c=fx2Ctx();if(!c)return;
  if(kind==='carga')fx2T(c,{w:'sine',f0:220,f1:660,dur:.32,v:.09,a:.08});
  else if(kind==='vuelo'){fx2N(c,{dur:.35,f0:600,f1:2400,q:2.2,v:.14});if(cfg&&/^#(ff|f[0-9a-f])/i.test(cfg.c&&cfg.c[0]||''))fx2N(c,{dur:.4,type:'lowpass',f0:300,f1:900,v:.12})}}catch(e){}}
{const _ln2=z3pLaunch;z3pLaunch=function(src,tgs,cfg){const ms=_ln2.apply(this,arguments);try{const n=Math.min(6,+cfg.n||1);for(let i=0;i<n;i++){const d=i*(+cfg.delay||120);setTimeout(()=>z3pSnd('carga',cfg),d);setTimeout(()=>z3pSnd('vuelo',cfg),d+(cfg.tex?380:220))}}catch(e){}return ms}}
{const _cf=z3pCfg;z3pCfg=function(ctx){const r=_cf.apply(this,arguments);try{const pj=ctx&&ctx.d&&ctx.d.fxu&&ctx.d.fxu.pj;if(r&&pj&&pj.snd)r.snd=pj.snd}catch(e){}return r}}
/* opción en 🎆 → 🚀 Proyectil */
{const _fe=zFxEdit;zFxEdit=function(cid,i,kind){const r=_fe.apply(this,arguments);try{const b=document.querySelector('#xModal .xmb');const d=b&&b.querySelector('.zpjB');if(!d||d.querySelector('#zpSnd'))return r;const c=DB.chars.find(y=>y.id===cid);const x=c&&(kind==='a'?(c.attacks||[])[i]:(c.spells||[])[i]);const cur=(x&&x.fx&&x.fx.pj&&x.fx.pj.snd)||'';
  const l=document.createElement('label');l.innerHTML=`🔊 Sonido <select id="zpSnd"><option value=""${cur?'':' selected'}>Con sonido (carga, vuelo e impacto)</option><option value="no"${cur==='no'?' selected':''}>Sin sonido</option></select>`;l.style.display='block';l.style.marginTop='6px';d.appendChild(l);
  const ok=b.querySelector('#zfOk');const o0=ok.onclick;ok.onclick=()=>{const v=l.querySelector('select').value;o0&&o0();try{if(x){if(v){x.fx=x.fx||{b:'arcane'};x.fx.pj=Object.assign({},x.fx.pj||{on:'auto'},{snd:v})}else if(x.fx&&x.fx.pj){delete x.fx.pj.snd}save()}}catch(e){}}}catch(e){}return r}}

{const st=document.createElement('style');st.textContent=`.zHd{position:relative;display:block;max-width:300px;margin:0 auto;cursor:crosshair;background:repeating-conic-gradient(#0003 0 25%,#0000 0 50%) 50%/16px 16px;border-radius:10px}.zHd img{display:block;width:100%;height:auto}.zHd i{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;border:3px solid #ffe14a;box-shadow:0 0 0 2px #000,0 0 12px #ffe14a;pointer-events:none}
`;document.head.appendChild(st)}
GD_N.unshift(['🪽','Alturas, mano y punto del suelo','La 🪽 altura de la barra de la ficha (vuela, está en un balcón) ahora se ve en 3D: la figura sube con una línea al suelo. Las áreas lo cuentan: la esfera es esfera de verdad, y los conos y líneas tienen su alto. Con ✋ Mano tocás la mano o la punta del bastón en tu imagen y desde ahí salen los hechizos (las figuras 3D lo buscan solas). Al elegir objetivos tocando el mapa, también podés tocar el suelo para marcar un 📍 punto: el proyectil va ahí. Los proyectiles tienen sonido de carga y de vuelo (se apaga en 🎆 → 🚀 Proyectil).']);
