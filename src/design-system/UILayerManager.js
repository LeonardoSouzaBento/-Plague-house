import { ToastManager } from './components/feedback/Toast.js';
import { applyTheme, darkAtmosphericTheme } from './themes/dark-atmospheric.js';
import { clearChildren } from './utils/dom.js';

const LAYER_ORDER = ['hud', 'controls', 'panel', 'modal', 'toast', 'loading'];

export class UILayerManager {
  constructor(
    rootContainer = typeof document !== 'undefined' ? document.body : null,
    { theme = darkAtmosphericTheme, onGameplayBlockChange } = {}
  ) {
    if (!rootContainer) {
      throw new Error('UILayerManager requer um container raiz válido.');
    }

    applyTheme(document.documentElement, theme);

    this.onGameplayBlockChange = onGameplayBlockChange;
    this.root = document.createElement('div');
    this.root.className = 'ds-scope ds-layer-root';

    this.layers = {};
    for (const name of LAYER_ORDER) {
      const layer = document.createElement('div');
      layer.className = `ds-layer ds-layer--${name}`;
      this.layers[name] = layer;
      this.root.appendChild(layer);
    }

    this.toastManager = ToastManager(this.layers.toast);
    this.openModals = new Set();
    this.currentScene = null;

    rootContainer.appendChild(this.root);
  }

  _syncGameplayBlock() {
    const blocked = this.openModals.size > 0;
    this.root.dataset.gameplayBlocked = String(blocked);
    if (typeof this.onGameplayBlockChange === 'function') {
      this.onGameplayBlockChange(blocked);
    }
  }

  mount(layerName, nodeOrComponent) {
    const layer = this.layers[layerName];
    if (!layer) {
      throw new Error(`Camada desconhecida: ${layerName}`);
    }
    const node =
      nodeOrComponent?.element instanceof Node
        ? nodeOrComponent.element
        : nodeOrComponent;
    if (node instanceof Node) {
      layer.appendChild(node);
    }
    return nodeOrComponent;
  }

  clearLayer(layerName) {
    const layer = this.layers[layerName];
    if (layer) {
      clearChildren(layer);
    }
  }

  showScene(sceneComponent) {
    if (this.currentScene && typeof this.currentScene.destroy === 'function') {
      this.currentScene.destroy();
    }
    this.clearLayer('panel');
    this.currentScene = sceneComponent;
    if (sceneComponent) {
      this.mount('panel', sceneComponent);
    }
    return sceneComponent;
  }

  openModal(modalInstance) {
    if (!modalInstance) return null;
    this.openModals.add(modalInstance);
    modalInstance.open(this.layers.modal);
    this._syncGameplayBlock();
    return modalInstance;
  }

  closeModal(modalInstance) {
    if (!modalInstance) return;
    modalInstance.close();
    this.openModals.delete(modalInstance);
    this._syncGameplayBlock();
  }

  notify(options) {
    return this.toastManager.show(options);
  }

  isGameplayBlocked() {
    return this.openModals.size > 0;
  }

  destroy() {
    for (const modal of Array.from(this.openModals)) {
      modal.destroy?.();
    }
    this.openModals.clear();
    this.currentScene?.destroy?.();
    this.toastManager.destroy();
    this.root.remove();
  }
}
