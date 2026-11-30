import { appendContent, clearChildren, nextId } from '../../utils/dom.js';

export function Tabs({
  tabs = [],
  activeId = tabs[0]?.id ?? null,
  onChange,
} = {}) {
  const root = document.createElement('div');
  root.className = 'ds-tabs';

  const tabList = document.createElement('div');
  tabList.className = 'ds-tabs__list';
  tabList.setAttribute('role', 'tablist');

  const panel = document.createElement('div');
  panel.className = 'ds-tabs__panel';
  panel.setAttribute('role', 'tabpanel');

  root.appendChild(tabList);
  root.appendChild(panel);

  let currentId = activeId;
  const tabButtons = new Map();
  const cleanups = [];

  function renderActivePanel() {
    const activeTab = tabs.find((t) => t.id === currentId) || tabs[0];
    clearChildren(panel);
    if (!activeTab) return;

    const btn = tabButtons.get(activeTab.id);
    if (btn) {
      panel.setAttribute('aria-labelledby', btn.id);
    }
    const content =
      typeof activeTab.content === 'function'
        ? activeTab.content()
        : activeTab.content;
    appendContent(panel, content);
  }

  function setActiveTab(nextId, triggerCallback = true) {
    if (!tabs.some((t) => t.id === nextId)) return;
    currentId = nextId;

    for (const [id, btn] of tabButtons.entries()) {
      const active = id === currentId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
    }

    renderActivePanel();

    if (triggerCallback && typeof onChange === 'function') {
      onChange(currentId);
    }
  }

  tabs.forEach((tab, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = nextId('ds-tab');
    btn.className = 'ds-tabs__tab';
    btn.setAttribute('role', 'tab');
    btn.textContent = tab.label;

    const handleClick = () => setActiveTab(tab.id, true);
    const handleKeyDown = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const dir = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + dir + tabs.length) % tabs.length;
      const nextTab = tabs[nextIndex];
      if (nextTab) {
        setActiveTab(nextTab.id, true);
        tabButtons.get(nextTab.id)?.focus();
      }
    };

    btn.addEventListener('click', handleClick);
    btn.addEventListener('keydown', handleKeyDown);
    cleanups.push(() => {
      btn.removeEventListener('click', handleClick);
      btn.removeEventListener('keydown', handleKeyDown);
    });

    tabButtons.set(tab.id, btn);
    tabList.appendChild(btn);
  });

  if (currentId !== null) {
    setActiveTab(currentId, false);
  }

  return {
    element: root,
    getActiveTab() {
      return currentId;
    },
    setActiveTab(nextId) {
      setActiveTab(nextId, true);
    },
    destroy() {
      for (const cleanup of cleanups) cleanup();
      root.remove();
    },
  };
}
