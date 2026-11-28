import './style.css';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {fields,openObject,resizedParts} from './object.js';
import example from '../reference/vanity.object.json';
const el=id=>document.getElementById(id);
const host=el('scene'), scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(),group=new THREE.Group();
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setClearColor(0xeeeee7);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.domElement.setAttribute('aria-label','3D cabinet preview');
host.append(renderer.domElement);scene.add(group);
const orbit=new OrbitControls(camera,renderer.domElement);
orbit.maxPolarAngle=Math.PI*.93;orbit.addEventListener('change',draw);
scene.add(new THREE.HemisphereLight(0xfff6e6,0xc0cabe,2.3));
const sun=new THREE.DirectionalLight(0xfff0d9,2.6);sun.position.set(80,140,90);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;scene.add(sun);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShadowMaterial({opacity:.14}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const materials=new Map();
function mat(color){if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.76}));return materials.get(color);}
const outline=new THREE.LineBasicMaterial({color:0x674e37,transparent:true,opacity:.45});
let objects=[example],object=example,dims={},span=48;
function draw(){renderer.render(scene,camera);}
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const aspect=w/h,half=span/2;camera.left=-half*Math.max(1,aspect);camera.right=-camera.left;camera.top=half*Math.max(1,1/aspect);camera.bottom=-camera.top;camera.updateProjectionMatrix();draw();}
function fit(){
 const bounds=new THREE.Box3().setFromObject(group);
 if(bounds.isEmpty())return;
 const size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
 span=Math.max(size.length()*1.22,1);camera.near=.001*span;camera.far=span*15;
 orbit.target.copy(center);camera.position.copy(center).addScaledVector(new THREE.Vector3(1,.66,1.5).normalize(),span*2);
 camera.zoom=1;orbit.update();resize();
}
function partMesh(p){
 const geo=new THREE.BoxGeometry(p.width,p.height,p.depth);
 const front=['door','drawer','dummy-panel'].includes(p.kind);
 const mesh=new THREE.Mesh(geo,mat(front?0xc39d73:p.kind==='shelf'?0xbfa787:0xb59570));
 mesh.position.set(p.x+p.width/2,p.y+p.height/2,-p.z-p.depth/2);
 mesh.castShadow=mesh.receiveShadow=true;
 const lines=new THREE.LineSegments(new THREE.EdgesGeometry(geo),outline);lines.visible=el('edges').checked;mesh.add(lines);
 mesh.visible=!front||el('fronts').checked;group.add(mesh);
}
function rebuild(refit=false){
 for(const child of [...group.children]){group.remove(child);child.traverse(n=>n.geometry?.dispose());}
 const parts=resizedParts(object,dims);
 if(parts.length)parts.forEach(partMesh);
 else{
   const box=new THREE.BoxGeometry(dims.width,dims.height,dims.depth);
   const lines=new THREE.LineSegments(new THREE.EdgesGeometry(box),outline);box.dispose();lines.position.set(dims.width/2,dims.height/2,-dims.depth/2);group.add(lines);
 }
 el('details').textContent=parts.length?parts.length+' part envelopes. Hardware, profiles and machining details are omitted.':'Envelope only. This cabinet has no explicit part layout.';
 const s=Math.max(...Object.values(dims));floor.scale.setScalar(s*20);floor.position.y=-.04;
 sun.target.position.set(dims.width/2,0,-dims.depth/2);scene.add(sun.target);
 sun.position.copy(sun.target.position).add(new THREE.Vector3(s*2,s*4,s*3));
 Object.assign(sun.shadow.camera,{left:-s*2,right:s*2,top:s*2,bottom:-s*2,near:.01,far:s*12});sun.shadow.camera.updateProjectionMatrix();
 el('dimensions').textContent=fields.map(k=>Number(dims[k].toFixed(3))).join(' × ')+' in';
 if(refit)fit();else draw();
}
function select(index){
 object=objects[index];dims=Object.fromEntries(fields.map(k=>[k,object[k]]));
 el('title').textContent=object.name;el('controls').replaceChildren();
 for(const field of fields){
   const row=document.createElement('div');row.className='dimension';
   const label=document.createElement('label');label.textContent=field[0].toUpperCase()+field.slice(1);label.htmlFor=field;
   const num=document.createElement('input'),range=document.createElement('input');
   num.type='number';num.id=field;range.type='range';range.setAttribute('aria-label','Explore '+field);
   for(const input of [num,range]){input.min=Math.min(dims[field],Math.max(.125,dims[field]/2));input.max=Math.max(dims[field]*1.75,1);input.step='any';input.value=dims[field];}
   function change(input){const v=input.valueAsNumber;if(!Number.isFinite(v)||v<Number(input.min)||v>Number(input.max)){input.value=dims[field];return;}
     dims[field]=Number(v.toFixed(4));range.value=num.value=dims[field];rebuild();}
   num.addEventListener('change',()=>change(num));range.addEventListener('input',()=>change(range));
   row.append(label,num,range);el('controls').append(row);
 }
 rebuild(true);
}
el('fit').onclick=fit;el('reset').onclick=()=>select(Number(el('choose').value)||0);
el('fronts').onchange=el('edges').onchange=()=>rebuild();
el('choose').onchange=e=>select(Number(e.target.value));
el('file').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 try{
   if(file.size>32*1024*1024)throw Error('Choose a file up to 32 MiB.');
   const next=openObject(new Uint8Array(await file.arrayBuffer()));objects=next;
   el('choose').replaceChildren(...objects.map((o,i)=>new Option(o.name,String(i))));
   el('chooser').hidden=objects.length===1;select(0);el('message').textContent='';
 }catch(err){el('message').textContent=err instanceof SyntaxError?'This file does not contain valid JSON.':err.message;}
};
new ResizeObserver(resize).observe(host);select(0);
