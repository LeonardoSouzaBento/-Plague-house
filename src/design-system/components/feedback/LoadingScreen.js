import { ProgressBar } from '../controls/ProgressBar.js';

export function LoadingScreen({
  title = 'CARREGANDO',
  status = 'PREPARANDO AMBIENTE',
  progress = 0,
  visible = false,
} = {}) {
  const root = document.createElement('div');
  root.className = 'ds-loading-screen';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-live', 'polite');
  root.hidden = !visible;

  const box = document.createElement('div');
  box.className = 'ds-loading-screen__box';

  const titleEl = document.createElement('h2');
  titleEl.className = 'ds-title-display';
  titleEl.textContent = title;

  const statusEl = document.createElement('p');
  statusEl.className = 'ds-label';
  statusEl.textContent = status;

  const progressBar = ProgressBar({
    label: 'PROGRESSO',
    value: progress,
    max: 100,
    variant: 'amber',
  });

  box.appendChild(titleEl);
  box.appendChild(statusEl);
  box.appendChild(progressBar.element);
  root.appendChild(box);

  return {
    element: root,
    show(container = document.body) {
      if (!root.parentNode && container) {
        container.appendChild(root);
      }
      root.hidden = false;
    },
    hide() {
      root.hidden = true;
    },
    setTitle(nextTitle) {
      titleEl.textContent = nextTitle;
    },
    setStatus(nextStatus) {
      statusEl.textContent = nextStatus;
    },
    setProgress(nextProgress) {
      progressBar.setValue(nextProgress);
    },
    destroy() {
      progressBar.destroy();
      root.remove();
    },
  };
}
