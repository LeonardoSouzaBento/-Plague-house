import { useAnimations, useGLTF } from '@react-three/drei';
import { useEcctrlAnimationStore } from 'ecctrl';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { clone as cloneSkinnedScene } from 'three/examples/jsm/utils/SkeletonUtils.js';
import {
  ANIMATION_CLIP_MAP,
  ANIMATION_TIME_SCALE_MAP,
  PLAYER_CONFIG,
} from '../config/player.config';
import {
  createJumpPoseClipFromRun,
  createMixamoIdleClip,
  createMixamoWalkClip,
  retargetMixamoClip,
} from '../utils/mixamoAnimations';

interface CharacterModelProps {
  yOffset: number;
}

export function CharacterModel({ yOffset }: CharacterModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(PLAYER_CONFIG.modelUrl);
  const { scene: walkScene, animations: walkAnimations } = useGLTF(
    PLAYER_CONFIG.animationUrls.walk
  );
  const { scene: runScene, animations: runAnimations } = useGLTF(
    PLAYER_CONFIG.animationUrls.run
  );

  const { clonedScene, clonedMaterials } = useMemo(() => {
    const cloned = cloneSkinnedScene(scene);
    const clonedBySource = new Map<THREE.Material, THREE.Material>();

    const getTunedMaterial = (sourceMat: THREE.Material): THREE.Material => {
      const existing = clonedBySource.get(sourceMat);
      if (existing) return existing;

      const mat = sourceMat.clone() as THREE.MeshStandardMaterial;
      mat.roughnessMap = null;
      mat.metalnessMap = null;
      mat.metalness = 0;
      mat.envMapIntensity = 0.24;

      if (mat.name === 'Ch22_hair') {
        mat.alphaTest = 0.45;
        mat.side = THREE.DoubleSide;
        mat.roughness = 0.92;
      } else {
        mat.roughness = 0.88;
        if (mat.normalScale) {
          mat.normalScale.set(0.7, 0.7);
        }
      }

      mat.needsUpdate = true;
      clonedBySource.set(sourceMat, mat);
      return mat;
    };

    cloned.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;

      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;

      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map(getTunedMaterial);
      } else if (mesh.material) {
        mesh.material = getTunedMaterial(mesh.material);
      }
    });

    return {
      clonedScene: cloned,
      clonedMaterials: Array.from(clonedBySource.values()),
    };
  }, [scene]);

  useEffect(() => {
    return () => {
      for (const mat of clonedMaterials) {
        mat.dispose();
      }
    };
  }, [clonedMaterials]);

  const clips = useMemo(() => {
    const idleClip = createMixamoIdleClip(clonedScene);
    const rawWalkClip = walkAnimations[0];
    const walkClip = rawWalkClip
      ? retargetMixamoClip(rawWalkClip, 'Walk', clonedScene, walkScene, {
          stripRootXZ: true,
          armAdductRad: 0.125,
          foreArmAbductRad: -0.22,
          spinePitchRad: {
            spine: 0.005,
            spine1: -0.035,
            spine2: 0.045,
          },
          closeFingerSpread: true,
        })
      : createMixamoWalkClip(clonedScene);

    const rawRunClip = runAnimations[0];
    if (!rawRunClip) {
      return [idleClip, walkClip];
    }

    const runClip = retargetMixamoClip(
      rawRunClip,
      'Run',
      clonedScene,
      runScene,
      { stripRootXZ: true }
    );
    const jumpClip = createJumpPoseClipFromRun(runClip);

    return [idleClip, walkClip, runClip, jumpClip];
  }, [clonedScene, walkScene, walkAnimations, runScene, runAnimations]);

  const { actions } = useAnimations(clips, groupRef);
  const animationState = useEcctrlAnimationStore((s) => s.animationState);
  const previousActionRef = useRef<THREE.AnimationAction | null>(null);

  useEffect(() => {
    previousActionRef.current = null;
  }, [actions]);

  useEffect(() => {
    const clipName = ANIMATION_CLIP_MAP[animationState] || 'Idle';
    const nextAction = actions[clipName] || actions.Idle;
    if (!nextAction) return;

    const fadeDuration = PLAYER_CONFIG.animationFadeDuration;
    const prevAction = previousActionRef.current;
    const timeScale = ANIMATION_TIME_SCALE_MAP[animationState] ?? 1;

    nextAction.setEffectiveTimeScale(timeScale);

    if (prevAction && prevAction !== nextAction) {
      nextAction.reset().fadeIn(fadeDuration).play();
      prevAction.fadeOut(fadeDuration);
    } else if (!prevAction) {
      nextAction.reset().play();
    }

    previousActionRef.current = nextAction;
  }, [animationState, actions]);

  return (
    <group ref={groupRef} position={[0, yOffset, 0]}>
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload(PLAYER_CONFIG.modelUrl);
useGLTF.preload(PLAYER_CONFIG.animationUrls.walk);
useGLTF.preload(PLAYER_CONFIG.animationUrls.run);
