/* Hoja D&D — servidor en Firebase: login con Google, salas y la base de datos compartida.
   Implementa window.claude.use('user'|'db'|'salas') con la misma forma que esperaba la hoja. */
import {initializeApp} from 'firebase/app';
import {initializeAppCheck,ReCaptchaV3Provider} from 'firebase/app-check';
import {reauthenticateWithPopup,getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,signInWithCredential,signOut,setPersistence,browserLocalPersistence} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,doc,collection,getDoc,getDocFromServer,setDoc,deleteDoc,onSnapshot,query,orderBy,limit,where,getDocs,writeBatch,updateDoc,documentId} from 'firebase/firestore';

const CFG=window.HOJA_FB;const OWNER_EMAIL=(window.HOJA_OWNER||'').toLowerCase();
if(!CFG||!CFG.apiKey){window.claude={use:async()=>null};(window.__hq||[]).forEach(([n,r])=>r(null));window.__hq=[];throw new Error('Hoja: falta la configuración de Firebase')}
const app=initializeApp(CFG);
/* App Check: solo arranca si hay clave de reCAPTCHA en window.HOJA_APPCHECK (web_head.html). Sin clave, todo sigue igual que antes. */
try{const k=String(window.HOJA_APPCHECK||'').trim();if(k&&location.protocol==='https:'){initializeAppCheck(app,{provider:new ReCaptchaV3Provider(k),isTokenAutoRefreshEnabled:true});const st=document.createElement('style');st.textContent='.grecaptcha-badge{visibility:hidden!important}';(document.head||document.documentElement).appendChild(st)}}catch(e){try{console.warn('Mesa 5e: App Check no arrancó',e)}catch(x){}}
const auth=getAuth(app);
let fs;try{fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}catch(e){fs=initializeFirestore(app,{})}
const COLS=new Set(['reportes','mesa','config','mapa','mapameta','mapafichas','mapapos','tiradas','tiradasap','gente','voz','vozsig','sesion','modelos3d','medit','mctrl','mfichas','mapaef','grimorio','fxlib']);
const BIG=250000,PART=300000;const bytes=j=>new TextEncoder().encode(j).length;
let ME=null;
const authReady=new Promise(res=>{let first=true;onAuthStateChanged(auth,u=>{ME=u;if(first){first=false;res(u)}else if(!!u!==!!window.__hojaWasIn){location.reload()}window.__hojaWasIn=!!u})});
setPersistence(auth,browserLocalPersistence).catch(()=>{});
getRedirectResult(auth).catch(()=>{});
/* la app de Android vuelve del navegador con ?gt=<token de Google> */
(function(){try{const u=new URL(location.href);const t=u.searchParams.get('gt');if(!t)return;u.searchParams.delete('gt');history.replaceState(null,'',u.pathname+u.search+u.hash);
  signInWithCredential(auth,GoogleAuthProvider.credential(t)).catch(e=>alert('No se pudo entrar con Google: '+(e.message||e)))}catch(e){}})();

/* ---------- rutas de la hoja → rutas de Firestore ---------- */
function mapPath(p){const s=String(p).replace(/^\/+|\/+$/g,'').split('/');
  if(s[0]==='data'&&s[1]==='users'&&s[2])return{fs:['users',s[2],'x',s.slice(3).join('_')||'hoja'],big:['users',s[2],'big'],own:s[2]};
  if(s[0]==='salas'&&s[1])return{fs:['rooms',s[1],...s.slice(2)],big:['rooms',s[1],'big'],room:s[1]};
  if(COLS.has(s[0]))return{fs:['rooms','principal',...s],big:['rooms','principal','big'],room:'principal'};
  return{fs:['misc',...s],big:['misc','x','big']}}
