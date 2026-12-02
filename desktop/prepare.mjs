import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'desktop-dist');
await fs.rm(out,{recursive:true,force:true});
await fs.mkdir(out,{recursive:true});
const entries=await fs.readdir(root,{withFileTypes:true});
for(const entry of entries){
  if(entry.isFile()&&/\.(html|js|mjs|css|wasm|json|png|svg|ico|webp|jpg|ogg|wav|mp3)$/i.test(entry.name)&&!['package.json','package-lock.json'].includes(entry.name)){
    await fs.copyFile(path.join(root,entry.name),path.join(out,entry.name));
  }
}
for(const dir of ['assets','models','textures','sounds','audio','vendor']){
  const source=path.join(root,dir);
  try{if((await fs.stat(source)).isDirectory())await fs.cp(source,path.join(out,dir),{recursive:true})}catch(e){if(e.code!=='ENOENT')throw e}
}
const three=path.join(root,'node_modules','three');
const vend=path.join(out,'vendor','three');
await fs.mkdir(vend,{recursive:true});
for(const dir of ['build','examples/jsm'])await fs.cp(path.join(three,dir),path.join(vend,dir),{recursive:true});
await fs.copyFile(path.join(three,'LICENSE'),path.join(vend,'LICENSE'));
for(const file of ['mercenary.html','frontier-extensions.js','mech-editor.js','factory-assembly.js']){
  const target=path.join(out,file);
  let source=await fs.readFile(target,'utf8');
  source=source.replaceAll('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js','./vendor/three/build/three.module.js')
    .replaceAll('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/','./vendor/three/examples/jsm/');
  await fs.writeFile(target,source);
}
for(const name of ['mercenary.html','mercenary.js','mercenary-data.js','mercenary-combat.js','frontier-extensions.js','factory-assembly.js','factory-assembly.css','sandbox.html'])await fs.access(path.join(out,name));
for(const name of ['mercenary.js','mercenary-data.js','mercenary-combat.js','frontier-extensions.js','mech-editor.js','factory-assembly.js'])execFileSync(process.execPath,['--check',path.join(out,name)],{stdio:'inherit'});
console.log('Desktop game staged:',out);
