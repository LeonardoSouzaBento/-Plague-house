import type { EcctrlCameraControlsHandle } from 'ecctrl/camera';
import { type RefObject, useCallback, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '@/config/game.config';
import { getTerrainHeight } from '@/features/world';

const _camPos = new THREE.Vector3();
const _dynamicBoundary = new THREE.Box3(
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
    _dynamicBoundary.min.y =
      getTerrainHeight(px, pz) + GAME_CONFIG.camera.minHeight;
    controls.setBoundary(_dynamicBoundary);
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

      controls.getPosition(_camPos);
      const minCamY =
        getTerrainHeight(_camPos.x, _camPos.z) + GAME_CONFIG.camera.minHeight;
      if (Math.abs(_dynamicBoundary.min.y - minCamY) > 0.02) {
        _dynamicBoundary.min.y = minCamY;
        controls.setBoundary(_dynamicBoundary);
      }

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
