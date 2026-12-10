/* ======= ⚔️ Combate: iniciativa, turnos, movimiento por casillas (5 pies), reacción y acciones preparadas ======= */
const CMB={note:null,drawK:'',R:null,trig:{}};
function cmbT(){const t=MAP.metas&&MAP.metas._turn;return t&&+t.on&&Array.isArray(t.order)&&t.order.length?t:null}
function cmbHere(){const t=cmbT();return t&&t.map===(MAP.view||'main')?t:null}
function cmbCurI(t){return Math.max(0,Math.min(t.order.length-1,+t.cur||0))}
function cmbCurE(t){t=t||cmbT();return t?t.order[cmbCurI(t)]:null}
function cmbTN(t){t=t||cmbT();return t?(+t.round||1)*1000+cmbCurI(t):0}
const cmbSplit=tk=>{const a=String(tk||'').split(':');return{t:a[0],key:a[1]||'',id:a.slice(2).join(':')}};
function cmbP(tk){const a=cmbSplit(tk);if(a.t==='c')return posOf(a.key,a.id);if(a.t==='f')return MAP.fichas[a.id]||null;return null}
function cmbMine(tk){const a=cmbSplit(tk);return a.t==='c'&&a.key===MESA.uid}
function cmbName(tk){const t=cmbT();const o=t&&t.order.find(x=>x.tk===tk);if(o)return o.n;const a=cmbSplit(tk);if(a.t==='f')return(MAP.fichas[a.id]||{}).name||'Ficha';const e=mapChars().find(x=>x.key===a.key&&x.char.id===a.id);return e?e.char.name||'Personaje':'Alguien'}
function cmbPatch(tk,o){const a=cmbSplit(tk);const p=cmbP(tk);if(!p)return;if(a.t==='c')return setPos(a.key,a.id,Object.assign({},p,o));return setFicha(a.id,o)}
/* estado del turno actual del token (lo que ya se movió, si corrió, si se destrabó, si terminó) */
function cmbCb(tk){const t=cmbT();const p=cmbP(tk);const cb=p&&p.cb;if(t&&cb&&cb.c===t.cid&&cb.tn===cmbTN(t))return Object.assign({},cb);return{c:t?t.cid:0,tn:cmbTN(t),used:0,dash:0,dis:0,end:0}}
function cmbSpeed(tk){const a=cmbSplit(tk);if(a.t==='c'){const e=mapChars().find(x=>x.key===a.key&&x.char.id===a.id);return e?Math.max(0,+e.char.speed||30):30}
  const f=MAP.fichas[a.id]||{};const m=f.mon&&monById(f.mon);const n=m&&String(m.sp||'').match(/\d+/);return n?+n[0]:30}
const cmbWalk=tk=>Math.max(0,Math.floor(cmbSpeed(tk)/5));
/* ---- cuadrícula y alcance (cada casilla = 5 pies, diagonales cuentan 5, las paredes cortan) ---- */
function cmbGrid(){const m=visMeta(),A=visAspect();const gw=Math.max(1,Math.round(+(m.grid&&m.grid.w)||30));const gh=Math.max(1,Math.round(+(m.grid&&m.grid.h)||gw/A));return{gw,gh,A}}
function cmbCell(g,x,y){return[Math.min(g.gw-1,Math.max(0,Math.floor(x*g.gw))),Math.min(g.gh-1,Math.max(0,Math.floor(y*g.gh)))]}
function cmbSegX(a,b,c,d,s){const r1=c-a,r2=d-b,s1=s[2]-s[0],s2=s[3]-s[1];const den=r1*s2-r2*s1;if(Math.abs(den)<1e-12)return false;
  const t=((s[0]-a)*s2-(s[1]-b)*s1)/den,u=((s[0]-a)*r2-(s[1]-b)*r1)/den;return t>1e-6&&t<1-1e-6&&u>=-1e-6&&u<=1+1e-6}
function cmbReach(x,y,steps){const g=cmbGrid(),A=g.A;const segs=visWalls().filter(mvBlocks).map(w=>{const s=[w[0]*A,w[1],w[2]*A,w[3]];s.push(Math.min(s[0],s[2]),Math.max(s[0],s[2]),Math.min(s[1],s[3]),Math.max(s[1],s[3]));return s});
  const[sx,sy]=cmbCell(g,x,y);const D=new Map();D.set(sx+','+sy,0);let q=[[sx,sy]];const px=i=>(i+.5)/g.gw*A,py=j=>(j+.5)/g.gh;
  const blk=(i,j,k,l)=>{const a=px(i),b=py(j),c=px(k),d=py(l);const x0=Math.min(a,c),x1=Math.max(a,c),y0=Math.min(b,d),y1=Math.max(b,d);
    for(const s of segs){if(s[5]<x0-1e-9||s[4]>x1+1e-9||s[7]<y0-1e-9||s[6]>y1+1e-9)continue;if(cmbSegX(a,b,c,d,s))return true}return false};
  /* terreno difícil: entrar a esa casilla cuesta el doble */
  const dtc=new Set(Array.isArray(visMeta().dtc)?visMeta().dtc:[]);const B=[q];
  for(let st=0;st<=steps;st++){const cur=B[st];if(!cur)continue;for(const[i,j]of cur){if(D.get(i+','+j)!==st)continue;for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){if(!di&&!dj)continue;const k=i+di,l=j+dj;
    if(k<0||l<0||k>=g.gw||l>=g.gh)continue;const kk=k+','+l;const nc=st+(dtc.has(kk)?2:1);if(nc>steps||(D.has(kk)&&D.get(kk)<=nc)||blk(i,j,k,l))continue;D.set(kk,nc);(B[nc]=B[nc]||[]).push([k,l])}}}
  return{g,sx,sy,D}}
/* movimiento extra de una reacción/acción preparada (fuera de tu turno) */
function cmbRm(tk){const t=cmbT();const p=cmbP(tk);const rm=p&&p.rm;return t&&rm&&rm.c===t.cid&&rm.tn===cmbTN(t)?Object.assign({},rm):null}
/* ¿cómo se puede mover este token ahora? free | limit (su turno) | react (acción preparada) | no:… */
function cmbMoveMode(t){const T=cmbHere();if(!T)return'free';const tk=tkey(t);const cur=cmbCurE(T);
  if(cur&&cur.tk===tk){const cb=cmbCb(tk);if(cb.end&&!mapBoss())return'no:end';return'limit'}
  if(cmbRm(tk))return'react';
  if(mapBoss())return'free';return'no:turn'}
function cmbBudget(tk,mode){const walk=cmbWalk(tk);if(mode==='react'){const rm=cmbRm(tk)||{used:0};return{walk,rem:Math.max(0,walk-(+rm.used||0)),pot:Math.max(0,walk-(+rm.used||0)),bud:walk}}
  const cb=cmbCb(tk);const used=+cb.used||0;const bud=walk*(cb.dash?2:1);const rem=Math.max(0,bud-used);return{walk,rem,pot:Math.max(rem,walk*2-used),bud,cb}}
function cmbNoMove(mode,t){if(mode==='no:end')return toast('✅ Ya terminaste tu turno');const cur=cmbCurE();toast('⏳ Ahora es el turno de '+(cur?cur.n:'otro')+'. Esperá el tuyo')}
function cmbDrop(t,p,mode){const tk=tkey(t);const B=cmbBudget(tk,mode);const R=cmbReach(t.p.x,t.p.y,B.pot);const[i,j]=cmbCell(R.g,p.x,p.y);const st=R.D.get(i+','+j);
  const pos={x:(i+.5)/R.g.gw,y:(j+.5)/R.g.gh};
  if(st===undefined){toast('🦶 No llegás hasta ahí');return null}
  if(st>0&&tokList().some(o=>tkey(o)!==tk&&!(o.t==='f'&&(+o.f.hpMax>0&&+o.f.hp<=0||o.f.hd||o.f.li||o.f.hs))&&cmbCell(R.g,o.p.x,o.p.y).join()===i+','+j)){toast('🚫 Ahí ya hay alguien');return null}
  if(st>B.rem){toast(mode==='limit'&&!B.cb.dash&&st<=B.pot?'🦶 Te faltan '+(st-B.rem)*5+' pies: tocá 🏃 Correr':'🦶 No te alcanza el movimiento ('+B.rem*5+' pies)');return null}
  const left=(B.rem-st)*5;
  if(mode==='react'){const rm=cmbRm(tk);rm.used=(+rm.used||0)+st;pos.rm=rm}else{const cb=B.cb;cb.used=(+cb.used||0)+st;pos.cb=cb}
  if(st>0){toast('🦶 '+st*5+' pies · te quedan '+left);try{postRoll({k:'msg',m:'🦶 '+cmbName(tk)+' se mueve '+st*5+' pies',ev:'mv',tk,tn:cmbTN()})}catch(e){}}
  return pos}
