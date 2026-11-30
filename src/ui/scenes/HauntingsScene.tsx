import { useMemo, useState } from 'react';
import {
  HAUNTINGS_CATALOG,
  type HauntingEntry,
} from '@/config/hauntings.config';
import { useGameStore } from '@/stores/gameStore';

type FilterMode = 'all' | 'unlocked' | 'locked';

function CreatureGlyph({ unlocked }: { unlocked: boolean }) {
  return (
    <div className="ds-haunting-card__glyph" aria-hidden="true">
      {unlocked ? (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 3c-4 0-7 3.2-7 7.4V20l2.5-2 2.2 2 2.3-2 2.3 2 2.2-2L19 20v-9.6C19 6.2 16 3 12 3Z" />
          <circle cx="9.5" cy="10.5" r="1.1" fill="currentColor" />
          <circle cx="14.5" cy="10.5" r="1.1" fill="currentColor" />
        </svg>
      ) : (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      )}
    </div>
  );
}

function HauntingCard({
  entry,
  unlocked,
}: {
  entry: HauntingEntry;
  unlocked: boolean;
}) {
  const statusClass = unlocked
    ? 'ds-status-indicator ds-status-indicator--safe'
    : 'ds-status-indicator';

  return (
    <article
      className={`ds-haunting-card ${
        unlocked ? 'ds-haunting-card--unlocked' : 'ds-haunting-card--locked'
      }`}
    >
      <div className="ds-haunting-card__top">
        <CreatureGlyph unlocked={unlocked} />
        <div className="ds-haunting-card__info">
          <div className="ds-haunting-card__title-row">
            <h2 className="ds-haunting-card__name">
              {unlocked ? entry.name : '??? (BLOQUEADO)'}
            </h2>
            <span className={statusClass}>
              <span className="ds-status-indicator__dot" aria-hidden="true" />
              <span>{unlocked ? 'Desbloqueado' : 'Não combatido'}</span>
            </span>
          </div>

          <div className="ds-haunting-card__meta">
            {entry.category} · Risco: {unlocked ? entry.threatLevel : 'Desconhecido'}
          </div>
        </div>
      </div>

      <p className="ds-body">
        {unlocked ? entry.summary : entry.encounterHint}
      </p>
    </article>
  );
}

export function HauntingsScene() {
  const unlockedIds = useGameStore((s) => s.unlockedHauntingIds);
  const setActiveScene = useGameStore((s) => s.setActiveScene);
  const [filter, setFilter] = useState<FilterMode>('all');

  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);

  const filteredEntries = useMemo(() => {
    return HAUNTINGS_CATALOG.filter((entry) => {
      const isUnlocked = unlockedSet.has(entry.id);
      if (filter === 'unlocked') return isUnlocked;
      if (filter === 'locked') return !isUnlocked;
      return true;
    });
  }, [filter, unlockedSet]);

  return (
    <section
      aria-label="Assombrações e maldições"
      onPointerDown={(e) => e.stopPropagation()}
      className="ds-scope ds-scene-screen"
    >
      <div className="ds-scene-container">
        <header className="ds-scene-header">
          <div className="ds-scene-header__meta">
            <span className="ds-label">Arquivo de Campo</span>
            <h1 className="ds-title">Assombrações e maldições</h1>
            <p className="ds-scene-subtitle">
              Registro de entidades enfrentadas: {unlockedIds.length} /{' '}
              {HAUNTINGS_CATALOG.length}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveScene('world')}
            className="ds-btn ds-btn--secondary ds-btn--md"
          >
            Voltar ao mundo
          </button>
        </header>

        <div
          role="tablist"
          aria-label="Filtrar criaturas"
          className="ds-tabs__list"
        >
          {(
            [
              { id: 'all', label: 'Todos' },
              { id: 'unlocked', label: 'Desbloqueados' },
              { id: 'locked', label: 'Bloqueados' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`ds-tabs__tab${active ? ' is-active' : ''}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="ds-hauntings-grid">
          {filteredEntries.map((entry) => (
            <HauntingCard
              key={entry.id}
              entry={entry}
              unlocked={unlockedSet.has(entry.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