const enc=v=>JSON.stringify(v===undefined?null:v);
async function packWrite(m,data){const j=enc(data);const o={j,at:+(data&&data.at)||Date.now()};
  if(j.length>BIG&&ME&&bytes(j)>900000){const key=ME.uid+'~'+m.fs.join('~').replace(/[^\w~-]/g,'_');const n=Math.ceil(j.length/PART);const stamp=Date.now().toString(36);
    for(let i=0;i<n;i+=8){const b=writeBatch(fs);for(let k=i;k<Math.min(n,i+8);k++)b.set(doc(fs,...m.big,key+'~'+k),{p:j.slice(k*PART,(k+1)*PART),s:stamp});await b.commit();try{if(typeof window!=='undefined'&&window.__hojaProg)window.__hojaProg(Math.min(n,i+8),n)}catch(e){}}
    o.j='';o.big={key,n,s:stamp}}
  return o}
const bigCache=new Map();
/* para las lecturas sueltas: si falta un pedazo se reintenta una vez y si no, como antes (null) */
async function unpackGet(m,raw){try{return await unpack(m,raw)}catch(e){await new Promise(r=>setTimeout(r,900));try{return await unpack(m,raw)}catch(e2){return null}}}
async function unpack(m,raw){if(!raw)return null;if(raw.big&&raw.big.key){const B=raw.big;const ck=B.key+B.s;if(bigCache.has(ck))return JSON.parse(bigCache.get(ck));
    const parts=await Promise.all(Array.from({length:B.n},(_,i)=>getDoc(doc(fs,...m.big,B.key+'~'+i)).then(d=>d.exists()?d.data():null).catch(()=>null)));
    if(parts.some(p=>!p||p.s!==B.s)){const again=await Promise.all(Array.from({length:B.n},(_,i)=>getDocFromServer(doc(fs,...m.big,B.key+'~'+i)).then(d=>d.exists()?d.data():null).catch(()=>null)));if(again.some(p=>!p)){const er=new Error('big-incompleto');er.big=1;throw er}parts.splice(0,parts.length,...again)}
    const j=parts.map(p=>p.p).join('');bigCache.set(ck,j);if(bigCache.size>30)bigCache.delete(bigCache.keys().next().value);return JSON.parse(j)}
  if(typeof raw.j==='string'&&raw.j)try{return JSON.parse(raw.j)}catch(e){return null}return null}
const KNOWN=new Map();/* último valor visto por los listeners: evita leer antes de cada guardado */
function snapDoc(id,data){return{id,exists:data!=null,data:()=>data}}
function docRef(p){const m=mapPath(p);const r=doc(fs,...m.fs);return{
  id:m.fs[m.fs.length-1],
  async get(){const s=await getDoc(r);const d=s.exists()?await unpackGet(m,s.data()):null;return snapDoc(r.id,d)},
  async set(data,opts){let v=data;const kp=m.fs.join('/');if(opts&&opts.merge){let cur=null;if(KNOWN.has(kp))cur=KNOWN.get(kp);else try{const s=await getDoc(r);cur=s.exists()?await unpackGet(m,s.data()):null}catch(e){}v=Object.assign({},cur||{},data||{})}
    KNOWN.set(kp,v);
    await setDoc(r,await packWrite(m,v));
    if(m.fs.length===4&&m.fs[0]==='rooms'&&m.fs[2]==='config'&&m.fs[3]==='mesa'&&v&&'master' in v)updateDoc(doc(fs,'rooms',m.fs[1]),{master:String(v.master||'')}).catch(()=>{})},
  async update(data){return this.set(data,{merge:true})},
  async delete(){KNOWN.set(m.fs.join('/'),null);await deleteDoc(r)},
  onSnapshot(cb,err){let alive=true,seq=0,done=0,last,tries=0,rt=null;
    const proc=async s=>{const my=++seq;let d;try{d=s.exists()?await unpack(m,s.data()):null;tries=0}catch(e){/* un pedazo no llegó: se mantiene lo último bueno y se reintenta */
        if(alive&&my===seq&&tries<8){clearTimeout(rt);rt=setTimeout(()=>{if(alive&&my===seq)proc(s)},Math.min(30000,1500*Math.pow(2,tries++)))}if(last===undefined)return;d=last}
      if(!s.metadata||!s.metadata.hasPendingWrites)KNOWN.set(m.fs.join('/'),d);if(alive&&my>done){done=my;last=d;cb(snapDoc(r.id,d))}};
    const un=onSnapshot(r,proc,e=>{if(err)err(e)});return()=>{alive=false;clearTimeout(rt);un()}}}}
