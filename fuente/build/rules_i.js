/* =================== rules_i: multiclase =================== */
/* S.level = nivel de la clase principal (S.cls); S.mc = [{cls,sub,level}] las demás clases.
   Competencia, XP y encuentros usan el nivel total (totLvl); los rasgos de cada clase usan su propio nivel. */
const MC_FULL=['Bardo','Clérigo','Druida','Hechicero','Mago'];
const MC_REQ={'Bárbaro':'FUE 13','Bardo':'CAR 13','Brujo':'CAR 13','Clérigo':'SAB 13','Druida':'SAB 13','Explorador':'DES 13 y SAB 13','Guerrero':'FUE 13 o DES 13','Hechicero':'CAR 13','Mago':'INT 13','Monje':'DES 13 y SAB 13','Paladín':'FUE 13 y CAR 13','Pícaro':'DES 13','Mecanista Rúnico':'INT 13'};
function mcAll(c){return[{cls:c.cls,sub:c.sub||'',level:Math.max(1,+c.level||1),i:-1}].concat(mcList(c).map((m,i)=>({cls:m.cls,sub:m.sub||'',level:+m.level||1,i})))}
/* nivel de lanzador combinado (regla de multiclase del SRD) */
function mcCastPart(k,s,L){if(MC_FULL.includes(k))return L;if(k==='Paladín'||k==='Explorador')return Math.floor(L/2);if(k==='Mecanista Rúnico')return Math.ceil(L/2);
  if((k==='Pícaro'||k==='Guerrero')&&/arcano|Guardia de los Sellos|Saeta Hechizada|Ladrón de Runas/i.test(s||''))return Math.floor(L/3);return 0}
function mcSlots(c){const all=mcAll(c);const casters=all.filter(x=>x.cls!=='Brujo'&&mcCastPart(x.cls,x.sub,x.level)>0&&rxSlotsFor({cls:x.cls,sub:x.sub},x.level));
  const o={};for(let i=1;i<=9;i++)o[i]=0;let any=false;
  if(casters.length===1){const one=rxSlotsFor({cls:casters[0].cls,sub:casters[0].sub},casters[0].level);if(one){for(let i=1;i<=9;i++)o[i]=+one[i]||0;any=true}}
  else if(casters.length>1){const cl=Math.min(20,casters.reduce((a,x)=>a+mcCastPart(x.cls,x.sub,x.level),0));if(cl>0){const row=RX_SLOTS[cl-1]||[];for(let i=1;i<=9;i++)o[i]=row[i-1]||0;any=true}}
  const wl=all.find(x=>x.cls==='Brujo');if(wl){const p=rxSlotsFor({cls:'Brujo'},wl.level);if(p){for(let i=1;i<=9;i++)o[i]+=+p[i]||0;any=true}}
  return any?o:null}
function mcApplySlots(c){const sl=mcSlots(c);if(!sl)return false;c.slots=c.slots||{};let ch=false;
  for(let i=1;i<=9;i++){const o=c.slots[i]||{max:0,used:0};if((sl[i]||+o.max)&&+o.max!==sl[i]){c.slots[i]={max:sl[i],used:Math.min(+o.used||0,sl[i])};ch=true}}return ch}
/* rasgos y ataques de todas las clases */
const _mcFeats=rxFeats;rxFeats=function(c){const out=_mcFeats(c);if(!c||!mcList(c).length)return out;
  mcList(c).forEach(m=>{const L=+m.level||1;(RX_F[m.cls]||[]).filter(f=>f[0]<=L&&(!f[5]||rxRe(f[5]).test(m.sub||''))).forEach(f=>{if(!out.some(g=>g[2]===f[2]))out.push(f)})});return out};
