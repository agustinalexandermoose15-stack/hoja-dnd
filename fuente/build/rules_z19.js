/* rules_z19: poderes del druida y de las razas revisados contra su texto.
   - Las áreas que se lanzan a distancia (Rayo de luna, Invocar relámpagos, Esfera llameante, muros…) quedan donde las ponés; solo siguen al personaje las que salen de él (alcance Personal, como Espíritus guardianes).
   - En la mini hoja del mapa, cada área fija tiene 📍 Mover (y ↻ Girar si es línea o cono).
   - Muro de piedra tiene su área (línea de 100 pies). "Gastar espacio" en un hechizo de área que dura deja el área en el mapa en vez de preguntar sobre quién.
   - Forma salvaje: gasta un uso (2 por descanso corto), desde nivel 2; el Círculo de la Luna nada desde nivel 4 como los demás.
   - Razas: resistencias y ventajas que su texto dice y faltaban, visión en la oscuridad de Hijos del Injerto, Arma de aliento del dracónido como ataque, +1 PG por nivel del enano de las colinas. */

/* ---- áreas: datos que faltaban ---- */
Object.assign(AU_KNOWN,{'moonbeam':{sh:'esf',ft:5,sv:'con',half:1,dt:'radiante'},'wall-of-stone':{sh:'linea',ft:100,f:'',sv:''}});
/* fija o siguiendo: sigue solo si el alcance es Personal (sale de vos) o si la tabla lo dice */
function zAuFol(x){try{if(!x)return 1;if(x.custom){const r=String(x.r||'');return !r||/^(personal|self|uno mismo)/i.test(r)?1:0}const sr=SPI[x.i];if(!sr)return 1;const K=AU_KNOWN[sr.i]||{};if(K.fol!=null)return K.fol?1:0;return /^(personal|self)/i.test(String(sr.r||''))?1:0}catch(e){return 1}}
{const _ap=auPre;auPre=function(x){const P=_ap.apply(this,arguments);try{if(P&&x)P.fol=zAuFol(x)}catch(e){}return P}}
/* ¿al gastar el espacio conviene dejar el área en el mapa? (hechizos de área que duran, lanzados a distancia, de hasta 100 pies) */
function zAreaCast(x){try{if(!x||x.custom||typeof auCand!=='function'||!auCand(x))return false;const s=SPI[x.i];if(!s)return false;
  if(AU_KNOWN[s.i])return true;if(/^(personal|self|toque|touch)/i.test(String(s.r||'')))return false;const a=xAreaFromSpell(s);return !!a&&a.ft<=100}catch(e){return false}}
function zAreaPlace(me,idx,L){const x=(me.spells||[])[idx];if(!x)return false;const tk='c:'+MESA.uid+':'+me.id;const tok=tokList().find(t=>xTk(t)===tk);if(!tok)return false;
  if(auAll().find(q=>q.tk===tk&&q.a.sp===x.i))return true;const pers=typeof auPersist==='function'&&auPersist(x);
  const P=auPre(x,L,me);const dc=auW(me,()=>8+pb()+castMod());
  const a={i:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),sp:x.i,n:P.n,sh:P.sh,ft:P.ft,fol:P.fol?1:0,f:P.f,heal:P.heal?1:0,dt:P.dt,sv:P.sv,dc,half:P.half?1:0,co:P.co?1:0,dx:1,dy:0,at:Date.now()};
  if(L)a.lv=L;if(!a.fol){a.fx=1;a.x=tok.p.x;a.y=tok.p.y;a.m=MAP.view||'main'}
  auAdd(tk,a);xMsg('🌀 '+(me.name||'')+' lanza '+a.n+' ('+a.ft+' pies)');
  if(!a.fol){AU.plc={tk,i:a.i};toast('👆 Tocá el mapa donde va '+a.n+((a.sh==='linea'||a.sh==='cono')?'. Después lo girás con ↻ en la mini hoja':'')+(pers?'. Para dañar a los de adentro, tocá Tirar daño':''))}
  else toast('🌀 '+a.n+' activa alrededor de '+(me.name||'tu personaje'));return true}

