import { useFrame, useThree } from '@react-three/fiber';
import { type RefObject, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '@/config/game.config';
import { useGameStore } from '@/stores/gameStore';
import { SKY_PRESETS } from '../config/sky.config';

interface LightingProps {
  playerPosRef: RefObject<THREE.Vector3>;
}

const SUN_ORBIT_DISTANCE = 32;
const INITIAL_PRESET = SKY_PRESETS.sunset;

function setDirectionFromAngles(
  elevationDeg: number,
  azimuthDeg: number,
  out: THREE.Vector3
) {
  const elev = THREE.MathUtils.degToRad(elevationDeg);
  const az = THREE.MathUtils.degToRad(azimuthDeg);
  const cosElev = Math.cos(elev);
  out.set(
    Math.sin(az) * cosElev,
    Math.sin(elev),
    Math.cos(az) * cosElev
  ).normalize();
}

const _targetDir = new THREE.Vector3();
const _currDir = new THREE.Vector3();
setDirectionFromAngles(
  INITIAL_PRESET.sunElevationDeg,
  INITIAL_PRESET.sunAzimuthDeg,
  _currDir
);
const _targetDirColor = new THREE.Color(INITIAL_PRESET.directionalColor);
const _targetHemiSky = new THREE.Color(INITIAL_PRESET.hemiSkyColor);
const _targetHemiGround = new THREE.Color(INITIAL_PRESET.hemiGroundColor);
const _targetFogColor = new THREE.Color(INITIAL_PRESET.fogColor);

export function Lighting({ playerPosRef }: LightingProps) {
  const { scene } = useThree();
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const fogRef = useRef<THREE.Fog>(null);

  const sunTarget = useMemo(() => new THREE.Object3D(), []);
  const { fogNear, fogFar, shadowExtent } = GAME_CONFIG.world;

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, GAME_CONFIG.physics.maxDelta);
    const ease = 1 - Math.exp(-3.5 * dt);
    const preset = SKY_PRESETS[useGameStore.getState().skyPreset];

    setDirectionFromAngles(
      preset.sunElevationDeg,
      preset.sunAzimuthDeg,
      _targetDir
    );
    _currDir.lerp(_targetDir, ease).normalize();

    const sun = sunRef.current;
    const pos = playerPosRef.current;
    if (sun && pos) {
      sunTarget.position.set(pos.x, pos.y, pos.z);
      sunTarget.updateMatrixWorld();

      sun.position.set(
        pos.x + _currDir.x * SUN_ORBIT_DISTANCE,
        pos.y + Math.max(_currDir.y * SUN_ORBIT_DISTANCE, 4),
        pos.z + _currDir.z * SUN_ORBIT_DISTANCE
      );
      _targetDirColor.set(preset.directionalColor);
      sun.color.lerp(_targetDirColor, ease);
      sun.intensity = THREE.MathUtils.lerp(
        sun.intensity,
        preset.directionalIntensity,
        ease
      );
    }

    const hemi = hemiRef.current;
    if (hemi) {
      _targetHemiSky.set(preset.hemiSkyColor);
      _targetHemiGround.set(preset.hemiGroundColor);
      hemi.color.lerp(_targetHemiSky, ease);
      hemi.groundColor.lerp(_targetHemiGround, ease);
      hemi.intensity = THREE.MathUtils.lerp(
        hemi.intensity,
        preset.hemiIntensity,
        ease
      );
    }

    const ambient = ambientRef.current;
    if (ambient) {
      ambient.intensity = THREE.MathUtils.lerp(
        ambient.intensity,
        preset.ambientIntensity,
        ease
      );
    }

    const fog = fogRef.current;
    if (fog) {
      _targetFogColor.set(preset.fogColor);
      fog.color.lerp(_targetFogColor, ease);
    }

    scene.environmentIntensity = THREE.MathUtils.lerp(
      scene.environmentIntensity,
      preset.environmentIntensity,
      ease
    );
  });

  return (
    <>
      <color attach="background" args={[INITIAL_PRESET.fogColor]} />
      <fog
        ref={fogRef}
        attach="fog"
        args={[INITIAL_PRESET.fogColor, fogNear, fogFar]}
      />

      <hemisphereLight
        ref={hemiRef}
        args={[
          INITIAL_PRESET.hemiSkyColor,
          INITIAL_PRESET.hemiGroundColor,
          INITIAL_PRESET.hemiIntensity,
        ]}
        position={[0, 30, 0]}
      />
      <ambientLight
        ref={ambientRef}
        intensity={INITIAL_PRESET.ambientIntensity}
      />

      <primitive object={sunTarget} />
      <directionalLight
        ref={sunRef}
        target={sunTarget}
        position={[
          _currDir.x * SUN_ORBIT_DISTANCE,
          Math.max(_currDir.y * SUN_ORBIT_DISTANCE, 4),
          _currDir.z * SUN_ORBIT_DISTANCE,
        ]}
        color={INITIAL_PRESET.directionalColor}
        intensity={INITIAL_PRESET.directionalIntensity}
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
