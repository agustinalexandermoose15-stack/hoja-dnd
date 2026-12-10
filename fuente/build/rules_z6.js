/* ================= 🎆 Efectos de hechizos y habilidades también en la vista 3D ================= */
/* el lienzo de efectos 2D (orbes, rayos, anillos, chispas, efectos de habilidades) se ve en 3D como una capa a la altura del pecho */
{const _l=z3Loop;z3Loop=function(){try{const Q=Z3.T;const cv=$('mapFx');if(Z3.on&&Q&&Q.root&&cv&&Q.box.style.display!=='none'){const T=THREE;const d=z3Dim();const act=!cv.hidden&&cv.width>2&&(SFX.raf||SFX.ps.length||SFX.orbs.length||SFX.rings.length||SFX.bolts.length||WFX.n());
    if(act){const k=d.gw+'x'+d.gh+'x'+cv.width+'x'+cv.height;if(!Q.fxPl||Q.fxPlK!==k){if(Q.fxPl){Q.root.remove(Q.fxPl);Q.fxPl.geometry.dispose();Q.fxPl.material.map.dispose();Q.fxPl.material.dispose()}const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
        Q.fxPl=new T.Mesh(new T.PlaneGeometry(d.gw,d.gh),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));Q.fxPl.rotation.x=-Math.PI/2;Q.fxPl.position.y=.95;Q.fxPl.renderOrder=10;Q.fxPl.raycast=()=>{};Q.root.add(Q.fxPl);Q.fxPlK=k}
      Q.fxPl.material.map.needsUpdate=true;Q.fxPl.visible=true}else if(Q.fxPl)Q.fxPl.visible=false}}catch(e){}return _l.apply(this,arguments)}}
/* en 3D los golpes y flechas ya se ven con su propia figura: del lienzo solo quedan los efectos de hechizos y habilidades */
{const _wd=wfxDraw;wfxDraw=function(cx){try{if(Z3.on&&Z3.T&&Z3.T.box.style.display!=='none'){WFX.sl.length=0;WFX.pr.length=0;WFX.tx.length=0}}catch(e){}return _wd.apply(this,arguments)}}
/* hechizos propios o retocados (que no son del libro): también tienen su efecto, por el tipo de daño o la escuela */
{const _ss=sfxSpell;sfxSpell=function(d){const r=_ss.apply(this,arguments);if(r||!d||d.k==='msg')return r;try{const l=String(d.l||'');if(!l)return null;const nm=String(d.c||'');
    const cs=[...(DB.chars||[]),...mapChars().map(e=>e.char)].filter(c=>c&&(!nm||c.name===nm||c.realName===nm));
    for(const c of cs)for(const x of(c.spells||[])){if(!x)continue;let s=null;try{s=spData(x)}catch(e){}const n=s&&s.n;if(!n||n.length<3)continue;if(l.startsWith(n)||l.startsWith(String(s.e||'~')))return{n,r:s.r||x.r||'',dt:s.dt||x.dt||'',d:s.d||x.d||'',l:+s.l||+x.l||0,sc:s.sc||''}}
    if(typeof KG!=='undefined'&&KG.sh)for(const o of Object.values(KG.sh)){if(o&&o.n&&l.startsWith(o.n))return{n:o.n,r:o.r||'',dt:o.dt||'',d:o.d||''}}}catch(e){}return null}}

/* ================= 🥷 Escondido o invisible: medio transparente también en 3D ================= */
function z3Ghost(o,mode){if(o.gm===mode)return;o.gm=mode;o.g.visible=mode!==2;const op=mode===1?.42:1;
  o.g.traverse(m=>{if(!(m.isMesh||m.isSprite)||!m.material||m===o.lab)return;const arr=Array.isArray(m.material)?m.material:[m.material];
    const na=arr.map(mt=>{if(mode===1&&!mt.userData.zgh){const c=mt.clone();c.userData.zgh=1;c.userData.orig=mt;c.transparent=true;c.opacity=(mt.opacity==null?1:mt.opacity)*op;c.depthWrite=false;return c}
      if(mode!==1&&mt.userData.zgh){const o2=mt.userData.orig;mt.dispose();return o2}return mt});m.material=Array.isArray(m.material)?na:na[0]})}
{const _l=z3Loop;let gt=0;z3Loop=function(){try{const now=performance.now();if(Z3.on&&Z3.T&&now-gt>300){gt=now;const boss=mapBoss();const L=tokList();
    Object.entries(Z3.toks).forEach(([k,o])=>{const t=L.find(q=>tkey(q)===k);if(!t)return;let cn={};try{cn=rfConds(t)}catch(e){}const inv='invisible' in cn,hid='escondido' in cn;const own=t.t==='c'?t.mine:(t.f.own===MESA.uid);const see=boss||own;
      let mode=0;if(inv)mode=see?1:2;if(hid){if(see)mode=Math.max(mode,1);else if(t.t==='f')mode=2;else mode=Math.max(mode,1)}z3Ghost(o,mode)})}}catch(e){}return _l.apply(this,arguments)}}

