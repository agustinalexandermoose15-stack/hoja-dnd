const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const store={};const subs=[];
function notify(){subs.forEach(s=>{const docs=Object.entries(store).filter(([p])=>p.split('/').slice(0,-1).join('/')===s.path).map(([p,v])=>({id:p.split('/').pop(),exists:true,data:()=>JSON.parse(JSON.stringify(v)),metadata:{fromCache:false}}));s.cb({docs,size:docs.length,empty:!docs.length,docChanges:()=>[]})})}
function mkdb(uid,owner){const W=p=>{if(owner)return true;const seg=p.split('/');if(seg[0]==='mesa'&&seg[1]===uid)return true;if(seg[0]==='data')return true;return false};
 return{doc:p=>({get:async()=>({exists:p in store,data:()=>store[p]}),set:async v=>{if(!W(p))throw{code:'invalid_argument'};store[p]=JSON.parse(JSON.stringify(v));setTimeout(notify,5)},delete:async()=>{delete store[p];setTimeout(notify,5)}}),
  collection:p=>({onSnapshot:(cb,err)=>{const s={path:p,cb};subs.push(s);setTimeout(notify,5);return()=>{}}})}}
function page(uid,owner,errs){return new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(m);w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;
  const caps={db:mkdb(uid,owner),user:{id:async()=>uid,isOwner:async()=>owner,can:async()=>owner?true:null}};w.claude={use:async n=>caps[n]||null};w.confirm=()=>true}}).window}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const e1=[],e2=[];
 const P=page('p1',false,e1);await sleep(300);const d=P.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new P.Event(ev,{bubbles:true}))};
 setv($('playerName'),'Nico','input');setv(d.querySelector('[data-f="name"]'),'Kaelith','input');setv($('raceSel'),'Changeling (cambiante)');setv($('clsSel'),'Pícaro');setv($('subSel'),'Filo del Alma (Soulknife)');
 $('addInv').click();setv(d.querySelector('[data-inv="0:name"]'),'Daga','input');setv(d.querySelector('[data-coin="po"]'),'15','input');
 await sleep(2000);console.log('player state:',$('mesaState').textContent);console.log('store keys',Object.keys(store));
 const M=page('o1',true,e2);await sleep(400);const D=M.document,$$=id=>D.getElementById(id);
 console.log('master state:',$$('mesaState').textContent);console.log('cards:',[...D.querySelectorAll('.mcard')].map(c=>c.textContent.replace(/\s+/g,' ').trim()));
 const card=[...D.querySelectorAll('.mcard')].find(c=>c.textContent.includes('Kaelith'));card.click();await sleep(50);
 console.log('banner:',$$('viewBanner').textContent.replace(/\s+/g,' ').slice(0,250));
 console.log('locked name input:',D.querySelector('[data-f="name"]').disabled,'pdf btn enabled:',!$$('pdfBtn').disabled,'atk roll enabled:',!(D.querySelector('[data-atkroll]')||{}).disabled);
 $$('vbApprove').click();await sleep(100);console.log('after approve:',$$('viewBanner').querySelector('.ctrl').textContent.replace(/\s+/g,' ').slice(0,200));
 // player cheats
 $('addInv').click();setv(d.querySelector('[data-inv="1:name"]'),'Espada vorpal','input');setv(d.querySelector('[data-coin="po"]'),'9999','input');setv(d.querySelector('[data-attr="str"]'),'20','input');
 setv(d.querySelector('[data-f="notes"]'),'Encontré un anillo de deseos','input');await sleep(2000);
 console.log('master diff:',[...D.querySelectorAll('.diff li')].map(l=>l.textContent));
 console.log('cards:',[...D.querySelectorAll('.mbadge')].map(c=>c.textContent));
 $$('vbBack').click();await sleep(20);console.log('back to own, locked?',D.querySelector('[data-f="name"]').disabled,D.body.className);
 // ficha load by master
 const code=JSON.stringify({app:'hoja-dnd-ficha',player:'Ana',char:{id:'cX1',name:'Lyra',race:'Elfo alto',cls:'Mago',level:3,attrs:{int:16}}});
 $$('loadFicha').click();$$('fichaTxt').value=code;$$('loadFicha').click();await sleep(100);
 console.log('cards2:',[...D.querySelectorAll('.mname')].map(c=>c.textContent));
 console.log('ERR',e1,e2);process.exit(0)})();
