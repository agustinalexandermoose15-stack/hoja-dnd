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
 // 2) brother: only mesa has blank, legacy app storage has his char
 store['mesa/u3']={player:'Leo',updated:100,chars:JSON.stringify([{id:'b1',name:'Nuevo personaje'}])};
 const leg=JSON.stringify({chars:[{id:'leo1',name:'Grimbold',race:'Enano',cls:'Clérigo',level:3}],cur:'leo1',player:'Leo'});
 const B=page('u3',false,leg);await sleep(2500);
 console.log('2 cloud:',names('data/users/u3/hoja'),'| mesa:',JSON.parse(store['mesa/u3'].chars).map(c=>c.name),'| toast:',B.document.getElementById('toast').textContent);
 // 3) edit on device A, device A2 sees it via snapshot (no overwrite)
 const A2=page('u2',false);await sleep(2500);
 const sv=(W,el,v)=>{el.value=v;el.dispatchEvent(new W.Event('input',{bubbles:true}))};
 sv(A,A.document.querySelector('[data-f="name"]'),'Chip el Grande');await sleep(2500);
 console.log('3 cloud:',names('data/users/u2/hoja'),'| A2 sees:',A2.eval('DB.chars.map(c=>c.name)'));
 // 4) delete on A2: new char then delete it, should not come back
 A2.document.getElementById('newChar').click();sv(A2,A2.document.querySelector('[data-f="name"]'),'Temporal');await sleep(2200);
 console.log('4a cloud:',names('data/users/u2/hoja'),'A sees',A.eval('DB.chars.map(c=>c.name)'));
 const del=A2.document.getElementById('delChar');del.click();del.click();await sleep(2500);
 console.log('4b cloud:',names('data/users/u2/hoja'),'A sees',A.eval('DB.chars.map(c=>c.name)'));
 // 5) missing bar
 console.log('5 miss:',B.document.getElementById('missBar').hidden,B.document.getElementById('missBar').textContent.slice(0,120));
 // 6) map: owner uploads map, player places own char
 const O=page('o1',true);await sleep(2000);
 store['mapa/main']={bg:'data:image/jpeg;base64,AAAA',at:1};
 O.document.getElementById('hamb').click();O.document.querySelector('[data-go="mapa"]').click();await sleep(300);
 console.log('6 owner boss btns visible:',!O.document.getElementById('mapBoss').hidden,'| stage:',O.document.getElementById('mapStage').style.display);
 A.document.getElementById('hamb').click();A.document.querySelector('[data-go="mapa"]').click();await sleep(300);
 const side=[...A.document.querySelectorAll('#mapSide .it')].map(b=>b.textContent);console.log('6 A side:',side,'boss?',!A.document.getElementById('mapBoss').hidden);
 A.document.querySelector('#mapSide [data-id="chip1"]').click();
 A.document.getElementById('mapStage').dispatchEvent(new A.MouseEvent('click',{bubbles:true,clientX:0,clientY:0}));await sleep(200);
 console.log('6 pos store:',JSON.stringify(store['mapapos/u2']),'| tokens on O:',O.document.querySelectorAll('#mapTokens .tok').length,'A:',A.document.querySelectorAll('#mapTokens .tok').length);
 // owner adds ficha via setFicha directly
 O.eval("setFicha('fx',{img:'data:image/png;base64,AAAA',name:'Goblin',x:.5,y:.5,s:.08})");await sleep(200);
 console.log('6 fichas:',Object.keys(store).filter(k=>k.startsWith('mapafichas')),'A tokens:',A.document.querySelectorAll('#mapTokens .tok').length,'sel A:',A.document.getElementById('mapSel').hidden);
 O.eval("selectTok({t:'f',id:'fx'})");await sleep(50);O.document.querySelector('#mapSel [data-a="big"]').click();await sleep(100);console.log('6 size',store['mapafichas/fx'].s);
 console.log('ERR',errs);process.exit(0)})();