function cmbDragTip(el,t,mode,p){if(!(mode==='limit'||mode==='react')){delete el.dataset.ft;return}const R=CMB.R;if(!R)return;const[i,j]=cmbCell(R.g,p.x,p.y);const st=R.D.get(i+','+j);
  const B=cmbBudget(tkey(t),mode);el.dataset.ft=st===undefined?'✖':(st*5)+' pies'+(st>B.rem?' 🏃':'')}
/* capa semitransparente con las casillas alcanzables */
function cmbDraw(){const cv=$('mapMove');if(!cv)return;const t=MAP.open&&curSelTok();let mode='';
  if(t&&cmbHere()){mode=cmbMoveMode(t);if(!(mode==='limit'||mode==='react')||!t.mv)mode=''}
  if(!mode){cv.hidden=true;CMB.drawK='';CMB.R=null;return}
  const tk=tkey(t);const B=cmbBudget(tk,mode);const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;if(!W||!H)return;
  const g=cmbGrid();const k=[tk,t.p.x,t.p.y,B.rem,B.pot,W,H,g.gw,g.gh,JSON.stringify(visWalls()),JSON.stringify(visMeta().dtc||0)].join('|');if(CMB.drawK===k&&!cv.hidden)return;CMB.drawK=k;
  const R=CMB.R=cmbReach(t.p.x,t.p.y,B.pot);const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.hidden=false;
  const cx=cv.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);const cw=W/R.g.gw,ch=H/R.g.gh;
  const inR=(i,j,lim)=>{const v=R.D.get(i+','+j);return v!==undefined&&v<=lim};
  R.D.forEach((s,key)=>{const[i,j]=key.split(',').map(Number);const ok=s<=B.rem;cx.fillStyle=ok?'rgba(70,215,125,.13)':'rgba(255,184,60,.07)';cx.fillRect(i*cw+.5,j*ch+.5,cw-1,ch-1);
    cx.strokeStyle=ok?'rgba(190,255,215,.16)':'rgba(255,215,130,.09)';cx.lineWidth=1;cx.strokeRect(i*cw+.5,j*ch+.5,cw-1,ch-1);
    if(MAP.cnum&&s>0&&cw>=16&&ch>=12){cx.font='700 '+Math.max(8,Math.min(13,Math.floor(Math.min(cw,ch)*.42)))+'px system-ui';cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.55)';const tx=String(s*5);cx.strokeText(tx,i*cw+cw/2,j*ch+ch/2);cx.fillStyle=ok?'#eafff0':'#fff1d6';cx.fillText(tx,i*cw+cw/2,j*ch+ch/2)}});
  /* borde del alcance caminando (verde) y corriendo (naranja) */
  [[B.rem,'rgba(120,255,170,.8)'],[B.pot,'rgba(255,190,80,.55)']].forEach(([lim,col],z)=>{if(z&&B.pot<=B.rem)return;cx.strokeStyle=col;cx.lineWidth=2.5;cx.beginPath();
    R.D.forEach((s,key)=>{if(s>lim)return;const[i,j]=key.split(',').map(Number);const x0=i*cw,y0=j*ch;
      if(!inR(i-1,j,lim)){cx.moveTo(x0,y0);cx.lineTo(x0,y0+ch)}if(!inR(i+1,j,lim)){cx.moveTo(x0+cw,y0);cx.lineTo(x0+cw,y0+ch)}
      if(!inR(i,j-1,lim)){cx.moveTo(x0,y0);cx.lineTo(x0+cw,y0)}if(!inR(i,j+1,lim)){cx.moveTo(x0,y0+ch);cx.lineTo(x0+cw,y0+ch)}});cx.stroke()});
  cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=2;cx.setLineDash([4,3]);cx.strokeRect(R.sx*cw+1.5,R.sy*ch+1.5,cw-3,ch-3);cx.setLineDash([])}
/* ---- turnos ---- */
function cmbPrimary(){const m=masterId();return m?m===MESA.uid:!!MESA.owner}
async function cmbSetTurn(T){MAP.metas._turn=T;cmbOnMeta();try{renderMap()}catch(e){}if(!MESA.db)return;try{await MESA.db.doc('mapameta/_turn').set(T)}catch(e){toast('No se pudo guardar el turno: ¿sos el master?')}}
async function cmbInit(){if(!mapBoss()||!MESA.db)return;const list=tokList().filter(t=>!(t.t==='f'&&(t.f.lk||t.f.hd||t.f.li||t.f.hs)));if(!list.length)return toast('Primero poné personajes o monstruos en el mapa');
  if(cmbT()&&!(await cmbAsk('🎲 Nueva iniciativa','Ya hay un combate andando. ¿Lo terminás y tirás iniciativa de nuevo?','🎲 Tirar de nuevo')))return;
  const order=list.map(t=>{let dm=0;if(t.t==='c'){try{dm=withChar(t.c,()=>mod('dex'))}catch(e){}}else{const m=t.f.mon&&monById(t.f.mon);if(m)dm=Math.floor(((+m.ab[1]||10)-10)/2)}
    const d=r(20);return{tk:tkey(t),n:String(t.t==='f'?(t.f.name||'Ficha'):(t.c.name||'Personaje')).slice(0,40),i:d+dm,dm,f:t.t==='f'?1:0,h:t.t==='f'&&VIS.hid.has(t.id)?1:0}});
  order.sort((a,b)=>b.i-a.i||b.dm-a.dm||Math.random()-.5);
  const T={on:1,cid:Date.now(),map:MAP.view||'main',order:order.map(o=>({tk:o.tk,n:o.n,i:o.i,f:o.f})),cur:0,round:1,at:Date.now()};
  await cmbSetTurn(T);
  postRoll({k:'msg',m:('🎲 Iniciativa: '+order.map(o=>o.i+' '+(o.h?'❓':o.n)).join(' · ')).slice(0,600)+' — 🔔 Empieza '+(order[0].h?'❓':order[0].n)})}
async function cmbAdvance(fromTn){const t=cmbT();if(!t||!mapBoss())return;if(fromTn!=null&&cmbTN(t)!==fromTn)return;
  let cur=cmbCurI(t)+1,round=+t.round||1;if(cur>=t.order.length){cur=0;round++}
  const T=Object.assign({},t,{cur,round,at:Date.now()});await cmbSetTurn(T);const e=T.order[cur];
  postRoll({k:'msg',m:(cur===0?'🔄 Ronda '+round+' · ':'')+'🔔 Turno de '+(e.f&&VIS.hid.has(cmbSplit(e.tk).id)?'❓':e.n)})}
function cmbEnd(tk){const t=cmbT();if(!t)return;const e=cmbCurE(t);if(!e||e.tk!==tk)return;if(!mapBoss()&&!cmbMine(tk))return;
  const cb=cmbCb(tk);cb.end=1;if(cmbP(tk))cmbPatch(tk,{cb});
  if(mapBoss())return cmbAdvance(cmbTN(t));postRoll({k:'msg',m:'⏭️ '+e.n+' terminó su turno',ev:'end',tk,tn:cmbTN(t)});toast('✅ Turno terminado')}
async function cmbStop(){if(!mapBoss())return;if(!(await cmbAsk('⏹️ Terminar combate','Se borra el orden de iniciativa y todos se pueden mover libremente otra vez.','⏹️ Terminar')))return;
  await cmbSetTurn({on:0,at:Date.now()});postRoll({k:'msg',m:'⏹️ Terminó el combate'})}
/* avisos de otros clientes (fin de turno, movimientos, ataques) */
function cmbOnMsg(d){if(d.ev==='lk'){lkOnMsg(d);return}const t=cmbT();if(!t)return;
  if(d.ev==='end'&&mapBoss()&&cmbTN(t)===+d.tn){const e=cmbCurE(t);if(e&&e.tk===d.tk){if(cmbPrimary())cmbAdvance(+d.tn);else setTimeout(()=>cmbAdvance(+d.tn),4000)}}
  if(d.ev==='mv'&&d.tk)cmbTrigger('move',d.tk)}

function cmbOnRoll(d){if(!cmbT()||d.k!=='atk')return;const t=cmbT();const o=t.order.find(x=>x.n===d.c)||null;if(o)cmbTrigger('atk',o.tk)}
function cmbOnMeta(){const T=cmbT();const k=T?T.cid+':'+cmbTN(T):'';const prev=CMB.note;if(k===prev)return;CMB.note=k;
  if(!T){if(prev)toast('⚔️ Terminó el combate');cmbRender();return}
  const e=cmbCurE(T);if(cmbMine(e.tk)&&prev!==null){toast('🔔 ¡Es tu turno, '+e.n+'!');try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(x){}
    if(MAP.open&&T.map===(MAP.view||'main')){const tt=tokList().find(x=>tkey(x)===e.tk);if(tt)selectTok(tt)}}
  if(prev!==null)cmbTrigger('turn',e.tk);cmbRender()}
/* ---- reacción: fuera de tu turno solo una, hasta que vuelva a empezar tu turno ---- */
function cmbLastTurn(T,tk){const i=T.order.findIndex(o=>o.tk===tk);if(i<0)return -1;const r0=+T.round||1,c=cmbCurI(T);return(c>=i?r0:r0-1)*1000+i}
function cmbReactUsed(tk){const T=cmbT();const p=cmbP(tk);const rr=p&&p.rr;if(!T||!rr||rr.c!==T.cid)return false;return +rr.tn>cmbLastTurn(T,tk)}
function cmbUseReact(tk,why){const T=cmbT();if(!T)return;const rr={c:T.cid,tn:cmbTN(T),at:Date.now()};cmbPatch(tk,{rr});try{postRoll({k:'msg',m:'⚡ '+cmbName(tk)+' usa su reacción'+(why?': '+why:'')})}catch(e){}}
async function cmbGate(tk){const T=cmbT();if(!T||!tk||!MESA.db||mapBoss())return true;if(!T.order.some(o=>o.tk===tk))return true;
  const cur=cmbCurE(T);if(cur&&cur.tk===tk&&!cmbCb(tk).end)return true;
  const p=cmbP(tk);const rr=p&&p.rr;if(rr&&rr.c===T.cid&&rr.tn===cmbTN(T)&&Date.now()-(+rr.at||0)<120e3)return true;
  if(cmbReactUsed(tk)){toast('⚡ Ya usaste tu reacción: esperá a tu turno');return false}
  const ok=await cmbAsk('⚡ No es tu turno','Ahora le toca a <b>'+esc(cur?cur.n:'otro')+'</b>. Fuera de tu turno solo podés usar tu <b>reacción</b>: por ejemplo, un ataque de oportunidad cuando un enemigo se aleja de vos. ¿La usás?','⚡ Usar reacción');
  if(!ok)return false;cmbUseReact(tk,'ataque de oportunidad');return true}
/* ---- acciones preparadas ---- */
const CMB_TRG={turn:'al empezar el turno de',atk:'cuando ataque',move:'cuando se mueva',txt:'cuando'};
const CMB_ACT={atk:'⚔️ atacar',move:'🦶 moverse',go:'🏃 ir hacia',spell:'✨ lanzar un conjuro',txt:'✍️'};
function cmbRd(tk){const T=cmbT();const p=cmbP(tk);const rd=p&&p.rd;if(!T||!rd||rd.c!==T.cid)return null;return +rd.tn===cmbLastTurn(T,tk)?rd:null}
function cmbRdTxt(rd){if(!rd)return'';const who=rd.who?cmbName(rd.who):'';const trg=rd.trg==='txt'?'cuando '+(rd.tt||'pase algo'):rd.trg==='turn'?'al empezar el turno de '+who:'cuando '+who+(rd.trg==='atk'?' ataque':' se mueva');
  const act=rd.act==='txt'?(rd.at||'hacer algo'):(CMB_ACT[rd.act]||'')+(rd.act==='go'?' '+who:'');return act+' '+trg}
async function cmbReady(tk){const T=cmbT();if(!T)return;const e=cmbCurE(T);if(!e||e.tk!==tk)return;
  const others=T.order.filter(o=>o.tk!==tk);const nm=o=>o.f&&!mapBoss()&&VIS.hid.has(cmbSplit(o.tk).id)?'❓':o.n;
  const v=await cmbForm('⏱️ Preparar acción',`<p>Gastás tu acción ahora y la hacés más tarde, con tu <b>reacción</b>, cuando pase lo que elijas. Dura hasta que empiece tu próximo turno.</p>
    <label>Desencadenante<select name="trg"><option value="turn">🔔 Al empezar el turno de…</option><option value="atk">⚔️ Cuando ataque…</option><option value="move">🦶 Cuando se mueva…</option><option value="txt">✍️ Otra cosa (escribila)</option></select></label>
    <label data-w="who">¿Quién?<select name="who">${others.map(o=>`<option value="${esc(o.tk)}">${esc(nm(o))}</option>`).join('')}</select></label>
    <label data-w="tt" hidden>¿Qué tiene que pasar?<input name="tt" maxlength="80" placeholder="ej: abran la puerta"></label>
    <label>¿Qué vas a hacer?<select name="act"><option value="atk">⚔️ Atacar</option><option value="go">🏃 Ir hacia él</option><option value="move">🦶 Moverme</option><option value="spell">✨ Lanzar un conjuro</option><option value="txt">✍️ Otra (escribila)</option></select></label>
    <label data-w="at" hidden>¿Qué hacés?<input name="at" maxlength="80" placeholder="ej: cerrar la puerta"></label>`,'⏱️ Preparar',f=>{
      const trg=f.querySelector('[name=trg]').value,act=f.querySelector('[name=act]').value;f.querySelector('[data-w=who]').hidden=trg==='txt'&&act!=='go';f.querySelector('[data-w=tt]').hidden=trg!=='txt';f.querySelector('[data-w=at]').hidden=act!=='txt'});
  if(!v)return;if(v.trg!=='txt'&&!v.who&&others.length)v.who=others[0].tk;if(v.trg!=='txt'&&!v.who)return toast('No hay a quién elegir');
  const rd={c:T.cid,tn:cmbTN(T),trg:v.trg,who:v.trg==='txt'&&v.act!=='go'?'':v.who,tt:String(v.tt||'').slice(0,80),act:v.act,at:String(v.at||'').slice(0,80)};
  cmbPatch(tk,{rd});postRoll({k:'msg',m:'⏱️ '+e.n+' prepara: '+cmbRdTxt(rd)});toast('⏱️ Acción preparada: te aviso cuando pase. Podés seguir moviéndote y después terminá tu turno')}
function cmbMyToks(){const T=cmbT();if(!T)return[];return T.order.filter(o=>mapBoss()?o.f:cmbMine(o.tk)).map(o=>o.tk)}
function cmbTrigger(kind,whoTk){const T=cmbT();if(!T)return;cmbMyToks().forEach(tk=>{const rd=cmbRd(tk);if(!rd||rd.trg!==kind||rd.who!==whoTk||tk===whoTk)return;
  const cur=cmbCurE(T);if(cur&&cur.tk===tk)return;if(cmbReactUsed(tk))return;const k=tk+'|'+cmbTN(T)+'|'+kind;if(CMB.trig[k])return;CMB.trig[k]=1;cmbFire(tk,rd,true)})}
async function cmbFire(tk,rd,auto){const T=cmbT();if(!T)return;if(cmbReactUsed(tk))return toast('⚡ Ya usaste tu reacción');
  try{navigator.vibrate&&navigator.vibrate([200,80,200])}catch(e){}
  const ok=await cmbAsk('⏱️ ¡Se cumplió tu acción preparada!',`<b>${esc(cmbName(tk))}</b>: ${esc(cmbRdTxt(rd))}.<br>¿La hacés ahora? Usa tu reacción.`,'⚡ ¡Sí, la hago!','Ahora no');
  if(!ok)return;const rr={c:T.cid,tn:cmbTN(T),at:Date.now()};const o={rr,rd:null};if(rd.act==='move'||rd.act==='go')o.rm={c:T.cid,tn:cmbTN(T),used:0};
  cmbPatch(tk,o);postRoll({k:'msg',m:'⚡ '+cmbName(tk)+' activa su acción preparada: '+cmbRdTxt(rd)});
  const a=cmbSplit(tk);if(!MAP.open)openMap();if(T.map!==(MAP.view||'main'))setView(T.map);const tt=tokList().find(x=>tkey(x)===tk);if(tt)selectTok(tt);
  if(rd.act==='atk'||rd.act==='spell'){if(a.t==='c')openMini(a.key,a.id);else openMiniF(a.id);toast(rd.act==='atk'?'⚔️ Tirá el ataque':'✨ Tirá el conjuro')}
  else if(rd.act==='move'||rd.act==='go')toast('🦶 Movete hasta '+cmbWalk(tk)*5+' pies'+(rd.act==='go'?' hacia '+cmbName(rd.who):''))}
/* ---- UI: barra de turnos, botones del token, ventanitas ---- */
function cmbSelHtml(t){const T=cmbHere();if(!T)return'';const tk=tkey(t);const cur=cmbCurE(T);const isCur=cur&&cur.tk===tk;const can=mapBoss()||cmbMine(tk);
  if(!can)return isCur?'<span class="cmbI">⚔️ Es su turno</span>':'';
  if(isCur){const cb=cmbCb(tk);if(cb.end&&!mapBoss())return'<span class="cmbI">✅ Turno terminado</span>';const B=cmbBudget(tk,'limit');
    return`<span class="cmbI">🦶 ${B.rem*5}/${B.bud*5} pies</span><button data-a="cbWalk" class="${cb.dash?'':'on'}">🚶 Caminar</button><button data-a="cbDash" class="${cb.dash?'on':''}">🏃 Correr</button><button data-a="cbDis" class="${cb.dis?'on':''}">🛡️ Destrabarse</button><button data-a="cbReady">⏱️ Preparar</button><button data-a="cbEnd" class="go">⏭️ Terminar turno</button>`}
  let h='';const rm=cmbRm(tk);if(rm)h+=`<span class="cmbI">⚡ 🦶 ${Math.max(0,cmbWalk(tk)-(+rm.used||0))*5} pies de reacción</span>`;
  const rd=cmbRd(tk);if(rd)h+=`<span class="cmbI">⏱️ ${esc(cmbRdTxt(rd))}</span><button data-a="cbFire">⚡ Activar</button>`;
  h+=`<span class="cmbI">⏳ Turno de ${esc(cur?cur.n:'')} · ⚡ ${cmbReactUsed(tk)?'reacción usada':'reacción lista'}</span>`;return h}
function cmbAct(a,t){const tk=tkey(t);const T=cmbHere();if(!T)return;
  if(a==='cbFire'){const rd=cmbRd(tk);if(rd)cmbFire(tk,rd,false);return}
  const e=cmbCurE(T);if(!e||e.tk!==tk)return;const cb=cmbCb(tk);const walk=cmbWalk(tk);
  if(a==='cbEnd')return cmbEnd(tk);if(a==='cbReady')return cmbReady(tk);
  if(a==='cbDash'){if(cb.dash)return;cb.dash=1;cmbPatch(tk,{cb});postRoll({k:'msg',m:'🏃 '+e.n+' corre: '+walk*10+' pies este turno'});toast('🏃 Ahora te quedan '+Math.max(0,walk*2-(+cb.used||0))*5+' pies');return}
  if(a==='cbWalk'){if(!cb.dash)return;if((+cb.used||0)>walk)return toast('Ya te moviste más de lo que da caminar');cb.dash=0;cmbPatch(tk,{cb});return}
  if(a==='cbDis'){if(cb.dis)return;cb.dis=1;cmbPatch(tk,{cb});postRoll({k:'msg',m:'🛡️ '+e.n+' se destraba: no provoca ataques de oportunidad este turno'});toast('🛡️ Te podés alejar sin ataques de oportunidad')}}
function cmbRender(){const bar=$('turnBar');if(!bar)return;const T=cmbT();const here=T&&T.map===(MAP.view||'main');const ib=$('mapInit');if(ib)ib.hidden=!!here;
  if(!T||!MAP.open||!MESA.db){bar.hidden=true;bar._h='';return}let h;
  if(!here)h=`<span class="tr">⚔️ Hay combate en <b>${esc(mapName(T.map))}</b></span><button data-cm="go">Ir</button>`;
  else{const ci=cmbCurI(T);const e=T.order[ci];const mine=cmbMine(e.tk);const cb=cmbCb(e.tk);
    const chip=(o,i)=>{const hid=o.f&&!mapBoss()&&VIS.hid.has(cmbSplit(o.tk).id);const rd=cmbRd(o.tk);return`<button class="tc${i===ci?' cur':''}${cmbMine(o.tk)?' me':''}" data-cm="sel" data-i="${i}"><small>${+o.i}</small>${esc(hid?'❓':o.n)}${rd?' ⏱️':''}</button>`};
    h=`<span class="tr">⚔️ Ronda ${+T.round||1}</span><div class="tcs">${T.order.map(chip).join('')}</div>`;
    if((mine||mapBoss())&&!(cb.end&&!mapBoss()))h+=`<button data-cm="end" class="go">⏭️ ${mine?'Terminar turno':'Siguiente'}</button>`;
    if(mapBoss())h+=`<button data-cm="stop" title="Terminar el combate">⏹️</button>`}
  bar.hidden=false;if(bar._h===h)return;bar._h=h;bar.innerHTML=h;
  const cc=bar.querySelector('.tc.cur'),box=bar.querySelector('.tcs');if(cc&&box)box.scrollLeft=Math.max(0,cc.offsetLeft-box.offsetLeft-box.clientWidth/2+cc.offsetWidth/2);
  bar.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{const c=b.dataset.cm;const T2=cmbT();if(!T2)return;
    if(c==='go')return setView(T2.map);if(c==='stop')return cmbStop();
    if(c==='end'){const e2=cmbCurE(T2);if(e2)cmbEnd(e2.tk);return}
    if(c==='sel'){const o=T2.order[+b.dataset.i];const tt=o&&tokList().find(x=>tkey(x)===o.tk);if(tt&&!(o.f&&!mapBoss()&&VIS.hid.has(tt.id)))selectTok(tt)}})}
