/* rules_u: auras y áreas que duran (concentración), aplicar su efecto a quien elijas, e invocaciones con vida */
const AU={plc:null,tn:'',F:null};
const auW=(ch,fn)=>withChar(normalize(Object.assign({},ch)),fn);
function auAb(v){if(!v)return'';if(xAbName[v])return v;return xSvMap[String(v).trim()]||''}
function auNm(tk){const a=cmbSplit(tk);if(a.t==='f')return(MAP.fichas[a.id]||{}).name||'Ficha';const e=mapChars().find(x=>x.key===a.key&&x.char.id===a.id);return e?e.char.name||'':''}
function auCtl(t){return t&&(t.t==='c'?!!t.mine:(mapBoss()||(t.f&&t.f.ow&&t.f.ow===MESA.uid)))}
function auCasterTok(tk){const L=tokList();if(tk){const t=L.find(x=>xTk(x)===tk);if(t)return t}const s=curSelTok();if(s&&auCtl(s))return s;
  if(!VIEW&&S)return L.find(t=>t.t==='c'&&t.mine&&t.id===S.id)||null;return L.find(t=>t.t==='c'&&t.mine)||null}
function auLive(o){return !(o.a.co&&o.p.co!==o.a.n)}
function auAll(){const out=[];
  Object.entries(MAP.pos||{}).forEach(([key,d])=>Object.entries(d||{}).forEach(([id,p])=>{if(p&&Array.isArray(p.au))p.au.forEach(a=>{if(a&&a.sp&&!a.fx&&!a.fol)a.fol=1;if(a)out.push({tk:'c:'+key+':'+id,p,a,mine:key===MESA.uid,cn:auNm('c:'+key+':'+id)})})}));
  Object.entries(MAP.fichas||{}).forEach(([id,f])=>{if(f&&Array.isArray(f.au))f.au.forEach(a=>{if(a&&a.sp&&!a.fx&&!a.fol)a.fol=1;if(a)out.push({tk:'f::'+id,p:f,a,mine:mapBoss()||(!!f.ow&&f.ow===MESA.uid),cn:f.name||'Ficha'})})});
  return out.filter(auLive)}
function auFresh(o){return auAll().find(x=>x.tk===o.tk&&x.a.i===o.a.i)||null}
function auA(o){const a=o.a,fol=!!a.fol;const dg=fol&&MAP.drag&&MAP.drag.p&&MAP.drag.el&&MAP.drag.el._t&&xTk(MAP.drag.el._t)===o.tk?MAP.drag.p:null;return{sh:a.sh||'esf',ft:+a.ft||5,x:fol?(dg?dg.x:o.p.x):+a.x,y:fol?(dg?dg.y:o.p.y):+a.y,m:fol?mOf(o.p):(a.m||'main'),dx:a.dx||1,dy:a.dy||0,sp:'🌀 '+a.n,n:o.cn,at:Date.now(),au:1,mine:o.mine,self:fol?o.tk:null}}
function auPre(x,L,ch){const sr=!x.custom&&SPI[x.i];const s=x.custom?{n:x.n,l:+x.l||0}:sr;const K=(sr&&AU_KNOWN[sr.i])||{};const ar=sr?xAreaFromSpell(sr):null;
  const heal=x.custom?!!x.heal:!!(sr&&sr.hs&&!(sr.ds||sr.dc));let f=K.f!=null?K.f:'';
  if(!f){try{f=ch?auW(ch,()=>spFormula(x,L,heal)):spFormula(x,L,heal)}catch(e){f=''}}
  f=String(f||'').replace(/\s+/g,'');if(/MOD/.test(f)&&ch)f=f.replace(/MOD/g,String(auW(ch,()=>castMod())));
  return{n:s.n,sh:K.sh||(ar&&ar.sh)||'esf',ft:K.ft||(ar&&ar.ft)||15,fol:1,f,heal,dt:K.dt||(x.custom?x.dt:sr&&sr.dt)||'',
    sv:K.sv!=null?K.sv:auAb(x.custom?x.sv:sr&&sr.sv),half:K.half!=null?!!K.half:(sr?/mitad/.test(sr.ss||''):!!x.half),co:x.custom?!!(x.co||/concentr/i.test(x.d||'')):!!(sr&&sr.co)}}
