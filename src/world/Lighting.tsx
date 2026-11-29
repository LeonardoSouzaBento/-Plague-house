import { useFrame } from '@react-three/fiber';
import { type RefObject, useMemo, useRef } from 'react';
import * as THREE from 'three';

interface LightingProps {
  playerPosRef: RefObject<THREE.Vector3>;
}

const SUN_OFFSET = new THREE.Vector3(14, 24, 12);

export function Lighting({ playerPosRef }: LightingProps) {
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const sunTarget = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    const sun = sunRef.current;
    const pos = playerPosRef.current;
    if (!sun || !pos) return;

    sunTarget.position.set(pos.x, 0, pos.z);
    sunTarget.updateMatrixWorld();

    sun.position.set(
      pos.x + SUN_OFFSET.x,
      SUN_OFFSET.y,
      pos.z + SUN_OFFSET.z
    );
  });

  return (
    <>
      <color attach="background" args={['#cfd8e3']} />
      <fog attach="fog" args={['#cfd8e3', 36, 95]} />

      <hemisphereLight args={['#e2eeff', '#9aa5b1', 0.75]} position={[0, 30, 0]} />
      <ambientLight intensity={0.25} />

      <primitive object={sunTarget} />
      <directionalLight
        ref={sunRef}
        target={sunTarget}
        position={[SUN_OFFSET.x, SUN_OFFSET.y, SUN_OFFSET.z]}
        color="#fff6e8"
        intensity={1.9}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={70}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
    </>
  );
}