/* data/users/<uid>/<nombre> guarda cada doc como users/<uid>/x/<nombre>_<id>: la colección se arma filtrando por ese prefijo */
function userCol(p){const s=String(p).replace(/^\/+|\/+$/g,'').split('/');if(!(s[0]==='data'&&s[1]==='users'&&s[2]&&s.length>=4))return null;
  const base=['users',s[2],'x'];const pre=s.slice(3).join('_')+'_';const c=collection(fs,...base);
  return{m:{fs:base,big:['users',s[2],'big'],own:s[2]},q:query(c,where(documentId(),'>=',pre),where(documentId(),'<',pre+'\uf8ff')),pre}}
function colRef(p){const U=userCol(p);if(U)return userColRef(p,U);const m=mapPath(p);const c=collection(fs,...m.fs);const name=m.fs[m.fs.length-1];return{
  doc:id=>docRef(String(p).replace(/\/+$/,'')+'/'+id),
  async get(){const s=await getDocs(c);const docs=await Promise.all(s.docs.map(async d=>snapDoc(d.id,await unpackGet(m,d.data()))));return{docs,size:docs.length,empty:!docs.length}},
  onSnapshot(cb,err){let alive=true,seq=0;const q=name==='tiradas'?query(c,orderBy('at','desc'),limit(100)):name==='vozsig'?query(c,where('at','>',Date.now()-3*3600e3)):c;
    const cache=new Map();
    let done=0,tries=0,rt=null;
    const proc=async s=>{const my=++seq;let bad=false;const docs=await Promise.all(s.docs.map(async d=>{const raw=d.data();const k=raw.j?raw.j:'big:'+JSON.stringify(raw.big||'');
        if(cache.has(d.id)&&cache.get(d.id).k===k)return cache.get(d.id).v;let val;try{val=await unpack(m,raw)}catch(e){bad=true;const pv=cache.get(d.id);return pv?pv.v:snapDoc(d.id,null)}
        const v=snapDoc(d.id,val);cache.set(d.id,{k,v});if(!d.metadata||!d.metadata.hasPendingWrites)KNOWN.set(m.fs.join('/')+'/'+d.id,v.data());return v}));
      if(!s.metadata||!s.metadata.hasPendingWrites){const ids=new Set(s.docs.map(d=>d.id));for(const id of cache.keys())if(!ids.has(id)){cache.delete(id);KNOWN.set(m.fs.join('/')+'/'+id,null)}}
      if(bad&&alive&&my===seq&&tries<8){clearTimeout(rt);rt=setTimeout(()=>{if(alive&&my===seq)proc(s)},Math.min(30000,1500*Math.pow(2,tries++)))}else if(!bad)tries=0;
      if(alive&&my>done){done=my;cb({docs:docs.filter(x=>x.exists),size:docs.length,empty:!docs.length})}};
    const un=onSnapshot(q,proc,e=>{if(err)err(e)});return()=>{alive=false;clearTimeout(rt);un()}}}}
