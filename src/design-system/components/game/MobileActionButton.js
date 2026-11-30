import { createIcon } from '../../utils/icons.js';

const ACTION_VARIANTS = {
  default: '',
  attention: 'ds-mobile-action--attention',
  danger: 'ds-mobile-action--danger',
};

export function MobileActionButton({
  label = 'AÇÃO',
  icon = null,
  variant = 'default',
  disabled = false,
  ariaLabel,
  onPress,
  onRelease,
} = {}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', ariaLabel || label);

  const iconWrap = document.createElement('span');
  iconWrap.className = 'ds-btn__icon';
  iconWrap.setAttribute('aria-hidden', 'true');

  if (icon) {
    const iconNode =
      typeof icon === 'string' ? createIcon(icon, 18) : icon.cloneNode(true);
    iconWrap.appendChild(iconNode);
    button.appendChild(iconWrap);
  }

  const labelEl = document.createElement('span');
  labelEl.textContent = label;
  button.appendChild(labelEl);

  let currentVariant = variant;
  let isDisabled = Boolean(disabled);
  let activePointerId = null;

  function syncClasses() {
    const variantClass = ACTION_VARIANTS[currentVariant] || '';
    button.className = variantClass
      ? `ds-mobile-action ${variantClass}`
      : 'ds-mobile-action';
    button.disabled = isDisabled;
  }

  function handlePointerDown(event) {
    if (isDisabled) return;
    event.stopPropagation();
    activePointerId = event.pointerId;
    button.classList.add('is-pressed');
    if (typeof button.setPointerCapture === 'function') {
      try {
        button.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failure for synthetic events
      }
    }
    if (typeof onPress === 'function') {
      onPress(event);
    }
  }

  function handlePointerRelease(event) {
    if (activePointerId !== event.pointerId && event.type !== 'pointercancel') {
      return;
    }
    activePointerId = null;
    button.classList.remove('is-pressed');
    if (typeof onRelease === 'function') {
      onRelease(event);
    }
  }

  button.addEventListener('pointerdown', handlePointerDown);
  button.addEventListener('pointerup', handlePointerRelease);
  button.addEventListener('pointercancel', handlePointerRelease);
  syncClasses();

  return {
    element: button,
    setLabel(nextLabel) {
      labelEl.textContent = nextLabel;
      button.setAttribute('aria-label', ariaLabel || nextLabel);
    },
    setVariant(nextVariant) {
      currentVariant = nextVariant;
      syncClasses();
    },
    setDisabled(nextDisabled) {
      isDisabled = Boolean(nextDisabled);
      syncClasses();
    },
    destroy() {
      button.removeEventListener('pointerdown', handlePointerDown);
      button.removeEventListener('pointerup', handlePointerRelease);
      button.removeEventListener('pointercancel', handlePointerRelease);
      button.remove();
    },
  };
}
