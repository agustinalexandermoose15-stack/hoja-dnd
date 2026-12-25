const {JSDOM,VirtualConsole}=require('/tmp/node_modules/jsdom');const fs=require('fs');const vc=new VirtualConsole();const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(String(m));w.scrollTo=()=>{}}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};
const [cls,sub,L]=process.argv.slice(3);setv(d.querySelector('[data-attr="cha"]'),'18','input');setv($('clsSel'),cls);if(sub)setv($('subSel'),sub);const lv=d.querySelector('[data-f="level"]');setv(lv,L,'input');setv(lv,L);
if(process.env.BA)w.eval('buildAll()');setTimeout(()=>{console.log('RASGOS:',[...d.querySelectorAll('#traitBox summary, #traitBox b')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,80).join(' | '));
console.log('ATAQUES:',[...d.querySelectorAll('[data-atk$=":name"]')].map(x=>x.value).join(' | '));
console.log('RECURSOS:',[...d.querySelectorAll('[data-res$=":name"]')].map(x=>x.value+'('+(d.querySelector(`[data-res="${x.dataset.res.split(':')[0]}:max"]`)||{}).value+')').join(' | '));
console.log('ESPACIOS:',JSON.stringify(w.eval('S.slots')));console.log('classInfo:',$('classInfo').textContent.slice(0,400));
for(const e of process.argv.slice(6))console.log(e,'=>',JSON.stringify(w.eval(e)));console.log('ERR',errs);process.exit(0)},600)
