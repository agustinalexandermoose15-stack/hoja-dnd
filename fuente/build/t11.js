const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const html=fs.readFileSync(process.argv[2],'utf8');
const store={};const subs=[],dsubs=[];const errs=[];
const col=p=>p.split('/').slice(0,-1).join('/');
function notify(){subs.forEach(s=>{const docs=Object.entries(store).filter(([p])=>col(p)===s.path).map(([p,v])=>({id:p.split('/').pop(),exists:true,data:()=>JSON.parse(JSON.stringify(v))}));s.cb({docs})});
  dsubs.forEach(s=>s.cb({exists:s.p in store,data:()=>JSON.parse(JSON.stringify(store[s.p]||{}))}))}
function mkdb(uid,owner){return{doc:p=>({get:async()=>({exists:p in store,data:()=>JSON.parse(JSON.stringify(store[p]))}),
  set:async(v,o)=>{v=JSON.parse(JSON.stringify(v));store[p]=o&&o.merge?Object.assign({},store[p]||{},v):v;setTimeout(notify,5)},delete:async()=>{delete store[p];setTimeout(notify,5)},
  onSnapshot:(cb)=>{dsubs.push({p,cb});setTimeout(()=>cb({exists:p in store,data:()=>JSON.parse(JSON.stringify(store[p]||{}))}),5);return()=>{}}}),
  collection:p=>({onSnapshot:(cb)=>{subs.push({path:p,cb});setTimeout(notify,5);return()=>{}}})}}
function page(uid,owner,legacy){return new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(m);w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;w.HTMLElement.prototype.scrollIntoView=()=>{};
  w.CSS={escape:s=>String(s).replace(/["\\]/g,'\\$&')};
  const caps={db:mkdb(uid,owner),user:{id:async()=>uid,isOwner:async()=>owner,can:async()=>true}};w.claude={use:async n=>caps[n]||null};
  if(legacy!==undefined)w.HojaApp={getLegacy:()=>legacy,sheetVersion:()=>'3'}}}).window}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const names=p=>JSON.parse(JSON.parse(JSON.stringify(store[p])).json).chars.map(c=>c.name);
(async()=>{
 const grim={id:'g1',name:'Grimbold',race:'Enano',cls:'Guerrero',level:3,hpMax:30,hpCur:10};
 store['data/users/u3/hoja']={json:JSON.stringify({chars:[grim],cur:'g1',player:'Leo',updated:100}),updated:100};
 store['mesa/u3']={player:'Leo',updated:100,chars:JSON.stringify([grim])};
 const cle={id:'c1',name:'Hermana Luz',race:'Humano',cls:'Clérigo',level:5,hpMax:40,hpCur:40,castStat:'wis',attrs:{str:10,dex:10,con:10,int:10,wis:16,cha:10},spells:[{i:'cure-wounds'}],attacks:[{name:'Maza',stat:'str',magic:0,dmg:'1d6'}]};
 store['data/users/u2/hoja']={json:JSON.stringify({chars:[cle],cur:'c1',player:'Gaston',updated:100}),updated:100};
 store['mesa/u2']={player:'Gaston',updated:100,chars:JSON.stringify([cle])};
 store['mapafichas/fx']={img:'',name:'Goblin',x:.5,y:.5,s:.08,hp:7,hpMax:7};
 const A=page('u2',false),B=page('u3',false),O=page('o1',true);await sleep(3000);
 const d=A.document;
 // open spell body & click heal
 A.eval("buildAll()");const hb=d.querySelector('[data-spheal]');console.log('heal btn',!!hb);
 hb.click();await sleep(100);{const zb=d.querySelector('[data-zfp]');console.log('pregunta espacio',!!zb,zb&&zb.textContent);zb&&zb.click();await sleep(150)}console.log('picker open',!d.getElementById('tgtPick').hidden,[...d.querySelectorAll('#tpList label')].map(l=>l.textContent.trim().replace(/\s+/g,' ')));
 const lab=[...d.querySelectorAll('#tpList label')].find(l=>l.textContent.includes('Grimbold'));lab.querySelector('input').checked=true;d.getElementById('tpGo').click();await sleep(1500);
 const tr=Object.entries(store).filter(([k])=>k.startsWith('tiradas/'));console.log('tiradas',tr.map(([k,v])=>v.l+'='+v.t+' k='+v.k+' g='+JSON.stringify(v.g)+' dice='+JSON.stringify(v.dice)));
 console.log('B grim hp',B.eval("DB.chars[0].hpCur"),'toast',B.document.getElementById('toast').textContent);
 console.log('markers',Object.keys(store).filter(k=>k.startsWith('tiradasap')));
 // attack goblin with damage
 const db=d.querySelector('[data-dmgroll]');db.click();await sleep(50);const lg=[...d.querySelectorAll('#tpList label')].find(l=>l.textContent.includes('Goblin'));lg.querySelector('input').checked=true;d.getElementById('tpGo').click();await sleep(1500);
 console.log('goblin hp',store['mapafichas/fx'].hp,'last roll',JSON.stringify(Object.values(store).filter(v=>v&&v.k==='dmg').map(v=>[v.t,v.g])));
 // chat
 O.eval("openMap()");await sleep(200);O.eval("RLOG.open=true;renderLog()");O.document.getElementById('rlInput').value='Tiren iniciativa';O.document.querySelector('#rollLog form').dispatchEvent(new O.Event('submit'));await sleep(300);
 console.log('O log',O.document.getElementById('rlList').textContent.replace(/\s+/g,' ').slice(0,300));
 console.log('ERR',errs);process.exit(0)})();
