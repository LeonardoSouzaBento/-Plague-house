import { createIcon } from '../../utils/icons.js';

const STATE_CLASSES = {
  neutral: '',
  safe: 'ds-status-indicator--safe',
  attention: 'ds-status-indicator--attention',
  danger: 'ds-status-indicator--danger',
};

export function StatusIndicator({
  label = 'ESTÁVEL',
  state = 'safe',
  icon = 'shield',
} = {}) {
  const root = document.createElement('div');
  root.setAttribute('role', 'status');

  const dot = document.createElement('span');
  dot.className = 'ds-status-indicator__dot';
  dot.setAttribute('aria-hidden', 'true');

  const iconSlot = document.createElement('span');
  iconSlot.className = 'ds-btn__icon';
  iconSlot.setAttribute('aria-hidden', 'true');

  const labelEl = document.createElement('span');

  root.appendChild(dot);
  root.appendChild(iconSlot);
  root.appendChild(labelEl);

  let currentLabel = label;
  let currentState = state;
  let currentIcon = icon;

  function render() {
    const stateClass = STATE_CLASSES[currentState] || '';
    root.className = stateClass ? `ds-status-indicator ${stateClass}` : 'ds-status-indicator';
    labelEl.textContent = currentLabel;

    while (iconSlot.firstChild) iconSlot.removeChild(iconSlot.firstChild);
    if (currentIcon) {
      const node =
        typeof currentIcon === 'string'
          ? createIcon(currentIcon, 14)
          : currentIcon.cloneNode(true);
      iconSlot.appendChild(node);
    }
  }

  render();

  return {
    element: root,
    setState(nextState, nextLabel = currentLabel, nextIcon = currentIcon) {
      currentState = nextState;
      currentLabel = nextLabel;
      currentIcon = nextIcon;
      render();
    },
    destroy() {
      root.remove();
    },
  };
}
