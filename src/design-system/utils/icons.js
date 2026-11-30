const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvg(viewBox = '0 0 24 24', size = 16) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  return svg;
}

function appendPath(svg, d) {
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  svg.appendChild(path);
}

export function createIcon(name, size = 16) {
  const svg = createSvg('0 0 24 24', size);

  switch (name) {
    case 'close':
      appendPath(svg, 'M18 6L6 18M6 6l12 12');
      break;
    case 'check':
      appendPath(svg, 'M20 6L9 17l-5-5');
      break;
    case 'chevron-down':
      appendPath(svg, 'M6 9l6 6 6-6');
      break;
    case 'alert':
      appendPath(svg, 'M12 9v4M12 17h.01');
      appendPath(
        svg,
        'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z'
      );
      break;
    case 'info':
      appendPath(svg, 'M12 16v-4M12 8h.01');
      appendPath(svg, 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z');
      break;
    case 'shield':
      appendPath(svg, 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z');
      break;
    case 'menu':
      appendPath(svg, 'M4 6h16M4 12h16M4 18h16');
      break;
    case 'flashlight':
      appendPath(svg, 'M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z');
      appendPath(svg, 'M6 6h12M12 12v2');
      break;
    case 'eye':
      appendPath(svg, 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z');
      appendPath(svg, 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z');
      break;
    case 'compass':
      appendPath(svg, 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z');
      appendPath(svg, 'M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36z');
      break;
    case 'plus':
      appendPath(svg, 'M12 5v14M5 12h14');
      break;
    default:
      appendPath(svg, 'M12 12h.01');
      break;
  }

  return svg;
}
