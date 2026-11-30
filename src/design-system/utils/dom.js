let idCounter = 0;

export function nextId(prefix = 'ds') {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export function clearChildren(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

export function appendContent(target, content) {
  if (content === null || content === undefined) return;
  if (Array.isArray(content)) {
    for (const item of content) {
      appendContent(target, item);
    }
    return;
  }
  if (typeof content === 'string' || typeof content === 'number') {
    const p = document.createElement('p');
    p.className = 'ds-body';
    p.textContent = String(content);
    target.appendChild(p);
    return;
  }
  if (content instanceof Node) {
    target.appendChild(content);
    return;
  }
  if (typeof content === 'object' && content.element instanceof Node) {
    target.appendChild(content.element);
  }
}

export function resolveIconNode(icon, size = 16) {
  if (!icon) return null;
  if (icon instanceof Node) return icon;
  return null;
}
