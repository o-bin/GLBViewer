import './style.css';

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div id="viewer"></div>
  <header>
    <h1>GLB Viewer</h1>
    <p>Upload and view 3D models in your browser</p>
  </header>
  <div class="upload-section">
    <input type="file" id="fileInput" accept=".glb,.gltf" />
    <label for="fileInput">Choose a GLB or GLTF file</label>
  </div>
  <div id="tools"></div>
`

// Add transformation tools
const toolsDiv = document.getElementById('tools')!;
toolsDiv.innerHTML = `
  <button id="translateBtn" title="Translate Mode">↔</button>
  <button id="rotateBtn" title="Rotate Mode">↻</button>
  <button id="scaleBtn" title="Scale Mode">⇅</button>
`;

document.getElementById('translateBtn')!.addEventListener('click', () => {
  transformControls.setMode('translate');
  setActiveButton('translateBtn');
});
document.getElementById('rotateBtn')!.addEventListener('click', () => {
  transformControls.setMode('rotate');
  setActiveButton('rotateBtn');
});
document.getElementById('scaleBtn')!.addEventListener('click', () => {
  transformControls.setMode('scale');
  setActiveButton('scaleBtn');
});

function setActiveButton(activeId: string) {
  document.querySelectorAll('#tools button').forEach(btn => btn.classList.remove('active'));
  document.getElementById(activeId)!.classList.add('active');
}

// Three.js setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('viewer')!.appendChild(renderer.domElement);

// Orbit controls
const controls = new OrbitControls(camera, renderer.domElement);

// Transform controls
const transformControls = new TransformControls(camera, renderer.domElement);
scene.add(transformControls);

// Disable orbit when transforming
transformControls.addEventListener('dragging-changed', (event) => {
  controls.enabled = !event.value;
});

// Add light
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

// Add grid helper
const grid = new THREE.GridHelper(20, 20);
scene.add(grid);

// GLTF Loader
const loader = new GLTFLoader();

const fileInput = document.getElementById('fileInput') as HTMLInputElement;

fileInput.addEventListener('change', (event) => {
  const file = (event.target as HTMLInputElement).files![0];
  if (file) {
    // Clear previous model
    transformControls.detach();
    while (scene.children.length > 4) { // Keep lights, grid, and transform controls
      scene.remove(scene.children[scene.children.length - 1]);
    }
    const url = URL.createObjectURL(file);
    loader.load(url, (gltf) => {
      scene.add(gltf.scene);
      // Center the model
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const center = box.getCenter(new THREE.Vector3());
      gltf.scene.position.sub(center);
      transformControls.attach(gltf.scene);
    }, undefined, (error) => {
      console.error(error);
    });
  }
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});