function cmbModal(){let m=$('cmbAsk');if(!m){m=document.createElement('div');m.id='cmbAsk';m.hidden=true;document.body.appendChild(m)}return m}
function cmbAsk(title,html,yes,no){return new Promise(res=>{const m=cmbModal();m.innerHTML=`<div class="ca"><b class="cat">${title}</b><p>${html}</p><div class="cab"><button data-v="0">${no||'Cancelar'}</button><button data-v="1" class="go">${yes}</button></div></div>`;m.hidden=false;
  m.onclick=e=>{const b=e.target.closest('[data-v]');if(!b&&e.target!==m)return;m.hidden=true;m.onclick=null;res(!!(b&&b.dataset.v==='1'))}})}
function cmbForm(title,html,yes,onCh){return new Promise(res=>{const m=cmbModal();m.innerHTML=`<form class="ca"><b class="cat">${title}</b>${html}<div class="cab"><button type="button" data-v="0">Cancelar</button><button class="go">${yes}</button></div></form>`;m.hidden=false;
  const f=m.querySelector('form');const ch=()=>{try{onCh&&onCh(f)}catch(e){}};f.onchange=ch;ch();
  const done=v=>{m.hidden=true;m.onclick=null;res(v)};
  f.onsubmit=e=>{e.preventDefault();const v={};f.querySelectorAll('[name]').forEach(i=>v[i.name]=i.value);done(v)};
  m.onclick=e=>{if(e.target===m||e.target.closest('[data-v="0"]'))done(null)}})}
