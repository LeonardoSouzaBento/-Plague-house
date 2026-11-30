import { useThree } from '@react-three/fiber';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '@/config/game.config';

export function Ground() {
  const { gl } = useThree();
  const {
    groundSize,
    groundThickness,
    boundaryInset,
    boundaryWallThickness,
    boundaryWallHeight,
    gridDivisions,
  } = GAME_CONFIG.world;

  const innerHalfExtent = groundSize / 2 - boundaryInset;
  const wallHalfThickness = boundaryWallThickness / 2;
  const wallHalfHeight = boundaryWallHeight / 2;
  const wallSpanHalf = groundSize / 2 + boundaryWallThickness;
  const wallCenterOffset = innerHalfExtent + wallHalfThickness;
  const wallCenterY = wallHalfHeight - groundThickness;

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
    tex.repeat.set(groundSize / 2, groundSize / 2);
    tex.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    tex.needsUpdate = true;
    return tex;
  }, [gl, groundSize]);

  useEffect(() => {
    return () => {
      groundTexture.dispose();
    };
  }, [groundTexture]);

  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid" friction={0.8}>
        <mesh position={[0, -groundThickness / 2, 0]} receiveShadow>
          <boxGeometry args={[groundSize, groundThickness, groundSize]} />
          <meshStandardMaterial
            map={groundTexture}
            color="#ffffff"
            roughness={0.92}
            metalness={0.02}
          />
        </mesh>
      </RigidBody>

      {/* Barreiras físicas invisíveis ao redor do terreno para impedir saída ou queda do mapa */}
      <RigidBody type="fixed" colliders={false} friction={0} restitution={0}>
        <CuboidCollider
          args={[wallSpanHalf, wallHalfHeight, wallHalfThickness]}
          position={[0, wallCenterY, wallCenterOffset]}
        />
        <CuboidCollider
          args={[wallSpanHalf, wallHalfHeight, wallHalfThickness]}
          position={[0, wallCenterY, -wallCenterOffset]}
        />
        <CuboidCollider
          args={[wallHalfThickness, wallHalfHeight, wallSpanHalf]}
          position={[wallCenterOffset, wallCenterY, 0]}
        />
        <CuboidCollider
          args={[wallHalfThickness, wallHalfHeight, wallSpanHalf]}
          position={[-wallCenterOffset, wallCenterY, 0]}
        />
      </RigidBody>

      <gridHelper
        args={[groundSize, gridDivisions, '#7c8ea3', '#aab6c4']}
        position={[0, 0.002, 0]}
      />
    </group>
  );
}
