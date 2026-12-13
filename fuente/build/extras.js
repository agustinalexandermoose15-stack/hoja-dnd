/* ---------- descargas (artifact o archivo suelto) ---------- */
let DL=null,CLOUD=null;
const capP=(name)=>(window.claude&&typeof window.claude.use==='function')?window.claude.use(name).catch(()=>null):Promise.resolve(null);
capP('downloads').then(d=>{DL=d});
async function offerFile(filename,data,mime){
  if(DL){try{await DL.save({filename,data});toast('Archivo listo: '+filename);return true}
    catch(e){if(e&&e.code==='declined'){toast('Descarga cancelada');return false}if(e&&e.code==='host_unavailable'){toast('Esta app no puede guardar archivos: abrí la hoja en el navegador');return false}}}
  try{const blob=data instanceof Blob?data:new Blob([data],{type:mime||'application/octet-stream'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Descargando '+filename);return true}
  catch(e){toast('No se pudo descargar acá');return false}}
const safeName=s=>(String(s||'personaje').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9 _-]/g,'').trim()||'personaje');

/* ---------- guardado en la nube (tu cuenta de Claude) ---------- */
function setSync(t){const el=$('syncState');if(el)el.textContent=t}
setSync('💾 Se guarda solo en este dispositivo.');
let cloudBusy=false,cloudAgain=false,cloudT=null;
async function cloudPush(){if(!CLOUD)return;if(cloudBusy){cloudAgain=true;return}cloudBusy=true;
  try{await CLOUD.ref.set({json:JSON.stringify(DB),updated:DB.updated||Date.now()});setSync('☁️ Guardado en tu cuenta: lo ves igual en el celu y en la PC.')}
  catch(e){if(e&&e.code==='invalid_argument'){CLOUD=null;setSync('💾 Se guarda solo en este dispositivo.')}else setSync('☁️ No se pudo sincronizar ahora; queda guardado en este dispositivo.')}
  cloudBusy=false;if(cloudAgain){cloudAgain=false;cloudPush()}}
function cloudSchedule(){if(!CLOUD)return;setSync('☁️ Guardando…');clearTimeout(cloudT);cloudT=setTimeout(cloudPush,1500)}
(async()=>{const user=await capP('user');const db=await capP('db');if(!user||!db)return;let uid=null;try{uid=await user.id()}catch(e){}if(!uid)return;
  let ref;try{ref=db.doc('data/users/'+uid+'/hoja')}catch(e){return}
  setSync('☁️ Conectando con tu cuenta…');
  let done=false;const timer=setTimeout(()=>{if(!done)setSync('☁️ Tu cuenta no responde todavía; se guarda en este dispositivo.')},10000);
  try{const snap=await ref.get();done=true;clearTimeout(timer);CLOUD={ref};
    if(snap.exists){const r=snap.data()||{};let remote=null;try{remote=JSON.parse(r.json)}catch(e){}
      if(remote&&remote.chars&&remote.chars.length&&(r.updated||0)>(DB.updated||0)){DB=remote;DB.chars=DB.chars.map(normalize);S=DB.chars.find(c=>c.id===DB.cur)||DB.chars[0];DB.cur=S.id;
        try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}curThemeKey=null;buildAll();setSync('☁️ Cargado desde tu cuenta.');return}}
    if(DB.updated)cloudPush();else setSync('☁️ Conectado a tu cuenta: tus cambios se van a guardar ahí.')}
  catch(e){done=true;clearTimeout(timer);setSync('💾 Se guarda solo en este dispositivo.')}})();

