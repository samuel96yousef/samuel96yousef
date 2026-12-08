import { build } from 'esbuild';
import { readFile,writeFile,mkdir,readdir,rm } from 'node:fs/promises';
import { resolve } from 'node:path';
const output=resolve('../dist/effects');
await mkdir(output,{recursive:true});
for(const name of await readdir(output)) if(/\.js(?:\.LEGAL\.txt)?$/.test(name)) await rm(resolve(output,name));
const result=await build({entryPoints:['src/materials.js'],outdir:output,bundle:true,splitting:true,format:'esm',platform:'browser',target:'es2022',minify:true,metafile:true,legalComments:'linked',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},chunkNames:'[name]-[hash]'});
await writeFile('build-meta.json',JSON.stringify(result.metafile,null,2));
let notices='Kerolos material effects — third-party notices\n\n'+await readFile('SOURCE_NOTICES.txt','utf8')+'\n';
const packages=[];
for(const entry of await readdir('node_modules',{withFileTypes:true})){
 if(!entry.isDirectory()||entry.name.startsWith('.'))continue;
 if(entry.name.startsWith('@')) for(const sub of await readdir(`node_modules/${entry.name}`)) packages.push(`${entry.name}/${sub}`);
 else packages.push(entry.name);
}
for(const name of packages.sort()){
 const base=`node_modules/${name}`;
 let manifest;try{manifest=JSON.parse(await readFile(`${base}/package.json`,'utf8'));}catch{continue;}
 for(const file of await readdir(base)) if(/^(licen[cs]e|copying)(\.|$|-)/i.test(file)){
  try{notices+=`\n--- ${name}@${manifest.version}: ${file} ---\n${await readFile(`${base}/${file}`,'utf8')}\n`;}catch{}
 }
}
await writeFile(resolve(output,'THIRD_PARTY_NOTICES.txt'),notices);
console.log(Object.entries(result.metafile.outputs).map(([file,meta])=>`${file}: ${(meta.bytes/1024).toFixed(1)} KiB`).join('\n'));
