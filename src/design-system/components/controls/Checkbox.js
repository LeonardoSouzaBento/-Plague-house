import { nextId } from '../../utils/dom.js';
import { createIcon } from '../../utils/icons.js';

export function Checkbox({
  label = '',
  checked = false,
  disabled = false,
  onChange,
} = {}) {
  const row = document.createElement('label');
  row.className = 'ds-check-row';
  const inputId = nextId('ds-checkbox');
  row.setAttribute('for', inputId);

  const labelEl = document.createElement('span');
  labelEl.className = 'ds-check-row__label';
  labelEl.textContent = label;

  const controlWrap = document.createElement('span');
  controlWrap.style.position = 'relative';
  controlWrap.style.display = 'inline-flex';
  controlWrap.style.alignItems = 'center';

  const input = document.createElement('input');
  input.id = inputId;
  input.type = 'checkbox';
  input.className = 'ds-checkbox-input';
  input.checked = Boolean(checked);
  input.disabled = Boolean(disabled);

  const box = document.createElement('span');
  box.className = 'ds-checkbox-box';
  box.setAttribute('aria-hidden', 'true');
  const checkIcon = createIcon('check', 14);
  box.appendChild(checkIcon);

  function syncState() {
    row.classList.toggle('is-disabled', input.disabled);
    checkIcon.style.opacity = input.checked ? '1' : '0';
  }

  function handleChange() {
    syncState();
    if (typeof onChange === 'function') {
      onChange(input.checked);
    }
  }

  input.addEventListener('change', handleChange);
  syncState();

  controlWrap.appendChild(input);
  controlWrap.appendChild(box);
  row.appendChild(labelEl);
  row.appendChild(controlWrap);

  return {
    element: row,
    isChecked: () => input.checked,
    setChecked(nextChecked) {
      input.checked = Boolean(nextChecked);
      syncState();
    },
    setDisabled(nextDisabled) {
      input.disabled = Boolean(nextDisabled);
      syncState();
    },
    destroy() {
      input.removeEventListener('change', handleChange);
      row.remove();
    },
  };
}