$('mapInit').onclick=()=>cmbInit();
setInterval(()=>{if(MAP.open)cmbRender()},4000);
/* ======= 🚪 Puertas, cofres y cerraduras ======= */
/* pared: [x1,y1,x2,y2,tipo,abierta,cdForzar,cdRomper,rota] */
function mvBlocks(w){return w[4]==='w'||w[4]==='r'||w[4]==='v'||(w[4]==='d'&&!w[5])}
function visFogOf(m){m=m||visMeta();const night=m.tod==='noche';const f=m.fog==null?(night?2:Array.isArray(m.walls)&&m.walls.length?1:0):+m.fog;return f===1&&night?2:f}
/* fuera de combate: los jugadores no atraviesan paredes, ventanas ni puertas cerradas */
function cmbPathOk(a,b){if(!a||(mapBoss()&&MAP.ghost))return true;if(!visWalls().some(mvBlocks))return true;const g=cmbGrid();const R=cmbReach(a.x,a.y,g.gw+g.gh);const[i,j]=cmbCell(g,b.x,b.y);return R.D.has(i+','+j)}
const LK={};
function lkDoors(){return visWalls().map((w,i)=>({w,i})).filter(o=>o.w[4]==='d')}
function lkMenu(title,html,opts){return new Promise(res=>{const m=cmbModal();m.innerHTML=`<div class="ca"><b class="cat">${title}</b>${html?`<p>${html}</p>`:''}<div class="cam">${opts.map(o=>`<button data-v="${o[0]}"${o[2]?' class="go"':''}>${o[1]}</button>`).join('')}<button data-v="">Cancelar</button></div></div>`;m.hidden=false;
  m.onclick=e=>{const b=e.target.closest('[data-v]');if(!b&&e.target!==m)return;m.hidden=true;m.onclick=null;res(b?b.dataset.v||null:null)}})}