function auAdd(tk,a){const p=cmbP(tk);if(!p)return;let list=(Array.isArray(p.au)?p.au:[]).filter(x=>x&&(!x.co||p.co===x.n));const o={};
  if(a.co){const had=p.co&&p.co!==a.n?p.co:'';list=list.filter(x=>!x.co);o.co=a.n;o.cn=xCnSet(p.cn,'concentrado',0);if(had)toast('🔮 Soltaste la concentración en '+had)}
  list.push(a);o.au=list.slice(-6);cmbPatch(tk,o)}
function auUpd(tk,i,patch){const p=cmbP(tk);if(!p)return;const old=(p.au||[]).find(x=>x&&x.i===i);const list=(p.au||[]).map(x=>x&&x.i===i?(patch?Object.assign({},x,patch):null):x).filter(Boolean);const o={au:list};
  if(!patch&&old&&old.co&&p.co===old.n){o.co=null;o.cn=xCnSet(p.cn,'concentrado',null)}cmbPatch(tk,o)}

/* ---- dibujo: se suman a las plantillas de área ---- */
{const _xd=xDraw;xDraw=function(){try{Object.keys(XS.areas).forEach(k=>{if(k.startsWith('_au'))delete XS.areas[k]});auAll().forEach((o,j)=>{XS.areas['_au'+j]=auA(o)})}catch(e){}return _xd.apply(this,arguments)}}

