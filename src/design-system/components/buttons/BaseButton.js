import { clearChildren } from '../../utils/dom.js';
import { createIcon } from '../../utils/icons.js';

const VARIANT_CLASSES = {
  primary: 'ds-btn--primary',
  secondary: 'ds-btn--secondary',
  text: 'ds-btn--text',
  icon: 'ds-btn--icon',
  danger: 'ds-btn--danger',
};

const SIZE_CLASSES = {
  sm: 'ds-btn--sm',
  md: 'ds-btn--md',
  lg: 'ds-btn--lg',
};

export function BaseButton({
  label = '',
  icon = null,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  selected = false,
  disabled = false,
  loading = false,
  touchExpanded = false,
  round = false,
  type = 'button',
  ariaLabel,
  onClick,
} = {}) {
  const button = document.createElement('button');
  button.type = type;

  let currentVariant = variant;
  let currentSize = size;
  let currentLabel = label;
  let currentIcon = icon;
  let isSelected = Boolean(selected);
  let isDisabled = Boolean(disabled);
  let isLoading = Boolean(loading);

  function renderContent() {
    clearChildren(button);

    if (isLoading) {
      const spinner = document.createElement('span');
      spinner.className = 'ds-btn__spinner';
      spinner.setAttribute('aria-hidden', 'true');
      button.appendChild(spinner);
    } else if (currentIcon) {
      const iconWrap = document.createElement('span');
      iconWrap.className = 'ds-btn__icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      const iconNode =
        typeof currentIcon === 'string'
          ? createIcon(currentIcon, currentSize === 'lg' ? 20 : 16)
          : currentIcon.cloneNode(true);
      iconWrap.appendChild(iconNode);
      button.appendChild(iconWrap);
    }

    if (currentLabel && currentVariant !== 'icon') {
      const textSpan = document.createElement('span');
      textSpan.textContent = currentLabel;
      button.appendChild(textSpan);
    }
  }

  function syncClassesAndAttributes() {
    const classes = ['ds-btn'];
    classes.push(VARIANT_CLASSES[currentVariant] || VARIANT_CLASSES.primary);
    classes.push(SIZE_CLASSES[currentSize] || SIZE_CLASSES.md);
    if (fullWidth) classes.push('ds-btn--full');
    if (touchExpanded || currentSize === 'sm' || currentVariant === 'icon') {
      classes.push('ds-btn--touch-expanded');
    }
    if (round && currentVariant === 'icon') {
      classes.push('ds-btn--round');
    }
    if (isSelected) classes.push('is-selected');
    if (isLoading) classes.push('is-loading');

    button.className = classes.join(' ');
    button.disabled = isDisabled;
    button.setAttribute('aria-pressed', String(isSelected));
    button.setAttribute('aria-busy', String(isLoading));

    const effectiveAria = ariaLabel || currentLabel;
    if (effectiveAria) {
      button.setAttribute('aria-label', effectiveAria);
    }
  }

  function handleClick(event) {
    if (isDisabled || isLoading) {
      event.preventDefault();
      return;
    }
    if (typeof onClick === 'function') {
      onClick(event);
    }
  }

  button.addEventListener('click', handleClick);
  syncClassesAndAttributes();
  renderContent();

  return {
    element: button,
    setLabel(nextLabel) {
      currentLabel = nextLabel;
      syncClassesAndAttributes();
      renderContent();
    },
    setIcon(nextIcon) {
      currentIcon = nextIcon;
      renderContent();
    },
    setVariant(nextVariant) {
      currentVariant = nextVariant;
      syncClassesAndAttributes();
      renderContent();
    },
    setSelected(nextSelected) {
      isSelected = Boolean(nextSelected);
      syncClassesAndAttributes();
    },
    setDisabled(nextDisabled) {
      isDisabled = Boolean(nextDisabled);
      syncClassesAndAttributes();
    },
    setLoading(nextLoading) {
      isLoading = Boolean(nextLoading);
      syncClassesAndAttributes();
      renderContent();
    },
    destroy() {
      button.removeEventListener('click', handleClick);
      button.remove();
    },
  };
}
