import { nextId } from '../../utils/dom.js';

export function Toggle({
  label = '',
  checked = false,
  onLabel = 'SIM',
  offLabel = 'NÃO',
  disabled = false,
  onChange,
} = {}) {
  const row = document.createElement('div');
  row.className = 'ds-check-row';

  const labelId = nextId('ds-toggle-label');
  const labelEl = document.createElement('span');
  labelEl.id = labelId;
  labelEl.className = 'ds-check-row__label';
  labelEl.textContent = label;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ds-toggle';
  button.setAttribute('role', 'switch');
  button.setAttribute('aria-labelledby', labelId);

  const stateEl = document.createElement('span');
  stateEl.className = 'ds-toggle__state';

  const track = document.createElement('span');
  track.className = 'ds-toggle__track';
  const thumb = document.createElement('span');
  thumb.className = 'ds-toggle__thumb';
  track.appendChild(thumb);

  button.appendChild(stateEl);
  button.appendChild(track);

  let isChecked = Boolean(checked);
  let isDisabled = Boolean(disabled);

  function sync() {
    button.setAttribute('aria-checked', String(isChecked));
    button.disabled = isDisabled;
    row.classList.toggle('is-disabled', isDisabled);
    stateEl.textContent = isChecked ? onLabel : offLabel;
  }

  function toggleState() {
    if (isDisabled) return;
    isChecked = !isChecked;
    sync();
    if (typeof onChange === 'function') {
      onChange(isChecked);
    }
  }

  button.addEventListener('click', toggleState);
  sync();

  row.appendChild(labelEl);
  row.appendChild(button);

  return {
    element: row,
    isChecked: () => isChecked,
    setChecked(nextChecked) {
      isChecked = Boolean(nextChecked);
      sync();
    },
    setDisabled(nextDisabled) {
      isDisabled = Boolean(nextDisabled);
      sync();
    },
    destroy() {
      button.removeEventListener('click', toggleState);
      row.remove();
    },
  };
}
