import { BaseButton } from './BaseButton.js';

export function IconButton(options = {}) {
  return BaseButton({
    ...options,
    variant: 'icon',
    touchExpanded: options.touchExpanded ?? true,
  });
}
