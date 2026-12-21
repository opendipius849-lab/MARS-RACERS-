import * as THREE from 'three';
import './style.css';

const mount = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x91a9b8);
scene.fog = new THREE.Fog(0x91a9b8, 170, 850);

const camera = new THREE.PerspectiveCamera(68, innerWidth/innerHeight, 0.1, 1400);
camera.position.set(0, 7, -13);

const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc7d9e8, 0x46513e, 2.0));
const sun = new THREE.DirectionalLight(0xffe2bd, 3.0);
sun.position.set(-120,180,90); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-220; sun.shadow.camera.right=220; sun.shadow.camera.top=220; sun.shadow.camera.bottom=-220;
scene.add(sun);

const mats = {
  asphalt:new THREE.MeshStandardMaterial({color:0x30363b,roughness:.96}),
  line:new THREE.MeshStandardMaterial({color:0xd7d3c4,roughness:.8}),
  grass:new THREE.MeshStandardMaterial({color:0x65785c,roughness:1}),
  concrete:new THREE.MeshStandardMaterial({color:0x777b7d,roughness:1}),
  glass:new THREE.MeshStandardMaterial({color:0x263b4a,metalness:.35,roughness:.2}),
  dark:new THREE.MeshStandardMaterial({color:0x10151a,roughness:.8}),
  red:new THREE.MeshStandardMaterial({color:0x9e1724,metalness:.55,roughness:.28}),
  tire:new THREE.MeshStandardMaterial({color:0x090b0d,roughness:1}),
  white:new THREE.MeshStandardMaterial({color:0xe5e3db,roughness:.5})
};

function box(w,h,d,mat,x,y,z,parent=scene){
 const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
const ground= new THREE.Mesh(new THREE.PlaneGeometry(1800,1800),mats.grass);
ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);

// Large connected road grid with road shoulders and lane markings.
const roadGroup=new THREE.Group();scene.add(roadGroup);
function road(x,z,w,d){
 box(w,.12,d,mats.asphalt,x,.0,z,roadGroup);
 if(w>d){
  for(let px=x-w/2+8;px<x+w/2-4;px+=16) box(5,.025,.16,mats.line,px,.075,z,roadGroup);
 } else {
  for(let pz=z-d/2+8;pz<z+d/2-4;pz+=16) box(.16,.025,5,mats.line,x,.075,pz,roadGroup);
 }
}
for(let n=-3;n<=3;n++){road(n*150,0,24,1100);road(0,n*150,1100,24);}

// City blocks: varied building heights, facades, windows, lots and service roads.
const buildingColors=[0x777d82,0x9a9b94,0x555f68,0x81766b,0x66737a,0xaaa69b];
const windowMat=new THREE.MeshStandardMaterial({color:0x263c4b,metalness:.25,roughness:.28,emissive:0x101b22});
for(let gx=-3;gx<3;gx++) for(let gz=-3;gz<3;gz++){
 const cx=gx*150+75, cz=gz*150+75;
 for(let i=0;i<7;i++){
  const x=cx+(Math.random()-.5)*90,z=cz+(Math.random()-.5)*90;
  const w=12+Math.random()*20,d=12+Math.random()*20,h=10+Math.random()*65;
  const mat=new THREE.MeshStandardMaterial({color:buildingColors[Math.floor(Math.random()*buildingColors.length)],roughness:.9});
  box(w,h,d,mat,x,h/2,z);
  // restrained facade bands / windows
  for(let y=4;y<h-3;y+=5){
   box(w*.72,.65,.08,windowMat,x,y,z+d/2+.045);
   box(.08,.65,d*.72,windowMat,x+w/2+.045,y,z);
  }
 }
}

// Industrial edge, hills and tree lines give the map a sense of scale.
for(let i=0;i<130;i++){
 const x=(Math.random()-.5)*1000,z=(Math.random()-.5)*1000;
 if(Math.abs(x%150)<24||Math.abs(z%150)<24) continue;
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.35,3,6),new THREE.MeshStandardMaterial({color:0x594332}));
 trunk.position.set(x,1.5,z);scene.add(trunk);
 const crown=new THREE.Mesh(new THREE.ConeGeometry(2.3,6,7),new THREE.MeshStandardMaterial({color:0x344d3b}));
 crown.position.set(x,5,z);crown.castShadow=true;scene.add(crown);
}
for(let i=0;i<18;i++){
 const x=-480+i*55,z=-490;
 box(22,10,18,new THREE.MeshStandardMaterial({color:0x68747b}),x,5,z);
}