/* estado común de puerta (kind 'd') o cofre (kind 'k') */
function lkGet(kind,ref){if(kind==='d'){const w=visWalls().find(x=>x[4]==='d'&&lkSame(x,ref));if(!w)return null;return{open:!!w[5],dc:+w[6]||0,br:+w[7]||0,broken:!!w[8],x:(w[0]+w[2])/2,y:(w[1]+w[3])/2,n:'la puerta'}}
  const f=MAP.fichas[ref];if(!f)return null;const l=f.lk||{};return{open:!!l.open,dc:+l.dc||0,br:+l.br||0,broken:!!l.broken,x:f.x,y:f.y,n:(f.name&&f.name!=='Cofre'?f.name:'el cofre')}}
const lkSame=(w,c)=>Array.isArray(c)&&Math.abs(w[0]-c[0])<1e-4&&Math.abs(w[1]-c[1])<1e-4&&Math.abs(w[2]-c[2])<1e-4&&Math.abs(w[3]-c[3])<1e-4;
async function lkSet(kind,ref,o,map){map=map||MAP.view||'main';
  if(kind==='d'){const meta=MAP.metas[map]||{};const walls=(Array.isArray(meta.walls)?meta.walls:[]).map(w=>w.slice());const w=walls.find(x=>x[4]==='d'&&lkSame(x,ref));if(!w)return;
    if('open'in o)w[5]=o.open?1:0;if('dc'in o)w[6]=+o.dc||0;if('br'in o)w[7]=+o.br||0;if('broken'in o)w[8]=o.broken?1:0;while(w.length<9)w.push(0);
    MAP.metas[map]=Object.assign({},meta,{walls});CMB.drawK='';try{visApply();renderTokens()}catch(e){}
    if(mapBoss()&&MESA.db)try{await MESA.db.doc('mapameta/'+map).set({walls},{merge:true})}catch(e){toast('No se pudo guardar la puerta')}return}
  const f=MAP.fichas[ref];if(!f)return;const lk=Object.assign({},f.lk||{},o);if(mapBoss())setFicha(ref,{lk});else{MAP.fichas[ref]=Object.assign({},f,{lk});renderTokens()}}
/* el jugador cambia algo: lo ve al toque y el master lo guarda */
function lkDo(kind,ref,o,msg){lkSet(kind,ref,o);try{postRoll(Object.assign({k:'msg',m:msg},mapBoss()?{}:{ev:'lk',lk:kind,ref,o,map:MAP.view||'main'}))}catch(e){}}
function lkOnMsg(d){if(!mapBoss()||d.ev!=='lk')return;const go=()=>lkSet(d.lk,d.ref,d.o||{},d.map);let prim=true;try{prim=cmbPrimary()}catch(e){}if(prim)go();else setTimeout(()=>{const s=lkGet(d.lk,d.ref);if(s&&'open'in(d.o||{})&&s.open!==!!d.o.open)go()},6000)}
/* quién intenta: tu personaje más cercano (a 5 pies, o 10 si es grande la casilla) */
function lkWho(st){const A=visAspect(),cell=visCell();let best=null,bd=1e9;
  tokList().filter(t=>t.t==='c'&&t.mine).forEach(t=>{const d=Math.hypot((t.p.x-st.x)*A,t.p.y-st.y);if(d<bd){bd=d;best=t}});
  return best?{t:best,near:bd<=cell*1.9}:null}
async function lkOpen(kind,ref){const st=lkGet(kind,ref);if(!st)return;const boss=mapBoss();const isD=kind==='d';const ic=isD?'🚪':'🧰';
  const locked=!st.open&&st.dc>0;let who=null;
  if(!boss){who=lkWho(st);if(!who)return toast('Poné tu personaje en el mapa primero');if(!who.near)return toast('🚶 Acercá a '+(who.t.c.name||'tu personaje')+' hasta '+st.n);
    const T=cmbHere();if(T){const cur=cmbCurE(T);if(!cur||cur.tk!==tkey(who.t))return toast('⏳ Esperá tu turno para tocar '+st.n)}}
  const nm=who?(who.t.c.name||'Alguien'):'El master';
  const opts=[];const ga=isD?'a':'o';let info=st.broken?'Está rot'+ga+'.':st.open?'Está abiert'+ga+'.':locked?'Está cerrad'+ga+' con llave 🔒':'Está cerrad'+ga+'.';
  if(st.open&&!st.broken)opts.push(['close',ic+' Cerrar']);
  if(!st.open&&!locked)opts.push(['open',ic+' Abrir',1]);
  if(!st.open&&locked&&!boss)opts.push(['try',ic+' Intentar abrir'],['pick','🖐️ Forzar la cerradura (Juego de Manos)',1],['brk','💪 Romper'+(isD?'la':'lo')+' (Atletismo)']);
  if(boss){if(!st.open&&locked)opts.push(['open',ic+' Abrir (master)',1]);opts.push(['lock',locked?'🔒 Cambiar la cerradura':'🔒 Ponerle llave']);if(st.dc)opts.push(['unlock','🔓 Sacarle la llave']);if(st.broken)opts.push(['fix','🔧 Arreglarla'])}
  const v=await lkMenu(ic+' '+st.n[0].toUpperCase()+st.n.slice(1),info+(boss&&st.dc?` <small>(forzar CD ${st.dc} · romper CD ${st.br||st.dc})</small>`:''),opts);if(!v)return;
  if(v==='open')return lkDo(kind,ref,{open:1},ic+' '+nm+' abre '+st.n);
  if(v==='close')return lkDo(kind,ref,{open:0},ic+' '+nm+' cierra '+st.n);
  if(v==='try'){toast('🔒 Está cerrada con llave');return}
  if(v==='unlock')return lkSet(kind,ref,{dc:0,br:0}).then(()=>toast('🔓 Ya no tiene llave'));
  if(v==='fix')return lkSet(kind,ref,{broken:0,open:0}).then(()=>toast('🔧 Arreglada y cerrada'));
  if(v==='lock'){const f=await cmbForm('🔒 Cerradura de '+st.n,`<p>Los jugadores tiran para abrirla. Solo vos ves las dificultades.</p><label>CD para forzarla (Juego de Manos)<input name="dc" type="number" min="1" max="40" value="${st.dc||15}"></label><label>CD para romperla (Atletismo)<input name="br" type="number" min="1" max="40" value="${st.br||st.dc+2||17}"></label>`,'🔒 Guardar');
    if(!f)return;return lkSet(kind,ref,{dc:Math.max(1,+f.dc||15),br:Math.max(1,+f.br||17),open:0}).then(()=>toast('🔒 Cerrada con llave'))}
  if(v==='pick'||v==='brk'){const sk=SKILLS.find(s=>s[0]===(v==='pick'?'sle':'ath'));const c=who.t.c;const n=r(20);let b=0;try{b=withChar(c,()=>skillTot(sk))}catch(e){}const tot=n+b;
    const lab=(v==='pick'?'🖐️ Forzar cerradura':'💪 Romper '+(isD?'puerta':'cofre'))+' ('+sk[1]+')';const dc=v==='pick'?st.dc:(st.br||st.dc);const ok=tot>=dc;
    try{postRoll({k:'roll',l:lab,t:tot,d:`[${n}] ${b>=0?'+':''}${b}`,dice:[[20,n]],c:c.name||''})}catch(e){}
    setTimeout(()=>{if(ok){lkDo(kind,ref,v==='pick'?{open:1,dc:0,br:0}:{open:1,broken:1,dc:0,br:0},(v==='pick'?'🔓 '+nm+' forzó la cerradura de ':'💥 '+nm+' rompió ')+st.n+' ('+tot+')');toast(v==='pick'?'🔓 ¡Lo abriste!':'💥 ¡La rompiste!')}
      else{try{postRoll({k:'msg',m:'❌ '+nm+' no pudo '+(v==='pick'?'forzar':'romper')+' '+st.n+' ('+tot+')'+(v==='brk'?' — hizo bastante ruido':'')})}catch(e){}toast('❌ No pudiste ('+tot+')')}},1800)}}