function userColRef(p,U){const m=U.m,pre=U.pre,kb=m.fs.join('/')+'/';const sid=id=>id.slice(pre.length);return{
  doc:id=>docRef(String(p).replace(/\/+$/,'')+'/'+id),
  async get(){const s=await getDocs(U.q);const docs=await Promise.all(s.docs.map(async d=>snapDoc(sid(d.id),await unpackGet(m,d.data()))));return{docs,size:docs.length,empty:!docs.length}},
  onSnapshot(cb,err){let alive=true,seq=0;const cache=new Map();
    let done=0,tries=0,rt=null;
    const proc=async s=>{const my=++seq;let bad=false;const docs=await Promise.all(s.docs.map(async d=>{const raw=d.data();const k=raw.j?raw.j:'big:'+JSON.stringify(raw.big||'');
        if(cache.has(d.id)&&cache.get(d.id).k===k)return cache.get(d.id).v;let val;try{val=await unpack(m,raw)}catch(e){bad=true;const pv=cache.get(d.id);return pv?pv.v:snapDoc(sid(d.id),null)}
        const v=snapDoc(sid(d.id),val);cache.set(d.id,{k,v});if(!d.metadata||!d.metadata.hasPendingWrites)KNOWN.set(kb+d.id,v.data());return v}));
      if(!s.metadata||!s.metadata.hasPendingWrites){const ids=new Set(s.docs.map(d=>d.id));for(const id of cache.keys())if(!ids.has(id)){cache.delete(id);KNOWN.set(kb+id,null)}}
      if(bad&&alive&&my===seq&&tries<8){clearTimeout(rt);rt=setTimeout(()=>{if(alive&&my===seq)proc(s)},Math.min(30000,1500*Math.pow(2,tries++)))}else if(!bad)tries=0;
      if(alive&&my>done){done=my;cb({docs:docs.filter(x=>x.exists),size:docs.length,empty:!docs.length})}};
    const un=onSnapshot(U.q,proc,e=>{if(err)err(e)});return()=>{alive=false;clearTimeout(rt);un()}}}}
const DBCAP={doc:docRef,collection:colRef};

/* ---------- salas ---------- */
const roomDoc=id=>doc(fs,'rooms',id);
const memDoc=(id,uid)=>doc(fs,'rooms',id,'m',uid);
const myRoomsDoc=()=>doc(fs,'users',ME.uid,'x','rooms');
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}
const pwHash=(id,pw)=>sha('hojadnd:'+id+':'+String(pw));
function myName(){const n=(ME&&(ME.displayName||ME.email||''))||'Jugador';return String(n).split('@')[0].slice(0,40)}
function roomOut(id,r){return{id,name:r.name||id,descr:r.descr||'',isPublic:!!r.isPublic,hasPassword:!!r.hasPassword,isOwner:!!ME&&r.owner===ME.uid,members:+r.members||0,code:r.code||'',ownerName:r.ownerName||'',tier:r.tier||''}}
/* planes pagos: subs/{uid} = {plan:'basic'|'full', until:ms}; lo escribe solo el verificador de pagos */
async function planOf(uid){try{let s;try{s=await getDocFromServer(doc(fs,'subs',uid))}catch(e){s=await getDoc(doc(fs,'subs',uid))}if(!s.exists())return{plan:'',until:0,was:''};const x=s.data();const u=+x.until||0;return{plan:u>Date.now()?String(x.plan||''):'',until:u,was:String(x.plan||'')}}catch(e){return{plan:'',until:0,was:''}}}
async function myRooms(){try{const s=await getDoc(myRoomsDoc());return s.exists()?(s.data().ids||[]):[]}catch(e){return[]}}
async function setMyRooms(fn){const cur=await myRooms();const nx=[...new Set(fn(cur))].slice(0,50);await setDoc(myRoomsDoc(),{ids:nx})}
async function resolveRoom(id){id=String(id||'').trim();if(!id)return null;let s=await getDoc(roomDoc(id)).catch(()=>null);if(s&&s.exists())return{id,r:s.data()};
  const low=id.toLowerCase();s=await getDoc(roomDoc(low)).catch(()=>null);if(s&&s.exists())return{id:low,r:s.data()};
  const q=await getDocs(query(collection(fs,'rooms'),where('code','==',low),limit(1))).catch(()=>null);if(q&&!q.empty){const d=q.docs[0];return{id:d.id,r:d.data()}}return null}
