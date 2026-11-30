import { BaseButton } from './BaseButton.js';

export function TextButton(options = {}) {
  return BaseButton({ ...options, variant: 'text' });
}
