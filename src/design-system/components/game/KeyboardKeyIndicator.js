export function KeyboardKeyIndicator({ keyLabel = 'E' } = {}) {
  const kbd = document.createElement('kbd');
  kbd.className = 'ds-key-indicator';
  kbd.textContent = keyLabel;

  return {
    element: kbd,
    setKey(nextKey) {
      kbd.textContent = nextKey;
    },
    destroy() {
      kbd.remove();
    },
  };
}
