import { KeyboardControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense, useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { KEYBOARD_MAP } from '@/config/controls.config';
import { GAME_CONFIG } from '@/config/game.config';
import { GameErrorBoundary } from '@/core/components/GameErrorBoundary';
import { StudioEnvironment } from '@/core/components/StudioEnvironment';
import { isSoftwareGl } from '@/core/utils/webgl';
import {
  PLAYER_CONFIG,
  PlayerRig,
  type PlayerTelemetry,
} from '@/features/player';
import { Lighting, SkyDome, WorldScene } from '@/features/world';
import { useGameStore } from '@/stores/gameStore';
import {
  DebugHud,
  type DebugHudRefs,
  HauntingsScene,
  MobileControls,
  SettingsScene,
  SideDrawer,
  SimplePlaceholderScene,
} from '@/ui';

export default function App() {
  const activeScene = useGameStore((s) => s.activeScene);
  const isDrawerOpen = useGameStore((s) => s.isDrawerOpen);
  const graphicsQuality = useGameStore((s) => s.graphicsQuality);

  const isWorldInteractive = activeScene === 'world' && !isDrawerOpen;

  const playerPosRef = useRef(
    new THREE.Vector3(...PLAYER_CONFIG.spawnPosition)
  );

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

  const handleTelemetry = useCallback((data: PlayerTelemetry) => {
    if (fpsRef.current) fpsRef.current.textContent = String(data.fps);
    if (speedRef.current) {
      speedRef.current.textContent = `${data.speed.toFixed(2)} m/s`;
    }
    if (stateRef.current) stateRef.current.textContent = data.stateLabel;
    if (groundedRef.current) {
      groundedRef.current.textContent = data.grounded ? 'Sim' : 'Não';
    }
  }, []);

  const dpr: number | [number, number] = isSoftwareGl
    ? 1
    : graphicsQuality === 'high'
      ? [1, 2]
      : [1, 1.5];

  return (
    <GameErrorBoundary>
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <SideDrawer />

        {activeScene === 'world' && <DebugHud refs={hudRefs} />}
        {isWorldInteractive && <MobileControls />}

        {isWorldInteractive && (
          <div className="ds-scope ds-hint-bar">
            Joystick: Mover · Arrastar tela: Câmera · Botões: Correr / Pular
          </div>
        )}

        {activeScene === 'hauntings' && <HauntingsScene />}
        {activeScene === 'missions' && (
          <SimplePlaceholderScene
            title="Diário de missões"
            description="Acompanhamento de objetivos e pistas investigadas."
            emptyState="Nenhuma missão ativa no momento. Esta tela receberá objetivos, pistas e marcos de progresso nas próximas etapas."
          />
        )}
        {activeScene === 'inventory' && (
          <SimplePlaceholderScene
            title="Inventário e relíquias"
            description="Itens coletados, amuletos e consumíveis."
            emptyState="Seu inventário está vazio. Relíquias e itens de suporte aparecerão aqui conforme novos sistemas forem adicionados."
          />
        )}
        {activeScene === 'settings' && <SettingsScene />}

        <KeyboardControls map={KEYBOARD_MAP}>
          <Canvas
            shadows={!isSoftwareGl}
            dpr={dpr}
            camera={{
              fov: GAME_CONFIG.camera.fov,
              near: GAME_CONFIG.camera.near,
              far: GAME_CONFIG.camera.far,
              position: GAME_CONFIG.camera.initialPosition,
            }}
            gl={{
              antialias: !isSoftwareGl,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
          >
            <StudioEnvironment />
            <SkyDome />
            <Lighting playerPosRef={playerPosRef} />
            <Suspense fallback={null}>
              <Physics
                gravity={GAME_CONFIG.physics.gravity}
                paused={!isWorldInteractive}
              >
                <WorldScene />
                <PlayerRig
                  playerPosRef={playerPosRef}
                  onTelemetry={handleTelemetry}
                />
              </Physics>
            </Suspense>
          </Canvas>
        </KeyboardControls>
      </div>
    </GameErrorBoundary>
  );
}
