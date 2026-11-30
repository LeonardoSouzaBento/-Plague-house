import { BaseButton } from './BaseButton.js';

export function DangerButton(options = {}) {
  return BaseButton({ ...options, variant: 'danger' });
}
