import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';

export class ControlsManager {
  orbitControls: OrbitControls;
  transformControls: TransformControls;

  constructor(camera: THREE.Camera, domElement: HTMLElement, scene: THREE.Scene) {
    this.orbitControls = new OrbitControls(camera, domElement);
    this.transformControls = new TransformControls(camera, domElement);
    scene.add(this.transformControls);

    this.transformControls.addEventListener('dragging-changed', (event) => {
      this.orbitControls.enabled = !event.value;
    });
  }
}