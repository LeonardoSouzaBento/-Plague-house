import { BaseButton } from './BaseButton.js';

export function SecondaryButton(options = {}) {
  return BaseButton({ ...options, variant: 'secondary' });
}