/* ---- crear aura (a mano o desde un hechizo) ---- */
async function auForm(pre){pre=pre||{};if(!MAP.open){toast('Abrí el mapa primero');return}
  const t=auCasterTok(pre.tk);if(!t)return toast('Poné tu personaje en el mapa (o elegí la ficha que lo lanza) y probá de nuevo');
  const tk=xTk(t);const own=t.t==='c'&&t.mine?DB.chars.find(c=>c.id===t.id)||null:null;const ch=own||(t.t==='c'?t.c:null);
  const sps=ch?(ch.spells||[]).map((x,i)=>({x,i,s:spData(x)})).filter(o=>o.s&&auCand(o.x)):[];
  const srd=!ch?SPELLS.filter(s=>auCand({i:s.i})).map(s=>({x:{i:s.i},i:-1,s})):[];
  const list=sps.concat(srd).sort((a,b)=>a.s.l-b.s.l||String(a.s.n).localeCompare(b.s.n));
  const dc0=ch?auW(ch,()=>8+pb()+castMod()):13;const preI=pre.spIdx!=null?list.findIndex(o=>o.i===pre.spIdx):-1;
  const who=esc(t.t==='f'?t.f.name||'la ficha':t.c.name||'el personaje');
  const html=`${list.length?`<label>Desde un hechizo<select name="sp"><option value="">— a mano (sin hechizo) —</option>${list.map((o,j)=>`<option value="${j}"${j===preI?' selected':''}>${esc(o.s.n)}${o.s.l?' (nv '+o.s.l+')':''}</option>`).join('')}</select></label>`:''}
    <label class="auLv" hidden>Espacio que gastás<select name="lv"></select></label>
    <label>Nombre<input name="n" maxlength="40" value="Aura" required></label>
    <div class="auG"><label>Forma<select name="sh">${Object.entries(XSH).map(([k,v])=>`<option value="${k}">${v[0]} ${v[1]}</option>`).join('')}</select></label>
    <label>Tamaño (pies)<input name="ft" type="number" min="5" max="300" step="5" value="15"></label></div>
    <label class="auC"><input type="checkbox" name="fol" checked> Se mueve con ${who} (si no, queda fija donde la pongas)</label>
    <div class="auG"><label>Dados<input name="f" placeholder="ej: 3d8 · vacío = sin dados"></label>
    <label>Efecto<select name="heal"><option value="0">💥 Daño</option><option value="1">💚 Curación</option></select></label>
    <label>Tipo de daño<input name="dt" maxlength="24" placeholder="ej: radiante"></label>
    <label>Salvación<select name="sv"><option value="">— sin salvación —</option>${Object.entries(xAbName).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label>
    <label>CD<input name="dc" type="number" min="1" max="40" value="${dc0}"></label>
    <label>Si la supera<select name="half"><option value="1">Recibe la mitad</option><option value="0">No recibe nada</option></select></label></div>
    <label class="auC"><input type="checkbox" name="co"> 🔮 Concentración (se va sola si la perdés)</label>`;
  let F=null;
  const fill=(e,o,L)=>{const P=auPre(o.x,L,ch);e.n.value=P.n;e.sh.value=P.sh;e.ft.value=P.ft;e.fol.checked=!!P.fol;e.f.value=P.f||'';e.heal.value=P.heal?'1':'0';e.dt.value=P.dt||'';e.sv.value=P.sv||'';e.half.value=P.half?'1':'0';e.co.checked=!!P.co};
  const v=await cmbForm('🌀 Aura o área',html,'Poner en el mapa',f=>{F=f;const e=f.elements;const sp=e.sp;if(!sp)return;const lvW=f.querySelector('.auLv');
    if(sp.value!==''){const o=list[+sp.value];
      if(sp._v!==sp.value){sp._v=sp.value;const on=o.i>=0&&o.s.l>0;lvW.hidden=!on;if(on){e.lv.innerHTML=lvlOpts(o.s.l,own||ch);if(pre.L&&[...e.lv.options].some(q=>+q.value===pre.L))e.lv.value=String(pre.L)}fill(e,o,on?+e.lv.value:o.s.l);e.lv._v=e.lv.value}
      else if(e.lv._v!==e.lv.value){e.lv._v=e.lv.value;e.f.value=auPre(o.x,+e.lv.value,ch).f||''}}
    else if(sp._v){sp._v='';lvW.hidden=true}});
  if(!v||!F)return;const e=F.elements;const o=v.sp!=null&&v.sp!==''?list[+v.sp]:null;let L=0;
  if(o&&o.i>=0&&o.s.l>0){L=+v.lv||o.s.l;if(own&&!spSpend(o.i,L,own))return}
  const a={i:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),n:String(v.n||'Aura').trim().slice(0,40)||'Aura',sh:XSH[v.sh]?v.sh:'esf',ft:Math.max(5,Math.min(300,Math.round(+v.ft||15))),fol:e.fol.checked?1:0,
    f:String(v.f||'').replace(/\s+/g,'').slice(0,40),heal:v.heal==='1'?1:0,dt:String(v.dt||'').slice(0,24),sv:xAbName[v.sv]?v.sv:'',dc:Math.max(1,Math.min(40,Math.round(+v.dc||13))),half:v.half==='1'?1:0,co:e.co.checked?1:0,dx:1,dy:0,at:Date.now()};
  if(o&&o.x)a.sp=o.x.i;if(L)a.lv=L;if(!a.fol){a.fx=1;a.x=t.p.x;a.y=t.p.y;a.m=MAP.view||'main'}
  auAdd(tk,a);
  if(!a.fol){AU.plc={tk,i:a.i};toast('👆 Tocá el mapa donde va el centro de '+a.n)}else toast('🌀 '+a.n+' activa'+(a.co?' (concentración)':'')+'. En combate te aviso cuando alguien empiece su turno adentro');
  xMsg('🌀 '+auNm(tk)+' crea '+a.n+' ('+a.ft+' pies)')}

