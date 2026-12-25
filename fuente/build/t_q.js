const {JSDOM,VirtualConsole}=require('/tmp/node_modules/jsdom');const fs=require('fs');const vc=new VirtualConsole();
const dom=new JSDOM(fs.readFileSync(process.argv[2],'utf8'),{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,url:'https://example.com/',beforeParse(w){w.scrollTo=()=>{}}});
const w=dom.window;for(const e of process.argv.slice(3))console.log(e,'=>',JSON.stringify(w.eval(e)));process.exit(0)
