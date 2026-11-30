import type { RefObject } from 'react';
import * as THREE from 'three';
import { Ground } from './Ground';
import { Lighting } from './Lighting';

interface WorldSceneProps {
  playerPosRef: RefObject<THREE.Vector3>;
}

/**
 * Ponto de agregação de ambiente, terreno e futuros props/cenários do mundo.
 */
export function WorldScene({ playerPosRef }: WorldSceneProps) {
  return (
    <>
      <Lighting playerPosRef={playerPosRef} />
      <Ground />
    </>
  );
}