/* marcadores de puertas sobre el mapa (solo las que ves) */
function lkRender(){const box=$('mapDoors');if(!box)return;if(!MAP.open||VIS.edit||!(MAP.bg&&MAP.bgOf===MAP.view)){box.innerHTML='';box._h='';return}
  const A=visAspect();const srcs=mapBoss()?null:visSources();const segs=srcs?visSegs():null;
  const h=lkDoors().map(({w,i})=>{const x=(w[0]+w[2])/2,y=(w[1]+w[3])/2;if(srcs&&srcs.length&&!srcs.some(s=>visSees(s,x*A+(w[3]-w[1])*.004,y,segs)||visSees(s,x*A-(w[3]-w[1])*.004,y,segs)||visSees(s,x*A,y+(w[2]-w[0])*A*.004,segs)||visSees(s,x*A,y-(w[2]-w[0])*A*.004,segs)))return'';
    const ic=w[8]?'💥':w[5]?'🚪':+w[6]?'🔒':'🚪';return`<button class="lkD${w[5]?' op':''}${+w[6]&&!w[5]?' lk':''}" data-d="${i}" style="left:${x*100}%;top:${y*100}%" title="Puerta">${ic}</button>`}).join('');
  if(box._h===h)return;box._h=h;box.innerHTML=h;
  box.querySelectorAll('[data-d]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const w=visWalls()[+b.dataset.d];if(w)lkOpen('d',w.slice(0,4))})}
/* cofre rápido para el master */
function lkAddChest(){if(!mapBoss()||!MESA.db)return;const sc=$('mapScroll'),st=$('mapStage').getBoundingClientRect(),sr=sc.getBoundingClientRect();
  const x=MAP.bg&&st.width?Math.min(.95,Math.max(.05,((sr.left+sr.width/2)-st.left)/st.width)):.5,y=MAP.bg&&st.height?Math.min(.95,Math.max(.05,((sr.top+sr.height/2)-st.top)/st.height)):.5;
  const id='k'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const g=cmbGrid();
  setFicha(id,{img:'',em:'🧰',name:'Cofre',x,y,s:Math.max(.03,1.2/g.gw),m:MAP.view||'main',lk:{dc:12,br:15,open:0},at:Date.now()});MAP.sel={t:'f',id};renderTokens();toast('🧰 Cofre con llave (CD 12). Arrastralo y tocá 🔒 para cambiarlo')}
$('mapChest').onclick=lkAddChest;
/* ======= ✨ Efectos de hechizos sobre el mapa ======= */
const SFX={ps:[],bolts:[],rings:[],orbs:[],raf:0,last:0};
const SFX_T=[[/escarcha|fr[ií]o|hielo|helad/i,'cold'],[/fuego|llama|ardiente|infierno|[ií]gneo|calor/i,'fire'],[/rel[aá]mpago|el[eé]ctric|tormenta|rayo/i,'light'],[/trueno|atronador/i,'thunder'],[/[aá]cido/i,'acid'],[/veneno|t[oó]xic|nube hedionda/i,'poison'],[/necr[oó]tic|muerte|vamp[ií]r|marchit/i,'necro'],[/radiante|sagrad|divin|luz/i,'radiant'],[/ps[ií]quic|mental/i,'psychic'],[/fuerza|misil m[aá]gico/i,'force']];
const SFX_C={fire:['#ff4a12','#ff9a1f','#ffe07a'],cold:['#7fdcff','#c9f3ff','#ffffff'],light:['#fff36b','#9fd8ff','#ffffff'],thunder:['#d9e6ff','#9fb4ff','#ffffff'],acid:['#8cff3c','#c6ff7a','#3fbf2a'],poison:['#6fcf4a','#b6e05a','#3c7f22'],necro:['#8a4fd0','#3a1a5a','#c49bff'],radiant:['#ffe27a','#fff6c8','#ffc83a'],psychic:['#ff6bd5','#c07bff','#ffd0f4'],force:['#7b8cff','#b4a0ff','#eae2ff'],heal:['#5fff9a','#d0ffe0','#ffe9a0'],arcane:['#a07bff','#7bc8ff','#ffffff']};
function sfxSpell(d){const s=String(d.l||'');if(!s||d.k==='msg')return null;return SPELLS.find(x=>x.n&&s.startsWith(x.n))||null}
function sfxType(d,sp){if(d.k==='heal'||/curaci/i.test(d.l||''))return'heal';const txt=(d.l||'')+' '+((sp&&sp.dt)||'');for(const[re,t]of SFX_T)if(re.test(txt))return t;return'arcane'}
function sfxTokXY(match){const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;const t=tokList().find(match);if(!t)return null;return{x:t.p.x*W,y:t.p.y*H,r:Math.max(14,(Math.min(.4,Math.max(.015,+t.p.s||.06))*W)/2)}}
function sfxOnRoll(d){if(!MAP.open||!MESA.db)return;try{wfxOnRoll(d)}catch(e){}const sp=sfxSpell(d);if(!sp)return;const ty=sfxType(d,sp);
  const src=sfxTokXY(t=>t.t==='c'?(t.key===d.u&&(t.c.name||'')===d.c):(t.f.name||'')===d.c)||sfxTokXY(t=>(t.t==='c'?t.c.name:t.f.name)===d.c);
  const tg=(d.g||[]).map(g=>sfxTokXY(t=>tkey(t)===g.t+':'+(g.key||'')+':'+g.id)).filter(Boolean);
  const big=/esfera|cono|cubo|l[ií]nea|radio|cilindro/i.test(String(sp.r||''));
  setTimeout(()=>sfxPlay(ty,src,tg.length?tg:(src?[src]:[]),big,/\(ataque\)/.test(d.l||'')),900)}
function sfxCv(){const cv=$('mapFx');const st=$('mapStage');const W=st.clientWidth,H=st.clientHeight;const dpr=Math.min(2,window.devicePixelRatio||1,2400/Math.max(W||1,H||1));
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}const cx=cv.getContext('2d');cx.setTransform(dpr,0,0,dpr,0,0);return{cv,cx,W,H}}
const sfxR=(a,b)=>a+Math.random()*(b-a);
function sfxBurst(ty,p,big,delay){const C=SFX_C[ty];const n=big?90:55;const R=p.r*(big?3.2:1.6);
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=sfxR(.25,1)*R/26;const up=ty==='fire'||ty==='heal'||ty==='radiant'?-sfxR(.2,1.2):0;
    SFX.ps.push({x:p.x+Math.cos(a)*p.r*.3,y:p.y+Math.sin(a)*p.r*.3,vx:Math.cos(a)*sp*(ty==='heal'?.25:1),vy:Math.sin(a)*sp*(ty==='heal'?.25:1)+up*(ty==='heal'?1.4:.5),g:ty==='fire'?-.04:ty==='heal'?-.02:ty==='poison'||ty==='acid'?.03:0,
      life:sfxR(38,70),t:-(delay||0),c:C[i%3],s:sfxR(2,ty==='necro'||ty==='poison'?9:5),shape:ty==='cold'?'shard':ty==='heal'||ty==='radiant'?'star':ty==='acid'||ty==='poison'?'bub':'dot'})}
  SFX.rings.push({x:p.x,y:p.y,r0:p.r*.6,r1:R*(ty==='thunder'?1.6:1.1),t:-(delay||0),life:ty==='thunder'?34:26,c:C[0],w:ty==='thunder'?6:3});
  if(ty==='thunder')SFX.rings.push({x:p.x,y:p.y,r0:p.r*.4,r1:R*1.2,t:-(delay||0)-8,life:30,c:C[2],w:3});
  if(ty==='radiant'||ty==='heal')SFX.rings.push({x:p.x,y:p.y,r0:p.r*1.4,r1:p.r*.4,t:-(delay||0),life:30,c:C[1],w:4,rays:ty==='radiant'})}
function sfxPlay(ty,src,tgs,big,atk){if(!MAP.open)return;const C=SFX_C[ty];
  tgs.forEach((p,k)=>{const d0=k*6;
    if(ty==='heal'||!src||(Math.abs(src.x-p.x)<2&&Math.abs(src.y-p.y)<2)){sfxBurst(ty,p,big,d0);return}
    if(ty==='light'){SFX.bolts.push({a:src,b:p,t:-d0,life:22,c:C});sfxBurst(ty,p,big,d0+4);return}
    const dist=Math.hypot(p.x-src.x,p.y-src.y);const life=Math.max(12,Math.min(34,dist/14));SFX.orbs.push({a:src,b:p,t:-d0,life,c:C,ty,big,done:false})});
  if(!SFX.raf){SFX.last=0;SFX.raf=requestAnimationFrame(sfxFrame)}}
