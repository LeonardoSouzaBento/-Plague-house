import { BaseButton } from './BaseButton.js';

export function PrimaryButton(options = {}) {
  return BaseButton({ ...options, variant: 'primary' });
}
