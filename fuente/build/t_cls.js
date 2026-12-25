const {JSDOM,VirtualConsole}=require('/tmp/node_modules/jsdom');const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/Not implemented/.test(e.message))errs.push('jsdom '+e.message.slice(0,200))});const fs=require('fs');const errs=[];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(String(m));w.scrollTo=()=>{};w.console.error=(...a)=>errs.push('console.error '+a.join(' ').slice(0,200))}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);const setv=(el,v,ev='change')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};
const FULL=[[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
const HALF=L=>L<2?[]:FULL[Math.ceil(L/2)-1];
const ART=L=>[[2],[2],[3],[3],[4,2],[4,2],[4,3],[4,3],[4,3,2],[4,3,2],[4,3,3],[4,3,3],[4,3,3,1],[4,3,3,1],[4,3,3,2],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2]][L-1];
const THIRD=L=>L<3?[]:[[2],[3],[3],[3],[4,2],[4,2],[4,2],[4,3],[4,3],[4,3],[4,3,2],[4,3,2],[4,3,2],[4,3,3],[4,3,3],[4,3,3],[4,3,3,1],[4,3,3,1]][L-3];
function expect(cls,sub,L){const o=[0,0,0,0,0,0,0,0,0];let row=null;
  if(['Bardo','Clérigo','Druida','Hechicero','Mago'].includes(cls))row=FULL[L-1];else if(cls==='Paladín'||cls==='Explorador')row=HALF(L);else if(cls==='Mecanista Rúnico')row=ART(L);
  else if((cls==='Guerrero'&&sub==='Guardia de los Sellos')||(cls==='Pícaro'&&sub==='Ladrón de Runas'))row=THIRD(L);
  else if(cls==='Brujo'){const lv=L>=9?5:Math.ceil(L/2);o[lv-1]=L>=17?4:L>=11?3:L>=2?2:1;return o.join(',')}
  (row||[]).forEach((v,i)=>o[i]=v);return o.join(',')}
const got=()=>{const S=w.eval('S');return [1,2,3,4,5,6,7,8,9].map(i=>+(S.slots&&S.slots[i]&&S.slots[i].max)||0).join(',')};
const bad=[];const C=w.eval('CLASSES');const only=process.argv[3];
const lvEl=()=>d.querySelector('[data-f="level"]');
const txtCheck=(tag)=>{['traitBox','classInfo','slotGrid','atkBody','resList','mcBox'].forEach(id=>{const e=$(id);if(e&&/undefined|NaN|\[object|null\b/.test(e.textContent))bad.push(tag+' '+id+': '+e.textContent.match(/.{0,40}(undefined|NaN|\[object|null\b).{0,30}/)[0])})};
let n=0;
for(const cls of Object.keys(C)){if(only&&cls!==only)continue;const subs=[''].concat(C[cls].sub||[]);
  for(const sub of subs){
    // orden 1: clase, subclase, después nivel de 1 a 20
    setv(lvEl(),'1','input');setv(lvEl(),'1');setv($('clsSel'),cls);if(sub)setv($('subSel'),sub);
    for(let L=1;L<=20;L++){setv(lvEl(),String(L),'input');setv(lvEl(),String(L));n++;const e=expect(cls,sub,L),g=got();if(e!==g)bad.push(`${cls}/${sub||'-'} L${L}: esperaba ${e} y hay ${g}`);if(L%5==0)txtCheck(`${cls}/${sub||'-'} L${L}`)}
    // orden 2: nivel 9 y después cambio de subclase / clase
    setv(lvEl(),'9','input');setv(lvEl(),'9');setv($('clsSel'),'Guerrero');setv($('clsSel'),cls);if(sub)setv($('subSel'),sub);const e=expect(cls,sub,9),g=got();if(e!==g)bad.push(`${cls}/${sub||'-'} cambio de clase a nivel 9: esperaba ${e} y hay ${g}`);
  }}
const u=[...new Set(bad)];console.log('pasos',n,'fallas',u.length);u.slice(0,60).forEach(x=>console.log(' ',x));console.log('ERR',[...new Set(errs)].slice(0,10));
process.exit(0)
