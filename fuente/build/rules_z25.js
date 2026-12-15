/* ================= 💥 tipos de daño a la vista, áreas que marcan solas a quién agarran, y arreglos chicos ================= */
/* Solo agrega texto y atajos: las reglas de resistencia, inmunidad y vulnerabilidad son las de siempre (rules.js). */
/* "9 cortante" o, si trae daño extra de otro tipo, "9 cortante + 7 radiante" */
function zDtTxt(d){try{if(!d||d.k!=='dmg')return'';const base=(typeof zDtNorm==='function'&&zDtNorm(d.dt))||String(d.dt||'').trim();
  const px=Array.isArray(d.px)?d.px.filter(p=>p&&+p[0]>0):[];if(!px.length)return base;
  const ex=px.reduce((s,p)=>s+(+p[0]||0),0);const rest=Math.max(0,(+d.t||0)-ex);const parts=[];if(rest>0)parts.push(rest+(base?' '+base:''));
  px.forEach(p=>parts.push((+p[0])+(p[1]?' '+p[1]:'')));return parts.join(' + ')}catch(e){return''}}
function zDtTag(d){const t=zDtTxt(d);return t?' <span class="zdt">'+esc(t)+'</span>':''}
/* para el aviso del master: "recibe 9 de daño cortante" o "recibe 16 (9 cortante + 7 radiante)" */
function zDtNote(d){const t=zDtTxt(d);if(!t)return'';return(Array.isArray(d.px)&&d.px.length)?' ('+t+')':' de daño '+t}
(function(){const st=document.createElement('style');st.textContent='.zdt{font-size:.82em;font-weight:600;padding:0 5px;border-radius:8px;background:rgba(255,140,80,.18);margin-left:3px;white-space:nowrap}';document.head.appendChild(st)})();

/* Guardianes espirituales: el manual dice radiante (o necrótico si el clérigo es malvado). Queda radiante, que es lo común. */
try{if(SPI['spirit-guardians']&&!RX_DT.includes(SPI['spirit-guardians'].dt))SPI['spirit-guardians'].dt='radiante'}catch(e){}
try{const s=SPELLS.find(q=>q.i==='spirit-guardians');if(s&&!RX_DT.includes(s.dt))s.dt='radiante'}catch(e){}

/* ---- 🎯 áreas que hacen daño o piden salvación: al ponerlas, moverlas o girarlas, marcan solas a quién agarran ---- */
const Z25={pend:null};
function z25Dmg(a){return !!a&&((!!a.f&&!a.heal)||!!a.sv)}
function z25Foes(o){try{const A=auA(o);if(A.m!==(MAP.view||'main'))return[];const fromF=o.tk.startsWith('f:')&&!(MAP.fichas[cmbSplit(o.tk).id]||{}).ow;
  return xAreaToks(A).filter(t=>fromF?t.t==='c':(t.t==='f'&&!t.f.ow))}catch(e){return[]}}
function z25Go(R){try{const o=auAll().find(x=>x.tk===R.tk&&x.a.i===R.i);if(!o||!z25Dmg(o.a)||!(o.mine||mapBoss()))return;if(AU.plc||AU.rot)return;
  try{const m=$('cmbAsk');if(m&&!m.hidden&&m.querySelector('form'))return}catch(e){}try{const x=$('xModal');if(x&&!x.hidden)return}catch(e){}const foes=z25Foes(o);if(!foes.length)return;
  toast('🎯 '+o.a.n+' agarra a '+foes.map(t=>t.t==='f'?t.f.name||'Ficha':t.c.name||'').join(', '));auApply(o)}catch(e){}}
