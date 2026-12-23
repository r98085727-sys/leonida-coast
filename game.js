import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount=document.querySelector('#game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x8bc9d4); scene.fog=new THREE.Fog(0x8bc9d4,95,430);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,800);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc8eaff,0x52604c,2.0));
const sun=new THREE.DirectionalLight(0xffe4b5,3.1);sun.position.set(-90,130,70);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-150;sun.shadow.camera.right=150;sun.shadow.camera.top=150;sun.shadow.camera.bottom=-150;scene.add(sun);
const mat=(color,rough=.85,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const sand=mat(0xe7cf9d),grass=mat(0x4b8966),road=mat(0x303b42),sidewalk=mat(0xb8b9ad),white=mat(0xece9d9),yellow=mat(0xf0b52f,.38,.22),glass=new THREE.MeshStandardMaterial({color:0x6b9fa8,roughness:.22,metalness:.25}),dark=mat(0x1b252b,.5,.3),trunk=mat(0x795334),leaf=mat(0x237e61);
const world=new THREE.Group();scene.add(world);
function box(parent,x,y,z,w,h,d,material,shadow=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m}
function cylinder(parent,x,y,z,r1,r2,h,material,segments=10){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function roadLine(x,z,w,d){box(world,x,.035,z,w,.06,d,white,false)}
// Island ground and coastal water
const water=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshStandardMaterial({color:0x269eae,roughness:.28,metalness:.1}));water.rotation.x=-Math.PI/2;water.position.y=-.55;scene.add(water);
const island=new THREE.Mesh(new THREE.CircleGeometry(205,96),grass);island.scale.set(1,.82,1);island.rotation.x=-Math.PI/2;island.position.y=-.12;world.add(island);
const beach=new THREE.Mesh(new THREE.RingGeometry(169,190,96),sand);beach.rotation.x=-Math.PI/2;beach.position.y=-.04;beach.scale.set(1,.82,1);world.add(beach);
// Downtown grid, roadways, sidewalks
for(let x=-120;x<=120;x+=32){box(world,x,.02,0,9,.12,285,road);box(world,x-6,.08,0,2,.16,285,sidewalk);box(world,x+6,.08,0,2,.16,285,sidewalk);for(let z=-132;z<=132;z+=12)box(world,x,.095,z, .18,.025,5,mat(0xe6d9a9),false)}
for(let z=-128;z<=128;z+=32){box(world,0,.02,z,270,.12,9,road);box(world,0,.08,z-6,270,.16,2,sidewalk);box(world,0,.08,z+6,270,.16,2,sidewalk);for(let x=-132;x<=132;x+=12)box(world,x,.095,z,.18,.025,5,mat(0xe6d9a9),false)}
// Downtown buildings with varied architecture
const buildingMats=[0x9caeae,0xd0b99a,0x78969b,0x8d9aa4,0xc4c8c1,0xb78e71].map(c=>mat(c,.72));
for(let x=-105;x<=105;x+=32)for(let z=-112;z<=112;z+=32){
 if(Math.abs(x)<25&&Math.abs(z)<25)continue;
 const h=12+((Math.abs(x*7+z*3)%5)*8)+(Math.abs(x)>70?8:0),w=13+(Math.abs(z)%4),d=14+(Math.abs(x)%5);
 const b=box(world,x+(x<0?-8:8),h/2,z+(z<0?-8:8),w,h,d,buildingMats[Math.abs(x+z)%buildingMats.length]);
 const floors=Math.floor(h/3.3);for(let f=1;f<floors;f++){for(let side of [-1,1]){box(world,b.position.x+side*(w/2+.015),f*3.3,z+(z<0?-8:8),.07,1.25,d*.72,glass,false);box(world,b.position.x,f*3.3,z+(z<0?-8:8)+side*(d/2+.015),w*.72,1.25,.07,glass,false)}}
 box(world,b.position.x,h+.4,b.position.z,w+.8,.8,d+.8,mat(0x344b53),false);
}
// suburban homes and shops around edges
for(let x=-145;x<=145;x+=24)for(let z=-145;z<=145;z+=24){
 if(Math.abs(x)<92&&Math.abs(z)<92)continue;if(x*x+z*z>24500)continue;
 const home=box(world,x,3.2,z,12,6.4,10,mat([0xe2d0b2,0xd8c4a2,0xb6c7bd][Math.abs(x+z)%3]),true);
 const roof= new THREE.Mesh(new THREE.ConeGeometry(8,3,4),mat(0x9a5948));roof.position.set(x,8,z);roof.rotation.y=Math.PI/4;world.add(roof);
 box(world,x,1.2,z+5.05,2,2.4,.12,mat(0x61483a),false);
}
// Palm trees
function palm(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);cylinder(g,0,3*s,0,.25*s,.38*s,6*s,trunk);for(let i=0;i<8;i++){const a=i*Math.PI/4;const f=new THREE.Mesh(new THREE.ConeGeometry(.55*s,5*s,5),leaf);f.position.set(Math.cos(a)*1.8*s,6*s-Math.abs(Math.sin(a))*1.1*s,Math.sin(a)*1.8*s);f.rotation.z=-Math.cos(a)*.8;f.rotation.x=Math.sin(a)*.8;g.add(f)}}
for(let i=0;i<52;i++){let a=i*Math.PI*2/52; palm(Math.cos(a)*176,Math.sin(a)*145,.8+((i%3)*.12))}
for(let i=0;i<24;i++){palm((Math.random()-.5)*280,(Math.random()-.5)*280,.7)}
// Park
const park=box(world,-78,.15,82,48,.25,42,mat(0x5e9b68),false);
for(let i=0;i<15;i++){palm(-95+(i%5)*8,68+Math.floor(i/5)*10,.6)}
// Gas station and diner landmarks
function landmark(x,z,name,color){box(world,x,2,z,20,4,15,mat(color));box(world,x,4.2,z,21,.5,16,mat(0xf2e6ce));box(world,x,5,z-7.8,15,1.5,.3,mat(0x183d4c));}
landmark(74,74,'COAST MART',0xd9c7a0);landmark(-74,-78,'DINER',0xe2b2a0);
box(world,74,4.6,65,12,.5,4,mat(0xe6b73e));for(let i=0;i<3;i++){box(world,65+i*8,1.2,65,1.2,2.4,1.2,mat(0xdce2df));box(world,65+i*8,2.5,65,.8,.3,.8,mat(0x263f48))}
// Player third-person capsule-ish human
const player=new THREE.Group();scene.add(player);player.position.set(0,0,18);
const skin=mat(0xb87955),shirt=mat(0x2e6572),pants=mat(0x26303d),shoe=mat(0x17212a);
const torso=box(player,0,1.45,0,.72,.9,.38,shirt);const head=new THREE.Mesh(new THREE.SphereGeometry(.27,16,12),skin);head.position.y=2.12;player.add(head);
const legs=[];for(let s of [-1,1]){let leg=box(player,s*.19,.58,0,.25,.75,.28,pants);let foot=box(player,s*.19,.17,.12,.28,.18,.42,shoe);legs.push(leg)}
const arms=[];for(let s of [-1,1])arms.push(box(player,s*.5,1.45,0,.2,.75,.22,skin));
let playerYaw=0,walking=0,velocityY=0,onGround=true,inCar=false,carSpeed=0,carYaw=0;
function makeCar(x,z,color=0xf0b52f,scale=1){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);const body=box(g,0,.85,0,4.4*scale,1.15*scale,7.2*scale,mat(color,.36,.28));box(g,0,1.7,-.35,3.35*scale,1.0*scale,3.5*scale,glass);box(g,0,2.2,-.35,3.4*scale,.13,.13,dark);box(g,0,2.2,1.4*scale,3.4*scale,.13,.13,dark);const wheels=[];for(let sx of [-1,1])for(let sz of [-2.25,2.25]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.58*scale,.58*scale,.38*scale,16),dark);w.rotation.z=Math.PI/2;w.position.set(sx*2.15*scale,.57*scale,sz*scale);g.add(w);wheels.push(w)}box(g,0,1.1,3.65*scale,3.5*scale,.3*scale,.1,dark);return {group:g,wheels,speed:0,yaw:0}}
const pickup=makeCar(9,25,0xe9a91e,1);const cars=[pickup];
for(let i=0;i<9;i++){const c=makeCar(-110+i*25, -48+(i%3)*32,[0x496e86,0xd9d8d0,0xb94c3b,0x273c49][i%4],.78);c.group.rotation.y=(i%2)*Math.PI/2;cars.push(c)}
// NPC walkers
const npcs=[];for(let i=0;i<14;i++){const g=new THREE.Group();g.position.set(-95+(i*37)%190,0,-100+(i*53)%200);const cl=mat([0xb45c4c,0x497c80,0xd0a64d,0x546b50][i%4]);box(g,0,1.35,0,.55,.8,.35,cl);const h=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),skin);h.position.y=1.95;g.add(h);scene.add(g);npcs.push({g,phase:i,origin:g.position.clone()})}
let cash=Number(localStorage.getItem('lc_cash')||2500),missionDone=localStorage.getItem('lc_mission')==='1';
const cashEl=document.querySelector('.cash'),toastEl=document.querySelector('#toast'),hint=document.querySelector('#hint');
function updateCash(){cashEl.textContent='$'+cash.toLocaleString();localStorage.setItem('lc_cash',cash)}
function toast(t){toastEl.textContent=t;toastEl.classList.add('show');setTimeout(()=>toastEl.classList.remove('show'),2200)}
updateCash();
document.querySelector('#mission-title').textContent=missionDone?'Coast explorer':'A fresh start';
document.querySelector('#mission-desc').textContent=missionDone?'You have made your mark. Keep exploring.':'Find the yellow pickup near the waterfront and take it for a spin.';
const clockEl=document.querySelector('#clock');let clockSeconds=8*3600+30*60;
let yaw=0,pitch=.28,camDistance=7,keys={},joy={x:0,y:0},lookTouch=null;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function updateCamera(dt){const target=inCar?pickup.group.position.clone().add(new THREE.Vector3(0,2,0)):player.position.clone().add(new THREE.Vector3(0,1.55,0));const dist=inCar?11:7.5;const off=new THREE.Vector3(Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist+1.3,Math.cos(yaw)*Math.cos(pitch)*dist);camera.position.lerp(target.clone().add(off),1-Math.pow(.001,dt));camera.lookAt(target)}
function nearPickup(){return player.position.distanceTo(pickup.group.position)<6}
function interact(){if(inCar){inCar=false;player.visible=true;player.position.copy(pickup.group.position).add(new THREE.Vector3(3,0,0));playerYaw=pickup.group.rotation.y;document.querySelector('#drive-controls').classList.add('hidden');toast('You left the pickup.');return}
 if(nearPickup()){inCar=true;player.visible=false;pickup.group.add(new THREE.Object3D());document.querySelector('#drive-controls').classList.remove('hidden');toast('Pickup acquired — drive carefully.');if(!missionDone){missionDone=true;cash+=500;updateCash();localStorage.setItem('lc_mission','1');document.querySelector('#mission-title').textContent='First ride complete';document.querySelector('#mission-desc').textContent='You found the pickup. Explore Leonida Coast! +$500';}return}
 toast('Walk closer to the yellow pickup to enter.')}
