/* ================= 🖼️ Imágenes del master sobre el mapa (parte 1) =================
   Subir PNG/JPG/WEBP, ponerlas sobre el mapa, moverlas, cambiar el tamaño (con o sin proporción), girar,
   duplicar, adelante/atrás, bloquear y borrar. Quedan guardadas con el mapa (mapameta/<mapa>.imgs) y cada
   imagen en su propio documento (mapaimg/<id>). No tapan la vista ni el paso: van abajo de la niebla y de las fichas. */
const ZIM={ed:false,L:null,sel:'',view:'',keep:true,undo:[],saveT:0,dirty:false,drag:null,cache:new Map(),tex:new Map()};
const zImCl=(v,a,b)=>Math.min(b,Math.max(a,v));
const zImgsOf=id=>{const m=(MAP.metas||{})[id||MAP.view||'main']||{};return Array.isArray(m.imgs)?m.imgs:[]};
const zImgList=()=>ZIM.ed&&ZIM.L&&ZIM.view===(MAP.view||'main')?ZIM.L:zImgsOf();
/* mapaimg y mapalib van siempre dentro de la sala (rooms/<sala>/…), también en la sala principal */
const zImgP=s=>'salas/'+(typeof SALA!=='undefined'&&SALA?SALA:'principal')+'/'+s;
const zImgId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* la imagen en sí: primero la del dispositivo, si no la de la mesa */
async function zImgData(iid){if(!iid)return'';let p=ZIM.cache.get(iid);
  if(!p){p=(async()=>{const k='mimg|'+iid;try{const c=await zIdbGet(k);if(typeof c==='string'&&c.startsWith('data:image/'))return c}catch(e){}
    try{if(!MESA.db)return'';const s=await MESA.db.doc(zImgP('mapaimg/'+iid)).get();const d=s&&s.exists?s.data()||{}:{};const u=typeof d.u==='string'&&/^data:image\//.test(d.u)?d.u:'';if(u)try{zIdbPut(k,u)}catch(e){}return u}catch(e){return''}})();ZIM.cache.set(iid,p)}
  const u=await p;if(!u)ZIM.cache.delete(iid);return u}

/* ---------- 2D: capa de imágenes entre el mapa y la niebla ---------- */
function zImgLayer(){const im=$('mapImg');if(!im)return null;let L=$('zImgL');if(!L){L=document.createElement('div');L.id='zImgL';im.after(L)}return L}
function zImgDraw(){try{if(ZIM.ed&&ZIM.view!==(MAP.view||'main'))zImgEdit(false);const L=zImgLayer();if(!L)return;
  const P=MAP.open&&MAP.bg&&MAP.bgOf===MAP.view?zImgList():[];const sig=JSON.stringify(P)+'|'+ZIM.ed+'|'+ZIM.sel;if(L._sig===sig)return;L._sig=sig;
  const have=new Map([...L.children].map(e=>[e.dataset.id,e]));const ord=P.map((p,i)=>[p,i]).sort((a,b)=>((+a[0].z||0)-(+b[0].z||0))||a[1]-b[1]);
  ord.forEach(([p],i)=>{let e=have.get(p.id);if(e)have.delete(p.id);else{e=document.createElement('div');e.className='zImg';e.dataset.id=p.id;e.innerHTML='<img alt="" draggable="false">';L.appendChild(e)}
    if(e.dataset.im!==p.im){e.dataset.im=p.im;const img=e.firstChild;img.removeAttribute('src');zImgData(p.im).then(u=>{if(u&&e.dataset.im===p.im)img.src=u})}
    e.style.cssText=`left:${(p.x-p.w/2)*100}%;top:${(p.y-p.h/2)*100}%;width:${p.w*100}%;height:${p.h*100}%;transform:rotate(${+p.r||0}deg);z-index:${i+1}`;
    const on=ZIM.ed&&ZIM.sel===p.id;e.classList.toggle('on',on);e.classList.toggle('lk',!!p.lk);const hs=e.querySelector('.zImgHs');
    if(on&&!p.lk){if(!hs)e.insertAdjacentHTML('beforeend','<div class="zImgHs"><i></i><b data-h="rot" title="Girar"></b><b data-h="e" title="Ancho"></b><b data-h="s" title="Alto"></b><b data-h="se" title="Tamaño"></b></div>')}else if(hs)hs.remove()});
  have.forEach(e=>e.remove())}catch(e){console.warn('imágenes del mapa',e)}}
{const _rt=renderTokens;renderTokens=function(){const r=_rt.apply(this,arguments);try{zImgDraw()}catch(e){}return r}}
{const _rm=renderMap;renderMap=function(){const r=_rm.apply(this,arguments);try{zImgDraw()}catch(e){}return r}}
setInterval(()=>{try{if(MAP.open)zImgDraw()}catch(e){}},1500);

/* ---------- edición (solo el master, en 2D) ---------- */
function zImgPush(s){ZIM.undo.push(s||JSON.stringify(ZIM.L));if(ZIM.undo.length>50)ZIM.undo.shift()}
function zImgSave(){ZIM.dirty=true;clearTimeout(ZIM.saveT);ZIM.saveT=setTimeout(zImgFlush,400);zImgDraw()}
function zImgFlush(){clearTimeout(ZIM.saveT);if(!ZIM.dirty||!ZIM.L)return;ZIM.dirty=false;const id=ZIM.view;const R=v=>Math.round(v*1e5)/1e5;
  const list=ZIM.L.map(p=>{const o={id:p.id,im:p.im,x:R(p.x),y:R(p.y),w:R(p.w),h:R(p.h),r:R(+p.r||0),z:+p.z||0};if(p.lk)o.lk=1;if(p.a)o.a=R(p.a);if(p.n)o.n=String(p.n).slice(0,80);return o});
  MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{imgs:list});if(!MESA.db)return;MESA.db.doc('mapameta/'+id).set({imgs:list},{merge:true}).catch(()=>toast('🖼️ No se pudieron guardar las imágenes del mapa'))}
function zImgCenter(){try{const r=$('mapStage').getBoundingClientRect(),s=$('mapScroll').getBoundingClientRect();const x=((Math.max(r.left,s.left)+Math.min(r.right,s.right))/2-r.left)/r.width,y=((Math.max(r.top,s.top)+Math.min(r.bottom,s.bottom))/2-r.top)/r.height;if(isFinite(x)&&isFinite(y))return{x:zImCl(x,.05,.95),y:zImCl(y,.05,.95)}}catch(e){}return{x:.5,y:.5}}
function zImgEdit(on){
  if(on){if(!mapBoss())return;if(!MAP.open)return toast('Abrí el mapa primero');if(!(MAP.bg&&MAP.bgOf===MAP.view))return toast('Primero poné una imagen de fondo en este mapa');
    if(typeof Z3!=='undefined'&&Z3.on)return toast('🖼️ Para acomodar las imágenes pasá a 2D (después se ven también en 3D)');
    try{if(VIS.edit)visEdit(false)}catch(e){}try{zPropEnd()}catch(e){}
    ZIM.ed=true;ZIM.view=MAP.view||'main';ZIM.L=JSON.parse(JSON.stringify(zImgsOf(ZIM.view)));ZIM.sel='';ZIM.undo=[];ZIM.dirty=false;$('mapStage').classList.add('zImgEd');zImgBind();zImgDraw();zImgBar();
    toast(ZIM.L.length?'🖼️ Tocá una imagen para moverla, cambiarle el tamaño o girarla':'🖼️ Tocá ➕ Subir para poner una imagen sobre el mapa');return}
  if(!ZIM.ed)return;zImgFlush();ZIM.ed=false;ZIM.sel='';ZIM.drag=null;ZIM.L=null;const st=$('mapStage');if(st)st.classList.remove('zImgEd');const L=$('zImgL');if(L)L._sig='';zImgDraw();zImgBar()}
function zImgBind(){const L=zImgLayer(),st=$('mapStage');if(!L||L._b)return;L._b=1;
  L.addEventListener('pointerdown',ev=>{if(!ZIM.ed||!ZIM.L)return;const e=ev.target.closest('.zImg');if(!e)return;ev.preventDefault();ev.stopPropagation();
    const p=ZIM.L.find(q=>q.id===e.dataset.id);if(!p)return;const h=(ev.target.dataset&&ev.target.dataset.h)||'mv';if(ZIM.sel!==p.id){ZIM.sel=p.id;zImgDraw();zImgBar()}if(p.lk)return;
    ZIM.drag={id:p.id,h,p0:stageXY(ev),o:Object.assign({},p),r:st.getBoundingClientRect(),pid:ev.pointerId,moved:false,before:JSON.stringify(ZIM.L)};try{L.setPointerCapture(ev.pointerId)}catch(x){}});
  L.addEventListener('pointermove',ev=>{const D=ZIM.drag;if(!D||ev.pointerId!==D.pid||!ZIM.L)return;ev.preventDefault();const p=ZIM.L.find(q=>q.id===D.id);if(!p)return;const r=D.r,W=r.width||1,H=r.height||1;
    if(!D.moved){const q=stageXY(ev);if(Math.hypot((q.x-D.p0.x)*W,(q.y-D.p0.y)*H)<3)return;D.moved=true;zImgPush(D.before)}
    if(D.h==='mv'){const q=stageXY(ev);p.x=zImCl(D.o.x+q.x-D.p0.x,0,1);p.y=zImCl(D.o.y+q.y-D.p0.y,0,1)}
    else{const cx=r.left+D.o.x*W,cy=r.top+D.o.y*H,vx=ev.clientX-cx,vy=ev.clientY-cy;
      if(D.h==='rot'){let a=Math.atan2(vy,vx)*180/Math.PI+90;a=((a%360)+360)%360;const s=Math.round(a/15)*15;if(Math.abs(a-s)<5)a=s%360;p.r=Math.round(a*10)/10}
      else{const t=-(+D.o.r||0)*Math.PI/180;const lx=vx*Math.cos(t)-vy*Math.sin(t),ly=vx*Math.sin(t)+vy*Math.cos(t);const hw0=D.o.w*W/2,hh0=D.o.h*H/2;
        if(D.h==='se'){if(ZIM.keep){const s=Math.max(.04,(lx*hw0+ly*hh0)/(hw0*hw0+hh0*hh0));p.w=D.o.w*s;p.h=D.o.h*s}else{p.w=Math.abs(lx)*2/W;p.h=Math.abs(ly)*2/H}}
        else if(D.h==='e'){p.w=Math.abs(lx)*2/W;if(ZIM.keep)p.h=p.w*D.o.h/D.o.w}
        else if(D.h==='s'){p.h=Math.abs(ly)*2/H;if(ZIM.keep)p.w=p.h*D.o.w/D.o.h}
        p.w=zImCl(p.w,.004,3);p.h=zImCl(p.h,.004,3)}}
    zImgDraw();zImgBarVals()});
  const up=ev=>{const D=ZIM.drag;if(!D||ev.pointerId!==D.pid)return;ZIM.drag=null;if(D.moved){zImgSave();zImgBar()}};L.addEventListener('pointerup',up);L.addEventListener('pointercancel',up);
  L.addEventListener('touchstart',ev=>{if(ZIM.ed&&ev.target.closest('.zImg'))ev.stopPropagation()},{passive:true});
  /* tocar el mapa fuera de las imágenes las suelta */
  st.addEventListener('pointerdown',ev=>{if(ZIM.ed&&ZIM.sel&&!ev.target.closest('.zImg')){ZIM.sel='';zImgDraw();zImgBar()}},true);
  /* desde la PC también se pueden soltar archivos sobre el mapa */
  st.addEventListener('dragover',ev=>{if(ZIM.ed){ev.preventDefault()}});
  st.addEventListener('drop',ev=>{if(!ZIM.ed)return;ev.preventDefault();const fs=[...((ev.dataTransfer&&ev.dataTransfer.files)||[])];if(fs.length)zImgUpFiles(fs,stageXY(ev))})}

/* ---------- subir ---------- */
async function zImgFile(f){const okT=/^image\/(png|jpe?g|webp)$/i.test(f.type||'')||/\.(png|jpe?g|webp)$/i.test(f.name||'');if(!okT){toast('🖼️ '+(f.name||'Ese archivo')+': solo PNG, JPG o WEBP');return null}
  const url=URL.createObjectURL(f);let im;try{im=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=url})}catch(e){URL.revokeObjectURL(url);toast('🖼️ No se pudo leer '+(f.name||'la imagen'));return null}
  const iw=im.naturalWidth||1,ih=im.naturalHeight||1;const mk=k=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(iw*k));c.height=Math.max(1,Math.round(ih*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};
  let alpha=false;if(!/jpe?g/i.test(f.type||f.name||'')){try{const c=mk(Math.min(1,64/Math.max(iw,ih)));const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4)if(d[i]<250){alpha=true;break}}catch(e){}}
  const enc=(c,q)=>{let s='';try{s=c.toDataURL('image/webp',q)}catch(e){}if(!/^data:image\/webp/.test(s))s=alpha?c.toDataURL('image/png'):c.toDataURL('image/jpeg',q);return s};
  let u='',k=Math.min(1,1600/Math.max(iw,ih)),q=.86;for(let t=0;t<8;t++){const c=mk(k);u=enc(c,q);c.width=c.height=0;if(u.length<=850000)break;k*=.8;q=Math.max(.6,q-.05)}URL.revokeObjectURL(url);
  if(u.length>850000){toast('🖼️ '+(f.name||'La imagen')+' es muy pesada');return null}
  const iid=(MESA.uid||'x')+'_'+zImgId();try{await MESA.db.doc(zImgP('mapaimg/'+iid)).set({u,n:String(f.name||'imagen').replace(/\.[a-z0-9]+$/i,'').slice(0,80),iw,ih,at:Date.now(),by:MESA.uid||''})}catch(e){toast('🖼️ No se pudo subir '+(f.name||'la imagen'));return null}
  ZIM.cache.set(iid,Promise.resolve(u));try{zIdbPut('mimg|'+iid,u)}catch(e){}return{iid,a:iw/ih,n:String(f.name||'').replace(/\.[a-z0-9]+$/i,'')}}
