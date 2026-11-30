import { KeyboardKeyIndicator } from './KeyboardKeyIndicator.js';

export function InteractionPrompt({
  actionLabel = 'EXAMINAR',
  keyLabel = 'E',
  touchHint = 'TOCAR',
  visible = true,
  onActivate,
} = {}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ds-interaction-prompt';
  button.hidden = !visible;

  const keyIndicator = KeyboardKeyIndicator({ keyLabel });
  const textEl = document.createElement('span');
  textEl.textContent = actionLabel;

  const hintEl = document.createElement('span');
  hintEl.className = 'ds-label';
  hintEl.textContent = touchHint ? `· ${touchHint}` : '';

  button.appendChild(keyIndicator.element);
  button.appendChild(textEl);
  if (touchHint) {
    button.appendChild(hintEl);
  }

  function handleClick(event) {
    if (typeof onActivate === 'function') {
      onActivate(event);
    }
  }

  button.addEventListener('click', handleClick);

  return {
    element: button,
    setVisible(nextVisible) {
      button.hidden = !nextVisible;
    },
    setAction(nextLabel, nextKey = null) {
      textEl.textContent = nextLabel;
      if (nextKey !== null) {
        keyIndicator.setKey(nextKey);
      }
    },
    destroy() {
      button.removeEventListener('click', handleClick);
      keyIndicator.destroy();
      button.remove();
    },
  };
}