const _mcAtkN=rxAttacksN;rxAttacksN=function(c){let n=_mcAtkN(c);if(c)mcList(c).forEach(m=>{n=Math.max(n,_mcAtkN({cls:m.cls,sub:m.sub,level:m.level}))});return n};
const _mcAvg=avgHp;avgHp=function(){const a=_mcAvg();if(a==null||!mcList(S).length)return a;const cm=mod('con');return a+mcList(S).reduce((t,m)=>{const K=CLASSES[m.cls];const hd=K?K.hd:8;return t+(+m.level||0)*(hd/2+1+cm)},0)};
/* caja de multiclase debajo de la clase */
function mcHd(c){const g={};mcAll(c).forEach(x=>{const K=CLASSES[x.cls];const hd=K?K.hd:8;g[hd]=(g[hd]||0)+x.level});return Object.keys(g).sort((a,b)=>b-a).map(h=>g[h]+'d'+h).join(' + ')}
function mcRender(){const info=$('classInfo');if(!info||!S)return;let box=$('mcBox');if(!box){info.insertAdjacentHTML('afterend','<div id="mcBox"></div>');box=$('mcBox')}
  const lock=!!VIEW;const l=Array.isArray(S.mc)?S.mc:[];
  const lab=document.querySelector('input[data-f="level"]');if(lab){const t=lab.closest('label').firstChild;if(t&&t.nodeType===3)t.nodeValue=l.length&&S.cls?'Nivel de '+(zpN(S,'cls')||S.cls):'Nivel'}
  if(!S.cls){box.innerHTML='';return}
  const clsOpts=cur=>`<option value="">— Clase —</option>`+Object.keys(CLASSES).filter(k=>k!==S.cls).map(k=>`<option ${k===cur?'selected':''}>${esc(k)}</option>`).join('');
  const subOpts=(k,cur)=>{const s=(CLASSES[k]||{}).sub||[];return`<option value="">— Subclase —</option>`+s.map(x=>`<option ${x===cur?'selected':''}>${esc(x)}</option>`).join('')+(cur&&!s.includes(cur)?`<option selected>${esc(cur)}</option>`:'')};
  let h='';if(l.length){h+=`<div class="mcHead">🧬 <b>Multiclase</b> · nivel total <b>${totLvl(S)}</b> · competencia <b>+${pb()}</b> · dados de golpe ${mcHd(S)}</div>`;
    h+=l.map((m,i)=>`<div class="mcRow"><select data-mc="cls" data-i="${i}" ${lock?'disabled':''}>${clsOpts(m.cls)}</select><select data-mc="sub" data-i="${i}" ${lock?'disabled':''}>${subOpts(m.cls,m.sub)}</select><label class="mcLv">Nivel<input type="number" min="1" max="19" data-mc="level" data-i="${i}" value="${+m.level||1}" ${lock?'disabled':''}></label>${lock?'':`<button type="button" class="ghost mini" data-mc="del" data-i="${i}" title="Quitar esta clase">✕</button>`}</div>`).join('');
    const sl=mcSlots(S);if(sl){const t=[];for(let i=1;i<=9;i++)if(sl[i])t.push('nv '+i+': '+sl[i]);h+=`<div class="mcSl">✨ Espacios de conjuro combinados: ${t.join(' · ')}${lock?'':' <button type="button" class="ghost mini" data-mc="slots">Aplicar</button>'}</div>`}}
  if(!lock&&totLvl(S)<20)h+=`<button type="button" class="ghost mini" data-mc="add">🧬 ${l.length?'Sumar un nivel en otra clase':'Multiclase: sumar otra clase'}</button>`;
  if(box._h!==h){box._h=h;box.innerHTML=h}}
(function(){const css=`#mcBox{margin:8px 0 0;display:flex;flex-direction:column;gap:6px}#mcBox .mcHead{font-size:.92em}#mcBox .mcRow{display:flex;gap:6px;flex-wrap:wrap;align-items:end}
#mcBox .mcRow select{flex:1;min-width:120px}#mcBox .mcLv{display:flex;flex-direction:column;font-size:.8em;width:70px}#mcBox .mcSl{font-size:.88em;opacity:.9}#mcBox>button{align-self:flex-start}`;
  const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
document.addEventListener('change',e=>{const t=e.target;if(!t.closest||!t.closest('#mcBox')||VIEW||!S)return;const k=t.dataset.mc,i=+t.dataset.i;const m=(S.mc||[])[i];if(!m)return;
  if(k==='cls'){if(!t.value)return;m.cls=t.value;m.sub=''}else if(k==='sub')m.sub=t.value;
  else if(k==='level'){const free=20-(totLvl(S)-(+m.level||1));m.level=Math.max(1,Math.min(free,+t.value||1))}
  mcApplySlots(S);buildAll();save()});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mcBox button');if(!b||VIEW||!S)return;const k=b.dataset.mc;
  if(k==='add')mcLevelUp(S,'new');
  else if(k==='del'){const i=+b.dataset.i;const m=(S.mc||[])[i];if(!m)return;if(!confirm('¿Quitar '+m.cls+' '+m.level+' de la hoja? Los PG no se tocan.'))return;S.mc.splice(i,1);mcApplySlots(S);buildAll();save()}
  else if(k==='slots'){mcApplySlots(S);buildAll();save();toast('✨ Espacios de conjuro actualizados')}});
