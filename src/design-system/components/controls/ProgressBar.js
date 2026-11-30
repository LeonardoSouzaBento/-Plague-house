const PROGRESS_VARIANTS = {
  default: '',
  amber: 'ds-progress--amber',
  green: 'ds-progress--green',
  danger: 'ds-progress--danger',
};

export function ProgressBar({
  label = '',
  value = 0,
  max = 100,
  variant = 'amber',
  showPercent = true,
} = {}) {
  const root = document.createElement('div');

  const header = document.createElement('div');
  header.className = 'ds-field__header';

  const labelEl = document.createElement('span');
  labelEl.className = 'ds-field__label';
  labelEl.textContent = label;

  const valueEl = document.createElement('span');
  valueEl.className = 'ds-field__value';

  if (label || showPercent) {
    header.appendChild(labelEl);
    if (showPercent) header.appendChild(valueEl);
    root.appendChild(header);
  }

  const track = document.createElement('div');
  track.className = 'ds-progress__track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', String(max));

  const fill = document.createElement('div');
  fill.className = 'ds-progress__fill';
  track.appendChild(fill);
  root.appendChild(track);

  let currentVariant = variant;
  let currentValue = value;
  let currentMax = max;

  function render() {
    const variantClass = PROGRESS_VARIANTS[currentVariant] || '';
    root.className = variantClass ? `ds-progress ${variantClass}` : 'ds-progress';

    const clamped = Math.max(0, Math.min(currentValue, currentMax));
    const pct = currentMax > 0 ? Math.round((clamped / currentMax) * 100) : 0;
    fill.style.width = `${pct}%`;
    track.setAttribute('aria-valuenow', String(clamped));
    valueEl.textContent = `${pct}%`;
  }

  render();

  return {
    element: root,
    setValue(nextValue, nextMax = currentMax) {
      currentValue = nextValue;
      currentMax = nextMax;
      track.setAttribute('aria-valuemax', String(currentMax));
      render();
    },
    setVariant(nextVariant) {
      currentVariant = nextVariant;
      render();
    },
    destroy() {
      root.remove();
    },
  };
}
