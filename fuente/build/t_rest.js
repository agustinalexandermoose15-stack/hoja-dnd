const {JSDOM,VirtualConsole}=require('/tmp/node_modules/jsdom');const fs=require('fs');const vc=new VirtualConsole();const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(String(m));w.scrollTo=()=>{}}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};const E=s=>w.eval(s);const sl=()=>JSON.stringify(Object.fromEntries(Object.entries(E('S.slots')).filter(([k,v])=>v.max).map(([k,v])=>[k,v.used+'/'+v.max])));
setTimeout(()=>{
setv($('clsSel'),'Brujo');const lv=d.querySelector('[data-f="level"]');setv(lv,'5','input');setv(lv,'5');
E("S.mc=[{cls:'Hechicero',sub:'',level:3}];mcApplySlots(S);Object.values(S.slots).forEach(s=>s.used=s.max)");console.log('Brujo5+Hech3 antes',sl());
$('shortRest').click();
setTimeout(()=>{console.log('después corto (pacto nv3 x2 vuelve, los de hechicero no)',sl());
 E("Object.values(S.slots).forEach(s=>s.used=s.max)");E("rcRestOn(S,'short')");console.log('rcRestOn corto',sl());
 // hechicero principal con brujo de multiclase
 setv($('clsSel'),'Hechicero');setv(lv,'3','input');setv(lv,'3');E("S.mc=[{cls:'Brujo',sub:'',level:2}];mcApplySlots(S);Object.values(S.slots).forEach(s=>s.used=s.max)");console.log('Hech3+Brujo2 antes',sl());
 $('shortRest').click();setTimeout(()=>{console.log('después corto',sl());console.log('ERR',errs);process.exit(0)},300)},300)},800)
