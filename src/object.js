import {unzipSync,strFromU8} from 'fflate';
import Ajv from 'ajv';
import types from '../reference/types.json' with {type:'json'};
import definition from '../reference/cabinetDefinition.json' with {type:'json'};
const ajv=new Ajv({strict:false});
ajv.addSchema(types);
const valid=ajv.compile(definition);
export const fields=['width','height','depth'];
const axes=['x','y','z'];
const limit=32*1024*1024;
export function openObject(bytes){
 if(!bytes.length||bytes.length>limit)throw Error('Choose a file up to 32 MiB.');
 let data;
 if(bytes[0]===0x50&&bytes[1]===0x4b){
   let count=0,total=0;const seen=new Set();
   const files=unzipSync(bytes,{filter:f=>{
     total+=f.originalSize;
     if(++count>1024||total>limit||f.compression!==0||seen.has(f.name)||!(f.name==='library.json'||/^assets\/[a-f0-9]{64}$/.test(f.name)))throw Error('Invalid native library archive.');
     seen.add(f.name);return f.name==='library.json';
   }});
   if(!files['library.json'])throw Error('Missing library manifest.');
   data=JSON.parse(strFromU8(files['library.json']));
 }else data=JSON.parse(new TextDecoder().decode(bytes));
 let entries;
 if(data?.format==='cabinitron-construction-library'&&data.version===1&&data.units==='in')entries=data.entries?.map(e=>e.definition);
 else if(data?.format==='cabinitron-construction-design'&&data.version===1)entries=data.study?.elements?.map(e=>e.customCabinet?.definition).filter(Boolean);
 else entries=[data];
 if(!entries?.length||entries.length>100)throw Error('Choose a cabinet definition or a v1 package with 1–100 editable cabinets.');
 for(const e of entries){
   if(!valid(e)||fields.some(k=>!(e[k]>0)||e[k]>10000))throw Error('Invalid or unsupported cabinet definition.');
   if(e.parts?.length>5000)throw Error('This viewer supports up to 5,000 parts per cabinet.');
   if(e.parts?.some(p=>fields.some(k=>!(p[k]>0))))throw Error('Part dimensions must be positive.');
 }
 return entries;
}
export function resizedParts(cabinet,dimensions){
 return (cabinet.parts??[]).map(part=>{
   const p={...part};
   const thin=part.thicknessAxis??(part.kind==='shelf'?'height':part.kind==='dummy-panel'?'depth':['panel','carcass','divider'].includes(part.kind)?fields.reduce((a,b)=>part[a]<=part[b]?a:b):null);
   fields.forEach((field,i)=>{
     const axis=axes[i],ratio=dimensions[field]/cabinet[field];
     p[field]=field!==thin&&part[field]>.75?part[field]*ratio:part[field];
     if(Math.abs(part[axis]+part[field]-cabinet[field])<.001)p[axis]=dimensions[field]-p[field];
     else if(!(axis==='z'&&['door','drawer','dummy-panel'].includes(part.kind)))p[axis]=part[axis]*ratio;
   });
   return p;
 });
}
