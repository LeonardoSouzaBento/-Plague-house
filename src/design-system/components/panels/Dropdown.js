import { nextId } from '../../utils/dom.js';
import { createIcon } from '../../utils/icons.js';
import { SecondaryButton } from '../buttons/SecondaryButton.js';

export function Dropdown({
  label = 'OPÇÕES',
  items = [],
  size = 'md',
  onSelect,
} = {}) {
  const root = document.createElement('div');
  root.className = 'ds-dropdown';

  const menuId = nextId('ds-dropdown-menu');
  let isOpen = false;

  const trigger = SecondaryButton({
    label,
    icon: createIcon('chevron-down', 16),
    size,
    onClick: (event) => {
      event.stopPropagation();
      toggle();
    },
  });
  trigger.element.setAttribute('aria-haspopup', 'menu');
  trigger.element.setAttribute('aria-expanded', 'false');
  trigger.element.setAttribute('aria-controls', menuId);

  const menu = document.createElement('div');
  menu.id = menuId;
  menu.className = 'ds-dropdown__menu';
  menu.setAttribute('role', 'menu');
  menu.hidden = true;

  const itemCleanups = [];

  items.forEach((item) => {
    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = 'ds-dropdown__item';
    itemBtn.setAttribute('role', 'menuitem');
    if (item.disabled) itemBtn.disabled = true;

    const labelSpan = document.createElement('span');
    labelSpan.textContent = item.label;
    itemBtn.appendChild(labelSpan);

    if (item.meta) {
      const metaSpan = document.createElement('span');
      metaSpan.className = 'ds-label';
      metaSpan.textContent = item.meta;
      itemBtn.appendChild(metaSpan);
    }

    const handleItemClick = () => {
      if (item.disabled) return;
      close();
      if (typeof item.onSelect === 'function') {
        item.onSelect(item);
      }
      if (typeof onSelect === 'function') {
        onSelect(item);
      }
    };

    itemBtn.addEventListener('click', handleItemClick);
    itemCleanups.push(() => itemBtn.removeEventListener('click', handleItemClick));
    menu.appendChild(itemBtn);
  });

  function open() {
    if (isOpen) return;
    isOpen = true;
    menu.hidden = false;
    trigger.element.setAttribute('aria-expanded', 'true');
    trigger.setSelected(true);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    menu.hidden = true;
    trigger.element.setAttribute('aria-expanded', 'false');
    trigger.setSelected(false);
  }

  function toggle() {
    if (isOpen) close();
    else open();
  }

  function handleDocumentPointerDown(event) {
    if (isOpen && !root.contains(event.target)) {
      close();
    }
  }

  function handleDocumentKeyDown(event) {
    if (isOpen && event.key === 'Escape') {
      close();
      trigger.element.focus();
    }
  }

  document.addEventListener('pointerdown', handleDocumentPointerDown);
  document.addEventListener('keydown', handleDocumentKeyDown);

  root.appendChild(trigger.element);
  root.appendChild(menu);

  return {
    element: root,
    open,
    close,
    toggle,
    destroy() {
      document.removeEventListener('pointerdown', handleDocumentPointerDown);
      document.removeEventListener('keydown', handleDocumentKeyDown);
      for (const cleanup of itemCleanups) cleanup();
      trigger.destroy();
      root.remove();
    },
  };
}
