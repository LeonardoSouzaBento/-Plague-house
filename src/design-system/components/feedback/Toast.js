import { createIcon } from '../../utils/icons.js';
import { IconButton } from '../buttons/IconButton.js';

const TOAST_VARIANTS = {
  info: { className: '', icon: 'info' },
  warning: { className: 'ds-toast--warning', icon: 'alert' },
  success: { className: 'ds-toast--success', icon: 'shield' },
  danger: { className: 'ds-toast--danger', icon: 'alert' },
};

export function Toast({
  message = '',
  variant = 'info',
  duration = 3800,
  onDismiss,
} = {}) {
  const cfg = TOAST_VARIANTS[variant] || TOAST_VARIANTS.info;
  const el = document.createElement('div');
  el.className = cfg.className ? `ds-toast ${cfg.className}` : 'ds-toast';
  el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');

  const content = document.createElement('div');
  content.className = 'ds-toast__content';
  content.appendChild(createIcon(cfg.icon, 16));

  const msgSpan = document.createElement('span');
  msgSpan.textContent = message;
  content.appendChild(msgSpan);

  const closeBtn = IconButton({
    icon: 'close',
    size: 'sm',
    ariaLabel: 'DISPENSAR NOTIFICAÇÃO',
    onClick: () => dismiss(),
  });

  el.appendChild(content);
  el.appendChild(closeBtn.element);

  let timer = null;
  let dismissed = false;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    closeBtn.destroy();
    el.remove();
    if (typeof onDismiss === 'function') onDismiss();
  }

  if (duration > 0) {
    timer = setTimeout(dismiss, duration);
  }

  return {
    element: el,
    dismiss,
    destroy: dismiss,
  };
}

export function ToastManager(container = null) {
  const stack = document.createElement('div');
  stack.className = 'ds-toast-stack';
  if (container) {
    container.appendChild(stack);
  }

  const activeToasts = new Set();

  function show({ message, variant = 'info', duration = 3800 } = {}) {
    if (!stack.parentNode && typeof document !== 'undefined') {
      document.body.appendChild(stack);
    }
    const toast = Toast({
      message,
      variant,
      duration,
      onDismiss: () => activeToasts.delete(toast),
    });
    activeToasts.add(toast);
    stack.appendChild(toast.element);
    return toast;
  }

  return {
    element: stack,
    show,
    clear() {
      for (const toast of Array.from(activeToasts)) {
        toast.dismiss();
      }
    },
    destroy() {
      for (const toast of Array.from(activeToasts)) {
        toast.dismiss();
      }
      stack.remove();
    },
  };
}