function sfxFrame(ts){const{cv,cx,W,H}=sfxCv();cv.hidden=false;cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
  SFX.orbs=SFX.orbs.filter(o=>{o.t++;if(o.t<0)return true;const k=Math.min(1,o.t/o.life);const x=o.a.x+(o.b.x-o.a.x)*k,y=o.a.y+(o.b.y-o.a.y)*k-Math.sin(k*Math.PI)*Math.min(40,Math.hypot(o.b.x-o.a.x,o.b.y-o.a.y)*.12);
    for(let i=0;i<3;i++)SFX.ps.push({x:x+sfxR(-3,3),y:y+sfxR(-3,3),vx:sfxR(-.4,.4),vy:sfxR(-.4,.4),g:0,life:sfxR(14,24),t:0,c:o.c[i],s:sfxR(2,5),shape:o.ty==='cold'?'shard':'dot'});
    const gr=cx.createRadialGradient(x,y,0,x,y,o.big?18:12);gr.addColorStop(0,'#fff');gr.addColorStop(.35,o.c[1]);gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,o.big?18:12,0,7);cx.fill();
    if(k>=1){sfxBurst(o.ty,o.b,o.big,0);return false}return true});
  SFX.bolts=SFX.bolts.filter(b=>{b.t++;if(b.t<0)return true;if(b.t>b.life)return false;if(b.t%3===0||!b.pts){const n=12;b.pts=[];for(let i=0;i<=n;i++){const k=i/n;const j=i&&i<n?sfxR(-14,14):0;const dx=b.b.x-b.a.x,dy=b.b.y-b.a.y,L=Math.hypot(dx,dy)||1;b.pts.push([b.a.x+dx*k-dy/L*j,b.a.y+dy*k+dx/L*j])}}
    cx.globalAlpha=1-b.t/b.life;[[7,b.c[1]],[3,b.c[0]],[1.5,'#fff']].forEach(([w,c])=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();b.pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()});cx.globalAlpha=1;return true});
  SFX.rings=SFX.rings.filter(r=>{r.t++;if(r.t<0)return true;const k=r.t/r.life;if(k>=1)return false;const rad=r.r0+(r.r1-r.r0)*(1-Math.pow(1-k,2));cx.globalAlpha=(1-k)*.9;cx.strokeStyle=r.c;cx.lineWidth=r.w;cx.beginPath();cx.arc(r.x,r.y,Math.max(1,rad),0,7);cx.stroke();
    if(r.rays){for(let i=0;i<10;i++){const a=i/10*Math.PI*2+k;cx.beginPath();cx.moveTo(r.x+Math.cos(a)*rad*.3,r.y+Math.sin(a)*rad*.3);cx.lineTo(r.x+Math.cos(a)*rad*1.3,r.y+Math.sin(a)*rad*1.3);cx.stroke()}}cx.globalAlpha=1;return true});
  SFX.ps=SFX.ps.filter(p=>{p.t++;if(p.t<0)return true;if(p.t>p.life)return false;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy*=.97;const a=1-p.t/p.life;cx.globalAlpha=a;cx.fillStyle=p.c;cx.strokeStyle=p.c;
    if(p.shape==='shard'){cx.lineWidth=1.6;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*4,p.y-p.vy*4);cx.stroke()}
    else if(p.shape==='star'){const s=p.s*(.6+a*.6);cx.beginPath();cx.moveTo(p.x,p.y-s);cx.lineTo(p.x+s*.3,p.y-s*.3);cx.lineTo(p.x+s,p.y);cx.lineTo(p.x+s*.3,p.y+s*.3);cx.lineTo(p.x,p.y+s);cx.lineTo(p.x-s*.3,p.y+s*.3);cx.lineTo(p.x-s,p.y);cx.lineTo(p.x-s*.3,p.y-s*.3);cx.fill()}
    else if(p.shape==='emo'){cx.globalCompositeOperation='source-over';cx.font=Math.round(p.s*(.7+a*.5))+'px system-ui';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(p.e,p.x,p.y);cx.globalCompositeOperation='lighter'}
    else if(p.shape==='bub'){cx.lineWidth=1.2;cx.beginPath();cx.arc(p.x,p.y,p.s*(1.2-a*.5),0,7);cx.stroke()}
    else{cx.beginPath();cx.arc(p.x,p.y,p.s*(.4+a*.6),0,7);cx.fill()}return true});
  cx.globalAlpha=1;cx.globalCompositeOperation='source-over';try{wfxDraw(cx)}catch(e){}
  if(SFX.ps.length||SFX.orbs.length||SFX.bolts.length||SFX.rings.length||WFX.n())SFX.raf=requestAnimationFrame(sfxFrame);else{SFX.raf=0;cx.clearRect(0,0,W,H);cv.hidden=true}}
/* ======= 🌅 Momento del día ======= */
const TOD={manana:['🌅','Mañana'],dia:['☀️','Día'],tarde:['🌇','Tarde'],noche:['🌙','Noche']};
function todOf(m){m=m||visMeta();return TOD[m.tod]?m.tod:'dia'}
function todApply(){const el=$('mapTod'),tag=$('todTag');if(!el)return;const t=todOf();el.className=t;$('mapStage').classList.toggle('night',t==='noche');
  if(tag){tag.hidden=t==='dia'&&!mapBoss();tag.textContent=TOD[t][0]+' '+TOD[t][1]}const sel=$('mapTodSel');if(sel&&document.activeElement!==sel)sel.value=t}
$('mapTodSel').onchange=async()=>{if(!mapBoss()||!MESA.db)return;const v=$('mapTodSel').value;const id=MAP.view||'main';await ensureMainMeta();
  MAP.metas[id]=Object.assign({},MAP.metas[id]||{},{tod:v});todApply();try{visApply()}catch(e){}
  try{await MESA.db.doc('mapameta/'+id).set({tod:v},{merge:true})}catch(e){return toast('No se pudo cambiar la hora')}
  postRoll({k:'msg',m:{manana:'🌅 Amanece',dia:'☀️ Es de día',tarde:'🌇 Cae la tarde',noche:'🌙 Se hizo de noche'}[v]+' en '+mapName(id)+(v==='noche'&&visFogOf()===2?': cada uno ve solo hasta su rango de visión':'')})};

/* ======= ⚔️ Efectos de armas, críticos, fallos y números de daño ======= */
const WFX={sl:[],pr:[],tx:[],n(){return this.sl.length+this.pr.length+this.tx.length}};
const WFX_K=[[/\b(arco|ballesta|flecha|virote)/i,'arrow'],[/\b(honda|cerbatana|piedra)/i,'sling'],[/(arrojad|jabalina|dardo|lanzad|bumer)/i,'throw'],
  [/\b(maza|martillo|garrote|bast[oó]n|lucero|mangual|cachiporra|pu[ñn]o|pu[ñn]etazo|sin arma|golpe|cabezazo|pisot|cola|aplast|embest)/i,'blunt'],
  [/\b(daga|estoque|lanza|pica|tridente|mordisco|muerde|cuerno|aguij|picot|colmillo|estoc|florete|punz)/i,'stab']];
function wfxKind(l){l=String(l||'').replace(/\s*\((ataque|daño|crítico)\)\s*$/i,'');for(const[re,k]of WFX_K)if(re.test(l))return k;return'slash'}
const wfxTok=g=>sfxTokXY(t=>tkey(t)===g.t+':'+(g.key||'')+':'+g.id);
function wfxSrc(d){return sfxTokXY(t=>t.t==='c'?(t.key===d.u&&(t.c.name||'')===d.c):(t.f.name||'')===d.c)||sfxTokXY(t=>(t.t==='c'?t.c.name:t.f.name)===d.c)}
function wfxText(p,txt,c,big,delay){WFX.tx.push({x:p.x+sfxR(-6,6),y:p.y-p.r*.6,txt,c,big,t:-(delay||0),life:big?80:62})}
function wfxStart(){try{const c=$('mapFx');if(!c||!c.getContext('2d'))return}catch(e){return}if(!SFX.raf){SFX.last=0;SFX.raf=requestAnimationFrame(sfxFrame)}}
function wfxOnRoll(d){const isSp=!!sfxSpell(d);const tg=(d.g||[]).map((g,i)=>({p:wfxTok(g),h:Array.isArray(d.h)?d.h[i]:null})).filter(x=>x.p);
  if(d.k==='dmg'||d.k==='heal'){if(!(+d.t>0)||!tg.length)return;const heal=d.k==='heal';
    setTimeout(()=>{tg.forEach((x,k)=>{wfxText(x.p,(heal?'+':'−')+(+d.t),heal?'#3ddc84':d.cr?'#ffcc33':'#ff4d4d',!!d.cr,k*5);if(d.cr&&!heal)wfxBanner(x.p,'¡CRÍTICO!','#ffb300',k*5);if(heal&&!isSp)sfxBurst('heal',x.p,false,k*5);
      if(!heal&&!isSp){const C=d.cr?['#ffd54a','#fff3b0','#ffffff']:['#ff5a3c','#ffb199','#ffffff'];for(let i=0;i<(d.cr?26:14);i++){const a=Math.random()*7,v=sfxR(1,d.cr?4:2.5);SFX.ps.push({x:x.p.x,y:x.p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.05,life:sfxR(16,28),t:-k*5,c:C[i%3],s:sfxR(1.5,3.5),shape:'dot'})}}});wfxStart()},isSp?1500:350);return}
  if(d.k!=='atk'||isSp||!tg.length)return;const kind=wfxKind(d.l);const src=wfxSrc(d);
  tg.forEach((x,k)=>{const r=x.h?x.h.r:'?',crit=r==='crit',miss=r==='miss',dl=k*8,p=x.p;
    if(kind==='arrow'||kind==='sling'||kind==='throw'){const a=src||{x:p.x-p.r*6,y:p.y-p.r*2,r:p.r};let b={x:p.x,y:p.y};
      if(miss){const dx=p.x-a.x,dy=p.y-a.y,L=Math.hypot(dx,dy)||1;b={x:p.x+dx/L*p.r*2.2-dy/L*p.r*1.1,y:p.y+dy/L*p.r*2.2+dx/L*p.r*1.1}}
      WFX.pr.push({a,b,p,kind,crit,miss,t:-dl,life:Math.max(10,Math.min(30,Math.hypot(b.x-a.x,b.y-a.y)/18))})}
    else{const ang=src?Math.atan2(p.y-src.y,p.x-src.x):sfxR(0,6.28);WFX.sl.push({p,kind,crit,miss,ang,t:-dl,life:kind==='blunt'?20:16,hit:false})}});wfxStart()}
