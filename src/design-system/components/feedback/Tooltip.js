import { nextId } from '../../utils/dom.js';

export function Tooltip({
  target,
  text = '',
} = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'ds-tooltip-wrap';

  const tooltipId = nextId('ds-tooltip');
  const tip = document.createElement('div');
  tip.id = tooltipId;
  tip.className = 'ds-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.textContent = text;
  tip.hidden = true;

  const targetEl = target?.element instanceof Node ? target.element : target;
  if (targetEl instanceof HTMLElement) {
    targetEl.setAttribute('aria-describedby', tooltipId);
    wrap.appendChild(targetEl);
  }
  wrap.appendChild(tip);

  let open = false;
  let hideTimer = null;

  function show() {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
    open = true;
    tip.hidden = false;
  }

  function hide() {
    open = false;
    tip.hidden = true;
  }

  function handlePointerEnter(event) {
    if (event.pointerType === 'mouse') show();
  }

  function handlePointerLeave(event) {
    if (event.pointerType === 'mouse') hide();
  }

  function handleClick() {
    if (open) hide();
    else {
      show();
      hideTimer = setTimeout(hide, 2400);
    }
  }

  wrap.addEventListener('pointerenter', handlePointerEnter);
  wrap.addEventListener('pointerleave', handlePointerLeave);
  wrap.addEventListener('focusin', show);
  wrap.addEventListener('focusout', hide);
  wrap.addEventListener('click', handleClick);

  return {
    element: wrap,
    show,
    hide,
    setText(nextText) {
      tip.textContent = nextText;
    },
    destroy() {
      if (hideTimer) clearTimeout(hideTimer);
      wrap.removeEventListener('pointerenter', handlePointerEnter);
      wrap.removeEventListener('pointerleave', handlePointerLeave);
      wrap.removeEventListener('focusin', show);
      wrap.removeEventListener('focusout', hide);
      wrap.removeEventListener('click', handleClick);
      wrap.remove();
    },
  };
}
