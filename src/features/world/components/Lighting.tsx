import { useFrame } from '@react-three/fiber';
import { type RefObject, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '@/config/game.config';

interface LightingProps {
  playerPosRef: RefObject<THREE.Vector3>;
}

export function Lighting({ playerPosRef }: LightingProps) {
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const sunTarget = useMemo(() => new THREE.Object3D(), []);
  const { backgroundColor, fogNear, fogFar, shadowExtent, sunOffset } =
    GAME_CONFIG.world;

  useFrame(() => {
    const sun = sunRef.current;
    const pos = playerPosRef.current;
    if (!sun || !pos) return;

    sunTarget.position.set(pos.x, 0, pos.z);
    sunTarget.updateMatrixWorld();

    sun.position.set(
      pos.x + sunOffset[0],
      sunOffset[1],
      pos.z + sunOffset[2]
    );
  });

  return (
    <>
      <color attach="background" args={[backgroundColor]} />
      <fog attach="fog" args={[backgroundColor, fogNear, fogFar]} />

      <hemisphereLight args={['#e2eeff', '#9aa5b1', 0.75]} position={[0, 30, 0]} />
      <ambientLight intensity={0.25} />

      <primitive object={sunTarget} />
      <directionalLight
        ref={sunRef}
        target={sunTarget}
        position={sunOffset}
        color="#fff6e8"
        intensity={1.9}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-camera-left={-shadowExtent}
        shadow-camera-right={shadowExtent}
        shadow-camera-top={shadowExtent}
        shadow-camera-bottom={-shadowExtent}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
    </>
  );
}
