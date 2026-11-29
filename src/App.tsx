import { KeyboardControls, type KeyboardControlsEntry } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense, useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DebugHud, type DebugHudRefs } from './components/DebugHud';
import { MobileControls } from './components/MobileControls';
import {
  type ControlKey,
  type HudTelemetry,
  PlayerRig,
} from './player/PlayerRig';
import { isSoftwareGl, StudioEnvironment } from './utils/webgl';
import { Ground } from './world/Ground';
import { Lighting } from './world/Lighting';

export default function App() {
  const playerPosRef = useRef(new THREE.Vector3(0, 1.1, 0));

  const fpsRef = useRef<HTMLSpanElement | null>(null);
  const speedRef = useRef<HTMLSpanElement | null>(null);
  const stateRef = useRef<HTMLSpanElement | null>(null);
  const groundedRef = useRef<HTMLSpanElement | null>(null);

  const hudRefs: DebugHudRefs = useMemo(
    () => ({
      fps: fpsRef,
      speed: speedRef,
      state: stateRef,
      grounded: groundedRef,
    }),
    []
  );

  const keyboardMap = useMemo<KeyboardControlsEntry<ControlKey>[]>(
    () => [
      { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
      { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
      { name: 'leftward', keys: ['ArrowLeft', 'KeyA'] },
      { name: 'rightward', keys: ['ArrowRight', 'KeyD'] },
      { name: 'jump', keys: ['Space'] },
      { name: 'run', keys: ['ShiftLeft', 'ShiftRight'] },
    ],
    []
  );

  const handleTelemetry = useCallback((data: HudTelemetry) => {
    if (fpsRef.current) fpsRef.current.textContent = String(data.fps);
    if (speedRef.current) {
      speedRef.current.textContent = `${data.speed.toFixed(2)} m/s`;
    }
    if (stateRef.current) stateRef.current.textContent = data.stateLabel;
    if (groundedRef.current) {
      groundedRef.current.textContent = data.grounded ? 'Sim' : 'Não';
    }
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
      <DebugHud refs={hudRefs} />
      <MobileControls />

      <div
        style={{
          position: 'fixed',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9,
          pointerEvents: 'none',
          background: 'rgba(15, 23, 42, 0.7)',
          color: '#e2e8f0',
          border: '1px solid rgba(148, 163, 184, 0.22)',
          borderRadius: '6px',
          padding: '5px 10px',
          fontSize: '11px',
          whiteSpace: 'nowrap',
        }}
      >
        Joystick: Mover · Arrastar tela: Câmera · Botões: Correr / Pular
      </div>

      <KeyboardControls map={keyboardMap}>
        <Canvas
          shadows={!isSoftwareGl}
          dpr={isSoftwareGl ? 1 : [1, 2]}
          camera={{ fov: 55, near: 0.1, far: 250, position: [0, 2.6, 4.8] }}
          gl={{
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
        >
          <StudioEnvironment />
          <Lighting playerPosRef={playerPosRef} />

          <Suspense fallback={null}>
            <Physics gravity={[0, -20, 0]}>
              <Ground />
              <PlayerRig
                playerPosRef={playerPosRef}
                onTelemetry={handleTelemetry}
              />
            </Physics>
          </Suspense>
        </Canvas>
      </KeyboardControls>
    </div>
  );
}