const _mcIdent=buildIdentity;buildIdentity=function(){_mcIdent.apply(this,arguments);try{mcRender()}catch(e){}
  try{if(S&&mcList(S).length){const el=$('classInfo');el.textContent=el.textContent.replace('a nivel '+lvl()+':','a nivel '+totLvl(S)+':')+' · '+mcList(S).map(m=>{const K=CLASSES[m.cls];return m.cls+(K?' d'+K.hd:'')}).join(' · ')}}catch(e){}};
/* subir de nivel con multiclase: elegís qué clase sube */
async function mcLevelUp(c,pre){c=c||S;if(!c||VIEW)return;const T=totLvl(c);if(T>=20){toast('Ya está en nivel 20 en total');return}
  const all=mcAll(c);const used=all.map(x=>x.cls);const nw=Object.keys(CLASSES).filter(k=>!used.includes(k));const cm=mod('con');
  const opt=all.map(x=>`<option value="${x.i}" ${pre==null&&x.i===-1?'selected':''}>${esc(x.cls)}: nivel ${x.level} → ${x.level+1}</option>`).join('')+(nw.length?`<option value="new" ${pre==='new'?'selected':''}>Una clase nueva…</option>`:'');
  const v=await cmbForm('⬆️ '+esc(c.name||'')+': nivel total '+T+' → '+(T+1),`<label>¿Qué clase sube?<select name="w">${opt}</select></label>
    <label class="mcNew">Clase nueva<select name="nc">${nw.map(k=>`<option>${esc(k)}</option>`).join('')}</select></label><p class="muted mcReq" style="font-size:.85em"></p>
    <label>Puntos de golpe<select name="hp"><option value="avg">Promedio del dado de esa clase ${sg(cm)} CON</option><option value="roll">Tirar el dado de esa clase ${sg(cm)} CON</option><option value="0">No sumar (ya los anoté)</option></select></label>
    <p class="muted" style="font-size:.85em">Para multiclase el SRD pide 13 en la característica principal de la clase que tenés y de la nueva. Las competencias nuevas, los conjuros y las elecciones las anotás vos.</p>`,'⬆️ Subir',f=>{const w=f.querySelector('[name=w]').value;const nb=f.querySelector('.mcNew');nb.style.display=w==='new'?'':'none';
      const k=w==='new'?f.querySelector('[name=nc]').value:null;f.querySelector('.mcReq').textContent=k&&MC_REQ[k]?'Requisito de '+k+': '+MC_REQ[k]+'.':''});
  if(!v)return;let tgt;
  if(v.w==='new'){if(!v.nc)return;c.mc=Array.isArray(c.mc)?c.mc:[];tgt={cls:v.nc,sub:'',level:0};c.mc.push(tgt)}
  else if(v.w==='-1')tgt=null;else tgt=(c.mc||[])[+v.w];
  const k=tgt?tgt.cls:c.cls,sub=tgt?tgt.sub:c.sub;const L=(tgt?+tgt.level||0:+c.level||1)+1;const K=CLASSES[k];const hd=K?K.hd:8;
  let g=0;if(v.hp==='roll'){const n=r(hd);g=Math.max(1,n+cm);try{postRoll({k:'roll',l:'Puntos de golpe al subir '+k+' a nivel '+L,t:g,d:`[${n}] ${sg(cm)}`,g:[],dice:[[hd,n]]})}catch(e){}}else if(v.hp==='avg')g=Math.max(1,hd/2+1+cm);
  if(tgt)tgt.level=L;else c.level=L;c.hpMax=(+c.hpMax||0)+g;c.hpCur=(+c.hpCur||0)+g;mcApplySlots(c);
  const nf=(RX_F[k]||[]).filter(f=>f[0]===L&&(!f[5]||rxRe(f[5]).test(sub||''))).map(f=>f[2]);
  const asi=rxAsi({cls:k},L);
  buildAll();save();toast('⬆️ '+k+' '+L+(g?' (+'+g+' PG)':'')+(nf.length?' · Nuevo: '+nf.join(', '):'')+(asi?' · Te toca mejora de característica o dote':''));
  try{xMsg('⬆️ '+(c.name||'')+' sube a '+k+' '+L+' (nivel total '+totLvl(c)+(g?', +'+g+' PG':'')+')')}catch(e){}}
const _mcLvUp=rxLevelUp;rxLevelUp=async function(){if(S&&!VIEW&&mcList(S).length)return mcLevelUp(S);return _mcLvUp.apply(this,arguments)};
const _mcGuide=xLevelGuide;xLevelGuide=function(c){const cc=c||(!VIEW?S:null);if(cc&&S&&cc.id===S.id&&mcList(S).length)return mcLevelUp(S);return _mcGuide.apply(this,arguments)};
