import { type RefObject, useState } from 'react';
import { SKY_PRESETS } from '@/features/world';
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
  const skyPreset = useGameStore((s) => s.skyPreset);
  const [isOpen, setIsOpen] = useState(false);

  if (!showDebugHud) return null;

  return (
    <aside
      aria-label="Informações de depuração"
      className="ds-scope ds-debug-hud"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Recolher informações' : 'Expandir informações'}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => setIsOpen((prev) => !prev)}
        className="ds-debug-hud__toggle"
      >
        <span>INFO</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div className="ds-debug-hud__body">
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
          <div className="ds-debug-hud__row">
            <span className="ds-debug-hud__key">Céu</span>
            <span className="ds-debug-hud__val">
              {SKY_PRESETS[skyPreset].label}
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}