async function isMember(id){const s=await getDoc(memDoc(id,ME.uid)).catch(()=>null);return!!(s&&s.exists())}
async function bumpCount(id){try{const s=await getDocs(collection(fs,'rooms',id,'m'));await updateDoc(roomDoc(id),{members:s.size})}catch(e){}}
function slug(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,20)||'sala'}
const E=(code,error)=>({ok:false,code,error});
const ACT={
  async list(){const ids=await myRooms();const mine=[];for(const id of ids){const s=await getDoc(roomDoc(id)).catch(()=>null);if(s&&s.exists())mine.push(roomOut(id,s.data()))}
    const q=await getDocs(query(collection(fs,'rooms'),where('isPublic','==',true),limit(60))).catch(()=>null);const pub=q?q.docs.map(d=>roomOut(d.id,d.data())).filter(r=>!ids.includes(r.id)):[];
    return{ok:true,mine,public:pub}},
  async join(b){let R=await resolveRoom(b.id);
    if(!R&&String(b.id)==='principal'&&ME.email&&ME.email.toLowerCase()===OWNER_EMAIL){const r={name:'Los Wargreymon',descr:'',isPublic:false,hasPassword:false,owner:ME.uid,ownerName:myName(),master:'',code:'wargreymon',members:1,created:Date.now()};
      await setDoc(roomDoc('principal'),r);R={id:'principal',r}}
    if(!R)return E('not_found','La sala no existe (revisá el código)');const {id,r}=R;
    if(!(await isMember(id))){if(r.owner!==ME.uid){const ban=await getDoc(doc(fs,'rooms',id,'ban',ME.uid)).catch(()=>null);if(ban&&ban.exists())return E('closed','El dueño te sacó de esta sala')}
      let h='';if(r.hasPassword&&r.owner!==ME.uid){if(!b.password)return E('needs_password','Esta sala tiene contraseña');h=await pwHash(id,b.password)}
      try{await setDoc(memDoc(id,ME.uid),{name:myName(),avatarUrl:ME.photoURL||'',at:Date.now(),lastSeen:Date.now(),h})}catch(e){return r.hasPassword?E('bad_password','Contraseña incorrecta'):E('not_member','No pudiste entrar a la sala')}
      bumpCount(id)}else updateDoc(memDoc(id,ME.uid),{lastSeen:Date.now(),name:myName(),avatarUrl:ME.photoURL||''}).catch(()=>{});
    setMyRooms(l=>[id,...l.filter(x=>x!==id)]).catch(()=>{});return{ok:true,room:roomOut(id,r)}},
  async members(b){const id=b.id;const R=await getDoc(roomDoc(id)).catch(()=>null);if(!R||!R.exists())return E('not_found','La sala no existe');const r=R.data();
    const s=await getDocs(collection(fs,'rooms',id,'m')).catch(()=>null);if(!s)return E('not_member','No estás en esta sala');const now=Date.now();
    const members=s.docs.map(d=>{const x=d.data();return{userId:d.id,name:x.name||'Jugador',avatarUrl:x.avatarUrl||'',isOwner:d.id===r.owner,online:now-(+x.lastSeen||0)<180e3,lastSeen:+x.lastSeen||0}}).sort((a,b)=>(b.isOwner-a.isOwner)||(b.online-a.online)||a.name.localeCompare(b.name));
    const roomFull=!r.tier||(await planOf(r.owner)).plan==='full';
    return{ok:true,members,masterId:r.master||'',canAssign:r.owner===ME.uid||r.master===ME.uid,tier:r.tier||'',roomFull}},
  async plan(){return Object.assign({ok:true},await planOf(ME.uid))},
  async token(){try{return{ok:true,t:await ME.getIdToken(true),uid:ME.uid}}catch(e){return E('net','No se pudo validar tu cuenta')}},
  async ping(b){await updateDoc(memDoc(b.id,ME.uid),{lastSeen:Date.now()}).catch(()=>{});return{ok:true}},
  async master(b){const id=b.id;const R=await getDoc(roomDoc(id));const r=R.data()||{};if(r.owner!==ME.uid&&r.master!==ME.uid)return E('forbidden','Solo el dueño de la sala elige al máster');
    const m=b.userId?String(b.userId):'';await updateDoc(roomDoc(id),{master:m});const cp=id==='principal'?['rooms','principal','config','mesa']:['rooms',id,'config','mesa'];
    await setDoc(doc(fs,...cp),{j:enc({master:m,owner:r.owner,at:Date.now()}),at:Date.now()}).catch(()=>{});return{ok:true,masterId:m}},
  async kick(b){const id=b.id,u=String(b.userId||'');const R=await getDoc(roomDoc(id));const r=R.data()||{};if(r.owner!==ME.uid&&r.master!==ME.uid)return E('forbidden','Solo el dueño o el máster pueden sacar gente');if(u===r.owner)return E('forbidden','Al dueño no se lo puede sacar');
    await setDoc(doc(fs,'rooms',id,'ban',u),{at:Date.now(),by:ME.uid});await deleteDoc(memDoc(id,u));bumpCount(id);return{ok:true}},
  async leave(b){const id=b.id;const R=await getDoc(roomDoc(id));const r=R.data()||{};if(r.owner===ME.uid)return E('owner','El dueño tiene que quedarse en su sala');await deleteDoc(memDoc(id,ME.uid));await setMyRooms(l=>l.filter(x=>x!==id));bumpCount(id);return{ok:true}},
  async create(b){const name=String(b.name||'').trim().slice(0,40);if(!name)return E('bad','Ponele un nombre');const COBRO=!!window.HOJA_COBRO;const P=COBRO?await planOf(ME.uid):{plan:'full'};if(!P.plan)return E('no_plan','Para crear salas necesitás el plan Básico o Completo');let id;
    if(P.plan!=='full'){id='b-'+ME.uid;const s=await getDoc(roomDoc(id)).catch(()=>null);if(s&&s.exists())return E('plan_limit','Con el plan Básico tenés 1 sala (ya la creaste). Pasate al Completo para tener más.')}
    else for(let i=0;i<6;i++){const c=slug(name)+'-'+Math.random().toString(36).slice(2,5);const s=await getDoc(roomDoc(c)).catch(()=>null);if(!s||!s.exists()){id=c;break}}if(!id)return E('bad','Probá con otro nombre');
    const pw=b.password?String(b.password):'';const r={name,descr:String(b.descr||'').slice(0,200),isPublic:!!b.isPublic,hasPassword:!!pw,owner:ME.uid,ownerName:myName(),master:'',code:'',members:1,created:Date.now()};if(COBRO)r.tier='paid';
    await setDoc(roomDoc(id),r);if(pw)await setDoc(doc(fs,'roomkeys',id),{h:await pwHash(id,pw)});await setDoc(memDoc(id,ME.uid),{name:myName(),avatarUrl:ME.photoURL||'',at:Date.now(),lastSeen:Date.now(),h:''});
    await setMyRooms(l=>[id,...l]);return{ok:true,room:roomOut(id,r)}},
  async update(b){const id=b.id;const R=await getDoc(roomDoc(id));const r=R.data()||{};if(r.owner!==ME.uid)return E('forbidden','Solo el dueño puede cambiar la sala');const o={};
    if(b.name)o.name=String(b.name).slice(0,40);if(b.descr!=null)o.descr=String(b.descr).slice(0,200);if(b.isPublic!=null)o.isPublic=!!b.isPublic;
    if(b.code!=null){const c=slug(b.code).replace(/-/g,'');if(c&&c!==(r.code||'')){const R2=await resolveRoom(c);if(R2&&R2.id!==id)return E('taken','Ese código ya lo usa otra sala');}o.code=c}
    if(b.password){o.hasPassword=true;await setDoc(doc(fs,'roomkeys',id),{h:await pwHash(id,b.password)})}else if(b.clearPassword){o.hasPassword=false;await deleteDoc(doc(fs,'roomkeys',id)).catch(()=>{})}
    await updateDoc(roomDoc(id),o);return{ok:true,room:roomOut(id,Object.assign({},r,o))}}};
