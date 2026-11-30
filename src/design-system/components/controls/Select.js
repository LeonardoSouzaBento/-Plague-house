import { nextId } from '../../utils/dom.js';

export function Select({
  label = '',
  options = [],
  value = '',
  disabled = false,
  onChange,
} = {}) {
  const field = document.createElement('div');
  field.className = 'ds-field';

  const selectId = nextId('ds-select');

  if (label) {
    const labelEl = document.createElement('label');
    labelEl.className = 'ds-field__label';
    labelEl.setAttribute('for', selectId);
    labelEl.textContent = label;
    field.appendChild(labelEl);
  }

  const select = document.createElement('select');
  select.id = selectId;
  select.className = 'ds-select';
  select.disabled = Boolean(disabled);

  options.forEach((opt) => {
    const optionEl = document.createElement('option');
    optionEl.value = opt.value;
    optionEl.textContent = opt.label;
    select.appendChild(optionEl);
  });

  if (value !== undefined && value !== '') {
    select.value = value;
  }

  function handleChange(event) {
    if (typeof onChange === 'function') {
      onChange(select.value, event);
    }
  }

  select.addEventListener('change', handleChange);
  field.appendChild(select);

  return {
    element: field,
    getValue: () => select.value,
    setValue(nextValue) {
      select.value = nextValue;
    },
    setDisabled(nextDisabled) {
      select.disabled = Boolean(nextDisabled);
    },
    destroy() {
      select.removeEventListener('change', handleChange);
      field.remove();
    },
  };
}
