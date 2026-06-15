import * as THREE from 'https://unpkg.com/three@0.166.1/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.166.1/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 1000);
camera.position.set(0,20,50);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff,0.4));
const light = new THREE.PointLight(0xffffff,3);
scene.add(light);

const sun = new THREE.Mesh(
 new THREE.SphereGeometry(4,32,32),
 new THREE.MeshBasicMaterial({color:0xffcc00})
);
scene.add(sun);

function planet(size,color,distance,speed){
 const pivot = new THREE.Object3D();
 scene.add(pivot);
 const mesh = new THREE.Mesh(
   new THREE.SphereGeometry(size,32,32),
   new THREE.MeshStandardMaterial({color})
 );
 mesh.position.x = distance;
 pivot.add(mesh);
 return {pivot,mesh,speed};
}

const planets=[
 planet(0.8,0xaaaaaa,7,0.04),
 planet(1.2,0xffaa66,10,0.03),
 planet(1.3,0x3399ff,14,0.02),
 planet(1.0,0xff5533,18,0.015),
 planet(2.5,0xd9b38c,24,0.01),
];

function stars(){
 const g=new THREE.BufferGeometry();
 const v=[];
 for(let i=0;i<3000;i++){
   v.push((Math.random()-0.5)*500,(Math.random()-0.5)*500,(Math.random()-0.5)*500);
 }
 g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
 scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:0.5})));
}
stars();

window.addEventListener('resize',()=>{
 camera.aspect=innerWidth/innerHeight;
 camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);
});

function animate(){
 requestAnimationFrame(animate);
 planets.forEach(p=>{
   p.pivot.rotation.y += p.speed;
   p.mesh.rotation.y += 0.02;
 });
 sun.rotation.y += 0.005;
 controls.update();
 renderer.render(scene,camera);
}
animate();
