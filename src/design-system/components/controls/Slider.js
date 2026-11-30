import { nextId } from '../../utils/dom.js';

export function Slider({
  label = '',
  min = 0,
  max = 100,
  step = 1,
  value = 50,
  unit = '',
  disabled = false,
  onChange,
} = {}) {
  const field = document.createElement('div');
  field.className = 'ds-field';

  const inputId = nextId('ds-slider');
  const header = document.createElement('div');
  header.className = 'ds-field__header';

  const labelEl = document.createElement('label');
  labelEl.className = 'ds-field__label';
  labelEl.setAttribute('for', inputId);
  labelEl.textContent = label;

  const valueEl = document.createElement('span');
  valueEl.className = 'ds-field__value';

  header.appendChild(labelEl);
  header.appendChild(valueEl);

  const input = document.createElement('input');
  input.id = inputId;
  input.type = 'range';
  input.className = 'ds-slider';
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  input.disabled = Boolean(disabled);

  function renderValue(v) {
    valueEl.textContent = `${v}${unit}`;
  }

  function handleInput() {
    const numeric = Number(input.value);
    renderValue(numeric);
    if (typeof onChange === 'function') {
      onChange(numeric);
    }
  }

  input.addEventListener('input', handleInput);
  renderValue(value);

  field.appendChild(header);
  field.appendChild(input);

  return {
    element: field,
    getValue: () => Number(input.value),
    setValue(nextValue) {
      input.value = String(nextValue);
      renderValue(Number(input.value));
    },
    setDisabled(nextDisabled) {
      input.disabled = Boolean(nextDisabled);
    },
    destroy() {
      input.removeEventListener('input', handleInput);
      field.remove();
    },
  };
}
