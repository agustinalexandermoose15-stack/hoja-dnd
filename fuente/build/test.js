const {JSDOM}=require('/tmp/node_modules/jsdom');
const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const errs=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.com/',beforeParse(w){w.onerror=(m)=>errs.push(m);w.scrollTo=()=>{}}});
const w=dom.window,d=w.document;
const $=id=>d.getElementById(id);
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const setv=(el,v,ev='input')=>{el.value=v;el.dispatchEvent(new w.Event(ev,{bubbles:true}))};
const log=(...a)=>console.log(...a);
log('char:',$('charSel').selectedOptions[0].textContent);
log('prof',$('profOut').textContent,'DC',$('dcOut').textContent,'atk',$('spAtkOut').textContent,'sneak',$('sneakOut').textContent,'info:',$('classInfo').textContent);
log('picker options:',$('spPick').options.length);
setv($('spSearch'),'bola');log('search bola:',[...$('spPick').options].map(o=>o.textContent));
setv($('spSearch'),'');setv($('spLvl'),'0','change');log('trucos:',$('spPick').options.length);
setv($('spLvl'),'','change');setv($('spCls'),'Mago','change');log('mago:',$('spPick').options.length);
setv($('spCls'),'','change');// add fire bolt and fireball and cure wounds
for(const id of ['fire-bolt','fireball','cure-wounds','mage-hand']){$('spPick').value=id;click($('spAdd'))}
log('spell list headings:',[...d.querySelectorAll('#spellList .lvh')].map(x=>x.textContent));
click(d.querySelector('[data-spdmg]'));log('result:',$('resultTxt').textContent);
const fb=[...d.querySelectorAll('details.sp')].find(x=>x.dataset.key==='fireball');
const sel=fb.querySelector('[data-splvl]');sel.value='5';click(fb.querySelector('[data-spdmg]'));log('fireball@5:',$('resultTxt').textContent);
click(fb.querySelector('[data-spcast]'));log('toast:',$('toast').textContent);
const cw=[...d.querySelectorAll('details.sp')].find(x=>x.dataset.key==='cure-wounds');click(cw.querySelector('[data-spheal]'));log('cure:',$('resultTxt').textContent);
// slots
setv(d.querySelector('[data-slotmax="1"]'),'4');click(d.querySelector('[data-slot="1"][data-j="0"]'));log('slot1 used pips:',d.querySelectorAll('[data-slot="1"].used').length);
// new char & class
click($('newChar'));log('chars:',$('charSel').options.length);
setv($('clsSel'),'Clérigo','change');log('cls info:',$('classInfo').textContent,'| subs:',$('subSel').options.length,'| saves wis:',d.querySelector('[data-save="wis"]').checked,'| DC:',$('dcOut').textContent);
setv($('raceSel'),'Enano de las colinas','change');log('speed:',d.querySelector('[data-f="speed"]').value);
click($('avgHp'));log('hp:',d.querySelector('[data-f="hpMax"]').value);
click($('spCustom'));const c=d.querySelector('[data-spf$=":n"]');setv(c,'Hoja atronadora');const dm=d.querySelector('[data-spf$=":dmg"]');setv(dm,'1d8');setv(d.querySelector('[data-spf$=":l"]'),'0','change');
log('custom:',[...d.querySelectorAll('#spellList summary b')].map(x=>x.textContent),[...d.querySelectorAll('#spellList .lvh')].map(x=>x.textContent));
click(d.querySelector('[data-addres],#addRes'));setv(d.querySelector('[data-res="0:name"]'),'Ki');setv(d.querySelector('[data-res="0:max"]'),'3');log('res pips:',d.querySelectorAll('[data-pip="0"]').length);
// switch back
setv($('charSel'),$('charSel').options[0].value,'change');log('back to:',d.querySelector('[data-f="name"]').value,'spells:',d.querySelectorAll('details.sp').length);
// attack roll
click(d.querySelector('[data-atkroll="0"]'));log('atk:',$('resultTxt').textContent);
// export/import
setTimeout(()=>{const raw=w.localStorage.getItem('dndSheetV3');const o=JSON.parse(raw);log('saved chars:',o.chars.length);
  const ta=$('impTxt');click($('impBtn'));ta.value=JSON.stringify({chars:[o.chars[1]]});click($('impBtn'));log('after import chars:',$('charSel').options.length);
  log('ERRORS:',errs);},400);
