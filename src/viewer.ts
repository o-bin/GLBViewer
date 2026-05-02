import { SceneManager } from './scene.js';
import { ControlsManager } from './controls.js';
import { UIManager } from './ui.js';
import { LoaderManager } from './loader.js';

export class Viewer {
  sceneManager: SceneManager;
  controlsManager: ControlsManager;
  uiManager: UIManager;
  loaderManager: LoaderManager;

  constructor() {
    this.sceneManager = new SceneManager();
    this.controlsManager = new ControlsManager(this.sceneManager.camera, this.sceneManager.renderer.domElement, this.sceneManager.scene);
    this.uiManager = new UIManager();
    this.loaderManager = new LoaderManager();

    this.uiManager.setupEventListeners(this.controlsManager.transformControls);
    this.setupFileInput();
    this.attachRenderer();
    this.animate();
  }

  setupFileInput() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput.addEventListener('change', async (event) => {
      const file = (event.target as HTMLInputElement).files![0];
      if (file) {
        this.clearModels();
        const url = URL.createObjectURL(file);
        await this.loaderManager.loadModel(url, this.sceneManager.scene, this.controlsManager.transformControls);
      }
    });
  }

  clearModels() {
    this.controlsManager.transformControls.detach();
    while (this.sceneManager.scene.children.length > 4) {
      this.sceneManager.scene.remove(this.sceneManager.scene.children[this.sceneManager.scene.children.length - 1]);
    }
  }

  attachRenderer() {
    document.getElementById('viewer')!.appendChild(this.sceneManager.renderer.domElement);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    this.controlsManager.orbitControls.update();
    this.sceneManager.renderer.render(this.sceneManager.scene, this.sceneManager.camera);
  }
}