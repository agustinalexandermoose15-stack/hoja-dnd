/* Mesa 5e para Windows: abre la misma app que la web (misma cuenta y mismos datos),
   funciona sin internet con lo que ya guardó, avisa versiones nuevas y hace respaldos locales. */
const {app,BrowserWindow,shell,ipcMain,dialog,net,Menu,session}=require('electron');
const path=require('path');const fs=require('fs');

const APP_URL=process.env.MESA5E_URL||'https://agustinalexandermoose15-stack.github.io/hoja-dnd/';
const VERSION_URL=APP_URL+'version.json';
const SCHEME='mesa5e';
let win=null,pendingToken=null;

/* Google no deja entrar desde navegadores "embebidos": nos presentamos como Chrome común */
app.userAgentFallback=app.userAgentFallback.replace(/\s?Electron\/[\d.]+/,'').replace(/\s?mesa5e\/[\d.]+/i,'');

/* registro de lo que pasa (para ayudar si algo falla): %APPDATA%\Mesa 5e\registro.txt */
function log(...a){try{const f=path.join(app.getPath('userData'),'registro.txt');const st=fs.existsSync(f)?fs.statSync(f):null;if(st&&st.size>400000)fs.renameSync(f,f+'.viejo');
  fs.appendFileSync(f,new Date().toISOString()+' '+a.map(x=>typeof x==='string'?x:JSON.stringify(x)).join(' ')+'\n')}catch(e){}}
process.on('uncaughtException',e=>{log('ERROR',String(e&&e.stack||e))});process.on('unhandledRejection',e=>{log('ERROR promesa',String(e&&e.stack||e))});
/* si la placa de video se cuelga seguido, el programa arranca sin aceleración (más lento pero no se cierra) */
const gpuFlag=()=>path.join(app.getPath('userData'),'sin-gpu.txt');
try{if(fs.existsSync(gpuFlag())){app.disableHardwareAcceleration();log('arranca sin aceleración de video')}}catch(e){}
/* una sola ventana: si se abre otra vez (o vuelve el login de Google) usamos la que está */
const gotLock=app.requestSingleInstanceLock();
if(!gotLock){app.quit()}
else{
  app.on('second-instance',(e,argv)=>{const t=tokenFrom(argv);log('segunda instancia',t?'con permiso de Google':'sin permiso');if(t)loginWith(t);if(win){if(win.isMinimized())win.restore();win.show();win.focus()}});
}
if(process.defaultApp){if(process.argv.length>=2)app.setAsDefaultProtocolClient(SCHEME,process.execPath,[path.resolve(process.argv[1])])}
else app.setAsDefaultProtocolClient(SCHEME);

function tokenFrom(argv){const a=(argv||[]).find(x=>typeof x==='string'&&x.toLowerCase().startsWith(SCHEME+'://'));if(!a)return null;try{const u=new URL(a.replace(/^mesa5e:\/\/auth\/?\?/i,'https://x/?'));return u.searchParams.get('t')}catch(e){const m=a.match(/[?&]t=([^&]+)/);return m?decodeURIComponent(m[1]):null}}
function loginWith(t){if(!win||win.isDestroyed()){pendingToken=t;return}win.loadURL(APP_URL+'?gt='+encodeURIComponent(t)).catch(e=>log('no cargó tras el login',String(e)))}
const LOGIN_URL=APP_URL+'login.html?app=1&s=mesa5e';

/* tamaño y posición de la ventana */
const stFile=()=>path.join(app.getPath('userData'),'ventana.json');
function loadState(){try{return JSON.parse(fs.readFileSync(stFile(),'utf8'))}catch(e){return{width:1400,height:900}}}
function saveState(){try{if(!win)return;const b=win.getNormalBounds();fs.writeFileSync(stFile(),JSON.stringify(Object.assign(b,{max:win.isMaximized()})))}catch(e){}}