/* ================= 🎁 Lo que da el máster: con toda su descripción, cargas y los conjuros del objeto ================= */
function zHbDone(id){try{const s=JSON.parse(localStorage.getItem('zHbX')||'[]');if(s.includes(id))return true;s.push(id);localStorage.setItem('zHbX',JSON.stringify(s.slice(-300)));return false}catch(e){return false}}
{const _ha3=jHbApply;jHbApply=async function(H){const r=await _ha3.apply(this,arguments);try{if(!H||H.to!==MESA.uid||!H.it||H.it.v!==2||H.it.k==='conj')return r;const c=xMyChar(H.to,H.cid);if(!c||zHbDone('x'+H.id))return r;const h=H.it;
    c.inv=c.inv||[];let inv=c.inv.find(x=>x.hb===h.id);if(!inv){inv={name:h.name,qty:1,note:'',hb:h.id};c.inv.push(inv)}const it=Object.assign({},h);delete it.img;inv.it=it;inv.note=z5ItLines(h).slice(0,2).join(' · ').slice(0,200);
    const add=[];
    if(+h.ch>0){c.res=c.res||[];if(!c.res.some(x=>x.hb===h.id)){c.res.push({name:'🔋 '+h.name+(h.rec?' ('+(Z5.rec.find(x=>x[0]===h.rec)||[0,''])[1].toLowerCase()+(h.recF?': '+h.recF:'')+')':''),max:+h.ch,used:0,short:h.rec==='sr',hb:h.id});add.push(h.ch+' cargas en Recursos')}}
    const lines=String(h.spl||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);c.spells=c.spells||[];
    lines.forEach(line=>{const nm=line.replace(/\s*\(.*\)\s*$/,'').trim();const cost=(line.match(/\(([^)]*)\)/)||[])[1]||'';if(!nm)return;const s=SPELLS.find(x=>norm(x.n)===norm(nm)||norm(x.e)===norm(nm));const note='Del objeto «'+h.name+'»'+(cost?' · '+cost:'');
      if(s){if(!c.spells.some(x=>x.i===s.i))c.spells.push({i:s.i,prep:true,note,hb:h.id,fromItem:h.name})}
      else if(!c.spells.some(x=>x.custom&&norm(x.n||'')===norm(nm)))c.spells.push({i:'custom-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),custom:true,n:nm.slice(0,60),l:0,t:'1 acción',r:'',d:'',dmg:'',desc:'Se lanza con '+h.name+(cost?' ('+cost+')':'')+(h.dc?'. CD de salvación '+h.dc:'')+(h.atkS?'. Ataque de conjuro +'+String(h.atkS).replace(/^\+/,''):''),prep:true,note,hb:h.id,fromItem:h.name})});
    if(lines.length)add.push(lines.length+' conjuro'+(lines.length>1?'s':'')+' en Conjuros');
    xSave();xRefreshMine(c);try{if(S&&S.id===c.id){buildAll()}}catch(e){}if(add.length)setTimeout(()=>toast('🎁 '+h.name+': '+add.join(' y ')+'. Mirá «Habilidades de tus objetos» en el inventario'),1800)}catch(e){console.warn(e)}return r}}
/* sección en la hoja: habilidades de tus objetos */
function zObjAbHtml(c){const L=(c.inv||[]).filter(x=>x&&x.it);if(!L.length)return'';
  return`<div class="zObjAb"><h3>⚔️ Habilidades de tus objetos</h3>${L.map(x=>{const h=x.it;const lines=z5ItLines(h);const sp=(c.spells||[]).filter(s=>s.hb===h.id).map(s=>{let d=null;try{d=spData(s)}catch(e){}return(d&&d.n)||s.n||''}).filter(Boolean);const rs=(c.res||[]).find(r=>r.hb===h.id);
    return`<details class="zoa"><summary><b>${esc(h.name)}</b><small>${esc(lines[0]||'')}</small>${rs?`<span class="zoaC">🔋 ${Math.max(0,(+rs.max||0)-(+rs.used||0))}/${+rs.max||0}</span>`:''}</summary><div class="zoaB">${lines.slice(1).map(l=>`<p>${esc(l)}</p>`).join('')}${sp.length?`<p>📖 <b>Conjuros que te da:</b> ${esc(sp.join(', '))} (están en Conjuros)</p>`:''}${h.txt?`<p class="zoaT">${esc(h.txt)}</p>`:''}</div></details>`}).join('')}</div>`}
{const _bi=buildInv;buildInv=function(){const r=_bi.apply(this,arguments);try{const il=$('invList');if(!il)return r;let box=$('zObjAb');if(!box){box=document.createElement('div');box.id='zObjAb';il.after(box)}box.innerHTML=S?zObjAbHtml(S):''}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.zObjAb{margin-top:10px;border-top:1px dashed var(--line);padding-top:8px}.zObjAb h3{margin:0 0 6px;font-size:1em}.zoa{border:1px solid var(--line);border-radius:10px;padding:6px 10px;margin-bottom:6px}
.zoa summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}.zoa summary small{opacity:.75;font-size:.82em}.zoaC{margin-left:auto;font-weight:700;font-size:.9em}.zoaB p{margin:.35em 0;font-size:.9em;line-height:1.35}.zoaT{white-space:pre-wrap;opacity:.9}`;document.head.appendChild(st)}
GD_N.unshift(['🎁','Objetos del máster con todo','Cuando el máster te da un arma u objeto creado en 🧪 Objetos y hechizos, te llega con toda su descripción: en el inventario aparece «⚔️ Habilidades de tus objetos» con sus propiedades, bonos, cargas y texto. Si tiene cargas, se suman a Recursos (con su recarga), y si permite lanzar conjuros, se agregan a Conjuros con la nota «Del objeto…».']);
GD_N.unshift(['🎆','Efectos en 3D','En la vista 3D también se ven los efectos de los hechizos y habilidades (los del libro, los que creaste y los que retocaste): salen de tu personaje hacia el objetivo, con sus orbes, rayos, anillos y chispas. Si a un hechizo no le pusiste un efecto propio, usa el de su tipo de daño o escuela. Al gastar un espacio desde la hoja, te pregunta sobre quién lo lanzás, y el círculo mágico queda debajo de esa persona mientras dura. Escondido o invisible, tu figura se ve medio transparente (y los demás no te ven si sos invisible).']);
