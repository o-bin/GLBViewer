export class UIManager {
  constructor() {
    this.setupUI();
  }

  setupUI() {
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
    `;

    const toolsDiv = document.getElementById('tools')!;
    toolsDiv.innerHTML = `
      <button id="translateBtn" title="Translate Mode">↔</button>
      <button id="rotateBtn" title="Rotate Mode">↻</button>
      <button id="scaleBtn" title="Scale Mode">⇅</button>
    `;
  }

  setupEventListeners(transformControls: any) {
    document.getElementById('translateBtn')!.addEventListener('click', () => {
      transformControls.setMode('translate');
      this.setActiveButton('translateBtn');
    });
    document.getElementById('rotateBtn')!.addEventListener('click', () => {
      transformControls.setMode('rotate');
      this.setActiveButton('rotateBtn');
    });
    document.getElementById('scaleBtn')!.addEventListener('click', () => {
      transformControls.setMode('scale');
      this.setActiveButton('scaleBtn');
    });
  }

  setActiveButton(activeId: string) {
    document.querySelectorAll('#tools button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(activeId)!.classList.add('active');
  }
}