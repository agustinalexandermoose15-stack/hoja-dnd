const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('HojaDesk',{
  platform:'windows',
  version:(()=>{try{return ipcRenderer.sendSync('version')}catch(e){return'?'}})(),
  scheme:()=> 'mesa5e',
  openUrl:u=>ipcRenderer.invoke('openUrl',String(u)),
  backup:(json,why)=>ipcRenderer.invoke('backup',String(json),String(why||'')),
  openBackups:()=>ipcRenderer.invoke('openBackups'),
  checkUpdate:()=>ipcRenderer.invoke('checkUpdate'),
  log:t=>ipcRenderer.invoke('log',String(t)),
  openLog:()=>ipcRenderer.invoke('openLog')
});
window.addEventListener('online',()=>ipcRenderer.send('online'));
