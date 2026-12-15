/* ===== 🎯 Hechizos de un solo objetivo y Marca del cazador (dic 2026) =====
   - Un conjuro casero con el mismo nombre que uno del SRD (por ejemplo "Marca del cazador" o "Llamar al relámpago")
     se porta como el del SRD: si el del SRD es de un objetivo, no se vuelve un área en el mapa.
   - Un conjuro casero con concentración solo es área si su texto habla de un área (esfera, cono, cubo, línea, radio, muro, nube…).
   - Unos pocos conjuros del SRD de un objetivo o de utilidad no ponen área (Telequinesis, Ojo arcano y otros).
   - Marca del cazador: al lanzarla elegís a quién marcás; después, cada golpe con arma a esa criatura suma 1d6
     del tipo de daño del arma (el doble en crítico). Se termina al lanzarla de nuevo sobre otro, con ✖ o a la hora. */
const Z27={hm:{}};
const Z27_NOAREA=new Set(['telekinesis','arcane-eye','word-of-recall','magnificent-mansion','forbiddance','mirage-arcane']);
const Z27_ALIAS={'llamar al relampago':'call-lightning','llamar al rayo':'call-lightning','llamar relampagos':'call-lightning','invocar relampago':'call-lightning','invocar el relampago':'call-lightning',
  'marca de cazador':'hunters-mark','marca del cazador':'hunters-mark','marca cazador':'hunters-mark','espiritus guardianes':'spirit-guardians','rayo lunar':'moonbeam','haz de luna':'moonbeam'};
