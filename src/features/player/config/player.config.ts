export const PLAYER_CONFIG = Object.freeze({
  modelUrl: `${import.meta.env.BASE_URL}models/player.glb`,
  spawnPosition: [0, 1.1, 0] as [number, number, number],
  initialRotation: [0, Math.PI, 0] as [number, number, number],
  capsuleHalfHeight: 0.55,
  capsuleRadius: 0.3,
  floatHeight: 0.25,
  maxWalkVel: 4.5,
  maxRunVel: 8.2,
  jumpVel: 7.2,
  enableToggleRun: false,
  animationFadeDuration: 0.16,
});

export const PLAYER_MODEL_Y_OFFSET = -(
  PLAYER_CONFIG.capsuleHalfHeight +
  PLAYER_CONFIG.capsuleRadius +
  PLAYER_CONFIG.floatHeight
);

export const ANIMATION_CLIP_MAP: Record<string, string> = Object.freeze({
  IDLE: 'Idle',
  WALK: 'Walk',
  RUN: 'Run',
  JUMP_START: 'Jump',
  JUMP_IDLE: 'Jump',
  JUMP_FALL: 'Jump',
  JUMP_LAND: 'Idle',
});

export const ANIMATION_STATE_LABELS: Record<string, string> = Object.freeze({
  IDLE: 'parado',
  WALK: 'andando',
  RUN: 'correndo',
  JUMP_START: 'pulando',
  JUMP_IDLE: 'pulando',
  JUMP_FALL: 'pulando',
  JUMP_LAND: 'parado',
});
