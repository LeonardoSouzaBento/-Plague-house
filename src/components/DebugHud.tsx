import { type RefObject } from 'react';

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
  return (
    <aside
      aria-label="Informações de depuração"
      style={{
        position: 'fixed',
        top: '12px',
        left: '12px',
        zIndex: 10,
        pointerEvents: 'none',
        background: 'rgba(15, 23, 42, 0.78)',
        color: '#e2e8f0',
        border: '1px solid rgba(148, 163, 184, 0.25)',
        borderRadius: '6px',
        padding: '8px 12px',
        fontSize: '12px',
        lineHeight: 1.5,
        minWidth: '175px',
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
        <span style={{ color: '#94a3b8' }}>FPS</span>
        <span ref={refs.fps} style={{ color: '#f8fafc', fontWeight: 600 }}>
          0
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
        <span style={{ color: '#94a3b8' }}>Velocidade</span>
        <span ref={refs.speed} style={{ color: '#f8fafc', fontWeight: 600 }}>
          0.00 m/s
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
        <span style={{ color: '#94a3b8' }}>Estado</span>
        <span ref={refs.state} style={{ color: '#f8fafc', fontWeight: 600 }}>
          parado
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
        <span style={{ color: '#94a3b8' }}>No chão</span>
        <span ref={refs.grounded} style={{ color: '#f8fafc', fontWeight: 600 }}>
          Sim
        </span>
      </div>
    </aside>
  );
}
