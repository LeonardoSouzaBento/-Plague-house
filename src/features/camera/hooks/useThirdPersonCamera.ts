import type { EcctrlCameraControlsHandle } from 'ecctrl/camera';
import { type RefObject, useCallback, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '@/config/game.config';

const CAMERA_GROUND_BOUNDARY = new THREE.Box3(
  new THREE.Vector3(-1e6, GAME_CONFIG.camera.minHeight, -1e6),
  new THREE.Vector3(1e6, 1e6, 1e6)
);

export function useThirdPersonCamera(
  controlsRef: RefObject<EcctrlCameraControlsHandle | null>
) {
  const smoothedTarget = useRef(
    new THREE.Vector3(...GAME_CONFIG.camera.initialTarget)
  );

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const [px, py, pz] = GAME_CONFIG.camera.initialPosition;
    const [tx, ty, tz] = GAME_CONFIG.camera.initialTarget;
    controls.setBoundary(CAMERA_GROUND_BOUNDARY);
    controls.boundaryEnclosesCamera = true;
    controls.setLookAt(px, py, pz, tx, ty, tz, false);
    return () => {
      controls.setBoundary();
      controls.boundaryEnclosesCamera = false;
    };
  }, [controlsRef]);

  const follow = useCallback(
    (playerPosition: THREE.Vector3, delta: number) => {
      const controls = controlsRef.current;
      if (!controls) return;

      const dampFactor =
        1 - Math.exp(-GAME_CONFIG.camera.targetDamping * delta);

      smoothedTarget.current.x = THREE.MathUtils.lerp(
        smoothedTarget.current.x,
        playerPosition.x,
        dampFactor
      );
      smoothedTarget.current.y = THREE.MathUtils.lerp(
        smoothedTarget.current.y,
        playerPosition.y + GAME_CONFIG.camera.targetHeightOffset,
        dampFactor
      );
      smoothedTarget.current.z = THREE.MathUtils.lerp(
        smoothedTarget.current.z,
        playerPosition.z,
        dampFactor
      );

      controls.moveTo(
        smoothedTarget.current.x,
        smoothedTarget.current.y,
        smoothedTarget.current.z,
        false
      );
    },
    [controlsRef]
  );

  return { follow };
}
