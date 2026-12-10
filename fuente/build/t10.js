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
 const W=page('u9',false);await sleep(1500);const d=W.document;
 W.eval(`S.cls='Clérigo';S.level=5;S.attrs.wis=16;S.castStat='wis';S.spells=[{i:'bless'},{i:'spirit-guardians'},{i:'sacred-flame'},{i:'cure-wounds'},{i:'shillelagh'}];buildAll()`);
 console.log('ids ok',W.eval("S.spells.map(x=>!!SPI[x.i])"));
 const btns=[...d.querySelectorAll('[data-spdx],[data-spdmg],[data-spheal]')].map(b=>b.textContent.trim());console.log('btns',btns);
 const b=d.querySelector('[data-spdx]');if(b){b.click();console.log('roll',d.getElementById('result').textContent,d.getElementById('result').parentElement.textContent.replace(/\s+/g,' ').slice(0,120))}
 // mini
 W.eval("MESA.uid='u9'");W.eval("openMap()");await sleep(200);W.eval("openMini('u9',S.id)");
 const sb=[...d.querySelectorAll('#mapMini [data-ms="sp"]')];console.log('mini spells',sb.map(x=>x.textContent));
 sb.forEach(x=>{x.click();console.log(' ->',d.getElementById('msRoll').textContent)});
 console.log('ERR',errs);process.exit(0)})();
