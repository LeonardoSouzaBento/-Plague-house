import type { KeyboardControlsEntry } from '@react-three/drei';

export type ControlKey =
  | 'forward'
  | 'backward'
  | 'leftward'
  | 'rightward'
  | 'jump'
  | 'run';

export const KEYBOARD_MAP: KeyboardControlsEntry<ControlKey>[] = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'leftward', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'rightward', keys: ['ArrowRight', 'KeyD'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'run', keys: ['ShiftLeft', 'ShiftRight'] },
];

export const VIRTUAL_BUTTON_IDS = Object.freeze({
  RUN: 'run',
  JUMP: 'jump',
});
