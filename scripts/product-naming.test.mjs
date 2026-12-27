import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=new URL('../docs/.vitepress/dist/',import.meta.url);
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(dir,d.name)):d.name.endsWith('.html') ? [path.join(dir,d.name)] : []);}
// Allow the requested search phrase only as a complete instrument description.
const banned=/\bSAA\b|ShapeArray|ShapeAccelArray|\bshape-arrays?\b|\bshape arrays\b|\bshape array\b(?! inclinometers?\b)/i;
test('only the full descriptive phrase is allowed, never a standalone or joined name',()=>{
 for(const label of ['SAA','ShapeArray inclinometer','ShapeAccelArray','Shape Array','Shape-Array','shape array sensors'])assert.match(label,banned)
 for(const label of ['shape array inclinometer','Shape Array Inclinometers'])assert.doesNotMatch(label,banned)
});
function visible(html){const source=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');return source.replace(/<[^>]+>/g,' ')+' '+[...source.matchAll(/(?:alt|aria-label)="([^"]*)"/g)].map(m=>m[1]).join(' ')+' '+[...source.matchAll(/<meta[^>]*name="(?:description|keywords)"[^>]*content="([^"]*)"/g)].map(m=>m[1]).join(' ');}
test('public rendered website copy, metadata and accessible labels no longer name SoilCreate products SAA or ShapeArray',()=>{
 for(const file of files(fileURLToPath(root)))assert.doesNotMatch(visible(readFileSync(file,'utf8')),banned,path.relative(fileURLToPath(root),file));
});
test('English and Spanish flexible product names and models agree; IPI model remains unchanged',()=>{
 for(const [prefix,h1] of [['','Flexible Inclinometer for 3D Deformation Monitoring'],['es/','Inclinómetro flexible para monitoreo de deformaciones en 3D']]){
  const flex=readFileSync(new URL(`${prefix}products/deformation-monitoring/flexible-inclinometer.html`,root),'utf8');
  assert.match(flex,new RegExp(`<h1[^>]*>${h1}</h1>`));assert.match(flex,/SCIS-FI-02/);
  const ipi=readFileSync(new URL(`${prefix}products/deformation-monitoring/in-place-inclinometer.html`,root),'utf8');assert.match(ipi,/SCIS-IPI-03/);
 }
});
test('new protocol download names retain original bytes, with legacy aliases still available',()=>{
 const protocols = [
  ['modbus-rtu-protocol','modbus-protocol'],
  ['rs485-proprietary-protocol','rs485-proprietary-protocol']
 ];
 for(const [name, suffix] of protocols) {
  const published = readFileSync(new URL(`specs/soilcreate-inclinometer-${name}.pdf`,root));
  for(const alias of ['ipi-fi','ipi-saa']) {
   assert.deepEqual(published, readFileSync(new URL(`specs/${alias}-${suffix}.pdf`,root)));
  }
 }
});
test('public structured data names, descriptions and model identifiers use the revised naming',()=>{
 function check(value,file){
  if(typeof value==='string'){if(!value.startsWith('http')&&!value.startsWith('/'))assert.doesNotMatch(value,banned,file);}
  else if(Array.isArray(value))value.forEach(v=>check(v,file));
  else if(value&&typeof value==='object')Object.values(value).forEach(v=>check(v,file));
 }
 for(const file of files(fileURLToPath(root))){
  const html=readFileSync(file,'utf8');
  for(const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g))check(JSON.parse(m[1]),file);
 }
});
