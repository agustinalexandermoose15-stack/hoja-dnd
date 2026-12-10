const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(m);w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;w.matchMedia=()=>({matches:false,addEventListener(){}})}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};
const toBuf=b=>new Promise(r=>{const fr=new w.FileReader();fr.onload=()=>r(Buffer.from(fr.result));fr.readAsArrayBuffer(b)});
const st=()=>`AC=${w.eval('S.ac')} (${w.eval('S.acAuto')}) SPD=${w.eval('S.speed')} | ${$('acInfo').textContent}`;
setTimeout(async()=>{
setv($('raceSel'),'Humano');setv($('clsSel'),'Monje');setv(d.querySelector('[data-f="level"]'),'6','input');
setv(d.querySelector('[data-attr="dex"]'),'16','input');setv(d.querySelector('[data-attr="wis"]'),'14','input');
console.log('monk',st());
setv($('armorSel'),'Cuero tachonado');console.log('monk+armor',st());
setv($('armorSel'),'');setv($('clsSel'),'Bárbaro');setv(d.querySelector('[data-attr="con"]'),'14','input');setv(d.querySelector('[data-f="level"]'),'5','input');console.log('barb',st());
$('shieldChk').checked=true;$('shieldChk').dispatchEvent(new w.Event('change',{bubbles:true}));console.log('barb+shield',st());
setv($('armorSel'),'Placas');console.log('barb plate',st());
setv(d.querySelector('[data-f="ac"]'),'21','input');console.log('manual',st(),$('acTag').textContent);
$('acTag').click();console.log('back auto',st());
d.querySelector('[data-insp="1"]').click();d.querySelector('[data-insp="1"]').click();d.querySelector('[data-insp="-1"]').click();console.log('insp',$('inspOut').textContent,w.eval('S.insp'));
['age','height','weight','eyes','skin','hair'].forEach((f,i)=>setv(d.querySelector(`[data-f="${f}"]`),'val'+i,'input'));
w.eval('S.portrait='+JSON.stringify(fs.readFileSync('/tmp/p.b64','utf8'))+';recalc()');
console.log('portrait class',$('portrait').className);
try{const blob=w.eval('buildPDF()');const buf=await toBuf(blob);fs.writeFileSync('/tmp/t7.pdf',buf);console.log('pdf bytes',buf.length)}catch(e){console.log('PDFERR',e.stack)}
console.log('ERR',errs);process.exit(0)},800);