const SALAS={async call(b){await authReady;if(!ME)return E('no_auth','Entrá con tu cuenta de Google');const f=ACT[b&&b.action];if(!f)return E('bad','Acción desconocida');
  try{return await f(b||{})}catch(e){const m=String(e&&e.code||e&&e.message||e);return/permission/i.test(m)?E('not_member','No estás en esta sala o no tenés permiso'):E('net','No se pudo conectar: '+m)}}};

/* ---------- usuario ---------- */
const USER={can:async()=>true,id:async()=>ME?ME.uid:null,isOwner:async()=>!!(ME&&ME.email&&ME.email.toLowerCase()===OWNER_EMAIL),name:async()=>ME?myName():null,email:async()=>ME?ME.email:null};

const USE=async function(name){await authReady;if(!ME)return null;if(name==='user')return USER;if(name==='db')return DBCAP;if(name==='salas')return SALAS;return null};
window.claude=window.claude||{};window.claude.use=USE;(window.__hq||[]).forEach(([n,r])=>USE(n).then(r,()=>r(null)));window.__hq=[];
window.__salaReload=()=>location.reload();

/* ---------- login ---------- */
const inApp=()=>!!(window.HojaApp||/; wv\)/.test(navigator.userAgent));
async function login(){const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  /* programa de Windows: se entra en el navegador de la PC y vuelve solo al programa (mesa5e://) */
  if(window.HojaDesk&&window.HojaDesk.openUrl){window.HojaDesk.openUrl(location.origin+location.pathname.replace(/[^/]*$/,'')+'login.html?app=1&s=mesa5e');try{if(window.__zDeskLogin)window.__zDeskLogin()}catch(e){}return}
  if(inApp()&&window.HojaApp&&window.HojaApp.openUrl){window.HojaApp.openUrl(location.origin+location.pathname.replace(/[^/]*$/,'')+'login.html?app=1'+(window.HojaApp.scheme?'&s='+encodeURIComponent(String(window.HojaApp.scheme())):''));return}
  try{await signInWithPopup(auth,p)}catch(e){if(/popup|cancel/i.test(String(e.code||''))&&!/closed-by-user/.test(String(e.code||'')))await signInWithRedirect(auth,p);else if(!/closed-by-user|cancelled/.test(String(e.code||'')))alert('No se pudo entrar: '+(e.message||e))}}
