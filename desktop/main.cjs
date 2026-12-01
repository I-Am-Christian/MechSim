const {app, BrowserWindow, Menu, protocol, net, session, shell, dialog} = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');
const {pathToFileURL} = require('node:url');
const {resolveGamePath} = require('./runtime.cjs');
const smoke = process.argv.includes('--smoke-test');
app.setName('IRONVOID');
app.setAppUserModelId('com.littleuniverse.ironvoid');
protocol.registerSchemesAsPrivileged([{scheme:'ironvoid',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true,stream:true}}]);
let win;
const gameRoot = () => app.isPackaged ? path.join(process.resourcesPath,'game') : path.resolve(__dirname,'../desktop-dist');
const local = raw => {try {const u=new URL(raw);return u.protocol==='ironvoid:'&&u.hostname==='game'}catch{return false}};
const external = raw => {try {const u=new URL(raw);if(u.protocol==='https:'&&u.hostname==='github.com')shell.openExternal(raw).catch(console.error)}catch{}};
if(!smoke&&!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
async function launch(){
  protocol.handle('ironvoid',async request=>{
    if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
    try{
      const file=resolveGamePath(gameRoot(),request.url);
      if(!file||!(await fs.stat(file)).isFile())return new Response('Not found',{status:404});
      return net.fetch(pathToFileURL(file).href,{method:request.method});
    }catch{return new Response('Not found',{status:404})}
  });
  session.defaultSession.setPermissionRequestHandler((wc,permission,callback,details)=>callback(['pointerLock','fullscreen'].includes(permission)&&local(details.requestingUrl||wc.getURL())));
  session.defaultSession.setPermissionCheckHandler((wc,permission,origin)=>['pointerLock','fullscreen'].includes(permission)&&local(origin||wc?.getURL()));
  win=new BrowserWindow({title:'IRONVOID: Total Extinction',width:1600,height:1000,minWidth:900,minHeight:600,show:!smoke,backgroundColor:'#08111a',webPreferences:{nodeIntegration:false,contextIsolation:true,sandbox:true,webSecurity:true,backgroundThrottling:false}});
  win.webContents.setWindowOpenHandler(({url})=>{external(url);return {action:'deny'}});
  win.webContents.on('will-navigate',(event,url)=>{if(!local(url)){event.preventDefault();external(url)}});
  win.webContents.on('will-attach-webview',event=>event.preventDefault());
  win.webContents.on('render-process-gone',(_,details)=>{console.error('Renderer exited',details);if(smoke)app.exit(1);else dialog.showErrorBox('IRONVOID renderer stopped','Restart the game to recover your autosave. '+details.reason)});
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {label:'Game',submenu:[{label:'Campaign',click:()=>win.loadURL('ironvoid://game/mercenary.html')},{label:'Classic sandbox',click:()=>win.loadURL('ironvoid://game/sandbox.html')},{type:'separator'},{label:'Open save data folder',click:()=>shell.openPath(app.getPath('userData'))},{role:'quit'}]},
    {label:'View',submenu:[{role:'togglefullscreen'},{role:'reload'},{role:'resetZoom'},{role:'zoomIn'},{role:'zoomOut'}]},
    {label:'Help',submenu:[{label:'Source repository',click:()=>external('https://github.com/I-Am-Christian/MechSim')}]}
  ]));
  await win.loadURL('ironvoid://game/mercenary.html');
  if(smoke){
    let passed=false;
    for(let i=0;i<40;i++){
      passed=await win.webContents.executeJavaScript("Boolean(document.querySelector('#ship') && document.querySelector('#tabs button'))");
      if(passed)break;
      await new Promise(r=>setTimeout(r,250));
    }
    console.log('IRONVOID campaign startup:',passed?'PASS':'FAIL');
    app.exit(passed?0:1);
  }else win.maximize();
}
app.whenReady().then(launch).catch(e=>{console.error(e);if(!smoke)dialog.showErrorBox('IRONVOID startup failed',String(e));app.exit(1)});
app.on('window-all-closed',()=>app.quit());
