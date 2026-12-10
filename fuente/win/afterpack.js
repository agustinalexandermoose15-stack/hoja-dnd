/* le pone el ícono y los datos de Mesa 5e al .exe (sin Wine, con resedit) */
const fs=require('fs'),path=require('path');
exports.default=async function(ctx){
  if(ctx.electronPlatformName!=='win32')return;
  const R=await import('resedit');const ResEdit=R.default||R;
  const exePath=path.join(ctx.appOutDir,ctx.packager.appInfo.productFilename+'.exe');
  const exe=ResEdit.NtExecutable.from(fs.readFileSync(exePath),{ignoreCert:true});
  const res=ResEdit.NtExecutableResource.from(exe);
  const ico=ResEdit.Data.IconFile.from(fs.readFileSync(path.join(__dirname,'build','icon.ico')));
  const groups=ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
  const gid=groups.length?groups[0].id:1,lang=groups.length?groups[0].lang:1033;
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries,gid,lang,ico.icons.map(i=>i.data));
  const v=ctx.packager.appInfo.version.split('.').map(Number);
  const vis=ResEdit.Resource.VersionInfo.fromEntries(res.entries);const vi=vis[0]||ResEdit.Resource.VersionInfo.createEmpty();
  const langs=vi.getAllLanguagesForStringValues();const L=langs[0]||{lang:1033,codepage:1200};
  vi.setStringValues(L,{ProductName:'Mesa 5e',FileDescription:'Mesa 5e',CompanyName:'Mesa 5e',LegalCopyright:'Mesa 5e',OriginalFilename:'Mesa 5e.exe',InternalName:'Mesa 5e',ProductVersion:ctx.packager.appInfo.version,FileVersion:ctx.packager.appInfo.version});
  vi.setFileVersion(v[0]||1,v[1]||0,v[2]||0,0,L.lang);vi.setProductVersion(v[0]||1,v[1]||0,v[2]||0,0,L.lang);vi.outputToResourceEntries(res.entries);
  res.outputResource(exe);fs.writeFileSync(exePath,Buffer.from(exe.generate()));
  console.log('  • ícono y datos de Mesa 5e puestos en',path.basename(exePath));
};
