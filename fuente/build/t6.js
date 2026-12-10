const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const store={};const subs=[];
function notify(){subs.forEach(s=>{const docs=Object.entries(store).filter(([p])=>p.split('/').slice(0,-1).join('/')===s.path).map(([p,v])=>({id:p.split('/').pop(),exists:true,data:()=>JSON.parse(JSON.stringify(v))}));s.cb({docs})})}
const mkdb=(uid)=>({doc:p=>({set:async v=>{store[p]=JSON.parse(JSON.stringify(v));setTimeout(notify,5)},delete:async()=>{}}),collection:p=>({onSnapshot:(cb)=>{subs.push({path:p,cb});setTimeout(notify,5);return()=>{}}})});
const files=[];
function page(opts){return new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',beforeParse(w){w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;
  if(opts.uid){const caps={db:mkdb(opts.uid),user:{id:async()=>opts.uid,isOwner:async()=>!!opts.owner,can:async()=>true}};w.claude={use:async n=>caps[n]||null}}
  if(opts.app)w.HojaApp={saveFile:(n,m,b)=>{files.push([n,m,Buffer.from(b,'base64').toString()]);return 'Guardado en Descargas: '+n},shareFile:(n,m,b)=>{files.push(['share:'+n,m,b.length]);return 'Elegí dónde compartirlo'},openUrl:u=>files.push(['open',u])}}}).window}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const T=el=>el.textContent.replace(/\s+/g,' ').trim();
(async()=>{const mk=async(uid,owner,name)=>{const P=page({uid,owner});await sleep(300);const d=P.document;const sv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new P.Event(ev,{bubbles:true}))};sv(d.querySelector('[data-f="name"]'),name,'input');sv(d.getElementById('clsSel'),'Mago');return{P,d}};
 const A=await mk('u1',true,'Kaelith');const B=await mk('u2',false,'Lyra');await sleep(2000);
 const snap=A.P.eval('mesaSnap()');console.log('toApp visible online:',A.d.getElementById('toApp').style.display!=='none');
 const X=page({app:true});await sleep(300);const d=X.document;console.log('app state:',T(d.getElementById('mesaState')).slice(0,90));
 console.log('app buttons:',['openOnline','fromClaude','toClaude','toApp'].map(i=>i+':'+(d.getElementById(i).style.display!=='none')).join(' '));
 X.eval('importText')(snap);await sleep(50);
 console.log('app after:',T(d.getElementById('mesaState')).slice(0,80));console.log('cards:',[...d.querySelectorAll('.mcard')].map(c=>T(c).slice(0,60)));console.log('my chars:',X.eval('DB.chars.map(c=>c.name)'));
 [...d.querySelectorAll('.mcard')].find(c=>c.textContent.includes('Lyra')).click();await sleep(30);console.log('banner:',T(d.getElementById('viewBanner')).slice(0,80));
 d.getElementById('pdfBtn').click();await sleep(300);d.getElementById('vbBack').click();d.getElementById('toClaude').click();await sleep(100);d.getElementById('openOnline').click();
 console.log('files:',files.map(f=>[f[0],f[1],String(f[2]).length]));
 console.log('stored:',!!X.localStorage.getItem('dndMesaSnap'));X.eval('MESA.offline=0;MESA.docs={};mesaFromSnap(JSON.parse(localStorage.getItem("dndMesaSnap")),false)');console.log('restored cards:',X.document.querySelectorAll('.mcard').length);process.exit(0)})();
