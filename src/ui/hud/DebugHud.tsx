import { type RefObject } from 'react';
import { useGameStore } from '@/stores/gameStore';

export interface DebugHudRefs {
  fps: RefObject<HTMLSpanElement | null>;
  speed: RefObject<HTMLSpanElement | null>;
  state: RefObject<HTMLSpanElement | null>;
  grounded: RefObject<HTMLSpanElement | null>;
}

interface DebugHudProps {
  refs: DebugHudRefs;
}

export function DebugHud({ refs }: DebugHudProps) {
  const showDebugHud = useGameStore((s) => s.showDebugHud);
  if (!showDebugHud) return null;

  return (
    <aside
      aria-label="Informações de depuração"
      className="ds-scope ds-debug-hud"
    >
      <div className="ds-debug-hud__row">
        <span className="ds-debug-hud__key">FPS</span>
        <span ref={refs.fps} className="ds-debug-hud__val">
          0
        </span>
      </div>
      <div className="ds-debug-hud__row">
        <span className="ds-debug-hud__key">Velocidade</span>
        <span ref={refs.speed} className="ds-debug-hud__val">
          0.00 m/s
        </span>
      </div>
      <div className="ds-debug-hud__row">
        <span className="ds-debug-hud__key">Estado</span>
        <span ref={refs.state} className="ds-debug-hud__val">
          parado
        </span>
      </div>
      <div className="ds-debug-hud__row">
        <span className="ds-debug-hud__key">No chão</span>
        <span ref={refs.grounded} className="ds-debug-hud__val">
          Sim
        </span>
      </div>
    </aside>
  );
}
