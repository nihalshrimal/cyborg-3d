import * as THREE from "https://unpkg.com/three@0.164.1/build/three.module.js";

/* Scene */

const scene = new THREE.Scene();

const camera =
new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.z = 8;

/* Renderer */

const renderer =
new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document
.getElementById("canvas-container")
.appendChild(renderer.domElement);

// Main Energy Core

const coreGeometry =
new THREE.SphereGeometry(
1.5,
64,
64
);

const coreMaterial =
new THREE.MeshPhysicalMaterial({
color:0x00f5ff,
metalness:1,
roughness:0,
transmission:0.8,
thickness:2,
clearcoat:1
});

const core =
new THREE.Mesh(
coreGeometry,
coreMaterial
);

scene.add(core);

const outerSphere =
new THREE.Mesh(
new THREE.SphereGeometry(2,64,64),
new THREE.MeshBasicMaterial({
color:0x8A2BE2,
wireframe:true,
transparent:true,
opacity:0.3
})
);

scene.add(outerSphere);

const ring =
new THREE.Mesh(
new THREE.TorusGeometry(
3,
0.03,
16,
100
),
new THREE.MeshBasicMaterial({
color:0x00F5FF
})
);

scene.add(ring);

/* Orbiting Nodes */

const nodes = [];

for(let i=0;i<5;i++){

const node =
new THREE.Mesh(

new THREE.SphereGeometry(
0.3,
32,
32
),

new THREE.MeshBasicMaterial({
color:0xff00ff
})

);

scene.add(node);

nodes.push(node);

}

/* Lights */

const light =
new THREE.PointLight(
0xffffff,
3
);

light.position.set(
5,
5,
5
);

scene.add(light);

/* Particle Field */

const particleGeometry =
new THREE.BufferGeometry();

const particleCount = 5000;

const positions = [];

for(let i=0;i<particleCount;i++){

positions.push(
(Math.random()-0.5)*50,
(Math.random()-0.5)*50,
(Math.random()-0.5)*50
);

}

particleGeometry.setAttribute(
"position",
new THREE.Float32BufferAttribute(
positions,
3
)
);

const particleMaterial =
new THREE.PointsMaterial({
size:0.02,
color:0xffffff
});

const particles =
new THREE.Points(
particleGeometry,
particleMaterial
);

scene.add(particles);

/* Mouse Interaction */

let mouseX = 0;
let mouseY = 0;

document.addEventListener(
"mousemove",
(event)=>{

mouseX =
(event.clientX/window.innerWidth-0.5);

mouseY =
(event.clientY/window.innerHeight-0.5);

}
);

/* Animation */

function animate(){

requestAnimationFrame(
animate
);

core.rotation.y += 0.004;
core.rotation.x += 0.002;

outerSphere.rotation.y -= 0.002;
outerSphere.rotation.x += 0.001;

ring.rotation.x += 0.01;
ring.rotation.y += 0.005;

particles.rotation.y += 0.0005;

nodes.forEach((node,index)=>{

const angle =
Date.now()*0.001
+ index;

const radius = 3;

node.position.x =
Math.cos(angle)*radius;

node.position.z =
Math.sin(angle)*radius;

node.position.y =
Math.sin(angle*2);

});

camera.position.x =
mouseX*2;

camera.position.y =
-mouseY*2;

renderer.render(
scene,
camera
);

}

animate();

/* Responsive */

window.addEventListener(
"resize",
()=>{

camera.aspect =
window.innerWidth/
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight
);

}
);