/* ---- aplicar el efecto a los que están adentro ---- */
function auRoll(o){const a=o.a;const f=String(a.f||'0');const c=o.tk.startsWith('c:')&&o.mine?DB.chars.find(x=>x.id===cmbSplit(o.tk).id):null;return c?auW(c,()=>rollFormula(f)):rollFormula(f.replace(/MOD/g,'0'))}
async function auApply(o,preTk){const fr=o&&auFresh(o);if(!fr)return toast('Esa área ya no está');o=fr;const A=auA(o);
  if(A.m!==(MAP.view||'main'))return toast('El área está en otro mapa');const toks=xAreaToks(A);const a=o.a;
  if(!toks.length)return toast('No hay nadie adentro de '+a.n);
  const foe=t=>o.tk.startsWith('f:')&&!(MAP.fichas[cmbSplit(o.tk).id]||{}).ow?t.t==='c':t.t==='f'&&!t.f.ow;
  const eff=a.f?`${a.heal?'💚 Cura':'💥 Daño'} ${esc(a.f)}${a.dt?' '+esc(a.dt):''}`:'';const svT=a.sv?`salvación de ${xAbName[a.sv]} CD ${a.dc}${a.f&&!a.heal?(a.half?' (mitad si la supera)':' (nada si la supera)'):''}`:'';
  const html=`<p class="muted" style="margin:0 0 6px">${[eff,svT].filter(Boolean).join(' · ')||'Sin dados: solo marca a quién agarra'}</p><p style="margin:0 0 4px">¿A quiénes afecta?</p>`+
    toks.map((t,j)=>`<label class="auChk"><input type="checkbox" data-auj="${j}" ${(preTk?xTk(t)===preTk:foe(t))?'checked':''}> ${esc(t.t==='f'?((t.f.img?'':(t.f.em||''))+' '+(t.f.name||'Ficha')):t.c.name||'')}</label>`).join('');
  let F=null;const v=await cmbForm('🌀 '+esc(a.n),html,a.sv?'🛡️ Pedir salvación':a.heal?'💚 Curar':'⚡ Aplicar',f=>{F=f});if(!v||!F)return;
  const sel=toks.filter((t,j)=>{const c=F.querySelector(`[data-auj="${j}"]`);return c&&c.checked});if(!sel.length)return toast('No elegiste a nadie');
  const tg=sel.map(t=>({t:t.t,key:t.key||'',id:t.id,n:t.t==='f'?t.f.name||'Ficha':t.c.name||''}));
  let total=0,txt='';if(a.f){const r0=auRoll(o);total=r0.t;txt=r0.txt}
  if(a.sv&&!a.heal){const S1={id:'sv'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),ab:a.sv,dc:+a.dc||13,dmg:total,dtx:txt,half:!!a.half,why:String(a.n).slice(0,40),tg,by:o.cn};
    xMsg(`🌀 ${a.n}: salvación de ${xAbName[a.sv]} CD ${S1.dc} para ${tg.map(t=>t.n).join(', ')}${total?' · daño '+total+' ('+txt+')':''}`,{ev:'sv',S:S1});xSvResolve(S1,true);toast('🌀 '+a.n+(total?': '+total+' de daño':'')+' · salvación pedida');return}
  if(!a.f){xMsg('🌀 '+a.n+' afecta a '+tg.map(t=>t.n).join(', '));return toast('🌀 Marcados: '+tg.map(t=>t.n).join(', '))}
  try{postRoll({k:a.heal?'heal':'dmg',l:a.n+(a.heal?' (curación)':' (daño'+(a.dt?' '+a.dt:'')+')'),t:total,d:txt,g:tg,dice:diceFromDetail(txt),c:o.cn})}catch(e){}
  toast(`${a.heal?'💚':'⚡'} ${a.n}: ${total} a ${tg.map(t=>t.n).join(', ')}`)}

/* ---- en combate: avisa cuando alguien empieza el turno adentro ---- */
async function auTurn(){const T=cmbT();if(!T||!MAP.open||T.map!==(MAP.view||'main'))return;const k=T.cid+':'+cmbTN(T);if(AU.tn===k)return;AU.tn=k;const e=cmbCurE(T);if(!e)return;
  for(const o of auAll().filter(x=>x.mine&&(x.a.f||x.a.sv))){if(o.tk===e.tk)continue;const A=auA(o);if(A.m!==(MAP.view||'main'))continue;
    if(!xAreaToks(A).some(t=>xTk(t)===e.tk))continue;
    const ok=await cmbAsk('🌀 '+esc(o.a.n),`<b>${esc(e.n||'')}</b> empieza su turno adentro de ${esc(o.a.n)}${o.mine&&o.tk.startsWith('f:')?' ('+esc(o.cn)+')':''}. ¿Le aplicás el efecto?`,'⚡ Sí','No');
    if(ok)await auApply(o,e.tk);break}}
{const _om=cmbOnMeta;cmbOnMeta=function(){const prev=CMB.note;const r=_om.apply(this,arguments);try{if(prev!==null&&CMB.note!==prev)setTimeout(()=>{auTurn().catch(()=>{})},400)}catch(e){}return r}}