function z27Norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/^[^a-z0-9]+/,'').replace(/\s*\(.*$/,'').replace(/\s+(nv|nivel)\s*\d+.*$/,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function z27Srd(x){try{if(!x)return null;if(!x.custom)return SPI[x.i]||null;const n=z27Norm(x.n);if(!n)return null;if(Z27_ALIAS[n])return SPI[Z27_ALIAS[n]]||null;
  Z27.byN=Z27.byN||(()=>{const m={};(SPELLS||[]).forEach(s=>{if(s.n)m[z27Norm(s.n)]=s;if(s.e)m[z27Norm(s.e)]=s});return m})();return Z27.byN[n]||null}catch(e){return null}}
const Z27_AREA=/esfera|cono|cubo|l[ií]nea|cilindro|radio|emanaci|muro|pared|nube|niebla|[aá]rea|zona|alrededor|sphere|cone|cube|line|cylinder|radius|wall|cloud|fog|area|aura/i;
function z27AreaHint(x){return Z27_AREA.test([x.n,x.r,x.desc,x.note].join(' '))}
{const _c=auCand;auCand=function(x){try{if(x&&x.custom){const s=z27Srd(x);if(s)return _c({i:s.i});if(!z27AreaHint(x))return false}else if(x&&Z27_NOAREA.has(x.i))return false}catch(e){}return _c.apply(this,arguments)}}
{const _p=auPersist;auPersist=function(x){try{if(x&&x.custom){const s=z27Srd(x);if(s)return _p({i:s.i});if(!z27AreaHint(x))return false}else if(x&&Z27_NOAREA.has(x.i))return false}catch(e){}return _p.apply(this,arguments)}}
if(typeof xAreaFromSpell==='function'){const _x=xAreaFromSpell;xAreaFromSpell=function(sp){if(sp&&Z27_NOAREA.has(sp.i))return null;return _x.apply(this,arguments)}}

/* ---------- Marca del cazador ---------- */
const Z27_HM=/^\W*(marca del cazador|marca de cazador|hunter'?s mark)/i;
function z27TKey(t){return t?(t.t+':'+(t.key||'')+':'+t.id):''}
function z27HmKey(c,key){return (key||MESA.uid)+':'+(c&&c.id||'')}
function z27HmGet(c,key){const k=z27HmKey(c,key);const m=Z27.hm[k];if(!m)return null;if(Date.now()-m.at>3600*1000){delete Z27.hm[k];return null}return m}
function z27HmSave(){try{localStorage.setItem('z27hm',JSON.stringify(Z27.hm))}catch(e){}}
try{Z27.hm=JSON.parse(localStorage.getItem('z27hm')||'{}')||{}}catch(e){Z27.hm={}}
function z27HmSet(c,key,t){const k=z27HmKey(c,key);const old=Z27.hm[k];if(old&&old.tk&&(!t||old.tk!==z27TKey(t))){try{z27CnPut([old.tk],['marcado'],c.name||'',true,true)}catch(e){}}if(!t){delete Z27.hm[k];z27HmSave();return}Z27.hm[k]={tk:z27TKey(t),n:t.n||'',at:Date.now()};z27HmSave();
  try{z27CnPut([z27TKey(t)],['marcado'],c.name||'',false,true)}catch(e){}
  try{xMsg('🎯 '+(c.name||'')+' marca a '+(t.n||'su presa')+' con Marca del cazador: cada golpe con arma le suma 1d6.',{c:c.name||''})}catch(e){}toast('🎯 Marcaste a '+(t.n||'tu presa')+': cada golpe con arma le suma 1d6');try{z27HmChip()}catch(e){}}
/* quién lanza: tu personaje, o el de la mini hoja que tiene abierta el master */
function z27Who(o){try{if(typeof z25Who==='function'){const W=z25Who(o);if(W)return W}}catch(e){}try{if(S&&(!o.c||o.c===S.name))return{c:S,key:MESA.uid,own:true}}catch(e){}return null}
function z27IsCast(o){return o&&(o.k==='roll'||o.k==='dmg'||o.k==='atk')&&Z27_HM.test(o.l||'')&&!/\(daño /.test(o.l||'')&&!o.z27}
{const _pr=postRoll;postRoll=function(o){let cast=null;try{if(z27IsCast(o)){const W=z27Who(o);if(W){cast=W;const g=Array.isArray(o.g)?o.g:[];
      /* lanzarla no hace daño: marca a la criatura (el 1d6 sale después, al pegarle con un arma) */
      if(o.k==='dmg'){o.k='roll';o.l=String(o.l||'')+' (marca)'}
      const ask=()=>{try{pickTargets('roll','🎯 ¿A quién marcás con Marca del cazador?').then(t=>{if(t&&t.length)z27HmSet(W.c,W.key,t[0])})}catch(e){}};const had=z27HmGet(W.c,W.key);
      if(g.length)setTimeout(()=>z27HmSet(W.c,W.key,g[0]),60);else if(!had)setTimeout(ask,400);
      else setTimeout(()=>{try{z25Bar('🎯 Tu presa es '+(had.n||'la marcada')+':',[{t:'🎯 Marcar a otra criatura',tip:'Mueve la marca a otra criatura',go:()=>{ask();return false}}])}catch(e){}},300)}}}catch(e){}
  return _pr.apply(this,arguments)}}
/* después de cada golpe con arma: si le pegaste a tu presa marcada, suma 1d6 del tipo del arma */
{const _s=rxSmiteAsk;rxSmiteAsk=function(o,a){try{if(o&&a&&o.k==='dmg'&&!/^(Ataque furtivo|Golpe divino|Marca del cazador)/.test(o.l||'')){const W=z27Who(o);const m=W&&z27HmGet(W.c,W.key);const g=Array.isArray(o.g)?o.g:[];
      if(m){const t=g.find(t=>z27TKey(t)===m.tk);if(t){const crit=/\(crítico\)/.test(o.l||'')||!!o.cr;const q=rollFormula(crit?'2d6':'1d6');const dt=o.dt||a.dt||(typeof rxWdt==='function'?rxWdt(a.name):'')||'';
        setTimeout(()=>{try{postRoll({k:'dmg',l:'Marca del cazador'+(dt?' (daño '+dt+')':' (daño)'),t:q.t,d:q.txt,g:[t],dice:diceFromDetail(q.txt),dt,mg:!!o.mg,c:W.c.name||'',z27:1});toast('🎯 Marca del cazador: +'+q.t+(dt?' '+dt:''))}catch(e){}},200)}}}}catch(e){console.warn(e)}
  return _s.apply(this,arguments)}}
/* cartelito con la presa marcada y una ✖ para terminarla */
function z27HmChip(){let b=document.getElementById('z27Hm');let m=null,W=null;try{W=(typeof S!=='undefined'&&S)?{c:S,key:MESA.uid}:null;m=W&&z27HmGet(W.c,W.key)}catch(e){}
  if(!m||!MAP.open){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='z27Hm';b.style.cssText='position:fixed;left:8px;bottom:70px;z-index:60;background:rgba(20,28,18,.92);color:#eef1e6;border:1px solid #6b8a4a;border-radius:14px;padding:4px 10px;font-size:13px;display:flex;gap:6px;align-items:center';document.body.appendChild(b)}
  b.innerHTML='<span>🎯 Presa: '+esc(m.n||'marcada')+'</span><button type="button" class="ghost" style="padding:0 6px" title="Terminar la Marca del cazador">✖</button>';b.querySelector('button').onclick=()=>{z27HmSet(W.c,W.key,null);b.remove();toast('Terminó la Marca del cazador')}}
setInterval(()=>{try{z27HmChip()}catch(e){}},3000);
try{GD_N.push(['🎯','Marca del cazador','Al lanzarla elegís a quién marcás. Después, cada vez que le pegás con un arma, se suma sola 1d6 del tipo de daño del arma (2d6 en crítico). Abajo a la izquierda ves tu presa; con ✖ la terminás.'])}catch(e){}

/* ---------- 🧩 A mano en cada hechizo: tipo de daño (lista de los 13) y estados que pone ---------- */
const Z27_ST=['asustado','aturdido','cegado','envenenado','hechizado','incapacitado','paralizado','petrificado','apresado','agarrado','derribado','ensordecido','invisible','inconsciente','agotado','ralentizado','marcado'];
function z27DtSel(attr,val,blank){const v=typeof zDtNorm==='function'?(zDtNorm(val)||''):String(val||'');return `<select ${attr}><option value="">${esc(blank)}</option>${RX_DT.map(t=>`<option value="${esc(t)}" ${v===t?'selected':''}>${esc((RX_DTEM[t]||'')+' '+t)}</option>`).join('')}</select>`}
function z27StKeys(){try{const all=XCOND.map(c=>c[0]).filter(k=>!['muerto','estable','concentrado'].includes(k));return ['marcado',...all.filter(k=>k!=='marcado')]}catch(e){return Z27_ST}}
function z27StBox(x,idx){const on=new Set(Array.isArray(x.stM)?x.stM:[]);return `<div class="z27st">${z27StKeys().map(k=>{const c=(typeof XC!=='undefined'&&XC[k])||[k,'',k];return `<label class="muted" style="white-space:nowrap"><input type="checkbox" data-z27st="${idx}:${k}" ${on.has(k)?'checked':''}> ${esc(c[1]+' '+c[2])}</label>`}).join('')}</div>`}
{const _sb=spellBody;spellBody=function(x,idx){let h=_sb.apply(this,arguments);try{
    if(x.custom){h=h.replace(/<label>Tipo de daño<input data-spf="(\d+):dt"[^>]*><\/label>/,(m,i)=>`<label>Tipo de daño${z27DtSel(`data-spf="${i}:dt"`,x.dt,'— sin tipo —')}</label>`)}
    const s=x.custom?null:SPI[x.i];const has=(Array.isArray(x.stM)&&x.stM.length)||x.dtM;
    const dtRow=x.custom?'':`<label class="muted">Tipo de daño (a mano)${z27DtSel(`data-z27dt="${idx}"`,x.dtM,'Automático'+(s&&s.dt?' ('+s.dt+')':''))}</label>`;
    h+=`<details class="z27m" ${has?'open':''}><summary>🧩 A mano: ${x.custom?'':'tipo de daño y '}estados que pone</summary>${dtRow}<small class="muted">Estados que pone a los afectados (al lanzarlo te sale un botón para ponérselos):</small>${z27StBox(x,idx)}</details>`}catch(e){console.warn(e)}return h}}
document.addEventListener('change',ev=>{const t=ev.target;if(!t||!t.dataset)return;const d=t.dataset;try{
  if(d.z27st){const[i,k]=d.z27st.split(':');const x=S.spells[+i];if(!x)return;const L=new Set(Array.isArray(x.stM)?x.stM:[]);t.checked?L.add(k):L.delete(k);x.stM=[...L];if(!x.stM.length)delete x.stM;save()}
  else if(d.z27dt!=null){const x=S.spells[+d.z27dt];if(!x)return;if(t.value)x.dtM=t.value;else delete x.dtM;save()}}catch(e){console.warn(e)}},true);
/* qué hechizo de quién es esta tirada */
function z27SpOf(o,c){try{if(!c||!Array.isArray(c.spells))return null;const l=String(o.spf||o.l||'').replace(/^[^A-Za-zÁÉÍÓÚÑÜáéíóúñü¿¡]+/,'');let best=null,bl=0;
  c.spells.forEach(x=>{const s=x&&spData(x);const n=s&&s.n;if(n&&n.length>bl&&l.toLowerCase().startsWith(n.toLowerCase())){best=x;bl=n.length}});return best}catch(e){return null}}
Z27.stLast={};
{const _pr=postRoll;postRoll=function(o){let W=null,x=null;try{if(o&&!o.z27&&!o.nx&&(o.k==='dmg'||o.k==='atk'||o.k==='roll'||(o.k==='msg'&&o.spf))){W=z27Who(o);x=W&&z27SpOf(o,W.c);
      const dm=x&&(x.custom?(typeof zDtNorm==='function'?zDtNorm(x.dt):x.dt):x.dtM);
      if(dm&&o.k==='dmg'){o.dt=dm;const l=String(o.l||'');o.l=/\(daño [^)]*\)/.test(l)?l.replace(/\(daño [^)]*\)/,'(daño '+dm+')'):l+' (daño '+dm+')'}}}catch(e){}
  const r=_pr.apply(this,arguments);
  try{if(W&&x&&Array.isArray(x.stM)&&x.stM.length&&Array.isArray(o.g)&&o.g.length){const key=z27HmKey(W.c,W.key)+'|'+(spData(x)||{}).n;const tg=o.g.map(z27TKey).sort().join(',');const L=Z27.stLast[key];
      if(!(L&&L.tg===tg&&Date.now()-L.at<30000)){Z27.stLast[key]={tg,at:Date.now()};const names=o.g.map(t=>t.n||'').filter(Boolean).join(', ');const sts=x.stM.filter(k=>XC[k]);
        if(sts.length)setTimeout(()=>{try{z25Bar('🧩 '+(spData(x)||{}).n+':',[{t:'Poner '+sts.map(k=>XC[k][1]+' '+XC[k][2]).join(', ')+' a '+names,tip:'Si falló la salvación o le corresponde, tocá para ponerle el estado',go:()=>{z27CnPut(o.g.map(z27TKey),sts,W.c.name||'');return false}}])}catch(e){}},700)}}}catch(e){console.warn(e)}
  return r}}
/* poner estados: lo mío lo pongo yo; lo de otros (o las fichas, si no soy el master) va por mensaje a quien corresponde */
function z27CnApply(tk,sts,off){const p=cmbP(tk);if(!p)return false;let cn=p.cn;sts.forEach(k=>{cn=xCnSet(cn,k,off?null:0)});cmbPatch(tk,{cn});return true}
function z27CnPut(tks,sts,by,off,quiet){const loc=tks.filter(zEfMine),rem=tks.filter(tk=>!zEfMine(tk));loc.forEach(tk=>z27CnApply(tk,sts,off));
  const txt=sts.map(k=>XC[k][1]+' '+XC[k][2]).join(', ');const uq='q'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  if(quiet){if(rem.length)xMsg('🎯 '+(by||'')+(off?' saca ':' pone ')+txt+' a '+tks.map(cmbName).join(', '),{ev:'z27cn',tg:rem,sts,uq,off:off?1:0});return}
  xMsg('🧩 '+(by||'')+(off?' saca ':' pone ')+txt+' a '+tks.map(cmbName).join(', '),rem.length?{ev:'z27cn',tg:rem,sts,uq,off:off?1:0}:{});toast('🧩 Listo: '+txt)}
Z27.cnSeen=new Set();
{const _om=xOnMsg;xOnMsg=function(d){if(d&&d.ev==='z27cn'){try{if(!Z27.cnSeen.has(d.uq)&&Date.now()-(+d.at||Date.now())<6*3600*1000){Z27.cnSeen.add(d.uq);(d.tg||[]).filter(zEfMine).forEach(tk=>z27CnApply(tk,(d.sts||[]).filter(k=>XC[k]),!!d.off))}}catch(e){}return true}return _om.apply(this,arguments)}}
try{GD_N.push(['🧩','Hechizos a mano: tipo de daño y estados','En cada hechizo de la hoja abrís 🧩 A mano: elegís el tipo de daño de una lista (se usa para resistencias e inmunidades) y los estados que pone. Al lanzarlo sobre alguien te sale un botón para ponerle esos estados; el master los recibe solo si su app está abierta.'])}catch(e){}
