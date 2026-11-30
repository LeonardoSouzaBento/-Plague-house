import { useKeyboardControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import {
  Ecctrl,
  EcctrlAnimationStateController,
  type EcctrlAnimationStateContext,
  type EcctrlHandle,
  resolveEcctrlAnimationState,
  useEcctrlAnimationStore,
} from 'ecctrl';
import {
  EcctrlCameraControls,
  type EcctrlCameraControlsHandle,
} from 'ecctrl/camera';
import { useButtonStore, useJoystickStore } from 'ecctrl/input';
import { type RefObject, useCallback, useRef } from 'react';
import * as THREE from 'three';
import { type ControlKey, VIRTUAL_BUTTON_IDS } from '@/config/controls.config';
import { GAME_CONFIG } from '@/config/game.config';
import { useThirdPersonCamera } from '@/features/camera';
import { getTerrainHeight } from '@/features/world';
import {
  ANIMATION_STATE_LABELS,
  PLAYER_CONFIG,
  PLAYER_MODEL_Y_OFFSET,
} from '../config/player.config';
import { CharacterModel } from './CharacterModel';

export interface PlayerTelemetry {
  fps: number;
  speed: number;
  stateLabel: string;
  grounded: boolean;
}

interface PlayerRigProps {
  playerPosRef: RefObject<THREE.Vector3>;
  onTelemetry: (data: PlayerTelemetry) => void;
}

const _safeTranslation = { x: 0, y: 0, z: 0 };
const _safeLinvel = { x: 0, y: 0, z: 0 };
const MAX_PLAYABLE_HALF_EXTENT =
  GAME_CONFIG.world.groundSize / 2 - GAME_CONFIG.world.boundaryInset;
const SAFE_CLAMP_LIMIT = MAX_PLAYABLE_HALF_EXTENT - PLAYER_CONFIG.capsuleRadius;

export function PlayerRig({ playerPosRef, onTelemetry }: PlayerRigProps) {
  const ecctrlRef = useRef<EcctrlHandle>(null);
  const cameraControlsRef = useRef<EcctrlCameraControlsHandle>(null);
  const [, getKeyboard] = useKeyboardControls<ControlKey>();
  const { follow } = useThirdPersonCamera(cameraControlsRef);

  const fpsAccum = useRef(0);
  const fpsFrames = useRef(0);
  const currentFps = useRef(0);
  const hasGroundedOnceRef = useRef(false);

  const resolvePlayerAnimationState = useCallback(
    (ctx: EcctrlAnimationStateContext) => {
      if (!hasGroundedOnceRef.current) {
        if (ctx.isOnGround) {
          hasGroundedOnceRef.current = true;
          if (!ctx.jumpActive) {
            return ctx.isMoving ? (ctx.runActive ? 'RUN' : 'WALK') : 'IDLE';
          }
        } else if (!ctx.jumpActive) {
          return ctx.isMoving ? (ctx.runActive ? 'RUN' : 'WALK') : 'IDLE';
        }
      }
      return resolveEcctrlAnimationState(ctx);
    },
    []
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, GAME_CONFIG.physics.maxDelta);
    const handle = ecctrlRef.current;
    if (!handle) return;

    const keys = getKeyboard();
    const joystick = useJoystickStore.getState().joysticks.default;
    const buttons = useButtonStore.getState().buttons;

    handle.setMovement({
      forward: keys.forward,
      backward: keys.backward,
      leftward: keys.leftward,
      rightward: keys.rightward,
      joystick: joystick ? { x: joystick.x, y: joystick.y } : { x: 0, y: 0 },
      run: Boolean(keys.run || buttons[VIRTUAL_BUTTON_IDS.RUN]),
      jump: Boolean(keys.jump || buttons[VIRTUAL_BUTTON_IDS.JUMP]),
    });

    // Fail-safe: garante que o personagem jamais ultrapasse o terreno nem caia fora do mapa
    const pos = handle.currPos;
    const outOfX = Math.abs(pos.x) > MAX_PLAYABLE_HALF_EXTENT;
    const outOfZ = Math.abs(pos.z) > MAX_PLAYABLE_HALF_EXTENT;
    const fellOut = pos.y < GAME_CONFIG.world.minSafeY;

    if (fellOut) {
      const [sx, , sz] = PLAYER_CONFIG.spawnPosition;
      const safeY = getTerrainHeight(sx, sz) + 1.2;
      _safeTranslation.x = sx;
      _safeTranslation.y = safeY;
      _safeTranslation.z = sz;
      _safeLinvel.x = 0;
      _safeLinvel.y = 0;
      _safeLinvel.z = 0;
      handle.body.setTranslation(_safeTranslation, true);
      handle.body.setLinvel(_safeLinvel, true);
      pos.set(sx, safeY, sz);
    } else if (outOfX || outOfZ) {
      const clampedX = outOfX
        ? Math.sign(pos.x) * SAFE_CLAMP_LIMIT
        : pos.x;
      const clampedZ = outOfZ
        ? Math.sign(pos.z) * SAFE_CLAMP_LIMIT
        : pos.z;
      _safeTranslation.x = clampedX;
      _safeTranslation.y = pos.y;
      _safeTranslation.z = clampedZ;
      const vel = handle.currLinVel;
      _safeLinvel.x = outOfX ? 0 : vel.x;
      _safeLinvel.y = vel.y;
      _safeLinvel.z = outOfZ ? 0 : vel.z;
      handle.body.setTranslation(_safeTranslation, true);
      handle.body.setLinvel(_safeLinvel, true);
      pos.set(clampedX, pos.y, clampedZ);
    }

    playerPosRef.current.copy(pos);
    follow(pos, delta);

    fpsAccum.current += rawDelta;
    fpsFrames.current += 1;
    if (fpsAccum.current >= 0.25) {
      currentFps.current = Math.round(fpsFrames.current / fpsAccum.current);
      fpsAccum.current = 0;
      fpsFrames.current = 0;
    }

    const animState = useEcctrlAnimationStore.getState().animationState;
    onTelemetry({
      fps: currentFps.current,
      speed: handle.moveSpeed,
      stateLabel: ANIMATION_STATE_LABELS[animState] || 'parado',
      grounded: handle.isOnGround,
    });
  });

  return (
    <>
      <EcctrlCameraControls
        ref={cameraControlsRef}
        makeDefault
        minDistance={GAME_CONFIG.camera.minDistance}
        maxDistance={GAME_CONFIG.camera.maxDistance}
        minPolarAngle={GAME_CONFIG.camera.minPolarAngle}
        maxPolarAngle={GAME_CONFIG.camera.maxPolarAngle}
        boundaryEnclosesCamera
        truckSpeed={0}
        smoothTime={GAME_CONFIG.camera.smoothTime}
      />

      <Ecctrl
        ref={ecctrlRef}
        position={PLAYER_CONFIG.spawnPosition}
        rotation={PLAYER_CONFIG.initialRotation}
        capsuleHalfHeight={PLAYER_CONFIG.capsuleHalfHeight}
        capsuleRadius={PLAYER_CONFIG.capsuleRadius}
        floatHeight={PLAYER_CONFIG.floatHeight}
        rayLength={PLAYER_CONFIG.capsuleRadius + 1.2}
        rayHitForgiveness={0.35}
        slopeMaxAngle={Math.PI / 3}
        maxWalkVel={PLAYER_CONFIG.maxWalkVel}
        maxRunVel={PLAYER_CONFIG.maxRunVel}
        jumpVel={PLAYER_CONFIG.jumpVel}
        enableToggleRun={PLAYER_CONFIG.enableToggleRun}
      >
        <CharacterModel yOffset={PLAYER_MODEL_Y_OFFSET} />
      </Ecctrl>

      <EcctrlAnimationStateController
        ecctrl={ecctrlRef}
        resolver={resolvePlayerAnimationState}
      />
    </>
  );
}
