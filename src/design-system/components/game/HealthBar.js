export function HealthBar({
  label = 'VIGOR',
  value = 100,
  max = 100,
} = {}) {
  const root = document.createElement('div');
  root.className = 'ds-healthbar';

  const meta = document.createElement('div');
  meta.className = 'ds-healthbar__meta';

  const labelEl = document.createElement('span');
  labelEl.textContent = label;

  const valueEl = document.createElement('span');

  meta.appendChild(labelEl);
  meta.appendChild(valueEl);

  const track = document.createElement('div');
  track.className = 'ds-healthbar__track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-valuemin', '0');

  const fill = document.createElement('div');
  fill.className = 'ds-healthbar__fill';
  track.appendChild(fill);

  root.appendChild(meta);
  root.appendChild(track);

  let currentValue = value;
  let currentMax = max;

  function render() {
    const safeMax = Math.max(1, currentMax);
    const clamped = Math.max(0, Math.min(currentValue, safeMax));
    const ratio = clamped / safeMax;
    const pct = Math.round(ratio * 100);

    fill.style.width = `${pct}%`;
    track.setAttribute('aria-valuemax', String(safeMax));
    track.setAttribute('aria-valuenow', String(clamped));

    const stateTag = ratio <= 0.2 ? 'CRÍTICO' : ratio <= 0.4 ? 'BAIXO' : '';
    valueEl.textContent = stateTag ? `${clamped}/${safeMax} · ${stateTag}` : `${clamped}/${safeMax}`;

    root.classList.toggle('is-warning', ratio > 0.2 && ratio <= 0.4);
    root.classList.toggle('is-critical', ratio <= 0.2);
  }

  render();

  return {
    element: root,
    setValue(nextValue, nextMax = currentMax) {
      currentValue = nextValue;
      currentMax = nextMax;
      render();
    },
    destroy() {
      root.remove();
    },
  };
}
