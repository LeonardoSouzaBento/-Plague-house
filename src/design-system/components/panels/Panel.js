import { appendContent, clearChildren } from '../../utils/dom.js';

export function Panel({
  title = '',
  subtitle = '',
  content = null,
  actions = [],
  translucent = false,
} = {}) {
  const root = document.createElement('section');
  root.className = translucent ? 'ds-panel ds-panel--translucent' : 'ds-panel';

  let headerEl = null;
  let titleEl = null;
  let subtitleEl = null;

  if (title || subtitle) {
    headerEl = document.createElement('header');
    headerEl.className = 'ds-panel__header';

    if (title) {
      titleEl = document.createElement('h2');
      titleEl.className = 'ds-panel__title';
      titleEl.textContent = title;
      headerEl.appendChild(titleEl);
    }

    if (subtitle) {
      subtitleEl = document.createElement('p');
      subtitleEl.className = 'ds-panel__subtitle';
      subtitleEl.textContent = subtitle;
      headerEl.appendChild(subtitleEl);
    }

    root.appendChild(headerEl);
  }

  const bodyEl = document.createElement('div');
  bodyEl.className = 'ds-panel__body';
  appendContent(bodyEl, content);
  root.appendChild(bodyEl);

  let actionsEl = null;
  if (actions && actions.length > 0) {
    actionsEl = document.createElement('footer');
    actionsEl.className = 'ds-panel__actions';
    appendContent(actionsEl, actions);
    root.appendChild(actionsEl);
  }

  return {
    element: root,
    bodyElement: bodyEl,
    setTitle(nextTitle) {
      if (titleEl) titleEl.textContent = nextTitle;
    },
    setSubtitle(nextSubtitle) {
      if (subtitleEl) subtitleEl.textContent = nextSubtitle;
    },
    setContent(nextContent) {
      clearChildren(bodyEl);
      appendContent(bodyEl, nextContent);
    },
    destroy() {
      root.remove();
    },
  };
}