/* ---- mover / girar / quitar ---- */
function auMove(o){AU.plc={tk:o.tk,i:o.a.i};toast('👆 Tocá el mapa donde va el centro de '+o.a.n)}
function auRot(o){const a=o.a,c=Math.SQRT1_2;const dx=a.dx||1,dy=a.dy||0;auUpd(o.tk,a.i,{dx:+(dx*c-dy*c).toFixed(4),dy:+(dx*c+dy*c).toFixed(4)})}
function auRemove(o){auUpd(o.tk,o.a.i,null);xMsg('🧹 Se terminó '+o.a.n+' de '+o.cn);toast('🧹 Quitaste '+o.a.n)}
document.addEventListener('pointerdown',e=>{if(!AU.plc||!MAP.open)return;const st=$('mapStage');if(!st||!st.contains(e.target))return;e.preventDefault();e.stopPropagation();
  const p=stageXY(e);const P=AU.plc;AU.plc=null;auUpd(P.tk,P.i,{fol:0,x:+p.x.toFixed(4),y:+p.y.toFixed(4),m:MAP.view||'main'});toast('📍 Listo')},true);

/* ---- invocaciones: fichas del jugador, con vida, que maneja él ---- */
{const _tl=tokList;tokList=function(){const out=_tl.apply(this,arguments);if(MESA.uid)out.forEach(t=>{if(t.t==='f'&&t.f.ow&&t.f.ow===MESA.uid)t.mv=true});return out}}
const SUM_PRE=[['ward','🛡️','Custodia arcana (guardián del mago)'],['faith','👼','Guardián de la fe'],['weap','🗡️','Arma espiritual'],['fam','🦉','Familiar'],['beast','🐺','Bestia invocada'],['undead','💀','No muerto animado'],['elem','🔥','Elemental'],['free','✨','Otra invocación']];
async function auSummon(tk){if(!MAP.open)return toast('Abrí el mapa primero');const t=auCasterTok(tk);if(!t)return toast('Poné tu personaje en el mapa (o elegí la ficha que invoca)');
  const ch=t.t==='c'?(t.mine&&DB.chars.find(c=>c.id===t.id))||t.c:null;const ward=ch?auW(ch,()=>Math.max(1,2*lvl()+mod('int'))):10;
  const def={ward:[ward,''],faith:[0,''],weap:[0,''],fam:[1,11],beast:[11,13],undead:[13,8],elem:[90,15],free:[10,12]};
  const html=`<label>Qué es<select name="k">${SUM_PRE.map(p=>`<option value="${p[0]}">${p[1]} ${p[2]}</option>`).join('')}</select></label>
    <label>Nombre<input name="n" maxlength="40"></label>
    <div class="auG"><label>Dibujo<select name="em">${['🛡️','👼','🗡️','🦉','🐈','🐺','🦅','🐍','💀','🔥','💧','🌪️','🪨','🐻','🕷️','✨','👻','🧿'].map(x=>`<option>${x}</option>`).join('')}</select></label>
    <label>Puntos de vida<input name="hp" type="number" min="0" max="999" placeholder="0 = sin vida"></label><label>CA<input name="ac" type="number" min="0" max="40"></label>
    <label>Tamaño<select name="s"><option value=".045">Chico</option><option value=".06" selected>Mediano</option><option value=".1">Grande</option></select></label></div>
    <p class="muted" style="font-size:.85em;margin:4px 0">Después tocalo en el mapa para moverlo, cambiarle la vida o ponerle una imagen (🖼️ Imagen). Los demás le pueden pegar como a cualquier ficha.</p>`;
  const v=await cmbForm('🐾 Invocar',html,'Poner en el mapa',f=>{const e=f.elements;if(e.k._v===e.k.value)return;e.k._v=e.k.value;const P=SUM_PRE.find(p=>p[0]===e.k.value);const d=def[e.k.value]||[10,12];e.n.value=P[2].replace(/ \(.*\)/,'');e.em.value=P[1];e.hp.value=d[0]||'';e.ac.value=d[1]||''});
  if(!v)return;const hp=Math.max(0,Math.min(999,Math.round(+v.hp||0)));const id='sm'+Date.now().toString(36)+Math.random().toString(36).slice(2,4);
  const o={x:Math.min(.97,t.p.x+.05),y:t.p.y,s:Math.max(.03,Math.min(.12,+v.s||.06)),m:MAP.view||'main',name:String(v.n||'Invocación').trim().slice(0,40)||'Invocación',em:v.em||'✨',sum:1,ow:MESA.uid||'',own:(ch&&ch.name)||(t.f&&t.f.name)||myName()};
  if(hp){o.hp=hp;o.hpMax=hp}if(+v.ac)o.ac=Math.round(+v.ac);
  if(v.k==='faith')o.au=[{i:'a'+Date.now().toString(36),n:'Guardián de la fe',sh:'esf',ft:10,fol:1,f:'20',heal:0,dt:'radiante',sv:'dex',dc:ch?auW(ch,()=>8+pb()+castMod()):13,half:1,co:0,dx:1,dy:0,at:Date.now()}];
  setFicha(id,o);xMsg('🐾 '+o.own+' invoca '+o.name);toast('🐾 '+o.name+' en el mapa: arrastralo adonde va')}

