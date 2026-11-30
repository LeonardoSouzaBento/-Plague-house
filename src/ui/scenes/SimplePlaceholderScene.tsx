import { useGameStore } from '@/stores/gameStore';

interface SimplePlaceholderSceneProps {
  title: string;
  description: string;
  emptyState: string;
}

export function SimplePlaceholderScene({
  title,
  description,
  emptyState,
}: SimplePlaceholderSceneProps) {
  const setActiveScene = useGameStore((s) => s.setActiveScene);

  return (
    <section
      aria-label={title}
      onPointerDown={(e) => e.stopPropagation()}
      className="ds-scope ds-scene-screen"
    >
      <div className="ds-scene-container ds-scene-container--narrow">
        <header className="ds-scene-header">
          <div className="ds-scene-header__meta">
            <span className="ds-label">Registro</span>
            <h1 className="ds-title">{title}</h1>
            <p className="ds-scene-subtitle">{description}</p>
          </div>

          <button
            type="button"
            onClick={() => setActiveScene('world')}
            className="ds-btn ds-btn--secondary ds-btn--md"
          >
            Voltar ao mundo
          </button>
        </header>

        <div className="ds-panel">
          <p className="ds-body">{emptyState}</p>
        </div>
      </div>
    </section>
  );
}
