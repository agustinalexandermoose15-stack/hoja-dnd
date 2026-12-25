const {JSDOM,VirtualConsole}=require('/tmp/node_modules/jsdom');const fs=require('fs');const vc=new VirtualConsole();const errs=[];
const old=[{id:'v1',name:'Selty',race:'Muchos Rostros',cls:'Pícaro',sub:'Acero de Ensueño',level:8,attrs:{str:10,dex:18,con:14,int:12,wis:13,cha:14},attacks:[{name:'Cuchilla psíquica',stat:'dex',dmg:'1d6'},{name:'Cuchilla psíquica (acción adicional)',stat:'dex',dmg:'1d4'},{name:'Segunda cuchilla psíquica',stat:'dex',dmg:'1d4',auto:1},{name:'Dagger',stat:'dex',dmg:'1d4'},{name:'Daga',stat:'dex',dmg:'1d4'},{name:'Shortbow',stat:'dex',dmg:'1d6'}],res:[{name:'Dados de energía psiónica (d6)',max:4,used:1,short:false}],slots:{},spells:[],inv:[]},
 {id:'w1',name:'Morvane',race:'Tiefling',cls:'Brujo',sub:'El Infernal',level:11,attrs:{cha:18},attacks:[],res:[],slots:{1:{max:2,used:0}},spells:[],inv:[]},
 {id:'m1',name:'Ilsa',race:'Elfo alto',cls:'Mago',sub:'',level:5,attrs:{int:18},attacks:[],res:[],slots:{1:{max:2,used:0}},spells:[],inv:[]}];
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.onerror=m=>errs.push(String(m));w.scrollTo=()=>{};
  const K='hojaDnD_v1';try{w.localStorage.clear()}catch(e){}}});
const w=dom.window,E=s=>w.eval(s);
setTimeout(()=>{},10);
// meter las hojas viejas antes del arreglo (que corre a los 2,5 s)
setTimeout(()=>{E("(()=>{const o="+JSON.stringify(old)+";o.forEach(c=>{const b=Object.assign(blankChar(),c);DB.chars.push(b)});})()");},300);
setTimeout(()=>{const C=E("DB.chars.filter(c=>['v1','w1','m1'].includes(c.id)).map(c=>({n:c.name,atk:c.attacks.map(a=>a.name),res:c.res.map(r=>r.name+' '+r.used+'/'+r.max),sl:Object.entries(c.slots).filter(([k,v])=>v.max).map(([k,v])=>k+':'+v.max).join(' ')}))");
  console.log(JSON.stringify(C,null,1));console.log('modal:',(w.document.getElementById('xModal')||{}).textContent.slice(0,600));console.log('ERR',errs);process.exit(0)},4200)
