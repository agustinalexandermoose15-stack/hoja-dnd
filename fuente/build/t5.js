const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const store={};const subs=[];
function notify(){subs.forEach(s=>{const docs=Object.entries(store).filter(([p])=>p.split('/').slice(0,-1).join('/')===s.path).map(([p,v])=>({id:p.split('/').pop(),exists:true,data:()=>JSON.parse(JSON.stringify(v))}));s.cb({docs})})}
function mkdb(uid,owner){const W=p=>{if(owner)return true;const g=p.split('/');return (g[0]==='mesa'&&g[1]===uid)||g[0]==='data'};
 return{doc:p=>({get:async()=>({exists:p in store,data:()=>store[p]}),set:async v=>{if(!W(p))throw{code:'invalid_argument'};store[p]=JSON.parse(JSON.stringify(v));setTimeout(notify,5)},delete:async()=>{delete store[p];setTimeout(notify,5)}}),
  collection:p=>({onSnapshot:(cb)=>{subs.push({path:p,cb});setTimeout(notify,5);return()=>{}}})}}
function page(uid,owner){return new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',beforeParse(w){w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;
  const caps={db:mkdb(uid,owner),user:{id:async()=>uid,isOwner:async()=>owner,can:async()=>true}};w.claude={use:async n=>caps[n]||null};w.confirm=()=>true}}).window}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const T=el=>el.textContent.replace(/\s+/g,' ').trim();
(async()=>{
 const mk=async(uid,owner,name,pl)=>{const P=page(uid,owner);await sleep(300);const d=P.document;const sv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new P.Event(ev,{bubbles:true}))};
   sv(d.getElementById('playerName'),pl,'input');sv(d.querySelector('[data-f="name"]'),name,'input');sv(d.getElementById('clsSel'),'Guerrero');return{P,d,sv}};
 const O=await mk('o1',true,'Thorin','Dueño');const A=await mk('p1',false,'Lyra','Ana');const B=await mk('p2',false,'Kael','Beto');await sleep(2000);
 console.log('owner:',T(O.d.getElementById('mesaState')));
 [...O.d.querySelectorAll('.mcard')].find(c=>c.textContent.includes('Lyra')).click();await sleep(50);console.log('owner banner:',T(O.d.getElementById('viewBanner')).slice(0,200));
 O.d.getElementById('vbMaster').click();await sleep(100);
 console.log('owner after:',T(O.d.getElementById('mesaState')),'| ctrl visible?',!!O.d.querySelector('#viewBanner .ctrl'));
 console.log('Ana:',T(A.d.getElementById('mesaState')));
 [...A.d.querySelectorAll('.mcard')].find(c=>c.textContent.includes('Kael')).click();await sleep(50);A.d.getElementById('vbApprove').click();await sleep(100);
 B.d.getElementById('addInv').click();B.sv(B.d.querySelector('[data-inv="0:name"]'),'Poción','input');await sleep(2000);
 console.log('Ana diff:',[...A.d.querySelectorAll('.diff li')].map(T),'badges',[...A.d.querySelectorAll('.mbadge')].map(T));
 console.log('Beto state:',T(B.d.getElementById('mesaState')),'| Beto edits own name input enabled:',!B.d.querySelector('[data-f="name"]').disabled);
 process.exit(0)})();
