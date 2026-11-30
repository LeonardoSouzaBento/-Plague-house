import { useAnimations, useGLTF } from '@react-three/drei';
import { useEcctrlAnimationStore } from 'ecctrl';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  ANIMATION_CLIP_MAP,
  PLAYER_CONFIG,
} from '../config/player.config';

interface CharacterModelProps {
  yOffset: number;
}

export function CharacterModel({ yOffset }: CharacterModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(PLAYER_CONFIG.modelUrl);
  const { actions } = useAnimations(animations, groupRef);
  const animationState = useEcctrlAnimationStore((s) => s.animationState);
  const previousActionRef = useRef<THREE.AnimationAction | null>(null);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    const clipName = ANIMATION_CLIP_MAP[animationState] || 'Idle';
    const nextAction = actions[clipName] || actions.Idle;
    if (!nextAction) return;

    const fadeDuration = PLAYER_CONFIG.animationFadeDuration;
    const prevAction = previousActionRef.current;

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
