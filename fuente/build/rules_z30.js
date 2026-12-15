/* ===== z30: muros y áreas lanzados desde la mini hoja de otro personaje (el master con el druida de un jugador) ===== */
/* Antes solo el dueño ponía el muro directo; el master veía "¿Sobre quién?" y un círculo pegado al mouse. Ahora es igual para los dos. */
function z30Place(e,idx,L){const c=e.char;const x=(c.spells||[])[idx];if(!x)return false;const tk='c:'+e.key+':'+c.id;const tok=tokList().find(t=>xTk(t)===tk);if(!tok)return false;
  if(auAll().find(q=>q.tk===tk&&q.a.sp===x.i))return true;const pers=typeof auPersist==='function'&&auPersist(x);
  const P=auPre(x,L,c);let dc=0;try{dc=auW(c,()=>8+pb()+castMod())}catch(er){}
  const a={i:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),sp:x.i,n:P.n,sh:P.sh,ft:P.ft,fol:P.fol?1:0,f:P.f,heal:P.heal?1:0,dt:P.dt,sv:P.sv,dc,half:P.half?1:0,co:P.co?1:0,dx:1,dy:0,at:Date.now()};
  if(L)a.lv=L;if(!a.fol){a.fx=1;a.x=tok.p.x;a.y=tok.p.y;a.m=MAP.view||'main'}
  auAdd(tk,a);xMsg('🌀 '+(c.name||'')+' lanza '+a.n+' ('+a.ft+' pies)');
  if(!a.fol){AU.plc={tk,i:a.i};toast('👆 Tocá el mapa donde va '+a.n+((a.sh==='linea'||a.sh==='cono')?'. Después lo girás con ↻ en la mini hoja':'')+(pers?'. Para dañar a los de adentro, tocá Tirar daño':''))}
  else toast('🌀 '+a.n+' activa alrededor de '+(c.name||'su personaje'));return true}
{const _c=zCastNoDice;zCastNoDice=async function(e,i){let mine=true;
  try{mine=!e||e.key===MESA.uid;
    if(e&&!mine&&zCtl(e)&&!VIEW&&MAP.open){const c=e.char,x=(c.spells||[])[i],s=x&&spData(x);
      if(s&&zAreaCast(x)&&posOf(e.key,c.id)){const L=await msPickLvl(e,i);if(L==null)return;try{closeMini()}catch(er){}
        const tk='c:'+e.key+':'+c.id;const ex=auAll().find(q=>q.tk===tk&&q.a.sp===x.i);z30Place(e,i,L);if(ex&&!AU.plc)try{auMove(ex)}catch(er){}return}
      if(s&&z24NoTgt(x.custom?s:(SPI[x.i]||s)))Z24.skip=1}}catch(er){}
  try{return await _c.apply(this,arguments)}finally{Z24.skip=0;z30PtSoon()}}}
/* el muro del master también se puede girar enseguida después de ponerlo (como el del dueño) */
{const _u=auUpd;auUpd=function(tk,i,patch){const plc=!!(patch&&patch.fol===0&&patch.x!=null&&patch.m!=null&&!('fx' in patch)&&!('dx' in patch));const r=_u.apply(this,arguments);
  if(plc&&!AU.plc){try{const f=auAll().find(x=>x.tk===tk&&x.a.i===i);if(f&&!f.mine&&mapBoss()&&typeof z23Sh==='function'&&z23Sh(f.a.sh))setTimeout(()=>{try{if(!AU.plc&&!AU.rot)auAim(z23Find({tk,i})||f)}catch(e){}},250)}catch(e){}}return r}}
/* la marca 📍 del piso: se borra al cancelar y cuando el hechizo no tira dados */
function z30PtClear(){try{if(typeof ZPT==='undefined')return;const had=!!ZPT.p||!!(XS.areas&&XS.areas._pt)||!!(Z3.T&&Z3.T.ptM);ZPT.p=null;if(had)zPtMark()}catch(e){}}
function z30PtSoon(){try{if(typeof ZPT==='undefined'||!ZPT.p)return;const me=ZPT.p;setTimeout(()=>{try{if(ZPT.p===me)z30PtClear()}catch(e){}},1500)}catch(e){}}
{const _pk=zPickOnMap;zPickOnMap=function(){const pr=_pk.apply(this,arguments);try{if(pr&&pr.then)pr.then(g=>{if(g===null||g===false)setTimeout(()=>{try{if(!$('zPkBar'))z30PtClear()}catch(e){}},30)})}catch(e){}return pr}}