// Player vehicle: original generic sports coupe with body, cabin, glass, wheels and lights.
const car=new THREE.Group();scene.add(car);
box(2.15,.62,4.5,mats.red,0,.78,0,car);
box(1.72,.72,2.05,mats.glass,0,1.42,-.18,car);
box(1.95,.12,1.1,mats.red,0,1.1,1.25,car);
box(1.95,.12,.8,mats.red,0,1.1,-1.55,car);
for(const x of [-1.12,1.12]) for(const z of [-1.42,1.42]){
 const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.28,20),mats.tire);
 wheel.rotation.z=Math.PI/2;wheel.position.set(x,.48,z);wheel.castShadow=true;car.add(wheel);
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.3,12),new THREE.MeshStandardMaterial({color:0x9ba2a6,metalness:.8,roughness:.25}));
 hub.rotation.z=Math.PI/2;hub.position.set(x,.48,z);car.add(hub);
}
for(const x of [-.72,.72]){
 box(.38,.16,.08,mats.white,x,.86,2.27,car);
 box(.42,.17,.08,new THREE.MeshStandardMaterial({color:0xb51e27,emissive:0x4b0508}),x,.83,-2.27,car);
}
const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.7,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.23}));
shadow.rotation.x=-Math.PI/2;shadow.position.y=.02;shadow.scale.set(1,1.5,1);car.add(shadow);
car.position.set(0,0,0);

// Distant landscape hills.
const hillMat=new THREE.MeshStandardMaterial({color:0x687b70,roughness:1});
for(let i=0;i<24;i++){
 const a=i/24*Math.PI*2, r=560;
 const hill=new THREE.Mesh(new THREE.ConeGeometry(70+Math.random()*45,90+Math.random()*90,7),hillMat);
 hill.position.set(Math.cos(a)*r,25,Math.sin(a)*r);hill.scale.z=1.8;scene.add(hill);
}

const keys={};let speed=0,steer=0,heading=0;
const maxSpeed=52, accel=24, drag=10, brakePower=48;
function setKey(k,v){keys[k]=v;}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase()))e.preventDefault();});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-key]').forEach(btn=>{
 const k=btn.dataset.key;
 btn.addEventListener('pointerdown',e=>{e.preventDefault();setKey(k,true);btn.setPointerCapture(e.pointerId);});
 const off=()=>setKey(k,false);btn.addEventListener('pointerup',off);btn.addEventListener('pointercancel',off);btn.addEventListener('lostpointercapture',off);
});
document.querySelector('#reset').addEventListener('click',()=>{car.position.set(0,0,0);heading=0;speed=0;});

const clock=new THREE.Clock();
const camTarget=new THREE.Vector3();
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04);
 const gas=keys.w||keys.arrowup||keys.accelerate;
 const braking=keys.s||keys.arrowdown||keys.brake||keys[' '];
 const left=keys.a||keys.arrowleft||keys.left;
 const right=keys.d||keys.arrowright||keys.right;
 if(gas)speed=Math.min(maxSpeed,speed+accel*dt);
 else speed=Math.max(0,speed-drag*dt);
 if(braking)speed=Math.max(-8,speed-brakePower*dt);
 const steerInput=(right?1:0)-(left?1:0);
 steer=THREE.MathUtils.damp(steer,steerInput,7,dt);
 heading+=steer*(.9+Math.min(Math.abs(speed)/maxSpeed,1)*1.25)*dt*(speed>=0?1:-1);
 car.rotation.y=heading;
 car.position.x+=Math.sin(heading)*speed*dt;
 car.position.z+=Math.cos(heading)*speed*dt;
 // Keep car on the connected world and provide a soft edge rather than a hard wall.
 car.position.x=THREE.MathUtils.clamp(car.position.x,-520,520);
 car.position.z=THREE.MathUtils.clamp(car.position.z,-520,520);
 const forward=new THREE.Vector3(Math.sin(heading),0,Math.cos(heading));
 const desired=car.position.clone().addScaledVector(forward,-10).add(new THREE.Vector3(0,5.4,0));
 camera.position.lerp(desired,1-Math.exp(-4.5*dt));
 camTarget.copy(car.position).addScaledVector(forward,7).add(new THREE.Vector3(0,1.5,0));
 camera.lookAt(camTarget);
 document.querySelector('#speed').textContent=Math.round(Math.abs(speed)*3.6);
 document.querySelector('#gear').textContent=speed>1?'D':speed< -1?'R':'N';
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
