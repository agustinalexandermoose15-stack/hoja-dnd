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
 const grim={id:'g1',name:'Grimbold',race:'Enano',cls:'Guerrero',level:3,hpMax:30,hpCur:30};
 store['data/users/u3/hoja']={json:JSON.stringify({chars:[grim],cur:'g1',player:'Leo',updated:100}),updated:100};
 store['mesa/u3']={player:'Leo',updated:100,chars:JSON.stringify([grim])};
 store['mapapos/u3']={g1:{x:.3,y:.3,s:.06,m:'main'}};
 store['mapa/main']={bg:'data:image/jpeg;base64,AAAA'};
 const O=page('o1',true),B=page('u3',false);await sleep(3000);const d=O.document;
 O.eval("openMap&&0");d.querySelector('[data-go="mapa"]').click();await sleep(500);
 console.log('boss btn hidden',d.getElementById('mapBoss').hidden,'MONS',O.eval('MONS.length'));
 d.getElementById('mapMon').click();await sleep(100);console.log('picker open',!d.getElementById('monPick').hidden,'items',d.querySelectorAll('#mpList [data-m]').length);
 const q=d.getElementById('mpQ');q.value='goblin';q.oninput();console.log('search goblin',[...d.querySelectorAll('#mpList [data-m]')].map(b=>b.textContent));
 q.value='';d.getElementById('mpCr').value='11-99';d.getElementById('mpCr').onchange();console.log('cr11+',d.querySelectorAll('#mpList [data-m]').length);
 d.getElementById('mpCr').value='';q.value='lobo terrible';q.oninput();d.querySelector('#mpList [data-m]').click();await sleep(50);
 console.log('det',d.getElementById('mpDet').textContent.slice(0,120));
 d.getElementById('moN').value='3';d.getElementById('moRollHp').checked=true;d.querySelector('[data-mo="place"]').click();await sleep(1500);
 const fs=Object.entries(store).filter(([k])=>k.startsWith('mapafichas/'));console.log('fichas',fs.map(([k,v])=>v.name+' hp'+v.hp+'/'+v.hpMax+' s'+v.s+' em'+v.em+' mon'+v.mon));
 console.log('tokens',d.querySelectorAll('#mapTokens .tok').length,d.querySelector('#mapTokens .tok.f').innerHTML.slice(0,80));
 const fid=fs[0][0].split('/')[1];O.eval(`openMiniF('${fid}')`);await sleep(50);console.log('mini',d.getElementById('mapMini').textContent.slice(0,140));
 // ataque: elegir a Grimbold
 d.querySelector('#mapMini [data-mo="dmg"]').click();await sleep(100);
 console.log('targets order',[...d.querySelectorAll('#tpList .tpSec')].map(x=>x.textContent));
 const lab=[...d.querySelectorAll('#tpList label')].find(l=>l.textContent.includes('Grimbold'));lab.querySelector('input').checked=true;d.getElementById('tpGo').click();await sleep(30);console.log('nRoll',d.querySelectorAll('#moRoll').length,[...d.querySelectorAll('#moRoll')].map(x=>x.parentNode.id+':'+x.textContent));console.log('roll0',d.querySelector('#mapMini #moRoll').textContent);await sleep(1500);
 console.log('roll',d.querySelector('#mapMini #moRoll').textContent);
 const tr=Object.values(store).filter(v=>v&&v.k==='dmg');console.log('tirada',tr.map(v=>v.c+': '+v.l+'='+v.t));
 console.log('B grim hp',B.eval("DB.chars[0].hpCur"));
 d.querySelector('#mapMini [data-mo="hp"][data-v="-5"]').click();await sleep(300);console.log('ficha hp after -5',store['mapafichas/'+fid].hp,'/',store['mapafichas/'+fid].hpMax);
 console.log('ERR',errs);process.exit(0)})();