function wfxHit(o){const p=o.p;if(o.miss){wfxBanner(p,'¡FALLÓ!','#9fb4c8',0);return}if(o.crit)wfxBanner(p,'¡CRÍTICO!','#ffb300',0);
  if(o.crit){wfxText(p,'¡CRÍTICO!','#ffcc33',true,0);SFX.rings.push({x:p.x,y:p.y,r0:p.r*.3,r1:p.r*3,t:0,life:26,c:'#ffd54a',w:5,rays:true});SFX.rings.push({x:p.x,y:p.y,r0:p.r*.2,r1:p.r*2,t:-5,life:24,c:'#ffffff',w:3})}
  const blunt=o.kind==='blunt';const C=blunt?['#d8c3a0','#a88f6a','#ffffff']:['#ffffff','#ffe9b0','#ff9a5a'];
  for(let i=0;i<(o.crit?40:blunt?26:16);i++){const a=Math.random()*7,v=sfxR(.8,blunt?3.2:2.6)*(o.crit?1.4:1);SFX.ps.push({x:p.x,y:p.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:blunt?.06:.02,life:sfxR(14,26),t:0,c:C[i%3],s:sfxR(1.5,blunt?4.5:3),shape:'dot'})}
  if(blunt){SFX.rings.push({x:p.x,y:p.y,r0:p.r*.5,r1:p.r*(o.crit?2.6:1.9),t:0,life:20,c:'#e8d9bd',w:4});const el=document.querySelector('#mapTokens');if(el){el.classList.remove('wShake');void el.offsetWidth;el.classList.add('wShake')}}}
function wfxDraw(cx){
  WFX.sl=WFX.sl.filter(o=>{o.t++;if(o.t<0)return true;const k=o.t/o.life;if(k>=1)return false;const p=o.p,R=p.r*(o.crit?1.9:1.45);
    if(!o.hit&&k>.45){o.hit=true;wfxHit(o)}
    const off=o.miss?p.r*1.3:0;const cxp=p.x+Math.cos(o.ang+1.57)*off,cyp=p.y+Math.sin(o.ang+1.57)*off;
    cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';
    if(o.kind==='stab'){const L=R*2.2,e=Math.min(1,k*2.2),back=Math.max(0,k*2.2-1);const x0=cxp-Math.cos(o.ang)*L*(1-back*.4),y0=cyp-Math.sin(o.ang)*L*(1-back*.4);const x1=x0+Math.cos(o.ang)*L*e*1.25,y1=y0+Math.sin(o.ang)*L*e*1.25;
      cx.globalAlpha=(1-k)*(o.miss?.5:1);[[o.crit?9:6,o.crit?'#ffd54a':'#9fd8ff'],[2.5,'#ffffff']].forEach(([w,c])=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke()})}
    else if(o.kind==='blunt'){const e=Math.min(1,k*2);const a0=o.ang-2.2,a1=a0+1.6*e;cx.globalAlpha=(1-k)*(o.miss?.45:.9);cx.strokeStyle=o.crit?'#ffd54a':'#f2e3c6';cx.lineWidth=o.crit?14:10;cx.beginPath();cx.arc(cxp-Math.cos(o.ang)*R*.4,cyp-Math.sin(o.ang)*R*.4,R*1.1,a0,a1);cx.stroke()}
    else{const e=Math.min(1,k*1.8);const a0=o.ang-1.9,a1=a0+3.0*e,rr=R*1.15;
      for(let j=0;j<3;j++){cx.globalAlpha=(1-k)*(o.miss?.45:1)*(1-j*.28);cx.strokeStyle=j===0?'#ffffff':o.crit?'#ffd54a':'#bfe3ff';cx.lineWidth=(o.crit?9:6)-j*2;cx.beginPath();cx.arc(cxp,cyp,rr-j*3,Math.max(a0,a1-1.6),a1);cx.stroke()}}
    cx.restore();return true});
  WFX.pr=WFX.pr.filter(o=>{o.t++;if(o.t<0)return true;const k=Math.min(1,o.t/o.life);const arc=o.kind==='sling'||o.kind==='throw'?.18:.08;const D=Math.hypot(o.b.x-o.a.x,o.b.y-o.a.y);
    const x=o.a.x+(o.b.x-o.a.x)*k,y=o.a.y+(o.b.y-o.a.y)*k-Math.sin(k*Math.PI)*D*arc;const ang=Math.atan2((o.b.y-o.a.y)-Math.cos(k*Math.PI)*Math.PI*D*arc,(o.b.x-o.a.x));
    cx.save();cx.translate(x,y);cx.globalAlpha=o.miss&&k>.8?(1-k)*5:1;
    if(o.kind==='arrow'){cx.rotate(ang);cx.strokeStyle='#6b4a2b';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(-22,0);cx.lineTo(4,0);cx.stroke();cx.fillStyle=o.crit?'#ffd54a':'#cfd6dd';cx.beginPath();cx.moveTo(10,0);cx.lineTo(2,-4);cx.lineTo(2,4);cx.fill();cx.fillStyle='#e9e2d0';cx.fillRect(-24,-3,6,2);cx.fillRect(-24,1,6,2)}
    else if(o.kind==='sling'){cx.fillStyle='#8d8d8d';cx.beginPath();cx.arc(0,0,4,0,7);cx.fill()}
    else{cx.rotate(o.t*.6);cx.strokeStyle='#d7dee6';cx.lineWidth=3;cx.beginPath();cx.moveTo(-9,0);cx.lineTo(9,0);cx.stroke();cx.strokeStyle='#6b4a2b';cx.beginPath();cx.moveTo(-9,0);cx.lineTo(-3,0);cx.stroke()}
    cx.restore();cx.globalAlpha=1;
    if(o.t%2===0)SFX.ps.push({x,y,vx:0,vy:0,g:0,life:10,t:0,c:o.crit?'#ffd54a':'#ffffff',s:1.6,shape:'dot'});
    if(k>=1){wfxHit({p:o.miss?{x:o.p.x,y:o.p.y,r:o.p.r}:o.p,kind:'pierce',crit:o.crit,miss:o.miss});return false}return true});
  WFX.tx=WFX.tx.filter(o=>{o.t++;if(o.t<0)return true;const k=o.t/o.life;if(k>=1)return false;const y=o.y-k*38-(o.big?Math.sin(Math.min(1,k*4)*Math.PI)*10:0);const sc=(o.big?1+Math.max(0,.7-k*3):1+Math.max(0,.45-k*4))*(k<.06?k/.06:1);const fs=o.ban?32:o.big?40:30;const yy=Math.max(fs,o.ban?y-28:y);
    cx.save();cx.globalAlpha=k>.72?(1-k)/.28:1;cx.font=`${o.ban?'italic ':''}900 ${Math.max(1,Math.round(fs*sc))}px system-ui,sans-serif`;cx.textAlign='center';cx.lineJoin='round';cx.lineWidth=o.ban?7:6;cx.strokeStyle='rgba(0,0,0,.82)';cx.strokeText(o.txt,o.x,yy);
    if(o.ban){const g=cx.createLinearGradient(0,yy-fs,0,yy);g.addColorStop(0,'#fff6b0');g.addColorStop(1,o.c);cx.fillStyle=g}else cx.fillStyle=o.c;cx.fillText(o.txt,o.x,yy);cx.restore();return true})}
function wfxBanner(p,txt,c,delay){let W0=0;try{W0=$('mapStage').clientWidth}catch(e){}WFX.tx.push({x:W0?Math.max(95,Math.min(W0-95,p.x)):p.x,y:p.y-p.r*1.2,txt,c:c||'#ffb300',ban:1,big:1,t:-(delay||0),life:95})}