function createWindow(){
  const st=loadState();
  win=new BrowserWindow({width:st.width||1400,height:st.height||900,x:st.x,y:st.y,minWidth:900,minHeight:600,title:'Mesa 5e',
    icon:path.join(__dirname,'build','icon.png'),backgroundColor:'#1b1626',autoHideMenuBar:true,show:false,
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,spellcheck:false,backgroundThrottling:false}});
  if(st.max)win.maximize();
  win.once('ready-to-show',()=>win.show());
  ['resize','move','close'].forEach(ev=>win.on(ev,saveState));
  /* enlaces de afuera (Drive, Rodin, etc.) en el navegador; las ventanitas de Google adentro */
  win.webContents.setWindowOpenHandler(({url})=>{
    /* el ingreso de Google adentro del programa Google lo rechaza: se hace en el navegador de la PC */
    if(/^https:\/\/[\w-]+\.firebaseapp\.com\/__\/auth\/handler/.test(url)){log('login: al navegador');shell.openExternal(LOGIN_URL);return{action:'deny'}}
    if(/^https:\/\/accounts\.google\.com/.test(url))return{action:'allow',overrideBrowserWindowOptions:{width:520,height:700,autoHideMenuBar:true,icon:path.join(__dirname,'build','icon.png')}};
    if(url.startsWith(APP_URL))return{action:'allow'};
    shell.openExternal(url);return{action:'deny'}});
  /* sin internet y sin nada guardado todavía: página de aviso */
  win.webContents.on('did-fail-load',(e,code,desc,url,isMain)=>{if(!isMain||code===-3)return;log('no cargó',code,desc,url);win.loadFile(path.join(__dirname,'offline.html'),{query:{err:String(desc||code)}})});
  /* si la página se cuelga o se cierra sola, se vuelve a abrir (sin perder lo guardado) */
  let crashes=0;
  win.webContents.on('render-process-gone',(e,d)=>{log('la página se cerró',d);if(d&&d.reason==='clean-exit')return;crashes++;
    if(crashes>3){dialog.showMessageBox(win,{type:'error',title:'Mesa 5e',message:'El programa tuvo un problema varias veces seguidas.',detail:'Probá cerrarlo y abrirlo de nuevo. Lo que tenías guardado no se pierde.'});return}
    setTimeout(()=>{try{if(win&&!win.isDestroyed())win.loadURL(APP_URL)}catch(x){}},800)});
  win.webContents.on('unresponsive',()=>{log('la página no responde');dialog.showMessageBox(win,{type:'warning',buttons:['Esperar','Recargar'],defaultId:0,title:'Mesa 5e',message:'Mesa 5e está tardando en responder.'}).then(r=>{if(r.response===1&&win&&!win.isDestroyed())win.webContents.reload()}).catch(()=>{})});
  win.webContents.on('console-message',(e,level,msg)=>{if(level>=3&&/auth|login|google/i.test(String(msg)))log('consola',String(msg).slice(0,400))});
  win.webContents.on('before-input-event',(e,i)=>{
    if(i.type!=='keyDown')return;
    if(i.key==='F11'){win.setFullScreen(!win.isFullScreen());e.preventDefault()}
    else if(i.key==='F5'||(i.control&&i.key.toLowerCase()==='r')){win.webContents.reload();e.preventDefault()}
    else if(i.control&&i.shift&&i.key.toLowerCase()==='i'){win.webContents.toggleDevTools();e.preventDefault()}});
  const first=pendingToken||tokenFrom(process.argv);pendingToken=null;
  win.loadURL(first?APP_URL+'?gt='+encodeURIComponent(first):APP_URL);
  win.on('closed',()=>{win=null});
}

