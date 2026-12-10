/* ================= 🧭 Apuntado direccional: girar libre, ver la superficie entera, confirmar con clic (2D, 3D, PC y celular) ================= */
const ZDIR=new Set(['linea','cono','cubo']);
function zAimRot(A,rad){if(A.sh==='cubo'&&!A.so){A.rot=(+A.rot||0)+rad;return}const dx=A.dx||1,dy=A.dy||0;const c=Math.cos(rad),s=Math.sin(rad);A.dx=dx*c-dy*s;A.dy=dx*s+dy*c}
function zAimRefresh(A){try{A.hit=xAreaToks(A).map(xTk);XS.areas._me=A;xDraw();const ok=document.querySelector('#zAreaBar [data-z=ok]');if(ok&&!A.bad)ok.textContent='✅ Lanzar ('+A.hit.length+')';const h=$('zAimH');if(h&&!A.bad)h.textContent='Agarra a '+A.hit.length+(A.hit.length?': '+A.hit.map(cmbName).join(', '):'')+' · girá y confirmá'}catch(e){}}
function zAimPlus(spec){const pad=$('zAimPad'),bar=$('zAreaBar');const A=XS.areas._me;if(!pad||!bar||!A)return;const dir=ZDIR.has(A.sh);const step=Math.PI/36;
  /* botones de giro (táctil y mouse) */
  if(dir&&!bar.querySelector('[data-zr]')){const ok=bar.querySelector('[data-z=ok]');const old=bar.querySelector('[data-z=rot]');if(old)old.remove();
    ok.insertAdjacentHTML('beforebegin','<button type="button" data-zr="-1" title="Girar a la izquierda (Q o rueda)">⟲</button><button type="button" data-zr="1" title="Girar a la derecha (E o rueda)">⟳</button>');
    bar.querySelectorAll('[data-zr]').forEach(b=>{let iv=null;const go=()=>{zAimRot(A,+b.dataset.zr*step*3);A.lock=1;zAimRefresh(A)};
      b.addEventListener('pointerdown',e=>{e.preventDefault();go();clearInterval(iv);iv=setInterval(go,110)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearInterval(iv)))})}
  const hint=$('zAimH');if(hint&&dir)hint.dataset.extra=1;
  /* rueda: gira (Ctrl+rueda en 3D sigue haciendo zoom) */
  pad.addEventListener('wheel',e=>{if(!dir||e.ctrlKey)return;e.preventDefault();e.stopImmediatePropagation();zAimRot(A,(e.deltaY>0?1:-1)*step*(e.shiftKey?3:1));A.lock=1;zAimRefresh(A)},{capture:true,passive:false});
  /* mouse: mover apunta; con la dirección girada a mano, mover no la cambia hasta que hagas clic */
  let dn=null;const P=new Map();let twist=null;
  pad.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&P.has(e.pointerId)){P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2&&dir){const[a,b]=[...P.values()];const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);if(twist!=null){let d=ang-twist;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;zAimRot(A,d);A.lock=1;zAimRefresh(A)}twist=ang;e.stopImmediatePropagation();return}}
    if(A.lock&&A.so&&e.pointerType==='mouse'){e.stopImmediatePropagation()}},true);
  pad.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>=2){twist=null;e.stopImmediatePropagation();return}}
    if(e.pointerType==='mouse'&&e.button===2){e.preventDefault();e.stopImmediatePropagation();const no=bar.querySelector('[data-z=no]');if(no)no.click();return}
    if(e.pointerType==='mouse'&&e.button===0){dn={x:e.clientX,y:e.clientY};if(A.lock&&A.so)e.stopImmediatePropagation()}},true);
  const up=e=>{if(e.pointerType==='touch'){P.delete(e.pointerId);if(P.size<2)twist=null}if(e.pointerType==='mouse'&&e.button===0&&dn){const moved=Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>8;dn=null;if(!moved){const ok=bar.querySelector('[data-z=ok]');setTimeout(()=>{if(ok&&!ok.disabled&&document.body.contains(ok))ok.click()},30)}}};
  pad.addEventListener('pointerup',up,true);pad.addEventListener('pointercancel',e=>{P.delete(e.pointerId);twist=null},true);
  pad.addEventListener('contextmenu',e=>{e.preventDefault()});
  /* teclado */
  const key=e=>{if(!document.body.contains(pad)){document.removeEventListener('keydown',key,true);return}try{const a=document.activeElement;if(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))&&e.key!=='Escape')return}catch(x){}const k=e.key;
    if(k==='Escape'){e.preventDefault();const no=bar.querySelector('[data-z=no]');if(no)no.click()}else if(k==='Enter'){e.preventDefault();const ok=bar.querySelector('[data-z=ok]');if(ok&&!ok.disabled)ok.click()}
    else if(dir&&/^(q|e|ArrowLeft|ArrowRight)$/i.test(k)){e.preventDefault();zAimRot(A,(/^(e|ArrowRight)$/i.test(k)?1:-1)*step*3);A.lock=1;zAimRefresh(A)}};
  document.addEventListener('keydown',key,true);
  /* en la barra: tamaño real de la superficie */
  try{const d=bar.querySelector('div b');if(d&&!d.dataset.dim){d.dataset.dim=1;const sh=A.sh;const dim=sh==='linea'?`${A.ft}′ de largo × ${A.w||5}′ de ancho`:sh==='cono'?`${A.ft}′ de largo, ${A.ft}′ de ancho al final`:sh==='cubo'?`${A.ft}′ × ${A.ft}′`:`${A.ft}′ de radio`;const touch=matchMedia('(pointer:coarse)').matches;d.insertAdjacentHTML('afterend',`<small class="zDim">📏 ${dim}</small><small class="zDim">${dir?(touch?'Girá con ⟲ ⟳ o con dos dedos':'Girá con la rueda, Q/E o ⟲ ⟳ · clic lanza · Esc cancela'):(touch?'':'Clic lanza · Esc cancela')}</small>`)}}catch(e){}
  zAimRefresh(A)}
{const _za=zAim;zAim=function(spec,srcTk){const pr=_za.apply(this,arguments);try{zAimPlus(spec)}catch(e){console.warn(e)}return pr}}
/* flecha de dirección sobre la plantilla */
{const _xd=xDraw;xDraw=function(){const r=_xd.apply(this,arguments);try{const A=XS.areas&&XS.areas._me;if(!A||!A.pv||!ZDIR.has(A.sh))return r;const cv=$('xCv');const st=$('mapStage');if(!cv||cv.hidden)return r;const W=st.clientWidth,H=st.clientHeight;const dpr=cv.width/W;const cx=cv.getContext('2d');cx.save();cx.setTransform(dpr,0,0,dpr,0,0);
  const F=zFt();const fx=W/F.kx,fy=H/F.ky;let ux,uy;if(A.sh==='cubo'&&!A.so){ux=Math.cos(+A.rot||0);uy=Math.sin(+A.rot||0)}else{const dl=Math.hypot(A.dx||0,A.dy||0)||1;ux=(A.dx||1)/dl;uy=(A.dy||0)/dl}
  const L=(+A.ft||5)*(A.sh==='cubo'&&!A.so?.5:1);const ox=A.x*W,oy=A.y*H;const ex=ox+ux*L*fx,ey=oy+uy*L*fy;cx.strokeStyle='rgba(255,255,255,.95)';cx.lineWidth=2.5;cx.setLineDash([8,5]);cx.beginPath();cx.moveTo(ox,oy);cx.lineTo(ex,ey);cx.stroke();cx.setLineDash([]);
  const a=Math.atan2(uy*fy,ux*fx);cx.fillStyle='rgba(255,255,255,.95)';cx.beginPath();cx.moveTo(ex,ey);cx.lineTo(ex-Math.cos(a-.45)*14,ey-Math.sin(a-.45)*14);cx.lineTo(ex-Math.cos(a+.45)*14,ey-Math.sin(a+.45)*14);cx.closePath();cx.fill();cx.restore()}catch(e){}return r}}