function zImgPlace(r,at){if(!ZIM.ed||!ZIM.L||!r)return;const A=visAspect(),g=cmbGrid();let w=Math.min(.3,6/g.gw),h=w*A/r.a;if(h>.6){h=.6;w=h*r.a/A}
  const c=at||zImgCenter();const zs=ZIM.L.map(q=>+q.z||0);const o={id:'i'+zImgId(),im:r.iid,x:c.x,y:c.y,w,h,r:0,z:(zs.length?Math.max(...zs):0)+1,a:r.a,n:r.n};
  zImgPush();ZIM.L.push(o);ZIM.sel=o.id;zImgSave();zImgBar()}
async function zImgUpFiles(fs,at){if(!MESA.db)return toast('Entrá a la mesa para subir imágenes');let n=0;for(const f of fs.slice(0,12)){toast('🖼️ Subiendo '+(f.name||'imagen')+'…');const r=await zImgFile(f);if(!r)continue;const c=at||zImgCenter();zImgPlace(r,{x:zImCl(c.x+n*.03,0,1),y:zImCl(c.y+n*.03,0,1)});n++}
  if(n)toast('🖼️ Listo: arrastrala para acomodarla, las bolitas cambian el tamaño y la amarilla la gira')}
function zImgUp(){const inp=document.createElement('input');inp.type='file';inp.accept='image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp';inp.multiple=true;inp.onchange=()=>{const fs=[...(inp.files||[])];if(fs.length)zImgUpFiles(fs)};inp.click()}

