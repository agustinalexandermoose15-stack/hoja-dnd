const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(m);w.scrollTo=()=>{};w.HTMLCanvasElement.prototype.getContext=()=>null;w.matchMedia=()=>({matches:false,addEventListener(){}})}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};
const toBuf=b=>new Promise(r=>{const fr=new w.FileReader();fr.onload=()=>r(Buffer.from(fr.result));fr.readAsArrayBuffer(b)});
setTimeout(async()=>{
setv(d.querySelector('[data-f="name"]'),'Kaelith','input');setv(d.querySelector('[data-f="level"]'),'8','input');setv(d.querySelector('[data-attr="dex"]'),'20','input');
setv($('raceSel'),'Changeling (cambiante)');setv($('clsSel'),'Pícaro');setv($('subSel'),'Filo del Alma (Soulknife)');
setv(d.querySelector('[data-f="notes"]'),'Equipo: capa, herramientas de ladrón — 45 po. Ñandú… '.repeat(80),'input');
console.log('theme',$('themeBar').textContent.slice(0,80));console.log('sync',$('syncState').textContent);
console.log('jspdf',!!w.jspdf);
try{const blob=w.eval('buildPDF()');const buf=await toBuf(blob);fs.writeFileSync('/tmp/test_rogue.pdf',buf);console.log('pdf bytes',buf.length)}catch(e){console.log('PDFERR',e.stack)}
// druid elf
setv($('newChar'),'');d.getElementById('newChar').click();
setv($('raceSel'),[...$('raceSel').options].map(o=>o.value).find(v=>/Elfo de los bosques|bosque/i.test(v))||'Elfo');setv($('clsSel'),'Druida');
const sub=[...$('subSel').options].map(o=>o.value).find(v=>/Luna|Tierra/.test(v));if(sub)setv($('subSel'),sub);
try{const blob=w.eval('buildPDF()');fs.writeFileSync('/tmp/test_druid.pdf',await toBuf(blob));console.log('druid ok', w.eval('S.race+"|"+S.cls+"|"+S.sub'))}catch(e){console.log('PDFERR2',e.stack)}
console.log('updated',w.eval('DB.updated'));console.log('ERR',errs);process.exit(0)},300);
