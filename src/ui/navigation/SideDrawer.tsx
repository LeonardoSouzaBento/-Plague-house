import { HAUNTINGS_CATALOG } from '@/config/hauntings.config';
import { type GameSceneId, useGameStore } from '@/stores/gameStore';

interface NavItem {
  id: GameSceneId;
  label: string;
  subtitle: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'world',
    label: 'Exploração 3D',
    subtitle: 'Retornar ao mundo aberto',
  },
  {
    id: 'hauntings',
    label: 'Assombrações e maldições',
    subtitle: 'Criaturas desbloqueadas e ocultas',
  },
  {
    id: 'missions',
    label: 'Diário de missões',
    subtitle: 'Objetivos e registros ativos',
  },
  {
    id: 'inventory',
    label: 'Inventário e relíquias',
    subtitle: 'Equipamentos e amuletos',
  },
  {
    id: 'settings',
    label: 'Configurações',
    subtitle: 'HUD, áudio e gráficos',
  },
];

export function SideDrawer() {
  const activeScene = useGameStore((s) => s.activeScene);
  const isDrawerOpen = useGameStore((s) => s.isDrawerOpen);
  const unlockedCount = useGameStore((s) => s.unlockedHauntingIds.length);
  const toggleDrawer = useGameStore((s) => s.toggleDrawer);
  const setDrawerOpen = useGameStore((s) => s.setDrawerOpen);
  const setActiveScene = useGameStore((s) => s.setActiveScene);

  return (
    <div className="ds-scope">
      <button
        type="button"
        aria-label={isDrawerOpen ? 'Fechar menu' : 'Mais opções'}
        aria-expanded={isDrawerOpen}
        aria-pressed={isDrawerOpen}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={toggleDrawer}
        className={`ds-btn ds-btn--icon ds-btn--lg ds-btn--round ds-btn--touch-expanded ds-menu-fab${
          isDrawerOpen ? ' is-selected' : ''
        }`}
      >
        {isDrawerOpen ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="5.5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="18.5" r="2" />
          </svg>
        )}
      </button>

      {isDrawerOpen && (
        <div
          aria-hidden="true"
          className="ds-drawer-scrim"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <aside
        aria-label="Menu lateral de cenas"
        onPointerDown={(e) => e.stopPropagation()}
        className={`ds-drawer${isDrawerOpen ? ' is-open' : ''}`}
      >
        <div className="ds-label ds-drawer__heading">Cenas e Opções</div>

        {NAV_ITEMS.map((item) => {
          const isActive = activeScene === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveScene(item.id)}
              className={`ds-drawer__item${isActive ? ' is-active' : ''}`}
            >
              <div>
                <div className="ds-drawer__item-title">{item.label}</div>
                <div className="ds-drawer__item-sub">{item.subtitle}</div>
              </div>

              {item.id === 'hauntings' && (
                <span className="ds-drawer__counter">
                  {unlockedCount}/{HAUNTINGS_CATALOG.length}
                </span>
              )}
            </button>
          );
        })}
      </aside>
    </div>
  );
}