/* ---------- barra de herramientas ---------- */
function zImgBar(){let b=$('zImgBar');if(!ZIM.ed){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='zImgBar';document.body.appendChild(b);b.addEventListener('click',zImgAct);b.addEventListener('change',zImgNum)}
  const p=ZIM.L.find(q=>q.id===ZIM.sel);const B=(a,t,ti,c)=>`<button type="button" data-zi="${a}"${ti?` title="${ti}"`:''}${c?` class="${c}"`:''}>${t}</button>`;
  b.innerHTML=`<div class="zibR"><b class="zibT">🖼️ Imágenes</b>${B('up','➕ Subir','PNG, JPG o WEBP')}${B('undo','↶','Deshacer',ZIM.undo.length?'':'off')}${B('ok','✔ Listo','Terminar','go')}</div>`+
   (p?`<div class="zibR">${B('l','↺','Girar 15° a la izquierda')}${B('r','↻','Girar 15° a la derecha')}${B('dup','⧉ Duplicar')}${B('fw','⬆ Adelante','Pasarla adelante de otras imágenes')}${B('bk','⬇ Atrás','Pasarla atrás de otras imágenes')}${B('keep','🔗 Proporción','Mantener la forma original',ZIM.keep?'on':'')}${B('lk',p.lk?'🔒 Bloqueada':'🔓 Bloquear','Que no se mueva sin querer',p.lk?'on':'')}${B('del','🗑️','Quitar del mapa')}</div>
     <div class="zibR"><label>Ancho <input type="number" data-zn="w" min=".1" step=".5"></label><label>Alto <input type="number" data-zn="h" min=".1" step=".5"></label><small>casillas</small></div>`
    :`<div class="zibR"><small>${ZIM.L.length?'Tocá una imagen para elegirla: arrastrala para moverla, las bolitas cambian el tamaño y la amarilla la gira.':'Subí imágenes de interiores, muebles o lo que quieras y acomodalas sobre el mapa.'}</small></div>`);
  zImgBarVals()}