function togglePhone(){document.querySelector('#phone').classList.toggle('hidden')}
document.querySelector('#phone-btn').onclick=togglePhone;document.querySelector('#close-phone').onclick=togglePhone;document.querySelector('#phone-back').onclick=()=>{document.querySelector('#phone-detail').classList.add('hidden');document.querySelector('#phone-home').classList.remove('hidden')};
document.querySelectorAll('.app').forEach(b=>b.onclick=()=>openApp(b.dataset.app));
function openApp(app){let title=app[0].toUpperCase()+app.slice(1),content='';
if(app==='map')content='<div class="map-mini"><span class="map-label" style="left:36%;top:30%">DOWNTOWN</span><span class="map-label" style="left:12%;top:70%">WESTSIDE</span><span class="map-label" style="right:7%;top:55%">COAST MART</span><span class="map-label" style="left:42%;bottom:9%">BEACH</span><span class="map-pin" style="left:52%;top:52%">●</span></div><div class="phone-card"><b>Leonida Coast</b>Island district map · You are near the waterfront.</div>';
if(app==='messages')content='<div class="phone-card"><b>Unknown number</b>Welcome to Leonida. The yellow pickup by the beach is yours to try. — Coast Motors</div><div class="phone-card"><b>City Services</b>Enjoy the sunshine. Drive safely and respect the locals.</div>';
if(app==='bank')content='<div class="phone-card"><b>Coastline Credit Union</b>Available balance <h2>$'+cash.toLocaleString()+'</h2><small>Personal checking · Leonida branch</small></div><div class="phone-card">Your account is in good standing.</div>';
if(app==='vehicles')content='<div class="phone-card"><b>Personal vehicle</b>Classic Coast pickup<br>Golden yellow · 434ci inspired</div><div class="phone-card">More vehicles will become available as the city expands.</div>';
if(app==='camera')content='<div class="phone-card"><b>Coast camera</b>Camera mode is ready. Use the right side of the screen or drag your mouse to frame the world.</div>';
if(app==='settings')content='<div class="phone-card"><b>Graphics</b>Adaptive quality enabled for mobile performance.</div><div class="phone-card"><b>Save data</b>Progress is saved on this device automatically.</div><div class="phone-card"><button id="reset-save">Reset local save</button></div>';
document.querySelector('#phone-title').textContent=title;document.querySelector('#phone-content').innerHTML=content;document.querySelector('#phone-home').classList.add('hidden');document.querySelector('#phone-detail').classList.remove('hidden');
const reset=document.querySelector('#reset-save');if(reset)reset.onclick=()=>{localStorage.removeItem('lc_cash');localStorage.removeItem('lc_mission');cash=2500;missionDone=false;updateCash();toast('Local save reset. Reload to restart.');}}
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='KeyF')togglePhone()});document.addEventListener('keyup',e=>keys[e.code]=false);
let drag=null;renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')drag={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId)});renderer.domElement.addEventListener('pointermove',e=>{if(drag&&e.pointerType==='mouse'){yaw-=(e.clientX-drag.x)*.004;pitch=clamp(pitch+(e.clientY-drag.y)*.003,-.1,.9);drag={x:e.clientX,y:e.clientY}}});renderer.domElement.addEventListener('pointerup',()=>drag=null);
const joyEl=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joyActive=false;
joyEl.addEventListener('pointerdown',e=>{joyActive=true;joyEl.setPointerCapture(e.pointerId);moveJoy(e)});joyEl.addEventListener('pointermove',e=>{if(joyActive)moveJoy(e)});joyEl.addEventListener('pointerup',()=>{joyActive=false;joy.x=joy.y=0;stick.style.transform='translate(0,0)'});function moveJoy(e){const r=joyEl.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),k=Math.min(1,48/(len||1));joy.x=dx*k/48;joy.y=dy*k/48;stick.style.transform=`translate(${joy.x*42}px,${joy.y*42}px)`}
const lookZone=document.querySelector('#look-zone');lookZone.addEventListener('pointerdown',e=>{lookTouch={x:e.clientX,y:e.clientY};lookZone.setPointerCapture(e.pointerId)});lookZone.addEventListener('pointermove',e=>{if(lookTouch){yaw-=(e.clientX-lookTouch.x)*.008;pitch=clamp(pitch+(e.clientY-lookTouch.y)*.006,-.1,.9);lookTouch={x:e.clientX,y:e.clientY}}});lookZone.addEventListener('pointerup',()=>lookTouch=null);
document.querySelector('#enter-btn').onclick=interact;document.querySelector('#jump-btn').onclick=()=>{if(!inCar&&onGround){velocityY=7;onGround=false}};
document.querySelector('#gas-btn').ontouchstart=()=>keys.ArrowUp=true;document.querySelector('#gas-btn').ontouchend=()=>keys.ArrowUp=false;document.querySelector('#brake-btn').ontouchstart=()=>keys.ArrowDown=true;document.querySelector('#brake-btn').ontouchend=()=>keys.ArrowDown=false;document.querySelector('#left-btn').ontouchstart=()=>keys.ArrowLeft=true;document.querySelector('#left-btn').ontouchend=()=>keys.ArrowLeft=false;document.querySelector('#right-btn').ontouchstart=()=>keys.ArrowRight=true;document.querySelector('#right-btn').ontouchend=()=>keys.ArrowRight=false;
let last=performance.now();function animate(now){requestAnimationFrame(animate);const dt=Math.min(.04,(now-last)/1000);last=now;
 clockSeconds+=dt*3;let hh=Math.floor(clockSeconds/3600)%24,mm=Math.floor(clockSeconds/60)%60;clockEl.textContent=String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0');
 const forward=(keys.KeyW||keys.ArrowUp?-1:0)+(keys.KeyS||keys.ArrowDown?1:0)-joy.y,side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;
 if(inCar){if(keys.ArrowUp||keys.KeyW)carSpeed=Math.min(27,carSpeed+18*dt);else if(keys.ArrowDown||keys.KeyS)carSpeed=Math.max(-9,carSpeed-22*dt);else carSpeed*=Math.pow(.3,dt);if(keys.ArrowLeft||side<-.1)carYaw+=dt*1.7*Math.sign(carSpeed||1);if(keys.ArrowRight||side>.1)carYaw-=dt*1.7*Math.sign(carSpeed||1);pickup.group.rotation.y=carYaw;pickup.group.position.x-=Math.sin(carYaw)*carSpeed*dt;pickup.group.position.z-=Math.cos(carYaw)*carSpeed*dt;pickup.wheels.forEach(w=>w.rotation.x+=carSpeed*dt*1.8);pickup.group.position.x=clamp(pickup.group.position.x,-185,185);pickup.group.position.z=clamp(pickup.group.position.z,-185,185);
 }else{const moveLen=Math.hypot(forward,side);if(moveLen>.05){const run=keys.ShiftLeft||keys.ShiftRight?1.65:1;const angle=yaw;const dx=(Math.sin(angle)*(-forward)+Math.cos(angle)*side),dz=(Math.cos(angle)*(-forward)-Math.sin(angle)*side);player.position.x+=dx/moveLen*7*run*dt;player.position.z+=dz/moveLen*7*run*dt;playerYaw=Math.atan2(dx,dz);player.rotation.y=playerYaw;walking+=dt*10*run;legs[0].rotation.x=Math.sin(walking)*.65;legs[1].rotation.x=-Math.sin(walking)*.65;arms[0].rotation.x=-Math.sin(walking)*.45;arms[1].rotation.x=Math.sin(walking)*.45}else{legs.forEach(l=>l.rotation.x*=.8);arms.forEach(a=>a.rotation.x*=.8)}velocityY-=18*dt;player.position.y+=velocityY*dt;if(player.position.y<0){player.position.y=0;velocityY=0;onGround=true}player.position.x=clamp(player.position.x,-185,185);player.position.z=clamp(player.position.z,-185,185)}
 npcs.forEach(n=>{n.g.position.x=n.origin.x+Math.sin(now*.00035+n.phase)*3;n.g.position.z=n.origin.z+Math.cos(now*.0003+n.phase)*3;n.g.rotation.y=Math.sin(now*.0003+n.phase)});
 // simple ambient traffic movement
 cars.slice(1).forEach((c,i)=>{c.group.position.z+=Math.sin(now*.00025+i)*.025;c.group.rotation.y+=(Math.sin(now*.0002+i)*.0005)});
 const near=!inCar&&nearPickup();hint.textContent=inCar?'Press E to exit vehicle':'Press E to enter yellow pickup';hint.classList.toggle('show',near||inCar);
 updateCamera(dt);renderer.render(scene,camera)}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
setTimeout(()=>{const l=document.querySelector('#loading');l.style.opacity='0';setTimeout(()=>l.remove(),750);toast('Welcome to Leonida Coast. Explore the island!')},900);
