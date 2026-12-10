// Mock en memoria de Firebase para pruebas: el almacén vive en window.top
const T=window.top;const ST=T.__FSS||(T.__FSS={docs:new Map(),lis:[],writes:0,reads:0,W:{},Rd:{}});const ck=p=>{const a=p.split('/');return a[0]==='rooms'?(a[2]||'room')+(a.length>4?'/'+a[4]:''):a[0]+'/'+(a[2]||'')};
const cl=v=>v==null?v:JSON.parse(JSON.stringify(v));
const par=p=>p.split('/').slice(0,-1).join('/');
function fire(path){setTimeout(()=>{for(const l of ST.lis.slice()){if(l.kind==='doc'&&l.path===path)l.run();else if(l.kind==='col'&&l.path===par(path))l.run()}},0)}
export function initializeApp(){return{}}
export function initializeFirestore(){return{}}
export function persistentLocalCache(){return{}}
export function persistentMultipleTabManager(){return{}}
export function doc(fs,...s){const path=s.join('/');return{type:'doc',path,id:s[s.length-1]}}
export function collection(fs,...s){return{type:'col',path:s.join('/'),cons:[]}}
export function query(c,...cons){return{type:'col',path:c.path,cons}}
export const orderBy=(f,d)=>({k:'o',f,d}),limit=n=>({k:'l',n}),where=(f,op,v)=>({k:'w',f,op,v});
const snapD=r=>{ST.reads++;ST.Rd[ck(r.path)]=(ST.Rd[ck(r.path)]||0)+1;const d=ST.docs.get(r.path);return{id:r.id,exists:()=>d!==undefined,data:()=>cl(d)}};
export async function getDoc(r){return snapD(r)}
export const getDocFromServer=getDoc;
export async function setDoc(r,data){ST.W[ck(r.path)]=(ST.W[ck(r.path)]||0)+1;const mm=r.path.match(/^rooms\/([^/]+)\/m\/([^/]+)$/);if(mm&&!ST.docs.has(r.path)){const R=ST.docs.get('rooms/'+mm[1])||{};const K=ST.docs.get('roomkeys/'+mm[1])||{};if(ST.docs.has('rooms/'+mm[1]+'/ban/'+mm[2])||(R.hasPassword&&R.owner!==mm[2]&&data.h!==K.h)){const e=new Error('Missing or insufficient permissions');e.code='permission-denied';throw e}}ST.writes++;ST.docs.set(r.path,cl(data));fire(r.path)}
export async function updateDoc(r,data){if(!ST.docs.has(r.path)){const e=new Error('not-found');e.code='not-found';throw e}ST.writes++;ST.docs.set(r.path,Object.assign(ST.docs.get(r.path),cl(data)));fire(r.path)}
export async function deleteDoc(r){ST.W[ck(r.path)+'(del)']=(ST.W[ck(r.path)+'(del)']||0)+1;ST.docs.delete(r.path);fire(r.path)}
function runQ(q){let out=[];for(const [p,d] of ST.docs){if(par(p)===q.path)out.push({id:p.split('/').pop(),d})}
  for(const c of q.cons){if(c.k==='w')out=out.filter(x=>{const v=x.d[c.f];return c.op==='=='?v===c.v:c.op==='>'?v>c.v:true});
    if(c.k==='o')out.sort((a,b)=>(c.d==='desc'?-1:1)*((a.d[c.f]||0)-(b.d[c.f]||0)));if(c.k==='l')out=out.slice(0,c.n)}
  ST.reads+=out.length;ST.Rd[ck(q.path+'/x')]=(ST.Rd[ck(q.path+'/x')]||0)+out.length;const docs=out.map(x=>({id:x.id,data:()=>cl(x.d),exists:()=>true}));return{docs,size:docs.length,empty:!docs.length}}
export async function getDocs(q){return runQ(q)}
export function onSnapshot(r,cb,err){const l={kind:r.type,path:r.path,run:()=>{try{cb(r.type==='doc'?snapD(r):runQ(r))}catch(e){console.error(e)}}};ST.lis.push(l);setTimeout(l.run,5);return()=>{const i=ST.lis.indexOf(l);if(i>=0)ST.lis.splice(i,1)}}
export function writeBatch(){const ops=[];return{set:(r,d)=>ops.push([r,d]),commit:async()=>{for(const [r,d] of ops)await setDoc(r,d)}}}
// auth
const n=new URLSearchParams(location.search).get('u');
const USR=n&&n!=='0'?{uid:'uid'+n,displayName:'Jugador '+n,email:n==='1'?'agustinalexandermoose15@gmail.com':'p'+n+'@x.com',photoURL:''}:null;
export function getAuth(){return{}}
export function onAuthStateChanged(a,cb){setTimeout(()=>cb(USR),10);return()=>{}}
export class GoogleAuthProvider{setCustomParameters(){}static credential(t){return{t}}static credentialFromResult(){return{idToken:'x'}}}
export const signInWithPopup=async()=>{},signInWithRedirect=async()=>{},getRedirectResult=async()=>null,signInWithCredential=async()=>{},signOut=async()=>{},setPersistence=async()=>{},browserLocalPersistence={};
export const reauthenticateWithPopup=async()=>({});
