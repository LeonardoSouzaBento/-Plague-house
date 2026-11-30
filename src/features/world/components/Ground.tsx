import { useThree } from '@react-three/fiber';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '@/config/game.config';
import {
  createTerrainTextures,
  getTerrainHeight,
  writeTerrainVertexColor,
} from '../utils/terrain';

const NORMAL_SCALE = new THREE.Vector2(0.85, 0.85);
const _vertexColor = new THREE.Color();

export function Ground() {
  const { gl } = useThree();
  const {
    groundSize,
    terrainSegments,
    boundaryInset,
    boundaryWallThickness,
    boundaryWallHeight,
  } = GAME_CONFIG.world;

  const innerHalfExtent = groundSize / 2 - boundaryInset;
  const wallHalfThickness = boundaryWallThickness / 2;
  const wallHalfHeight = boundaryWallHeight / 2;
  const wallSpanHalf = groundSize / 2 + boundaryWallThickness;
  const wallCenterOffset = innerHalfExtent + wallHalfThickness;
  const wallCenterY = 0;

  const terrainGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(
      groundSize,
      groundSize,
      terrainSegments,
      terrainSegments
    );
    geometry.rotateX(-Math.PI / 2);

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const vertexCount = posAttr.count;

    for (let i = 0; i < vertexCount; i += 1) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      posAttr.setY(i, getTerrainHeight(x, z));
    }

    posAttr.needsUpdate = true;
    geometry.computeVertexNormals();

    const normalAttr = geometry.attributes.normal as THREE.BufferAttribute;
    const colors = new Float32Array(vertexCount * 3);

    for (let i = 0; i < vertexCount; i += 1) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const slope = 1 - normalAttr.getY(i);

      writeTerrainVertexColor(x, z, y, slope, _vertexColor);
      colors[i * 3] = _vertexColor.r;
      colors[i * 3 + 1] = _vertexColor.g;
      colors[i * 3 + 2] = _vertexColor.b;
    }

    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  }, [groundSize, terrainSegments]);

  const textures = useMemo(() => {
    return createTerrainTextures(groundSize, gl.capabilities.getMaxAnisotropy());
  }, [gl, groundSize]);

  useEffect(() => {
    return () => {
      terrainGeometry.dispose();
    };
  }, [terrainGeometry]);

  useEffect(() => {
    return () => {
      textures.colorMap.dispose();
      textures.normalMap.dispose();
      textures.roughnessMap.dispose();
    };
  }, [textures]);

  return (
    <group>
      <RigidBody type="fixed" colliders="trimesh" friction={0.85}>
        <mesh geometry={terrainGeometry} receiveShadow>
          <meshStandardMaterial
            map={textures.colorMap}
            normalMap={textures.normalMap}
            normalScale={NORMAL_SCALE}
            roughnessMap={textures.roughnessMap}
            roughness={1}
            metalness={0.02}
            vertexColors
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
    </group>
  );
}