function zImgBarVals(){const b=$('zImgBar');if(!b||!ZIM.L)return;const p=ZIM.L.find(q=>q.id===ZIM.sel);if(!p)return;const g=cmbGrid();const R=v=>Math.round(v*10)/10;
  b.querySelectorAll('[data-zn]').forEach(i=>{if(document.activeElement!==i)i.value=R(i.dataset.zn==='w'?p.w*g.gw:p.h*g.gh)})}
function zImgNum(ev){const i=ev.target.closest('[data-zn]');if(!i||!ZIM.L)return;const p=ZIM.L.find(q=>q.id===ZIM.sel);if(!p||p.lk)return;const v=+i.value;if(!(v>0))return;const g=cmbGrid();zImgPush();
  if(i.dataset.zn==='w'){const nw=v/g.gw;if(ZIM.keep)p.h=p.h*nw/p.w;p.w=nw}else{const nh=v/g.gh;if(ZIM.keep)p.w=p.w*nh/p.h;p.h=nh}p.w=zImCl(p.w,.004,3);p.h=zImCl(p.h,.004,3);zImgSave();zImgBarVals()}
function zImgAct(ev){const x=ev.target.closest('[data-zi]');if(!x||!ZIM.L)return;const a=x.dataset.zi;const p=ZIM.L.find(q=>q.id===ZIM.sel);
  if(a==='ok')return zImgEdit(false);if(a==='up')return zImgUp();
  if(a==='undo'){const s=ZIM.undo.pop();if(!s)return;ZIM.L=JSON.parse(s);if(!ZIM.L.some(q=>q.id===ZIM.sel))ZIM.sel='';zImgSave();return zImgBar()}
  if(a==='keep'){ZIM.keep=!ZIM.keep;if(ZIM.keep&&p&&p.a&&!p.lk){zImgPush();p.h=p.w*visAspect()/p.a;zImgSave()}return zImgBar()}
  if(!p)return;
  if(a==='lk'){zImgPush();p.lk=p.lk?0:1;zImgSave();return zImgBar()}
  if(a==='del'){zImgPush();ZIM.L=ZIM.L.filter(q=>q.id!==p.id);ZIM.sel='';zImgSave();return zImgBar()}
  if(a==='dup'){zImgPush();const zs=ZIM.L.map(q=>+q.z||0);const o=Object.assign({},p,{id:'i'+zImgId(),x:zImCl(p.x+.03,0,1),y:zImCl(p.y+.03,0,1),z:Math.max(...zs)+1,lk:0});ZIM.L.push(o);ZIM.sel=o.id;zImgSave();return zImgBar()}
  if(a==='fw'||a==='bk'){const ord=ZIM.L.slice().sort((u,v)=>(+u.z||0)-(+v.z||0));ord.forEach((q,i)=>q.z=i+1);const i=ord.indexOf(p),j=a==='fw'?i+1:i-1;if(j<0||j>=ord.length)return toast(a==='fw'?'Ya está adelante de todas':'Ya está atrás de todas');zImgPush();const t=ord[j].z;ord[j].z=p.z;p.z=t;zImgSave();return}
  if(p.lk)return toast('🔒 Está bloqueada: tocá 🔒 para soltarla');
  if(a==='l'||a==='r'){zImgPush();p.r=(((+p.r||0)+(a==='r'?15:-15))%360+360)%360;zImgSave()}}
