import {
  type GraphicsQuality,
  type SkyPresetId,
  useGameStore,
} from '@/stores/gameStore';

export function SettingsScene() {
  const showDebugHud = useGameStore((s) => s.showDebugHud);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const graphicsQuality = useGameStore((s) => s.graphicsQuality);
  const skyPreset = useGameStore((s) => s.skyPreset);
  const setShowDebugHud = useGameStore((s) => s.setShowDebugHud);
  const setSoundEnabled = useGameStore((s) => s.setSoundEnabled);
  const setGraphicsQuality = useGameStore((s) => s.setGraphicsQuality);
  const setSkyPreset = useGameStore((s) => s.setSkyPreset);
  const setActiveScene = useGameStore((s) => s.setActiveScene);

  return (
    <section
      aria-label="Configurações"
      onPointerDown={(e) => e.stopPropagation()}
      className="ds-scope ds-scene-screen"
    >
      <div className="ds-scene-container ds-scene-container--narrow">
        <header className="ds-scene-header">
          <div className="ds-scene-header__meta">
            <span className="ds-label">Sistema e Dispositivo</span>
            <h1 className="ds-title">Configurações</h1>
            <p className="ds-scene-subtitle">
              Preferências básicas de exibição, áudio e desempenho.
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

        <div className="ds-settings-list">
          <div className="ds-setting-row">
            <div className="ds-setting-row__info">
              <div className="ds-setting-row__title">HUD de depuração</div>
              <div className="ds-setting-row__desc">
                Exibe o botão expansível com FPS, velocidade e estado
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showDebugHud}
              aria-label="Alternar HUD de depuração"
              onClick={() => setShowDebugHud(!showDebugHud)}
              className="ds-toggle"
            >
              <span className="ds-toggle__state">
                {showDebugHud ? 'Ativo' : 'Oculto'}
              </span>
              <span className="ds-toggle__track" aria-hidden="true">
                <span className="ds-toggle__thumb" />
              </span>
            </button>
          </div>

          <div className="ds-setting-row">
            <div className="ds-setting-row__info">
              <div className="ds-setting-row__title">Áudio</div>
              <div className="ds-setting-row__desc">
                Prepara efeitos sonoros e trilha ambiente
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={soundEnabled}
              aria-label="Alternar áudio"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="ds-toggle"
            >
              <span className="ds-toggle__state">
                {soundEnabled ? 'Ligado' : 'Mudo'}
              </span>
              <span className="ds-toggle__track" aria-hidden="true">
                <span className="ds-toggle__thumb" />
              </span>
            </button>
          </div>

          <div className="ds-setting-row">
            <div className="ds-setting-row__info">
              <div className="ds-setting-row__title">Qualidade gráfica</div>
              <div className="ds-setting-row__desc">
                Ajusta a resolução máxima de renderização no celular
              </div>
            </div>

            <div className="ds-setting-row__choices">
              {(
                [
                  { id: 'balanced', label: 'Equilibrada' },
                  { id: 'high', label: 'Alta' },
                ] as { id: GraphicsQuality; label: string }[]
              ).map((option) => {
                const active = graphicsQuality === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGraphicsQuality(option.id)}
                    className={`ds-btn ds-btn--secondary ds-btn--md${
                      active ? ' is-selected' : ''
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ds-setting-row">
            <div className="ds-setting-row__info">
              <div className="ds-setting-row__title">Céu e iluminação</div>
              <div className="ds-setting-row__desc">
                Alternância exclusivamente manual do skybox e iluminação ambiental
              </div>
            </div>

            <div className="ds-setting-row__choices">
              {(
                [
                  { id: 'sunset', label: 'Pôr do sol' },
                  { id: 'dawn', label: 'Amanhecer' },
                  { id: 'clearDay', label: 'Dia claro' },
                  { id: 'cloudyDay', label: 'Dia nublado' },
                  { id: 'night', label: 'Noite' },
                ] as { id: SkyPresetId; label: string }[]
              ).map((option) => {
                const active = skyPreset === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSkyPreset(option.id)}
                    className={`ds-btn ds-btn--secondary ds-btn--sm${
                      active ? ' is-selected' : ''
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