/* ---- panel ---- */
function auHub(tk){if(!MAP.open){toast('Abrí el mapa primero');return}
  const mine=auAll().filter(o=>o.mine||mapBoss());const sums=Object.entries(MAP.fichas||{}).filter(([id,f])=>f&&f.sum&&(f.ow===MESA.uid||mapBoss()));
  let h=`<div class="xbtns"><button data-uh="new">➕ Agregar aura o área</button><button data-uh="sum">🐾 Invocar criatura o guardián</button></div><h4 class="auH">🌀 Activas</h4>`;
  h+=mine.length?mine.map((o,j)=>`<div class="auRow"><div><b>${esc(o.a.n)}</b> <small>${esc(o.cn)} · ${o.a.ft} pies${o.a.fol?' · lo sigue':' · fija'}${o.a.co?' · 🔮':''}${o.a.f?' · '+(o.a.heal?'💚 ':'💥 ')+esc(o.a.f):''}${o.a.sv?' · salv. '+xAbName[o.a.sv]+' CD '+o.a.dc:''}</small></div><div class="xbtns"><button data-ua="ap:${j}">⚡ Aplicar</button><button data-ua="fol:${j}">${o.a.fol?'📌 Dejar fija':'🔗 Que me siga'}</button>${o.a.fol?'':`<button data-ua="mv:${j}">📍 Mover</button>`}${(o.a.sh==='linea'||o.a.sh==='cono')?`<button data-ua="rot:${j}">↻ Girar</button>`:''}<button data-ua="rm:${j}">🧹 Quitar</button></div></div>`).join(''):'<p class="muted">No tenés ninguna activa.</p>';
  if(sums.length)h+=`<h4 class="auH">🐾 Invocaciones</h4>`+sums.map(([id,f])=>`<div class="auRow"><div><b>${f.img?'':esc(f.em||'')} ${esc(f.name||'')}</b> <small>${+f.hpMax?`❤️ ${+f.hp||0}/${+f.hpMax}`:'sin vida'}${f.ac?' · CA '+f.ac:''}${f.own?' · de '+esc(f.own):''}</small></div><div class="xbtns"><button data-us="sel:${id}">👆 Elegir</button><button data-us="del:${id}">🗑️ Quitar</button></div></div>`).join('');
  h+=`<p class="muted" style="font-size:.85em">En combate, cuando alguien empieza su turno adentro de tu área, te pregunto si le aplicás el efecto.</p>`;
  const b=xModal('🌀 Auras, áreas e invocaciones',h,{});
  b.querySelectorAll('[data-uh]').forEach(x=>x.onclick=()=>{xClose();x.dataset.uh==='new'?auForm({tk}):auSummon(tk)});
  b.querySelectorAll('[data-ua]').forEach(x=>x.onclick=()=>{const[k,j]=x.dataset.ua.split(':');const o=mine[+j];xClose();if(k==='ap')auApply(o);else if(k==='fol'){const p0=cmbP(o.tk)||{};auUpd(o.tk,o.a.i,o.a.fol?{fol:0,fx:1,x:+(+p0.x).toFixed(4),y:+(+p0.y).toFixed(4),m:mOf(p0)}:{fol:1,fx:0});toast(o.a.fol?'📌 '+o.a.n+' queda fija donde está':'🔗 '+o.a.n+' ahora se mueve con '+o.cn)}else if(k==='mv')auMove(o);else if(k==='rot'){auRot(o);auHub(tk)}else auRemove(o)});
  b.querySelectorAll('[data-us]').forEach(x=>x.onclick=()=>{const[k,id]=x.dataset.us.split(':');xClose();if(k==='del'){const f=MAP.fichas[id]||{};setFicha(id,null);toast('🗑️ Quitaste '+(f.name||'la invocación'));return}
    const t=tokList().find(q=>q.t==='f'&&q.id===id);if(t)try{selectTok(t)}catch(e){}else toast('Está en otro mapa')})}

