import { useThree } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

const GROUND_SIZE = 120;
const GROUND_THICKNESS = 2;

export function Ground() {
  const { gl } = useThree();

  const groundTexture = useMemo(() => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#dde3ea';
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
    for (let i = 0; i < 900; i += 1) {
      const x = (i * 73) % size;
      const y = (i * 137) % size;
      const r = (i % 3) + 1;
      ctx.fillRect(x, y, r, r);
    }

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, size - 2, size - 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(GROUND_SIZE / 2, GROUND_SIZE / 2);
    tex.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    tex.needsUpdate = true;
    return tex;
  }, [gl]);

  useEffect(() => {
    return () => {
      groundTexture.dispose();
    };
  }, [groundTexture]);

  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid" friction={0.8}>
        <mesh position={[0, -GROUND_THICKNESS / 2, 0]} receiveShadow>
          <boxGeometry args={[GROUND_SIZE, GROUND_THICKNESS, GROUND_SIZE]} />
          <meshStandardMaterial
            map={groundTexture}
            color="#ffffff"
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
      </RigidBody>

      <gridHelper
        args={[GROUND_SIZE, 60, '#7c8ea3', '#aab6c4']}
        position={[0, 0.002, 0]}
      />
    </group>
  );
}