/* ---- mini hoja: 📍 Mover y ↻ Girar en las áreas fijas ---- */
{const _am=auMini;auMini=function(key,id){const r=_am.apply(this,arguments);try{const box=$('mapMini');const d=box&&box.querySelector('.auMini');if(!d)return r;const tk='c:'+key+':'+id;
  const act=auAll().filter(o=>o.tk===tk);const ch=d.querySelector('.msChips');if(!ch)return r;
  act.forEach((o,j)=>{const off=ch.querySelector('[data-aum="off:'+j+'"]');if(!off||o.a.fol)return;let h=`<button data-aum19="mv:${j}" title="Mover ${esc(o.a.n)}">📍 Mover</button>`;
    if(o.a.sh==='linea'||o.a.sh==='cono')h+=`<button data-aum19="rot:${j}" title="Girar ${esc(o.a.n)}">↻ Girar</button>`;off.insertAdjacentHTML('beforebegin',h)});
  ch.querySelectorAll('[data-aum19]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const[k,j]=b.dataset.aum19.split(':');const o=act[+j];if(!o)return;if(k==='mv')auMove(o);else{auRot(o);setTimeout(()=>{try{openMini(key,id)}catch(e){}},300)}})}catch(e){}return r}}

/* ---- 🐺 Forma salvaje ---- */
{const _wc=zWildCap;zWildCap=function(c){const o=_wc.apply(this,arguments);try{if(o&&o.moon)o.swim=o.L>=4}catch(e){}return o}}
{const _ws=zWildShape;zWildShape=function(m,me,p){try{const d=zDruLvl(me);if(d.L&&d.L<2)return toast('La Forma salvaje llega en nivel 2 de druida');
    if(d.L>=2&&d.L<20&&me&&!VIEW){me.res=me.res||[];let rs=me.res.find(x=>/forma salvaje/i.test(x.name||''));if(!rs){rs={name:'Forma salvaje',max:2,used:0,short:true};me.res.push(rs)}
      if((+rs.used||0)>=(+rs.max||0))return toast('No te quedan usos de Forma salvaje: vuelven con un descanso corto');rs.used=(+rs.used||0)+1;try{if(S===me)buildRes()}catch(e){}try{save()}catch(e){}}}catch(e){}
  return _ws.apply(this,arguments)}}

/* ---- 🧬 razas: lo que su texto dice y faltaba ---- */
{const _dc=rxDefC;rxDefC=function(c){const o=_dc.apply(this,arguments);try{if(!c||!zRpOn(c))return o;const r=zRpTxt(c);
  if(/elfo de marea|hijo de la altura/.test(r))o.r.add('frío');if(/elfo ceniciento/.test(r))o.r.add('necrótico');if(/mediano de raiz dura|pequenos de engranaje/.test(r))o.r.add('veneno');
  if(/corazon de cantera/.test(r))o.r.add('ácido');if(/limo pensante/.test(r)){o.r.add('ácido');o.r.add('veneno')}if(/errante del vacio|mente quieta|doble alma/.test(r))o.r.add('psíquico')}catch(e){}return o}}
{const _rp=zRpOf;zRpOf=function(c){const o=_rp.apply(this,arguments);try{const r=zRpTxt(c);if(/mediano de raiz dura|limo pensante|pequenos de engranaje|sangre de aspid/.test(r))o.poison=1;
  if(/pequenos de engranaje/.test(r))o.para=1;if(/doble alma/.test(r))o.charm=1}catch(e){}return o}}
{const _dv=xDarkv;xDarkv=function(c){const v=_dv.apply(this,arguments);try{if(!v&&/hijos del injerto/i.test(String(c&&c.race||'')))return 60}catch(e){}return v}}
/* enano de las colinas: +1 PG por nivel en los PG sugeridos */
{const _av=avgHp;avgHp=function(){const a=_av.apply(this,arguments);try{if(a!=null&&S&&/enano de las colinas|hill dwarf/i.test(String(S.race||'')+' '+String(S.sub||'')))return a+lvl()}catch(e){}return a}}
/* dracónido: Arma de aliento como ataque (sin tirada de ataque: Daño apunta el área y cada uno tira su salvación) */
const ZBR=[[/negro|black/,'ácido','l','dex'],[/azul|blue/,'relámpago','l','dex'],[/laton|brass/,'fuego','l','dex'],[/bronce|bronze/,'relámpago','l','dex'],[/cobre|copper/,'ácido','l','dex'],
  [/oro|dorado|gold/,'fuego','c','dex'],[/verde|green/,'veneno','c','con'],[/rojo|red(\s|$)/,'fuego','c','dex'],[/plata|silver/,'frío','c','con'],[/blanco|white/,'frío','c','con']];
function zBreathRow(c){const r=zRpTxt(c);if(!/draconid|dragonborn/.test(r))return null;const z=ZBR.find(x=>x[0].test(r.replace(/dracon\w*|dragonborn/g,'')));const L=+lvl()||1;
  const dmg=L>=16?'5d6':L>=11?'4d6':L>=6?'3d6':'2d6';const dt=z?z[1]:'fuego',sh=z?z[2]:'c',ab=z?z[3]:'dex';
  return{name:'Arma de aliento ('+(sh==='l'?'línea de 30 pies, 5 pies de ancho':'cono de 15 pies')+')',stat:'con',magic:0,dmg,dt,sv:ab,svAb:ab,svHalf:1,extra:'',
    extraTxt:'Daño '+dt+'. Sin tirada de ataque: tocá Daño, apuntá y cada uno tira su salvación. 1 vez por descanso corto.'+(z?'':' Si tu dragón no es rojo, cambiá el tipo de daño y la forma.'),auto:1,br:1}}
{const _ka=kAutoAtk;kAutoAtk=function(){let ch=_ka.apply(this,arguments);try{if(VIEW||!S)return ch;S.attacks=S.attacks||[];S.atkNo=S.atkNo||[];const row=zBreathRow(S);const i=S.attacks.findIndex(a=>a&&a.br);
    if(!row){return ch}if(i<0){if(!S.atkNo.includes(kNorm(row.name))&&!S.attacks.some(a=>/arma de aliento/i.test(a&&a.name||''))){S.attacks.push(row);ch=true}}
    else if(S.attacks[i].dmg!==row.dmg&&/^\d+d6$/.test(String(S.attacks[i].dmg||''))){S.attacks[i].dmg=row.dmg;ch=true}}catch(e){}return ch}}
/* "Gastar espacio" en un hechizo de área que dura (Muro de piedra, Enmarañar, Niebla…): el área queda en el mapa donde tocás.
   La hoja gasta el espacio antes que los demás avisos del clic, así que se mira la marca del gasto (SPW) en vez de comparar espacios. */
document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('[data-spcast]');if(!b||VIEW||!S||!MESA.db||!MAP.open||b.closest('#mapMini'))return;
  const idx=+b.dataset.spcast,x=(S.spells||[])[idx];if(!x||!zAreaCast(x))return;const me=S,k=(me.id||'')+':'+idx,t0=Date.now();
  setTimeout(()=>{try{const w=SPW[k];if(!w||w.t<t0-50||!posOf(MESA.uid,me.id))return;zAreaPlace(me,idx,+w.L||+x.l||0)}catch(er){console.warn(er)}},150)}catch(er){console.warn(er)}},true);
