import { nextId } from '../../utils/dom.js';
import { createIcon } from '../../utils/icons.js';

export function Input({
  label = '',
  type = 'text',
  value = '',
  placeholder = '',
  error = '',
  disabled = false,
  onInput,
  onChange,
} = {}) {
  const field = document.createElement('div');
  field.className = 'ds-field';

  const inputId = nextId('ds-input');
  const errorId = nextId('ds-input-error');

  if (label) {
    const labelEl = document.createElement('label');
    labelEl.className = 'ds-field__label';
    labelEl.setAttribute('for', inputId);
    labelEl.textContent = label;
    field.appendChild(labelEl);
  }

  const input = document.createElement('input');
  input.id = inputId;
  input.type = type;
  input.className = 'ds-input';
  input.value = value;
  input.placeholder = placeholder;
  input.disabled = Boolean(disabled);

  const errorEl = document.createElement('div');
  errorEl.id = errorId;
  errorEl.className = 'ds-field__error';
  errorEl.hidden = true;

  function setError(message = '') {
    while (errorEl.firstChild) errorEl.removeChild(errorEl.firstChild);

    if (message) {
      errorEl.hidden = false;
      errorEl.appendChild(createIcon('alert', 14));
      const msgSpan = document.createElement('span');
      msgSpan.textContent = message;
      errorEl.appendChild(msgSpan);
      input.classList.add('is-error');
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errorId);
    } else {
      errorEl.hidden = true;
      input.classList.remove('is-error');
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
  }

  function handleInput(event) {
    if (typeof onInput === 'function') {
      onInput(input.value, event);
    }
  }

  function handleChange(event) {
    if (typeof onChange === 'function') {
      onChange(input.value, event);
    }
  }

  input.addEventListener('input', handleInput);
  input.addEventListener('change', handleChange);
  setError(error);

  field.appendChild(input);
  field.appendChild(errorEl);

  return {
    element: field,
    inputElement: input,
    getValue: () => input.value,
    setValue(nextValue) {
      input.value = String(nextValue ?? '');
    },
    setError,
    setDisabled(nextDisabled) {
      input.disabled = Boolean(nextDisabled);
    },
    destroy() {
      input.removeEventListener('input', handleInput);
      input.removeEventListener('change', handleChange);
      field.remove();
    },
  };
}