/* ---------- PDF editable con el estilo del tema ---------- */
function hexRgb(h,fb){h=String(h||'').trim();const m=h.match(/^#([0-9a-f]{6})$/i);if(m){const n=parseInt(m[1],16);return[n>>16,(n>>8)&255,n&255]}const r=h.match(/rgba?\(([^)]+)\)/);if(r){const p=r[1].split(',').map(x=>parseFloat(x));return[p[0],p[1],p[2]]}return fb}
const lum=([r,g,b])=>(0.299*r+0.587*g+0.114*b)/255;
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v*(1-t)+b[i]*t));
const pdfTxt=s=>String(s??'').replace(/[•●◆]/g,'-').replace(/[—–]/g,'-').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/…/g,'...').replace(/→/g,'->').replace(/[^\x09\x0a\x0d\x20-\xff]/g,'');
function buildPDF(){
  const lib=window.jspdf;if(!lib||!lib.jsPDF)throw new Error('sin jsPDF');
  const doc=new lib.jsPDF({unit:'mm',format:'a4'});const PW=210,PH=297,M=12;
  const {th,ra}=themeFor(S);const pal=th?th.p:{bg:'#f3ece0',acc:'#8b4513',acc2:'#b5651d',ink:'#2b2118'};
  const ACC=hexRgb(pal.acc,[139,69,19]),ACC2=hexRgb(pal.acc2,ACC),BG=hexRgb(pal.bg,[243,236,224]);
  const DARK=lum(BG)<0.5;const BAND=DARK?BG:mix(ACC,[0,0,0],lum(ACC)>0.5?0.55:0.15);
  const HEAD=lum(ACC)>0.6?mix(ACC,[0,0,0],0.55):ACC;            // títulos legibles sobre papel claro
  const TINT=mix(ACC,[255,255,255],0.93),BOX=mix(ACC,[255,255,255],0.80);
  const TITLE=lum(ACC)>0.45?ACC:mix(ACC,[255,255,255],0.6);
  const fx=[...(th?th.fx:[['dust',10,['#b9a58a']]]),...(ra?ra.fx:[])];
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
  const GS=o=>{try{doc.setGState(new doc.GState({opacity:o}))}catch(e){}};
  let nF=0;
  function field(x,y,w,h,val,o={}){const f=new doc.AcroFormTextField();f.fieldName=(o.name||'campo')+'_'+(++nF);f.Rect=[x,y,w,h];
    f.fontSize=o.fs||9;if(o.ml)f.multiline=true;if(o.center)f.textAlign='center';let v=pdfTxt(val);if(/\)$/.test(v))v+=' ';f.value=v;doc.addField(f)}
  function box(x,y,w,h,fill){doc.setFillColor(...(fill||[255,255,255]));doc.setDrawColor(...HEAD);doc.setLineWidth(.25);doc.roundedRect(x,y,w,h,1.2,1.2,'FD')}
  function label(t,x,y,o={}){doc.setFont('helvetica',o.bold?'bold':'normal');doc.setFontSize(o.fs||6.5);doc.setTextColor(...(o.col||HEAD));doc.text(pdfTxt(t),x,y,o.align?{align:o.align}:undefined)}
  function shape(kind,x,y,s,c){doc.setFillColor(...c);doc.setDrawColor(...c);doc.setLineWidth(.3);
    switch(kind){
      case'leaf':doc.ellipse(x,y,2.6*s,1.1*s,'F');doc.line(x-2.6*s,y,x-3.8*s,y+.8*s);break;
      case'feather':doc.ellipse(x,y,3.4*s,.7*s,'F');doc.line(x-4.5*s,y+.3,x+3.4*s,y-.1);break;
      case'star':case'spark':case'firefly':doc.circle(x,y,.45*s,'F');doc.line(x-1.8*s,y,x+1.8*s,y);doc.line(x,y-1.8*s,x,y+1.8*s);break;
      case'ember':case'spore':case'dust':doc.circle(x,y,(.5+rnd())*s*.7,'F');break;
      case'bubble':doc.circle(x,y,(.8+rnd())*s,'S');break;
      case'smoke':case'mist':doc.ellipse(x,y,9*s,3*s,'F');break;
      case'psi':[1,2,3].forEach(r=>doc.circle(x,y,r*1.1*s,'S'));break;
      case'shimmer':doc.setDrawColor(...[ACC,ACC2,[255,150,220]][Math.floor(rnd()*3)]);doc.line(x,y,x+4*s,y-4*s);break;
      case'gear':doc.circle(x,y,2.4*s,'S');doc.circle(x,y,.9*s,'S');for(let a=0;a<8;a++){const t=a*Math.PI/4;doc.line(x+Math.cos(t)*2.4*s,y+Math.sin(t)*2.4*s,x+Math.cos(t)*3.2*s,y+Math.sin(t)*3.2*s)}break;
      case'rune':doc.lines([[1.4*s,1.8*s],[-1.4*s,1.8*s],[-1.4*s,-1.8*s],[1.4*s,-1.8*s]],x,y-1.8*s,[1,1],'S',true);break;
      case'note':doc.ellipse(x,y,1*s,.7*s,'F');doc.line(x+1*s,y,x+1*s,y-3.5*s);doc.line(x+1*s,y-3.5*s,x+2.2*s,y-2.6*s);break;
      case'rain':doc.line(x,y,x-1*s,y+3*s);break;
      case'lightning':doc.lines([[1.5*s,2*s],[-1*s,0],[1.5*s,2.5*s]],x,y,[1,1],'S',false);break;
      case'web':for(let a=0;a<6;a++){const t=a*Math.PI/12;doc.line(x,y,x+Math.cos(t)*14*s,y+Math.sin(t)*14*s)}[4,8,12].forEach(r=>{const pts=[];for(let a=0;a<6;a++){const t=a*Math.PI/12;pts.push([x+Math.cos(t)*r*s,y+Math.sin(t)*r*s])}for(let i=1;i<pts.length;i++)doc.line(...pts[i-1],...pts[i])});break;
      default:doc.circle(x,y,.6*s,'F')}}
  function decorate(x0,y0,w,h,op,scale,dens){GS(op);fx.forEach(([k,n,cols])=>{const cs=(cols&&cols.length?cols:[pal.acc,pal.acc2]).map(c=>hexRgb(c,ACC));const cnt=k==='web'?1:Math.max(2,Math.round(n*dens));
      for(let i=0;i<cnt;i++){const c=cs[i%cs.length];if(k==='web')shape(k,x0+w-2,y0+2,scale*1.1,c);else shape(k,x0+rnd()*w,y0+rnd()*h,scale*(.7+rnd()*.6),c)}});GS(1)}
  function pageBase(){doc.setFillColor(...TINT);doc.rect(0,0,PW,PH,'F');
    decorate(0,0,PW,22,.22,1,.25);decorate(0,PH-22,PW,22,.22,1,.25);
    doc.setDrawColor(...HEAD);doc.setLineWidth(.7);doc.rect(5,5,PW-10,PH-10);doc.setLineWidth(.2);doc.rect(6.4,6.4,PW-12.8,PH-12.8);
    [[5,5],[PW-5,5],[5,PH-5],[PW-5,PH-5]].forEach(([x,y])=>{doc.setFillColor(...ACC);doc.lines([[2.2,2.2],[-2.2,2.2],[-2.2,-2.2],[2.2,-2.2]],x,y-2.2,[1,1],'F',true)})}
  function newPage(){doc.addPage();pageBase();return M+6}
  function section(t,y){doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor(...HEAD);doc.text(pdfTxt(t.toUpperCase()),M,y);doc.setDrawColor(...ACC);doc.setLineWidth(.5);doc.line(M,y+1.4,PW-M,y+1.4);return y+4}
  const P=pb();
  /* ======== página 1 ======== */
  pageBase();
  doc.setFillColor(...BAND);doc.rect(5,5,PW-10,40,'F');decorate(5,5,PW-10,40,.5,1.2,.6);
  label('HOJA DE PERSONAJE  ·  MESA 5E'+(th?'  ·  '+th.name.toUpperCase():''),M,12,{col:TITLE,bold:true,fs:7.5});
  if(ra)label('Rasgo de raza: '+ra.label,PW-M,12,{col:TITLE,fs:7,align:'right'});
  GS(.9);box(M,14,110,11,[255,255,255]);GS(1);label('NOMBRE',M+1.5,17);field(M+1,17.6,108,7,S.name,{name:'Nombre',fs:14});
  GS(.9);box(M+113,14,PW-2*M-113,11,[255,255,255]);GS(1);label('ALIAS / DISFRAZ',M+114.5,17);field(M+114,17.6,PW-2*M-115,7,S.alias,{name:'Alias',fs:10});
  const idf=[['RAZA',zpN(S,'race'),50],['CLASE',mcList(S).length?clsTxt(S):zpN(S,'cls'),40],['SUBCLASE',[zpN(S,'sub')].concat(mcList(S).map(m=>m.sub)).filter(Boolean).join(' / '),62],['NIVEL',String(totLvl(S)),18]];let ix=M;const iw=PW-2*M-3*3;const tot=idf.reduce((a,b)=>a+b[2],0);
  idf.forEach(([l,v,w])=>{const ww=w/tot*iw;GS(.9);box(ix,28,ww,13,[255,255,255]);GS(1);label(l,ix+1.5,31);field(ix+1,32,ww-2,8,v,{name:l,fs:9.5,center:l==='NIVEL'});ix+=ww+3});
  let y=52;
  const combat=[['CA',S.ac],['INICIATIVA',sg(mod('dex'))],['VELOCIDAD',(S.speed||0)+' pies'],['PV ACTUALES',S.hpCur],['PV MÁXIMOS',S.hpMax],['PV TEMP.',''],['COMPETENCIA',sg(P)],['PERCEP. PASIVA',10+skillTot(SKILLS.find(s=>s[0]==='perc'))],['DADOS DE GOLPE',lvl()+'d'+((CLASSES[S.cls]||{}).hd||8)]];
  if(isRogue())combat.push(['ATAQUE FURTIVO',Math.ceil(lvl()/2)+'d6']);
  const cw=(PW-2*M-(combat.length-1)*2)/combat.length;
  combat.forEach(([l,v],i)=>{const x=M+i*(cw+2);box(x,y,cw,16);field(x+1,y+1.2,cw-2,9,String(v??''),{name:l,fs:12,center:true});doc.setFontSize(5.6);label(l,x+cw/2,y+14,{align:'center',fs:5.4})});
  y+=21;
  // atributos (izq) + habilidades (der)
  const yA=section('Atributos',y);const yS=yA;doc.setFont('helvetica','bold');
  ATTRS.forEach(([k,n],i)=>{const by=yA+1+i*18.5;box(M,by,52,17,BOX);label(n.toUpperCase(),M+2,by+4,{bold:true,fs:7});
    doc.setFillColor(255,255,255);doc.roundedRect(M+2,by+5.5,14,10,1,1,'FD');field(M+2.3,by+6,13.4,9,sg(mod(k)),{name:'Mod_'+k,fs:12,center:true});
    label('valor',M+19,by+8,{fs:5.5});doc.setFillColor(255,255,255);doc.rect(M+19,by+9,10,6,'FD');field(M+19.2,by+9.2,9.6,5.6,String(S.attrs[k]),{name:'Valor_'+k,fs:9,center:true});
    label('salvación'+(S.saves[k]?' ✓':''),M+32,by+8,{fs:5.5});doc.setFillColor(255,255,255);doc.rect(M+32,by+9,17,6,'FD');field(M+32.2,by+9.2,16.6,5.6,sg(mod(k)+(S.saves[k]?P:0))+(S.saves[k]?' (C)':''),{name:'Salv_'+k,fs:8.5,center:true})});
  const sx=M+57,sw=PW-M-sx;doc.setFont('helvetica','bold');doc.setFontSize(8);doc.setTextColor(...HEAD);
  SKILLS.forEach((sk,i)=>{const ry=yS+1+i*6.1;if(i%2===0){doc.setFillColor(...BOX);doc.rect(sx,ry,sw,6.1,'F')}
    const mark=S.exp[sk[0]]?'◆◆':S.prof[sk[0]]?'◆':'';doc.setFillColor(...(S.prof[sk[0]]||S.exp[sk[0]]?ACC:[255,255,255]));doc.setDrawColor(...HEAD);doc.circle(sx+3,ry+3,1.2,'FD');
    if(S.exp[sk[0]]){doc.setFillColor(255,255,255);doc.circle(sx+3,ry+3,.5,'F')}
    doc.setFont('helvetica','normal');doc.setFontSize(8.2);doc.setTextColor(30,30,30);doc.text(pdfTxt(sk[1]+' ('+AB[sk[2]]+')'),sx+6,ry+4.2);
    doc.setFillColor(255,255,255);doc.rect(PW-M-16,ry+.6,15,4.9,'FD');field(PW-M-15.8,ry+.7,14.6,4.7,sg(skillTot(sk)),{name:'Hab_'+sk[0],fs:8.5,center:true})});
  label('● competente   ○● pericia (doble)',sx,yS+1+18*6.1+3.5,{fs:6});
  y=Math.max(yA+1+6*18.5,yS+18*6.1+6)+5;
  // ataques
  y=section('Ataques',y);const aw=[58,20,42,PW-2*M-120];const ah=['ARMA / ATAQUE','BONO','DAÑO','NOTAS'];
  let ax=M;ah.forEach((h,i)=>{label(h,ax+1,y+2.5,{bold:true});ax+=aw[i]});y+=3.5;
  const atks=S.attacks.map(a=>[a.name,sg(atkBonus(a)),a.dmg+sg(dmgBonus(a))+(a.extra?' + '+a.extra:''),a.extraTxt||'']);while(atks.length<Math.max(14,S.attacks.length))atks.push(['','','','']);
  atks.slice(0,Math.floor((PH-14-y)/6.4)).forEach((r,ri)=>{let x=M;r.forEach((v,i)=>{doc.setFillColor(255,255,255);doc.setDrawColor(...HEAD);doc.setLineWidth(.2);doc.rect(x,y,aw[i]-1,5.6,'FD');field(x+.2,y+.2,aw[i]-1.4,5.2,v,{name:'Atq'+ri+'_'+i,fs:8,center:i===1});x+=aw[i]});y+=6.4});
  /* ======== página 2: recursos, conjuros ======== */
  y=newPage();y=section('Recursos de clase',y);
  const res=S.res.map(r=>[r.name||'',String(r.max||0),r.short?'descanso corto':'descanso largo',String(r.used!=null?Math.max(0,(r.max||0)-(r.used||0)):(r.max||0))]);while(res.length<Math.max(4,S.res.length))res.push(['','','','']);
  const rw=[88,20,44,PW-2*M-152];['RECURSO','MÁX.','SE RECUPERA','QUEDAN'].forEach((h,i,a)=>label(h,M+1+rw.slice(0,i).reduce((p,q)=>p+q,0),y+2.5,{bold:true}));y+=3.5;
  res.forEach((r,ri)=>{let x=M;r.forEach((v,i)=>{doc.setFillColor(255,255,255);doc.setDrawColor(...HEAD);doc.setLineWidth(.2);doc.rect(x,y,rw[i]-1,5.6,'FD');field(x+.2,y+.2,rw[i]-1.4,5.2,v,{name:'Rec'+ri+'_'+i,fs:8,center:i>0});x+=rw[i]});y+=6.4});
  y+=3;y=section('Conjuros',y);
  const cst=S.castStat?(ATTRS.find(a=>a[0]===S.castStat)||[])[1]:'';
  [['ATRIBUTO DE CONJURO',cst,60],['CD DE SALVACIÓN',S.castStat?String(8+P+castMod()):'',40],['ATAQUE DE CONJURO',S.castStat?sg(P+castMod()):'',40]].reduce((x,[l,v,w])=>{box(x,y,w,12,BOX);label(l,x+1.5,y+3.3);doc.setFillColor(255,255,255);doc.rect(x+1.5,y+4.5,w-3,6.3,'FD');field(x+1.7,y+4.7,w-3.4,5.9,v,{name:l,fs:9.5,center:true});return x+w+3},M);
  y+=15;label('ESPACIOS DE CONJURO POR NIVEL (total / usados)',M,y+2,{bold:true});y+=3.5;const slw=(PW-2*M-8*2)/9;
  for(let L=1;L<=9;L++){const x=M+(L-1)*(slw+2);const v=S.slots[L]||{};box(x,y,slw,13,BOX);label('Nv '+L,x+slw/2,y+3.2,{align:'center',bold:true});
    doc.setFillColor(255,255,255);doc.rect(x+1,y+4.6,slw/2-1.5,7,'FD');doc.rect(x+slw/2+.5,y+4.6,slw/2-1.5,7,'FD');
    field(x+1.1,y+4.7,slw/2-1.7,6.8,v.max?String(v.max):'',{name:'Esp'+L+'_total',fs:9,center:true});field(x+slw/2+.6,y+4.7,slw/2-1.7,6.8,v.used?String(v.used):'',{name:'Esp'+L+'_usados',fs:9,center:true})}
  y+=17;
  const arr=S.spells.map(x=>({x,s:spData(x)})).filter(o=>o.s).sort((a,b)=>a.s.l-b.s.l||String(a.s.n).localeCompare(b.s.n));
  const lines=arr.map(({x,s})=>{if(x.custom)return{l:s.l,t:`${x.n}${x.t?' · '+x.t:''}${x.r?' · '+x.r:''}${x.d?' · '+x.d:''}${x.dmg?' · '+x.dmg:''}`};const f=SPI[x.i];
    const ef=[f.at?'ataque '+f.at:'',f.sv?'salv. '+f.sv+' CD '+(8+P+castMod()):'',(f.dc?cantripDice(f):f.ds?(f.ds[f.l]||Object.values(f.ds)[0]):'')+(f.dt?' '+f.dt:''),f.hs?'cura '+(f.hs[f.l]||Object.values(f.hs)[0]).replace('MOD','mod'):''].filter(v=>v&&v.trim()).join(', ');
    return{l:f.l,t:`${f.n}${f.co?' [C]':''}${f.ri?' [R]':''} - ${f.t} · ${f.r} · ${f.d}${ef?' · '+ef:''}${x.note?' · '+x.note:''}`,p:f.l>0?(x.prep?'P':'-'):''}});
  label('CONJUROS Y TRUCOS CONOCIDOS   (P = preparado · [C] concentración · [R] ritual)',M,y+2,{bold:true});y+=3.5;
  const rows=[];let cur=-2;lines.forEach(o=>{if(o.l!==cur){cur=o.l;rows.push({h:LV[o.l]||'Nivel '+o.l})}rows.push(o)});for(let i=0;i<12;i++)rows.push({t:'',l:'',p:''});
  rows.forEach((r,ri)=>{if(y+6>PH-14){y=newPage();y=section('Conjuros (continuación)',y)}
    if(r.h){label(r.h.toUpperCase(),M,y+3.6,{bold:true,fs:7.5});y+=4.6;return}
    doc.setFillColor(255,255,255);doc.setDrawColor(...HEAD);doc.setLineWidth(.2);doc.rect(M,y,8,5.4,'FD');doc.rect(M+9,y,PW-2*M-9,5.4,'FD');
    field(M+.2,y+.2,7.6,5,r.p||'',{name:'Prep'+ri,fs:7.5,center:true});field(M+9.2,y+.2,PW-2*M-9.4,5,r.t,{name:'Conjuro'+ri,fs:7.6});y+=6});
  /* ======== página 3+: rasgos y notas (campos multilínea) ======== */
  function bigField(title,text,minH){y=newPage();y=section(title,y);const fs=8.6,w=PW-2*M-2;doc.setFontSize(fs);
    const L=doc.splitTextToSize(pdfTxt(text||''),w-3);const lh=(fs+2)*.3528;let idx=0,part=0;
    do{const room=PH-14-y;const fitN=Math.max(1,Math.floor((room-5)/lh));const take=L.slice(idx,idx+fitN);idx+=take.length;
      const h=idx>=L.length?Math.min(room,Math.max(minH,take.length*lh+4)):room;
      doc.setFillColor(255,255,255);doc.setDrawColor(...HEAD);doc.setLineWidth(.25);doc.roundedRect(M,y,PW-2*M,h,1.2,1.2,'FD');
      field(M+1,y+.5,w,h-1,take.join('\n'),{name:title.replace(/\W+/g,'_')+part,fs,ml:true});part++;y+=h+4;
      if(idx<L.length){y=newPage();y=section(title+' (continuación)',y)}}while(idx<L.length)}
  const tr=zpTr(S,'race'),ts=zpTr(S,'sub');
  bigField('Rasgos de raza y clase',[tr?'RAZA - '+zpN(S,'race')+'\n'+tr:'',ts?'SUBCLASE - '+zpN(S,'sub')+'\n'+ts:''].filter(Boolean).join('\n\n'),80);
  bigField('Notas, equipo, trasfondo y botín',S.notes,150);
  // detalle SRD (texto fijo)
  const srd=S.spells.filter(x=>!x.custom&&SPI[x.i]).map(x=>SPI[x.i]).sort((a,b)=>a.l-b.l||a.n.localeCompare(b.n));
  if(srd.length){y=newPage();y=section('Detalle de conjuros (texto SRD en inglés)',y);
    const para=(t,fs,st,ind)=>{doc.setFont('helvetica',st);doc.setFontSize(fs);doc.setTextColor(30,30,30);doc.splitTextToSize(pdfTxt(t),PW-2*M-ind).forEach(l=>{if(y+fs*.42>PH-12){y=newPage()}doc.text(l,M+ind,y);y+=fs*.42})};
    srd.forEach(f=>{if(y+12>PH-12)y=newPage();y+=1.5;para(`${f.n} (${f.e}) - ${f.l?'nivel '+f.l:'truco'}, ${f.sc.toLowerCase()}`,9,'bold',0);
      para(f.desc.join('\n').replace(/\*\*\*?/g,'')+(f.hl.length?'\nA niveles superiores: '+f.hl.join(' '):''),7.6,'normal',2);y+=1.5})}
  const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.setTextColor(...HEAD);doc.text(pdfTxt(`${S.name||''} · Mesa 5e · página ${i} de ${n}`),PW/2,PH-7.5,{align:'center'})}
  return doc.output('blob');
}
async function exportPDF(){toast('Armando el PDF…');let blob;try{blob=buildPDF()}catch(e){console.error(e);return toast('No se pudo armar el PDF')}
  await offerFile(safeName(S.name)+' - hoja Mesa 5e.pdf',blob,'application/pdf')}