/* ---------- respaldos locales (Documentos\Mesa 5e\Respaldos) ---------- */
const bkDir=()=>path.join(app.getPath('documents'),'Mesa 5e','Respaldos');
ipcMain.handle('backup',async(e,json,why)=>{try{if(typeof json!=='string'||json.length<10)return{ok:false};const d=bkDir();fs.mkdirSync(d,{recursive:true});
  const n=new Date();const p2=x=>String(x).padStart(2,'0');const f=path.join(d,`mesa5e-${n.getFullYear()}${p2(n.getMonth()+1)}${p2(n.getDate())}-${p2(n.getHours())}${p2(n.getMinutes())}${p2(n.getSeconds())}.json`);
  fs.writeFileSync(f+'.tmp',json,'utf8');fs.renameSync(f+'.tmp',f);
  const all=fs.readdirSync(d).filter(x=>/^mesa5e-\d{8}-\d{6}\.json$/.test(x)).sort();while(all.length>40){try{fs.unlinkSync(path.join(d,all.shift()))}catch(e){break}}
  return{ok:true,file:f,count:Math.min(40,all.length)}}catch(err){return{ok:false,err:String(err&&err.message||err)}}});
ipcMain.on('version',e=>{e.returnValue=app.getVersion()});
ipcMain.handle('openBackups',async()=>{const d=bkDir();fs.mkdirSync(d,{recursive:true});return shell.openPath(d)});
ipcMain.handle('openUrl',async(e,u)=>{if(/^https?:\/\//.test(String(u)))await shell.openExternal(String(u));return true});
ipcMain.handle('checkUpdate',async()=>checkUpdate(true));

/* ---------- versiones nuevas del programa ---------- */
const newer=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)>(y[i]||0))return true;if((x[i]||0)<(y[i]||0))return false}return false};
let lastAsk='';
async function checkUpdate(manual){try{const r=await net.fetch(VERSION_URL+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);const v=await r.json();const w=v&&v.win;if(!w||!w.v)return{ok:true,nueva:false};
    if(newer(w.v,app.getVersion())){if(!manual&&lastAsk===w.v)return{ok:true,nueva:true,v:w.v};lastAsk=w.v;
      const res=await dialog.showMessageBox(win,{type:'info',buttons:['Descargar ahora','Más tarde'],defaultId:0,cancelId:1,title:'Mesa 5e',message:'Hay una versión nueva de Mesa 5e para Windows: '+w.v,detail:(w.notas||'')+'\n\nTus personajes, mapas y partidas no se tocan: quedan guardados en tu cuenta y en esta computadora.'});
      if(res.response===0&&w.url)shell.openExternal(w.url);return{ok:true,nueva:true,v:w.v}}
    if(manual)dialog.showMessageBox(win,{type:'info',title:'Mesa 5e',message:'Tenés la última versión ('+app.getVersion()+').'});return{ok:true,nueva:false}}
  catch(e){if(manual)dialog.showMessageBox(win,{type:'warning',title:'Mesa 5e',message:'No pude ver si hay versión nueva (¿sin internet?).'});return{ok:false}}}
ipcMain.on('online',()=>checkUpdate(false));

let gpuCr=0;app.on('child-process-gone',(e,d)=>{log('proceso cerrado',d);if(d&&d.type==='GPU'&&d.reason!=='clean-exit'){gpuCr++;if(gpuCr>=2){try{fs.writeFileSync(gpuFlag(),'la placa de video se colgó '+gpuCr+' veces; borrá este archivo para volver a usarla')}catch(x){}
    dialog.showMessageBox(win,{type:'info',buttons:['Reiniciar ahora','Después'],title:'Mesa 5e',message:'La placa de video de esta PC se colgó con Mesa 5e.',detail:'Lo reinicio sin aceleración de video: va un poco más lento pero no se cierra.'}).then(r=>{if(r.response===0){app.relaunch();app.exit(0)}}).catch(()=>{})}}});
ipcMain.handle('log',async(e,t)=>{log('página:',String(t).slice(0,500));return true});
ipcMain.handle('openLog',async()=>shell.openPath(path.join(app.getPath('userData'),'registro.txt')));
if(gotLock){
  app.whenReady().then(()=>{log('inicio',app.getVersion(),process.platform,require('os').release());
    Menu.setApplicationMenu(null);
    createWindow();
    setTimeout(()=>checkUpdate(false),8000);setInterval(()=>checkUpdate(false),6*3600*1000);
  });
}
app.on('window-all-closed',()=>app.quit());
