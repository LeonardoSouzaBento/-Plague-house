import { clearChildren } from '../../utils/dom.js';

const SLOT_CLASSES = {
  topLeft: 'ds-hud__slot ds-hud__slot--tl',
  topRight: 'ds-hud__slot ds-hud__slot--tr',
  bottomLeft: 'ds-hud__slot ds-hud__slot--bl',
  bottomCenter: 'ds-hud__slot ds-hud__slot--bc',
  bottomRight: 'ds-hud__slot ds-hud__slot--br',
};

export function HUDContainer({ contained = false } = {}) {
  const root = document.createElement('div');
  root.className = contained ? 'ds-hud ds-hud--contained' : 'ds-hud';
  if (contained) {
    root.style.position = 'absolute';
  }

  const slots = {};
  for (const [key, className] of Object.entries(SLOT_CLASSES)) {
    const slotEl = document.createElement('div');
    slotEl.className = className;
    slots[key] = slotEl;
    root.appendChild(slotEl);
  }

  return {
    element: root,
    slots,
    mount(slotName, child) {
      const slot = slots[slotName];
      if (!slot) return;
      const node = child?.element instanceof Node ? child.element : child;
      if (node instanceof Node) {
        slot.appendChild(node);
      }
    },
    clear(slotName) {
      if (slotName && slots[slotName]) {
        clearChildren(slots[slotName]);
        return;
      }
      for (const slot of Object.values(slots)) {
        clearChildren(slot);
      }
    },
    destroy() {
      root.remove();
    },
  };
}