/* ---------- Google Drive ---------- */
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(blob)});
let driveBusy=false;
async function driveSave(){if(driveBusy)return;const mcp=await capP('mcp');
  if(!mcp)return toast('Guardar en Drive funciona abriendo la hoja desde Claude. Acá usá “Exportar PDF” y subilo a mano.');
  driveBusy=true;const bt=document.querySelectorAll('.driveBtn');bt.forEach(b=>{b.disabled=true;b.dataset.t=b.textContent;b.textContent='Subiendo a Drive…'});
  try{const blob=buildPDF();const base=safeName(S.name)+' - '+new Date().toISOString().slice(0,10);
    const r=await mcp.callTool('Google Drive','create_file',{title:base+' - hoja Mesa 5e.pdf',base64Content:await b64(blob),contentMimeType:'application/pdf',disableConversionToGoogleType:true});
    let link='';try{const p=r&&r.payload;const o=typeof p==='string'?JSON.parse(p):p;link=(o&&(o.webViewLink||o.url||(o.file&&o.file.webViewLink)))||''}catch(e){}
    try{await mcp.callTool('Google Drive','create_file',{title:base+' - respaldo Mesa 5e.txt',textContent:bundle(),contentMimeType:'text/plain',disableConversionToGoogleType:true})}catch(e){}
    toast('✅ Guardado en tu Google Drive (PDF + respaldo)');const st=$('driveState');if(st){st.textContent='';if(link&&/^https:\/\//.test(link)){const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';a.textContent='Abrir el PDF en Drive';st.append('✅ Último guardado en Drive: ',a)}else st.textContent='✅ Último guardado en Drive: '+new Date().toLocaleString()}}
  catch(e){const c=e&&e.code;
    toast(c==='server_not_connected'?'Conectá Google Drive en Claude (Ajustes → Conectores) y probá de nuevo':
      c==='needs_reauth'?'Volvé a conectar Google Drive en Claude y probá de nuevo':
      c==='approval_required'||c==='declined'||c==='consent_declined'?'Hace falta que permitas el acceso a Drive':
      'No se pudo guardar en Drive ahora'+(e&&e.message?': '+String(e.message).slice(0,80):''))}
  finally{driveBusy=false;bt.forEach(b=>{b.disabled=false;b.textContent=b.dataset.t})}}

