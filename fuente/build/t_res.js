const {JSDOM,VirtualConsole}=require('/tmp/node_modules/jsdom');const fs=require('fs');const vc=new VirtualConsole();const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(String(m));w.scrollTo=()=>{}}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};const E=s=>w.eval(s);
setTimeout(()=>{const lv=d.querySelector('[data-f="level"]');['cha','int','wis'].forEach(k=>setv(d.querySelector(`[data-attr="${k}"]`),'16','input'));
for(const [cls,sub] of [['Bárbaro',''],['Bardo',''],['Clérigo',''],['Druida',''],['Explorador',''],['Guerrero','Estratega de Acero'],['Guerrero','Campeón'],['Hechicero','Linaje Dracónico'],['Mago',''],['Monje',''],['Paladín',''],['Pícaro',''],['Mecanista Rúnico',''],['Brujo','']]){
  E("S.res=[];buildRes()");setv(lv,'1','input');setv(lv,'1');setv($('clsSel'),cls);if(sub)setv($('subSel'),sub);const row=[];
  for(const L of [1,2,3,5,6,10,11,17,20]){setv(lv,String(L),'input');setv(lv,String(L));if([1,5,11,20].includes(L))row.push('L'+L+': '+E("S.res.map(r=>r.name+'='+r.max+(r.short?'c':'l')).join(', ')"))}
  console.log(cls+(sub?'/'+sub:''),'\n   '+row.join('\n   '))}
// manual se respeta
setv($('clsSel'),'Monje');setv(lv,'5','input');setv(lv,'5');E("S.res.find(r=>/ki/i.test(r.name)).max=9;delete S.res.find(r=>/ki/i.test(r.name)).auto");setv(lv,'6','input');setv(lv,'6');console.log('ki manual 9 tras subir a 6 =>',E("S.res.find(r=>/ki/i.test(r.name)).max"));
// campeón crítico
setv($('clsSel'),'Guerrero');setv($('subSel'),'Campeón');setv(lv,'3','input');setv(lv,'3');console.log('campeón crit mínimo L3',E("z36CritMin(S)"),'verdict',JSON.stringify(E("xVerdict({k:'atk',l:'Espada (ataque)',t:5,nat:19,c:S.name,g:[{t:'f',id:'x',n:'Ogro'}]})")));
console.log('hechizo con 19 no es crítico',JSON.stringify(E("xVerdict({k:'atk',l:'Rayo de escarcha',t:5,nat:19,c:S.name,g:[{t:'f',id:'x',n:'Ogro'}]})")));
setv($('clsSel'),'Hechicero');setv($('subSel'),'Linaje Dracónico');setv(d.querySelector('[data-attr="dex"]'),'14','input');console.log('dracónico CA',JSON.stringify(E("calcAC()")),'avg',E("avgHp()"));
console.log('ERR',errs);process.exit(0)},900)