window.HOJA_LOGIN=login;
window.HOJA_LOGOUT=async()=>{await signOut(auth);location.reload()};
/* la app de Android vuelve del navegador con el token de Google */
window.HOJA_TOKEN=async t=>{try{await signInWithCredential(auth,GoogleAuthProvider.credential(String(t).replace(/^MESA5E:/,'').trim()));location.reload();return true}catch(e){alert('No se pudo entrar: '+(e.code==='auth/invalid-credential'?'el código venció o está incompleto. Entrá de nuevo con Google y copiá el código otra vez.':(e.message||e)));return false}};
/* ---------- Google Drive: sube archivos a la carpeta "Hoja D&D" de tu Drive ---------- */
let DTOK=null,DTT=0;
function driveErr(msg,code){const e=new Error(msg);e.code=code;return e}
window.HOJA_DRIVE=async function(files){
  if(!ME)throw driveErr('Entrá con tu cuenta de Google primero','no_auth');
  if(!DTOK||Date.now()-DTT>50*60e3){const p=new GoogleAuthProvider();p.addScope('https://www.googleapis.com/auth/drive.file');p.setCustomParameters({login_hint:ME.email||''});
    let r;try{r=await reauthenticateWithPopup(ME,p)}catch(e){const c=String(e&&e.code||'');throw driveErr(/popup-blocked/.test(c)?'El navegador bloqueó la ventana de Google: permitila y probá de nuevo':/closed|cancel/.test(c)?'Cerraste la ventana de Google antes de terminar':/mismatch/.test(c)?'Elegí la misma cuenta con la que entraste a la hoja':'Google no dio permiso: '+c,c)}
    const c=GoogleAuthProvider.credentialFromResult(r);DTOK=c&&c.accessToken;DTT=Date.now();if(!DTOK)throw driveErr('Google no dio permiso para Drive','no_token')}
  const H={Authorization:'Bearer '+DTOK};
  const api=async(url,opt)=>{const res=await fetch(url,Object.assign({},opt,{headers:Object.assign({},H,(opt&&opt.headers)||{})}));
    if(res.status===401){DTOK=null;throw driveErr('Se venció el permiso de Drive: tocá el botón otra vez','expired')}
    if(!res.ok){let t='';try{t=await res.text()}catch(e){}if(/accessNotConfigured|has not been used|SERVICE_DISABLED/i.test(t))throw driveErr('Falta activar la API de Google Drive en el proyecto de Firebase','api_off');throw driveErr('Drive respondió '+res.status,'http')}
    return res.json()};
  let folder='';try{folder=localStorage.getItem('hojaDriveDir_'+ME.uid)||''}catch(e){}
  if(folder){try{const f=await api('https://www.googleapis.com/drive/v3/files/'+folder+'?fields=id,trashed');if(f.trashed)folder=''}catch(e){if(e.code!=='http')throw e;folder=''}}
  if(!folder){const f=await api('https://www.googleapis.com/drive/v3/files?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Mesa 5e',mimeType:'application/vnd.google-apps.folder'})});folder=f.id;try{localStorage.setItem('hojaDriveDir_'+ME.uid,folder)}catch(e){}}
  const out=[];
  for(const f of files){const fd=new FormData();fd.append('metadata',new Blob([JSON.stringify({name:f.name,parents:[folder]})],{type:'application/json'}));fd.append('file',f.blob instanceof Blob?f.blob:new Blob([f.blob],{type:f.mime||'text/plain'}));
    out.push(await api('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink',{method:'POST',body:fd}))}
  return out};
window.HOJA_ME=()=>ME?{uid:ME.uid,name:myName(),email:ME.email,photo:ME.photoURL}:null;
authReady.then(u=>{const draw=()=>{if(!document.body)return setTimeout(draw,50);let b=document.getElementById('hojaAuth');if(!b){b=document.createElement('div');b.id='hojaAuth';document.body.appendChild(b)}
  if(u){b.className='in';b.innerHTML=`<button type="button" title="Tu cuenta">${u.photoURL?`<img src="${u.photoURL}" alt="" referrerpolicy="no-referrer">`:'👤'}</button>`;
    b.querySelector('button').onclick=()=>{if(confirm('Entraste como '+(u.email||myName())+'.\n\n¿Cerrar sesión en este aparato?'))window.HOJA_LOGOUT()}}
  else{b.className='out';b.innerHTML=`<span>☁️ Entrá con Google para la mesa compartida (mapa, tiradas, voz) y guardar tu hoja en la nube.</span><button type="button">Entrar con Google</button><button type="button" class="x" aria-label="Cerrar">✕</button>`;
    b.querySelector('button').onclick=login;b.querySelector('.x').onclick=()=>b.remove()}};draw()});