/* ---- botones en la hoja del mapa y en la hoja ---- */
{const _omi=openMini;openMini=function(key,id){const r=_omi.apply(this,arguments);try{auMini(key,id)}catch(e){}return r}}
function auMini(key,id){const box=$('mapMini');if(!box||box.hidden)return;const e=mapChars().find(x=>x.key===key&&x.char.id===id);if(!e||!zCtl(e))return;const tk='c:'+key+':'+id;
  const act=auAll().filter(o=>o.tk===tk);const ch=DB.chars.find(c=>c.id===id)||e.char;const cand=(ch.spells||[]).map((x,i)=>({x,i,s:spData(x)})).filter(o=>o.s&&auCand(o.x));
  const d=document.createElement('div');d.className='auMini';
  d.innerHTML=`<div class="msH">🌀 Auras e invocaciones</div><div class="msChips">`+act.map((o,j)=>`<button data-aum="ap:${j}" title="Aplicar a los que están adentro">⚡ ${esc(o.a.n)}</button><button data-aum="off:${j}" class="ghost" title="Desactivar ${esc(o.a.n)}">🛑 Desactivar</button>`).join('')+cand.map(o=>`<button data-aum="sp:${o.i}" title="Dejar el área en el mapa">🌀 ${esc(o.s.n)}</button>`).join('')+`<button data-aum="new">➕ Aura a mano</button><button data-aum="sum">🐾 Invocar</button><button data-aum="hub" title="Ver todas">⚙️</button></div>`;
  const roll=$('msRoll');if(roll&&roll.parentNode===box)box.insertBefore(d,roll);else box.appendChild(d);
  d.querySelectorAll('[data-aum]').forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.aum.split(':');if(k==='ap')auApply(act[+i]);else if(k==='off'){auRemove(act[+i]);setTimeout(()=>{try{openMini(key,id)}catch(x){}},400)}else if(k==='sp')auForm({tk,spIdx:+i});else if(k==='new')auForm({tk});else if(k==='sum')auSummon(tk);else auHub(tk)})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-aunew]');if(!b||VIEW)return;const idx=+b.dataset.aunew;const L=slotLvlOf(idx);
  const go=()=>{const t=tokList().find(q=>q.t==='c'&&q.mine&&q.id===S.id);if(!t)return toast('Primero poné a '+(S.name||'tu personaje')+' en el mapa');auForm({tk:xTk(t),spIdx:idx,L})};
  if(!MAP.open){try{openMap()}catch(x){}setTimeout(go,900)}else go()});
(function(){const st=document.createElement('style');st.textContent=`.auRow{border:1px solid var(--line);border-radius:10px;padding:6px 8px;margin:6px 0}.auRow small{color:var(--mut)}.auRow .xbtns{margin-top:4px}
.auG{display:grid;grid-template-columns:1fr 1fr;gap:6px}.auC{display:flex!important;flex-direction:row!important;gap:6px;align-items:center;font-size:.9em}.auC input{width:auto}
.auChk{display:flex!important;flex-direction:row!important;gap:8px;align-items:center;padding:3px 0}.auChk input{width:auto}.auH{margin:10px 0 2px;font-size:.95em}.auMini .msChips button{white-space:nowrap}`;document.head.appendChild(st)})();

/* el aura que sigue al personaje se mueve mientras lo arrastrás */
{const _cd=cmbDragTip;cmbDragTip=function(el,t,mode,p){const r=_cd.apply(this,arguments);try{if(auAll().some(o=>o.tk===xTk(t)&&o.a.fol))xDraw()}catch(e){}return r}}