/* ---- habilidades que no son hechizos: monstruos (alientos, descargas…), armas y ataques con forma ---- */
function zShapeOf(txt){const t=' '+String(txt||'').replace(/\s+/g,' ')+' ';let sh=null,ft=0,w=5,rng=0;
  let m=t.match(/(cono|l[ií]nea|cubo|esfera|radio|cilindro|emanaci[oó]n|onda)\s+de\s+(\d+)\s*(pies|ft|feet)/i);
  if(m){const k=m[1].toLowerCase();sh=/cono/.test(k)?'cono':/l[ií]nea/.test(k)?'linea':/cubo/.test(k)?'cubo':'esf';ft=+m[2]}
  if(!sh){m=t.match(/(\d+)[- ](?:foot|ft\.?)[- ](line|cone|cube|sphere|radius|cylinder|emanation)/i);if(m){const k=m[2].toLowerCase();sh=k==='cone'?'cono':k==='line'?'linea':k==='cube'?'cubo':'esf';ft=+m[1]}}
  if(!sh){m=t.match(/(\d+)\s*(?:pies|ft)\s*(?:de\s*)?(cono|l[ií]nea|cubo|de radio)/i);if(m){const k=m[2].toLowerCase();sh=/cono/.test(k)?'cono':/l[ií]nea/.test(k)?'linea':/cubo/.test(k)?'cubo':'esf';ft=+m[1]}}
  if(!sh)return null;m=t.match(/(\d+)\s*(?:pies|ft|feet)\s*de\s*ancho|(\d+)\s*(?:feet|ft)\s*wide/i);if(m)w=+(m[1]||m[2]);
  if(sh==='esf'){m=t.match(/(?:a|hasta|within|range of|alcance(?: de)?)\s*(\d+)\s*(?:pies|ft|feet)/i);if(m&&+m[1]!==ft)rng=+m[1];if(/emanaci|alrededor|around|centrad|centered on (?:it|you)|de s[ií] mism/i.test(t))rng=0}
  return{sh,ft:Math.max(5,Math.min(300,ft)),w:Math.max(5,w),rng}}