/* al dejarla en el mapa (primera vez o 📍 Mover) */
{const _u=auUpd;auUpd=function(tk,i,patch){const plc=!!(patch&&patch.fol===0&&patch.x!=null&&patch.m!=null&&!('fx' in patch)&&!('dx' in patch));const r=_u.apply(this,arguments);
  try{if(plc){const f=auAll().find(x=>x.tk===tk&&x.a.i===i);if(f&&z25Dmg(f.a)){Z25.pend={tk,i};if(!(typeof z23Sh==='function'&&z23Sh(f.a.sh)))setTimeout(()=>{if(Z25.pend&&Z25.pend.tk===tk&&Z25.pend.i===i&&!AU.rot){Z25.pend=null;z25Go({tk,i})}},450)}}}catch(e){}return r}}
/* al terminar de girarla (✅ Listo o cuando se cierra la barra) */
{const _c=z23Close;z23Close=function(){const R=AU.rot;const r=_c.apply(this,arguments);try{if(R){const P=Z25.pend;const hit=P&&P.tk===R.tk&&P.i===R.i;Z25.pend=null;
    const o=auAll().find(x=>x.tk===R.tk&&x.a.i===R.i);if(o&&z25Dmg(o.a)&&(hit||Date.now()-(Z23.t||0)<60000))setTimeout(()=>z25Go(R),300)}}catch(e){}return r}}
/* mover cancela lo pendiente (se vuelve a marcar cuando la soltás) */
{const _m=auMove;auMove=function(o){Z25.pend=null;return _m.apply(this,arguments)}}

