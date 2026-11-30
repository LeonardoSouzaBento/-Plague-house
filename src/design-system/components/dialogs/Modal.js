import { appendContent, clearChildren, nextId } from '../../utils/dom.js';
import { IconButton } from '../buttons/IconButton.js';

export function Modal({
  title = '',
  content = null,
  footer = [],
  closeOnBackdrop = true,
  closeOnEscape = true,
  showCloseButton = true,
  onClose,
} = {}) {
  const backdrop = document.createElement('div');
  backdrop.className = 'ds-modal-backdrop';
  backdrop.hidden = true;

  const dialog = document.createElement('div');
  dialog.className = 'ds-modal';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');

  const titleId = nextId('ds-modal-title');
  dialog.setAttribute('aria-labelledby', titleId);

  const header = document.createElement('header');
  header.className = 'ds-modal__header';

  const titleEl = document.createElement('h2');
  titleEl.id = titleId;
  titleEl.className = 'ds-modal__title';
  titleEl.textContent = title;
  header.appendChild(titleEl);

  let closeBtn = null;
  if (showCloseButton) {
    closeBtn = IconButton({
      icon: 'close',
      size: 'sm',
      ariaLabel: 'FECHAR JANELA',
      onClick: () => close(),
    });
    header.appendChild(closeBtn.element);
  }

  const body = document.createElement('div');
  body.className = 'ds-modal__body';
  appendContent(body, content);

  const footerEl = document.createElement('footer');
  footerEl.className = 'ds-modal__footer';
  appendContent(footerEl, footer);

  dialog.appendChild(header);
  dialog.appendChild(body);
  if (footer && footer.length > 0) {
    dialog.appendChild(footerEl);
  }
  backdrop.appendChild(dialog);

  let isOpen = false;
  let previouslyFocused = null;

  function handleBackdropClick(event) {
    if (closeOnBackdrop && event.target === backdrop) {
      close();
    }
  }

  function handleKeyDown(event) {
    if (isOpen && closeOnEscape && event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  }

  function open(container = document.body) {
    if (!backdrop.parentNode && container) {
      container.appendChild(backdrop);
    }
    if (isOpen) return;
    previouslyFocused = document.activeElement;
    isOpen = true;
    backdrop.hidden = false;
    document.addEventListener('keydown', handleKeyDown);
    const focusTarget = dialog.querySelector(
      'button:not(:disabled), input:not(:disabled), select:not(:disabled)'
    );
    if (focusTarget instanceof HTMLElement) {
      focusTarget.focus();
    }
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    backdrop.hidden = true;
    document.removeEventListener('keydown', handleKeyDown);
    if (previouslyFocused instanceof HTMLElement) {
      previouslyFocused.focus();
    }
    if (typeof onClose === 'function') {
      onClose();
    }
  }

  backdrop.addEventListener('click', handleBackdropClick);

  return {
    element: backdrop,
    dialogElement: dialog,
    isOpen: () => isOpen,
    open,
    close,
    setTitle(nextTitle) {
      titleEl.textContent = nextTitle;
    },
    setContent(nextContent) {
      clearChildren(body);
      appendContent(body, nextContent);
    },
    destroy() {
      document.removeEventListener('keydown', handleKeyDown);
      backdrop.removeEventListener('click', handleBackdropClick);
      closeBtn?.destroy();
      backdrop.remove();
    },
  };
}
