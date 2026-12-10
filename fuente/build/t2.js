const {JSDOM}=require('/tmp/node_modules/jsdom');const fs=require('fs');const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(m);w.scrollTo=()=>{}}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};
setv(d.querySelector('[data-f="level"]'),'8','input');setv(d.querySelector('[data-attr="dex"]'),'20','input');
setv($('raceSel'),'Changeling (cambiante)');setv($('clsSel'),'Pícaro');setv($('subSel'),'Filo del Alma (Soulknife)');
console.log([...d.querySelectorAll('#traitBox summary')].map(x=>x.textContent));
console.log([...d.querySelectorAll('[data-atk$=":name"]')].map(x=>x.value),$('ab-0').textContent,$('db-0').textContent,$('db-1').textContent);
console.log([...d.querySelectorAll('[data-res$=":name"]')].map(x=>x.value),d.querySelector('[data-res="0:max"]').value,'speed',d.querySelector('[data-f="speed"]').value);
console.log('ERR',errs);