/* ---- 🔄 la mini hoja abierta se actualiza sola cuando aparece o se va un área (el master ve 📍 Mover sin recargar) ---- */
{let sig='';setInterval(()=>{try{if(!MAP.open||typeof auAll!=='function')return;const s=auAll().map(o=>o.tk+'|'+o.a.i+'|'+(o.a.fol?1:0)).sort().join(',');if(s===sig)return;const first=!sig;sig=s;if(first)return;
  const box=$('mapMini');if(!box||box.hidden||!MAP.mini||AU.plc||AU.rot)return;if(box.contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  const y=box.scrollTop;openMini(MAP.mini.key,MAP.mini.id);box.scrollTop=y}catch(e){}},1200)}

/* ---- ✨ Golpe divino y 🗡️ Ataque furtivo: en vez de un cartel que salta, aparece un botón aparte y lo usás si querés ---- */
/* También cuando el master tira con la mini hoja de otro personaje (para probar o jugarlo por él). */
let Z25CH=null;
document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#mapMini [data-ms]');if(!b||!MAP.mini)return;const m=mapChars().find(x=>x.key===MAP.mini.key&&x.char.id===MAP.mini.id);if(m)Z25CH={c:m.char,key:m.key,t:Date.now()}}catch(er){}},true);
function z25Who(o){try{if(!o)return null;if(!VIEW&&S&&o.c===S.name){const c=DB.chars.find(x=>x.id===S.id);if(c)return{c,key:MESA.uid,own:c}}
  const h=Z25CH&&Date.now()-Z25CH.t<90000&&Z25CH.c&&Z25CH.c.name===o.c?Z25CH:null;if(!h)return null;const own=h.key===MESA.uid?DB.chars.find(x=>x.id===h.c.id)||null:null;return{c:own||h.c,key:h.key,own}}catch(e){return null}}
/* gastar un espacio: el propio se descuenta acá; el de otro jugador se lo avisa a su app, que lo descuenta */
function z25Slot(W,L){const c=W.c;const s=c.slots&&c.slots[L];if(!s||(+s.used||0)>=(+s.max||0)){toast('No le quedan espacios de nivel '+L);return false}s.used=(+s.used||0)+1;
  if(W.own){save();try{if(!VIEW&&S&&S.id===c.id)buildSlots()}catch(e){}}else{try{xMsg('✨ El master gasta un espacio de nivel '+L+' de '+(c.name||'')+(' (quedan '+Math.max(0,s.max-s.used)+')'),{ev:'z25sl',key:W.key,cid:c.id,L,uq:'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)})}catch(e){}}return true}
{const _om=xOnMsg;xOnMsg=function(d){if(d&&d.ev==='z25sl'){try{if(d.key===MESA.uid&&Date.now()-(+d.at||Date.now())<6*3600e3){const c=DB.chars.find(x=>x.id===d.cid);if(c){c.z25sl=Array.isArray(c.z25sl)?c.z25sl:[];if(!c.z25sl.includes(d.uq)){c.z25sl=c.z25sl.concat(d.uq).slice(-30);const s=c.slots&&c.slots[d.L];if(s){s.used=Math.min(+s.max||0,(+s.used||0)+1)}save();try{if(!VIEW&&S&&S.id===c.id)buildSlots()}catch(e){}toast('✨ El master usó un espacio de nivel '+d.L+' de '+(c.name||'tu personaje'))}}}}catch(e){}return true}return _om.apply(this,arguments)}}
function z25BarClose(){const b=document.getElementById('z25Bar');if(b)b.remove();clearTimeout(z25BarClose.t)}
function z25Bar(title,items){z25BarClose();const bar=document.createElement('div');bar.id='z25Bar';
  bar.style.cssText='position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:9998;background:#1b1530;color:#f3eaff;border:1px solid #c9a0ff;border-radius:12px;padding:8px 10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;max-width:94vw;box-shadow:0 4px 18px rgba(0,0,0,.45)';
  bar.innerHTML='<span style="font-weight:600">'+esc(title)+'</span>'+items.map((it,j)=>'<button type="button" data-z25b="'+j+'" title="'+esc(it.tip||'')+'">'+esc(it.t)+'</button>').join('')+'<button type="button" class="ghost" data-z25b="x" title="No usar">✖</button>';
  document.body.appendChild(bar);bar.querySelectorAll('[data-z25b]').forEach(b=>b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();const k=b.dataset.z25b;if(k==='x')return z25BarClose();const it=items[+k];if(!it)return;const keep=it.go();if(!keep)z25BarClose()});
  z25BarClose.t=setTimeout(z25BarClose,45000)}
rxSmiteAsk=function(o,a){try{if(!o||!a||/^(Ataque furtivo|Golpe divino)/.test(o.l||''))return;const W=z25Who(o);if(!W)return;const c=W.c;
  const g=Array.isArray(o.g)?o.g:[];const crit=/\(crítico\)/.test(o.l||'')||!!o.cr;const melee=!(rxRangedName(a.name)||/pies/.test(a.extraTxt||''));const items=[];
  if(melee&&!c.smiteOff&&zPalLvl(c)>=2){const und=g.some(t=>{const f=t.t==='f'&&MAP.fichas[t.id];const m=f&&f.mon&&monById(f.mon);return m&&/no muerto|infernal/i.test(m.t)});
    for(let i=1;i<=5;i++){const s=c.slots&&c.slots[i];if(!s||!(+s.max>(+s.used||0)))continue;const n=Math.min(5,1+i)+(und?1:0),nd=crit?n*2:n;
      items.push({t:'✨ Golpe divino nv '+i+' · '+nd+'d8',tip:'Gasta un espacio de nivel '+i+' (quedan '+(s.max-(+s.used||0))+')',go:()=>{if(!z25Slot(W,i))return true;const q=rollFormula(nd+'d8');
        postRoll({k:'dmg',l:'Golpe divino (daño radiante)',t:q.t,d:q.txt,g,dice:diceFromDetail(q.txt),dt:'radiante',mg:true,c:c.name||''});toast('✨ Golpe divino: +'+q.t+' radiante (nv '+i+')');try{zPalBuild()}catch(e){}return false}})}}
  if(typeof zSneakMode==='function'&&zSneakMode(c)==='ask'&&zRogLvl(c)&&rxFinesse(a)&&rxOnce(c,'sneak')){const n=Math.ceil(zRogLvl(c)/2),nd=crit?n*2:n;let tip='';try{const h=zSneakHint(o,g[0],c);tip=h.dis?'Tiraste con desventaja: en general no corresponde':h.w.length?'Corresponde: '+h.w.join(', '):'No detecté ventaja ni un aliado al lado: si el master lo autoriza, aplicalo igual'}catch(e){}
    items.push({t:'🗡️ Ataque furtivo · '+nd+'d6',tip,go:()=>{if(!rxOnce(c,'sneak')){toast('Ya aplicaste el furtivo en este turno');return false}const q=rollFormula(nd+'d6');rxMark(c,'sneak');
      postRoll({k:'dmg',l:'Ataque furtivo (daño)',t:q.t,d:q.txt,g,dice:diceFromDetail(q.txt),dt:o.dt||'',mg:!!o.mg,c:c.name||''});toast('🗡️ Ataque furtivo: +'+q.t);return false}})}
  if(!items.length)return;setTimeout(()=>z25Bar((c.name||'')+' pegó'+(crit?' (crítico)':'')+':',items),250)}catch(e){console.warn(e)}};
/* tiradas hechas desde la mini hoja de otro personaje: tipo de daño de su arma y botones de Golpe divino / furtivo */
{const _pr=postRoll;postRoll=function(o){let W=null,a=null;try{if(o&&o.k==='dmg'&&!o.nx&&!/^(Ataque furtivo|Golpe divino)/.test(o.l||'')&&!rxAtkOf(o)){W=z25Who(o);if(W){const n=rxLblName(o.l);a=(W.c.attacks||[]).find(x=>x&&x.name===n)||null;if(a&&!o.dt){const w=a.dt||rxWdt(a.name);if(w)o.dt=w}}}}catch(e){}
  const r=_pr.apply(this,arguments);try{if(W&&a)rxSmiteAsk(o,a)}catch(e){}return r}}
/* el master, con la mini hoja de otro jugador, elige el nivel del espacio igual que el jugador (y se le descuenta a ese jugador) */
{const _mp=msPickLvl;msPickLvl=function(e,i){try{const own=DB.chars.find(y=>y.id===e.char.id&&e.mine);if(own||!mapBoss())return _mp.apply(this,arguments);const c=e.char,x=(c.spells||[])[i];const s=x&&spData(x);if(!s||!(s.l>0))return _mp.apply(this,arguments);
    const lv=[];for(let L=s.l;L<=9;L++){const q=c.slots&&c.slots[L];if(q&&+q.max>(+q.used||0))lv.push([L,q.max-(+q.used||0)])}
    return new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;res(v)};
      const b=xModal('✨ ¿De qué nivel lo lanza '+esc(c.name||'')+'?',`<p class="muted" style="margin-top:0;font-size:.9em">${esc(s.n)} (nivel ${s.l}). El espacio se le descuenta a ${esc(c.name||'su jugador')} en su app.</p><div class="xbtns">${lv.map(([L,k])=>`<button data-z25l="${L}">Nivel ${L} · quedan ${k}</button>`).join('')||'<p class="muted">No le quedan espacios de ese nivel o más.</p>'}<button data-z25l="f">Sin gastar espacio (nivel ${s.l})</button><button data-z25l="0" class="ghost">Cancelar</button></div>`,{onClose:()=>fin(null)});
      b.querySelectorAll('[data-z25l]').forEach(y=>y.onclick=()=>{const v=y.dataset.z25l;if(v==='0'){fin(null);xClose();return}if(v==='f'){fin(s.l);xClose();return}const L=+v;if(!z25Slot({c,key:e.key,own:null},L))return;fin(L);xClose()})})}catch(er){return _mp.apply(this,arguments)}}}
try{GD_N.unshift(['✨','Golpe divino y Ataque furtivo con botón','Después de pegar cuerpo a cuerpo, al paladín le aparece abajo un botón ✨ Golpe divino por cada nivel de espacio que le queda; si no lo tocás, no se gasta nada. Lo mismo con 🗡️ Ataque furtivo para el pícaro. El master también los ve cuando tira con la mini hoja de un personaje, y al lanzar un hechizo de otro jugador elige el nivel del espacio, que se le descuenta a ese jugador.'])}catch(e){}
