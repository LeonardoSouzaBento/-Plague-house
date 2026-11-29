import { useAnimations, useGLTF } from '@react-three/drei';
import { useEcctrlAnimationStore } from 'ecctrl';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const STATE_TO_CLIP: Record<string, string> = {
  IDLE: 'Idle',
  WALK: 'Walk',
  RUN: 'Run',
  JUMP_START: 'Jump',
  JUMP_IDLE: 'Jump',
  JUMP_FALL: 'Jump',
  JUMP_LAND: 'Idle',
};

interface CharacterModelProps {
  yOffset: number;
}

export function CharacterModel({ yOffset }: CharacterModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF('/models/player.glb');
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
    const clipName = STATE_TO_CLIP[animationState] || 'Idle';
    const nextAction = actions[clipName] || actions.Idle;
    if (!nextAction) return;

    const prevAction = previousActionRef.current;
    if (prevAction && prevAction !== nextAction) {
      nextAction.reset().fadeIn(0.16).play();
      prevAction.fadeOut(0.16);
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

useGLTF.preload('/models/player.glb');