/* de qué botón vino la tirada */
window.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('button');if(!b)return;let txt='',n='',tk='';
  if(b.dataset.mo&&/^(atk|dmg)$/.test(b.dataset.mo)&&MAP.miniF){const f=MAP.fichas[MAP.miniF];const m=f&&((typeof zMonEff==='function'&&zMonEff(f))||monById(f.mon));const at=m&&(m.at||[])[+b.dataset.j];if(at){n=at[0];txt=at[0]+' '+(at[4]||'');tk='f::'+MAP.miniF}}
  else if(b.closest('#mapMini')&&b.dataset.ms&&/^(atk|dmg)$/.test(b.dataset.ms)&&MAP.mini){const e2=mapChars().find(x=>x.key===MAP.mini.key&&x.char.id===MAP.mini.id);const a=e2&&(e2.char.attacks||[])[+b.dataset.i];if(a){n=a.name||'';txt=[a.name,a.extraTxt,a.extra,a.note].filter(Boolean).join(' ');tk='c:'+e2.key+':'+e2.char.id}}
  else{const k=['atkroll','dmgroll','crit'].find(x=>b.dataset[x]!==undefined);if(k&&S&&!VIEW){const a=(S.attacks||[])[+b.dataset[k]];if(a){n=a.name||'';txt=[a.name,a.extraTxt,a.extra,a.note].filter(Boolean).join(' ');tk='c:'+MESA.uid+':'+S.id}}}
  if(txt)window.ZABCTX={txt,n,tk,at:Date.now()}}catch(x){}},true);
{const _pk=pickTargets;pickTargets=async function(kind,title,pcFirst){const ctx=window.ZABCTX;window.ZABCTX=null;
  if(ctx&&Date.now()-ctx.at<6000&&!window.SPCTX&&MAP.open&&(kind==='atk'||kind==='dmg')&&!VIEW){const z=zShapeOf(ctx.txt);
    if(z&&!(XS.pre&&Date.now()-XS.pre.at<20000)){const src=tokList().find(q=>xTk(q)===ctx.tk);const spec={sh:z.sh,ft:z.ft,w:z.w,rng:z.rng,so:z.sh!=='esf'&&!z.rng&&src?1:0,sc:z.sh==='esf'&&!z.rng&&src?1:0,sp:ctx.n};
      if(spec.so||spec.sc||spec.rng||!src){if(!src&&(spec.so||spec.sc)){spec.so=0;spec.sc=0}const toks=await zAim(spec,src?ctx.tk:null);if(toks===false)return null;
        if(toks){const L=toks.filter(t=>xTk(t)!==ctx.tk);XS.pre={at:Date.now(),tks:L.map(xTk)};toast(L.length?'🎯 '+ctx.n+' agarra a '+L.length+'. Revisá y tocá Listo':'🎯 No agarra a nadie: podés sumar a mano');title=title||'📐 '+ctx.n+': ¿a quiénes agarra?'}}}}
  return _pk.call(this,kind,title,pcFirst)}}
/* plantilla del menú: también rota con rueda, teclas y botones (ya lo hace el apuntador); y el ancho de línea queda visible */
{const st=document.createElement('style');st.textContent='#zAreaBar>div:first-child{flex:1 1 230px;min-width:200px}#zAreaBar .zDim{display:block;opacity:.85;font-size:.78em;margin-top:2px;line-height:1.25}#zAreaBar{flex-wrap:wrap;max-width:min(720px,96vw)}#zAreaBar [data-zr]{font-size:1.15em;min-width:40px;touch-action:none}';document.head.appendChild(st)}
GD_N.unshift(['🧭','Apuntar líneas, conos y habilidades girando','Al apuntar un área (hechizo, aliento de dragón, descarga de un monstruo, arma o habilidad que diga «línea de 60 pies», «cono de 30 pies», etc.) se ve toda la superficie con su largo y ancho reales y una flecha de dirección. Mové el mouse o el dedo para ubicarla y girala libre: rueda del mouse, teclas Q/E o flechas, los botones ⟲ ⟳ (mantenelos apretados) o girando con dos dedos. Clic izquierdo (o ✅) lanza; clic derecho, Esc o ✖ cancela. Cuenta a quien quede adentro con cualquier parte de su ficha y las paredes cubren. Funciona en 2D y en 3D (en 3D, Ctrl + rueda hace zoom).']);
