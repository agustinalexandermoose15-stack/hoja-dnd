/* ===== z31: al colocar o mover un área fija con el mouse, la plantilla sigue al mouse y se gira con la ruedita ===== */
/* Vale para todo lo que espera "tocá el mapa donde va" (muros, líneas, conos, cubos, esferas), en 2D y 3D.
   Ruedita: gira de a 15° (con Shift de a 5°). Clic: queda puesta ahí y con ese giro. En el celu (dedo) sigue como antes. */
const Z31={k:'',on:0,x:0,y:0,ang:0,t:0,hint:'',raf:0};
function z31Key(){return AU.plc?AU.plc.tk+'|'+AU.plc.i:''}
function z31Area(){try{return AU.plc?auAll().find(x=>x.tk===AU.plc.tk&&x.a.i===AU.plc.i)||null:null}catch(e){return null}}
function z31Live(){return !!(Z31.on&&AU.plc&&Z31.k===z31Key()&&MAP.open)}
function z31Sync(){const k=z31Key();if(k!==Z31.k){Z31.k=k;Z31.on=0;if(k){const f=z31Area();Z31.ang=f?z23Ang(f.a):0}}}
function z31Kick(){if(Z31.raf)return;Z31.raf=requestAnimationFrame(()=>{Z31.raf=0;try{xDraw()}catch(e){}try{if(Z3.on)Z3.xDirty=true}catch(e){}})}
function z31Snap(p){try{const F=zFt();const sx=2.5/F.kx,sy=2.5/F.ky;return{x:Math.min(1,Math.max(0,Math.round(p.x/sx)*sx)),y:Math.min(1,Math.max(0,Math.round(p.y/sy)*sy))}}catch(e){return p}}
function z31Where(e){try{const t=e.target;if(z22Is3D()){const cv=$('z3cv'),bx=Z3.T&&Z3.T.box;if((cv&&t===cv)||(bx&&bx.contains(t))){const g=z3PickGround(e);return g?{x:g.x,y:g.y}:null}return null}
  const st=$('mapStage');if(st&&st.contains(t))return stageXY(e)}catch(er){}return null}
/* la plantilla se dibuja donde está el mouse y con el giro elegido (solo en tu pantalla hasta que hagas clic) */
{const _aa=auA;auA=function(o){const r=_aa.apply(this,arguments);try{if(r&&o&&o.a&&z31Live()&&o.tk===AU.plc.tk&&o.a.i===AU.plc.i){r.x=Z31.x;r.y=Z31.y;r.m=MAP.view||'main';r.self=null;
      const c=Math.cos(Z31.ang),s=Math.sin(Z31.ang);r.dx=+c.toFixed(4);r.dy=+s.toFixed(4);r.rot=+Z31.ang.toFixed(4);r.z31=1}}catch(e){}return r}}
/* mientras la movés no avisa a nadie que entró en el área */
{const _ae=auEnter;auEnter=function(){if(z31Live())return Promise.resolve();return _ae.apply(this,arguments)}}
document.addEventListener('pointermove',e=>{try{if(!AU.plc||!MAP.open||e.pointerType==='touch')return;z31Sync();const p=z31Where(e);if(!p)return;const q=z31Snap(p);
  const first=!Z31.on;Z31.on=1;if(!first&&Math.abs(q.x-Z31.x)<1e-6&&Math.abs(q.y-Z31.y)<1e-6)return;Z31.x=q.x;Z31.y=q.y;Z31.t=Date.now();z31Kick();
  if(first&&Z31.hint!==Z31.k){Z31.hint=Z31.k;const f=z31Area();const rot=f&&z23Sh(f.a.sh);toast('🖱️ La plantilla sigue al mouse'+(rot?'. Ruedita: girar':'')+'. Clic: colocar')}}catch(er){}},true);
document.addEventListener('wheel',e=>{try{if(!z31Live()||e.ctrlKey)return;const f=z31Area();if(!f||!z23Sh(f.a.sh))return;if(!z31Where(e))return;
  e.preventDefault();e.stopImmediatePropagation();const st=Math.PI/(e.shiftKey?36:12);Z31.ang+=(e.deltaY>0?1:-1)*st;Z31.t=Date.now();z31Kick()}catch(er){}},{capture:true,passive:false});
/* al hacer clic queda donde se veía y con ese giro (sin pedir girarlo después) */
{const _u=auUpd;auUpd=function(tk,i,patch){try{if(patch&&patch.fol===0&&patch.x!=null&&patch.m!=null&&!('dx' in patch)&&Z31.on&&Z31.k===tk+'|'+i&&Date.now()-Z31.t<120000){
      patch=Object.assign({},patch,{x:+Z31.x.toFixed(4),y:+Z31.y.toFixed(4)});const f=auAll().find(x=>x.tk===tk&&x.a.i===i);
      if(f&&z23Sh(f.a.sh)){const c=Math.cos(Z31.ang),s=Math.sin(Z31.ang);let r=((Z31.ang%(2*Math.PI))+2*Math.PI)%(2*Math.PI);Object.assign(patch,{dx:+c.toFixed(4),dy:+s.toFixed(4),rot:+r.toFixed(4)})}
      Z31.on=0;Z31.k=''}}catch(e){}return _u.call(this,tk,i,patch)}}
try{GD_N.unshift(['🖱️','Plantilla que sigue al mouse','Al colocar o mover un muro, línea, cono, cubo o esfera en el mapa (2D o 3D), la plantilla sigue al mouse. Con la ruedita la girás de a 15° (con Shift, de a 5°) y con un clic queda puesta así. En el celu se coloca tocando, como siempre, y después se gira con ↻.'])}catch(e){}
