import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export class LoaderManager {
  loader: GLTFLoader;

  constructor() {
    this.loader = new GLTFLoader();
  }

  loadModel(url: string, scene: THREE.Scene, transformControls: any) {
    return new Promise((resolve, reject) => {
      this.loader.load(url, (gltf) => {
        scene.add(gltf.scene);
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = box.getCenter(new THREE.Vector3());
        gltf.scene.position.sub(center);
        transformControls.attach(gltf.scene);
        resolve(gltf);
      }, undefined, reject);
    });
  }
}