document.addEventListener('keydown',ev=>{if(!ZIM.ed||!ZIM.L)return;const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;const p=ZIM.L.find(q=>q.id===ZIM.sel);
  if(ev.key==='Escape'){if(ZIM.sel){ZIM.sel='';zImgDraw();zImgBar()}else zImgEdit(false);ev.preventDefault();return}
  if(!p)return;if(ev.key==='Delete'||ev.key==='Backspace'){zImgAct({target:{closest:()=>({dataset:{zi:'del'}})}});ev.preventDefault();return}
  if((ev.ctrlKey||ev.metaKey)&&(ev.key==='d'||ev.key==='D')){zImgAct({target:{closest:()=>({dataset:{zi:'dup'}})}});ev.preventDefault();return}
  const mv={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key];if(mv&&!p.lk){const g=cmbGrid();const st=ev.shiftKey?1:.25;zImgPush();p.x=zImCl(p.x+mv[0]*st/g.gw,0,1);p.y=zImCl(p.y+mv[1]*st/g.gh,0,1);zImgSave();ev.preventDefault()}});

/* ---------- 3D: las mismas imágenes apoyadas en el piso (abajo de la niebla) ---------- */
function z3ImgTex(iid){let p=ZIM.tex.get(iid);if(!p){p=zImgData(iid).then(u=>u?new Promise(ok=>{const im=new Image();im.onload=()=>{try{const t=new THREE.CanvasTexture(im);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;ok(t)}catch(e){ok(null)}};im.onerror=()=>ok(null);im.src=u}):null);ZIM.tex.set(iid,p);p.then(t=>{if(!t)ZIM.tex.delete(iid)})}return p}
function z3Imgs(){if(!Z3.on||!Z3.T||!Z3.T.root)return;const T=THREE,Q=Z3.T;if(!Q.imG){Q.imG=new T.Group();Q.root.add(Q.imG);Z3.imk=''}
  const P=zImgsOf();const d=z3Dim();const k=JSON.stringify(P)+'|'+MAP.view+'|'+d.gw+'x'+d.gh;if(Z3.imk===k)return;Z3.imk=k;
  Q.imG.children.slice().forEach(g=>{Q.imG.remove(g);g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})});
  P.map((p,i)=>[p,i]).sort((a,b)=>((+a[0].z||0)-(+b[0].z||0))||a[1]-b[1]).forEach(([p],i)=>{const G=new T.Group();const w=z3W(p.x,p.y);G.position.set(w[0],.012+i*.0015,w[1]);G.rotation.y=-(+p.r||0)*Math.PI/180;
    const m=new T.Mesh(new T.PlaneGeometry(Math.max(.01,p.w*d.gw),Math.max(.01,p.h*d.gh)),new T.MeshLambertMaterial({transparent:true,alphaTest:.03,depthWrite:false}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.renderOrder=0;m.raycast=()=>{};m.visible=false;G.add(m);Q.imG.add(G);
    z3ImgTex(p.im).then(t=>{if(t&&m.material&&Q.imG===(Z3.T&&Z3.T.imG)){m.material.map=t;m.material.needsUpdate=true;m.visible=true}})})}
{const _s=z3Sync;z3Sync=function(){const r=_s.apply(this,arguments);try{z3Imgs()}catch(e){}return r}}
{const _o=z3Open;z3Open=async function(){try{zImgEdit(false)}catch(e){}return _o.apply(this,arguments)}}
{const _c=closeMap;closeMap=function(){try{zImgEdit(false)}catch(e){}return _c.apply(this,arguments)}}

/* ---------- dónde se abre: ✨ Más del mapa y la barra de paredes ---------- */
{const _xm=xMenu;xMenu=function(){_xm.apply(this,arguments);try{const m=document.querySelector('#xModal .xmenu');if(!m||m.querySelector('[data-xm="zimg"]')||!mapBoss()||!MAP.open)return;
  const b=document.createElement('button');b.type='button';b.dataset.xm='zimg';b.innerHTML='<span>🖼️</span><b>Imágenes del mapa</b><small>Interiores, muebles, trampas… subilas y acomodalas: mover, tamaño, girar, duplicar</small>';
  b.onclick=e=>{e.stopPropagation();xClose();setTimeout(()=>zImgEdit(true),80)};const pr=m.querySelector('[data-xm="props"]');if(pr)pr.after(b);else m.insertBefore(b,m.children[4]||null)}catch(e){}}}
try{const mb=$('mapMore');if(mb)mb.onclick=xMenu}catch(e){}
{const _vb=visBar;visBar=function(){const r=_vb.apply(this,arguments);try{const b=$('wallBar');if(b&&VIS.edit&&!b.querySelector('[data-zimgw]')){const x=document.createElement('button');x.type='button';x.dataset.zimgw='1';x.textContent='🖼️ Imágenes';x.title='Poner imágenes de interiores, muebles y más';
  x.onclick=()=>{try{visEdit(false)}catch(e){}setTimeout(()=>zImgEdit(true),60)};const ok=b.querySelector('[data-vok]');if(ok)ok.before(x);else b.appendChild(x)}}catch(e){}return r}}
GD_N.unshift(['🖼️','Imágenes del master en el mapa','El master, en ✨ → 🖼️ Imágenes del mapa (o con 🖼️ en la barra de paredes), sube imágenes PNG, JPG o WEBP (también arrastrándolas al mapa desde la PC) y las acomoda: arrastrar para mover, las bolitas azules cambian el ancho y el alto, la amarilla la gira; con 🔗 Proporción mantiene la forma. También: girar de a 15°, duplicar, pasar adelante o atrás, bloquear y quitar, y medidas en casillas. Se guardan con el mapa, los jugadores las ven en 2D y 3D, quedan abajo de la niebla y no tapan la vista ni el paso.']);

{const st=document.createElement('style');st.textContent=`
#zImgL{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
#zImgL .zImg{position:absolute;transform-origin:50% 50%}
#zImgL .zImg>img{display:block;width:100%;height:100%;pointer-events:none;user-select:none;-webkit-user-drag:none}
#mapStage.zImgEd #zImgL{z-index:8;overflow:visible}
#mapStage.zImgEd #zImgL .zImg{pointer-events:auto;touch-action:none;cursor:move;outline:1px dashed rgba(92,200,255,.75)}
#mapStage.zImgEd #zImgL .zImg.on{outline:2px solid #5cc8ff;box-shadow:0 0 0 3px rgba(0,0,0,.35)}
#mapStage.zImgEd #zImgL .zImg.lk{cursor:pointer;outline-style:dotted}
#mapStage.zImgEd #mapTokens{opacity:.55}
.zImgHs{position:absolute;inset:0;pointer-events:none}
.zImgHs b{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#5cc8ff;border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.7);pointer-events:auto;touch-action:none;box-sizing:border-box}
.zImgHs b[data-h=se]{left:100%;top:100%;cursor:nwse-resize}
.zImgHs b[data-h=e]{left:100%;top:50%;cursor:ew-resize;border-radius:6px;width:14px;margin-left:-7px}
.zImgHs b[data-h=s]{left:50%;top:100%;cursor:ns-resize;border-radius:6px;height:14px;margin-top:-7px}
.zImgHs b[data-h=rot]{left:50%;top:-30px;margin-top:-11px;cursor:grab;background:#ffd36b}
.zImgHs i{position:absolute;left:50%;top:-30px;height:30px;border-left:2px solid #ffd36b}
#zImgBar{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:99990;width:max-content;max-width:min(96vw,760px);box-sizing:border-box;background:var(--card);color:var(--ink);border:1px solid var(--acc);border-radius:14px;padding:7px 9px;box-shadow:0 8px 28px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:6px;font-size:.92em}
#zImgBar .zibR{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
#zImgBar .zibT{margin-right:4px}
#zImgBar button{padding:5px 10px;min-height:36px;border-radius:10px}
#zImgBar button.on{outline:2px solid #5cc8ff}
#zImgBar button.off{opacity:.45}
#zImgBar label{display:flex;align-items:center;gap:4px}
#zImgBar input{width:64px;min-height:32px}
#zImgBar small{opacity:.8}
body.zFut #zImgBar{background:linear-gradient(180deg,rgba(16,24,48,.97),rgba(8,12,28,.97));border-color:rgba(92,200,255,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
`;document.head.appendChild(st)}
