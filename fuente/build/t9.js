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
 const chip={id:'chip1',name:'Chip',race:'Rapaz Menudo',cls:'Mecanista Rúnico',level:8};
 store['data/users/u2/hoja']={json:JSON.stringify({chars:[chip],cur:'chip1',player:'Gastoncito',updated:100}),updated:100};
 store['mesa/u2']={player:'Gastoncito',updated:100,chars:JSON.stringify([chip])};
 // 1) Fresh device, blank local, remote has Chip -> must keep Chip
 const A=page('u2',false);await sleep(2500);
 console.log('1 cloud:',names('data/users/u2/hoja'),'| local:',A.eval('DB.chars.map(c=>c.name)'),'| mesa:',JSON.parse(store['mesa/u2'].chars).map(c=>c.name));
(async()=>{
 const chip={id:'chip1',name:'Chip',race:'Rapaz Menudo',cls:'Mecanista Rúnico',level:8,hpMax:50,hpCur:30,attacks:[{name:'Ballesta',stat:'dex',magic:1,dmg:'1d8'}],prof:{perc:true},res:[{name:'Infusiones',max:4,used:1}],slots:{1:{max:4,used:1}},inv:[{name:'Poción',qty:2}]};
 store['data/users/u2/hoja']={json:JSON.stringify({chars:[chip],cur:'chip1',player:'Gastoncito',updated:100}),updated:100};
 store['mesa/u2']={player:'Gastoncito',updated:100,chars:JSON.stringify([chip])};
 store['mapa/main']={bg:'data:image/jpeg;base64,AAAA',at:1};
 store['mapapos/u2']={chip1:{x:.3,y:.3,s:.06}};
 const O=page('o1',true),A=page('u2',false);await sleep(2500);
 for(const W of [O,A]){W.document.getElementById('hamb').click();W.document.querySelector('[data-go="mapa"]').click()}await sleep(400);
 const tabs=W=>[...W.document.querySelectorAll('#mapTabs button')].map(b=>b.textContent+(b.classList.contains('cur')?'*':''));
 console.log('tabs O',tabs(O),'A',tabs(A),'edit O',!O.document.getElementById('mapEdit').hidden,'edit A',!A.document.getElementById('mapEdit').hidden,'A tokens',A.document.querySelectorAll('.tok').length);
 // owner creates second map (simulate upload result)
 O.eval("ensureMainMeta()");await sleep(100);
 store['mapameta/m2']={name:'Camino',order:1};store['mapa/m2']={bg:'data:image/jpeg;base64,BBBB'};setTimeout(notify,5);await sleep(300);
 O.document.querySelector('#mapTabs [data-m="m2"]').click();await sleep(300);
 console.log('O view',O.eval('MAP.view'),'img',O.document.getElementById('mapImg').getAttribute('src').slice(-4),'tabs',tabs(O));
 O.document.getElementById('mapGo').click();await sleep(500);
 console.log('pos',JSON.stringify(store['mapapos/u2']),'state',JSON.stringify(store['mapameta/_state']),'A view',A.eval('MAP.view'),'A toast',A.document.getElementById('toast').textContent,'A tokens',A.document.querySelectorAll('.tok').length);
 // A taps its token -> mini sheet
 const tk=A.document.querySelector('.tok');tk.dispatchEvent(new A.Event('pointerdown',{bubbles:true}));tk.dispatchEvent(new A.Event('pointerup',{bubbles:true}));
 // pointer events in jsdom: use openMini directly if needed
 if(A.document.getElementById('mapMini').hidden)A.eval("openMini('u2','chip1')");await sleep(100);
 console.log('mini:',A.document.getElementById('mapMini').textContent.replace(/\s+/g,' ').slice(0,300));
 A.document.querySelector('#mapMini [data-ms="atk"]').click();console.log('roll:',A.document.getElementById('msRoll').textContent);
 A.document.querySelector('#mapMini [data-ms="dmg"]').click();console.log('dmg:',A.document.getElementById('msRoll').textContent);
 // rename + delete
 O.document.getElementById('mapName').value='Camino del bosque';O.document.getElementById('mapName').dispatchEvent(new O.Event('change'));await sleep(200);
 console.log('meta m2',JSON.stringify(store['mapameta/m2']));
 O.document.getElementById('mapDel').click();O.document.getElementById('mapDel').click();await sleep(300);
 console.log('after del',Object.keys(store).filter(k=>k.startsWith('mapa')),'O view',O.eval('MAP.view'));
 console.log('ERR',errs);process.exit(0)})();
