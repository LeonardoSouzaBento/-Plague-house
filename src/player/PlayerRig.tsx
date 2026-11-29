import { useKeyboardControls } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import {
  Ecctrl,
  EcctrlAnimationStateController,
  type EcctrlHandle,
  useEcctrlAnimationStore,
} from 'ecctrl';
import {
  EcctrlCameraControls,
  type EcctrlCameraControlsHandle,
} from 'ecctrl/camera';
import { useButtonStore, useJoystickStore } from 'ecctrl/input';
import { type RefObject, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CharacterModel } from './CharacterModel';

export type ControlKey =
  | 'forward'
  | 'backward'
  | 'leftward'
  | 'rightward'
  | 'jump'
  | 'run';

export interface HudTelemetry {
  fps: number;
  speed: number;
  stateLabel: string;
  grounded: boolean;
}

interface PlayerRigProps {
  playerPosRef: RefObject<THREE.Vector3>;
  onTelemetry: (data: HudTelemetry) => void;
}

const CAPSULE_HALF_HEIGHT = 0.55;
const CAPSULE_RADIUS = 0.3;
const FLOAT_HEIGHT = 0.25;
const MODEL_Y_OFFSET = -(CAPSULE_HALF_HEIGHT + CAPSULE_RADIUS + FLOAT_HEIGHT);

const ANIMATION_LABELS: Record<string, string> = {
  IDLE: 'parado',
  WALK: 'andando',
  RUN: 'correndo',
  JUMP_START: 'pulando',
  JUMP_IDLE: 'pulando',
  JUMP_FALL: 'pulando',
  JUMP_LAND: 'parado',
};

export function PlayerRig({ playerPosRef, onTelemetry }: PlayerRigProps) {
  const ecctrlRef = useRef<EcctrlHandle>(null);
  const cameraControlsRef = useRef<EcctrlCameraControlsHandle>(null);
  const [, getKeyboard] = useKeyboardControls<ControlKey>();

  const smoothedTarget = useRef(new THREE.Vector3(0, 1.25, 0));
  const fpsAccum = useRef(0);
  const fpsFrames = useRef(0);
  const currentFps = useRef(0);

  useEffect(() => {
    const controls = cameraControlsRef.current;
    if (!controls) return;
    controls.setLookAt(0, 2.6, 4.8, 0, 1.25, 0, false);
  }, []);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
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
      run: Boolean(keys.run || buttons.run),
      jump: Boolean(keys.jump || buttons.jump),
    });

    playerPosRef.current.copy(handle.currPos);

    const camControls = cameraControlsRef.current;
    if (camControls) {
      const targetX = handle.currPos.x;
      const targetY = handle.currPos.y + 0.15;
      const targetZ = handle.currPos.z;

      const dampFactor = 1 - Math.exp(-14 * delta);
      smoothedTarget.current.x = THREE.MathUtils.lerp(
        smoothedTarget.current.x,
        targetX,
        dampFactor
      );
      smoothedTarget.current.y = THREE.MathUtils.lerp(
        smoothedTarget.current.y,
        targetY,
        dampFactor
      );
      smoothedTarget.current.z = THREE.MathUtils.lerp(
        smoothedTarget.current.z,
        targetZ,
        dampFactor
      );

      camControls.moveTo(
        smoothedTarget.current.x,
        smoothedTarget.current.y,
        smoothedTarget.current.z,
        false
      );
    }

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
      stateLabel: ANIMATION_LABELS[animState] || 'parado',
      grounded: handle.isOnGround,
    });
  });

  return (
    <>
      <EcctrlCameraControls
        ref={cameraControlsRef}
        makeDefault
        minDistance={2.8}
        maxDistance={8.5}
        minPolarAngle={0.22}
        maxPolarAngle={Math.PI * 0.48}
        truckSpeed={0}
        smoothTime={0.12}
      />

      <EcctrlAnimationStateController ecctrl={ecctrlRef} />

      <Ecctrl
        ref={ecctrlRef}
        position={[0, 1.1, 0]}
        rotation={[0, Math.PI, 0]}
        capsuleHalfHeight={CAPSULE_HALF_HEIGHT}
        capsuleRadius={CAPSULE_RADIUS}
        floatHeight={FLOAT_HEIGHT}
        maxWalkVel={4.5}
        maxRunVel={8.2}
        jumpVel={7.2}
        enableToggleRun={false}
      >
        <CharacterModel yOffset={MODEL_Y_OFFSET} />
      </Ecctrl>
    </>
  );
}
