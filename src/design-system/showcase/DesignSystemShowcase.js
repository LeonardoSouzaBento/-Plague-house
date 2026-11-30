import '../styles/reset.css';
import '../styles/global.css';
import '../styles/components.css';
import './showcase.css';

import {
  applyTheme,
  Checkbox,
  colors,
  ConfirmationDialog,
  DangerButton,
  darkAtmosphericTheme,
  Dialog,
  Dropdown,
  HealthBar,
  HUDContainer,
  IconButton,
  Input,
  InteractionPrompt,
  KeyboardKeyIndicator,
  LoadingScreen,
  MobileActionButton,
  Modal,
  Panel,
  PrimaryButton,
  ProgressBar,
  SecondaryButton,
  Select,
  Slider,
  StatusIndicator,
  Tabs,
  TextButton,
  Toggle,
  Tooltip,
  UILayerManager,
} from '../index.js';

applyTheme(document.documentElement, darkAtmosphericTheme);

const root = document.getElementById('showcase-root');
const uiLayerHost = document.getElementById('showcase-ui-layer');

const uiManager = new UILayerManager(uiLayerHost, {
  onGameplayBlockChange: (blocked) => {
    gameplayStatus.setState(
      blocked ? 'attention' : 'safe',
      blocked ? 'CONTROLES BLOQUEADOS (MODAL)' : 'CONTROLES ATIVOS',
      blocked ? 'alert' : 'shield'
    );
  },
});

const shell = document.createElement('main');
shell.className = 'ds-scope ds-showcase';
root.appendChild(shell);

function createSection(title, subtitle) {
  const section = document.createElement('section');
  section.className = 'ds-showcase__section';

  const header = document.createElement('div');
  const h2 = document.createElement('h2');
  h2.className = 'ds-title';
  h2.textContent = title;
  header.appendChild(h2);

  if (subtitle) {
    const p = document.createElement('p');
    p.className = 'ds-body';
    p.textContent = subtitle;
    header.appendChild(p);
  }

  section.appendChild(header);
  shell.appendChild(section);
  return section;
}

// --- Topbar ---
const topbar = document.createElement('header');
topbar.className = 'ds-showcase__topbar';

const brandWrap = document.createElement('div');
const eyebrow = document.createElement('div');
eyebrow.className = 'ds-label';
eyebrow.textContent = 'DESIGN SYSTEM · TEMA DARK-ATMOSPHERIC';
const mainTitle = document.createElement('h1');
mainTitle.className = 'ds-title-display';
mainTitle.textContent = 'CATÁLOGO DE INTERFACE';
brandWrap.appendChild(eyebrow);
brandWrap.appendChild(mainTitle);

const topbarActions = document.createElement('div');
topbarActions.className = 'ds-showcase__topbar-actions';

let isMobilePreview = false;
const viewportToggleBtn = SecondaryButton({
  label: 'MODO MOBILE (390PX)',
  size: 'sm',
  onClick: () => {
    isMobilePreview = !isMobilePreview;
    shell.classList.toggle('is-mobile-preview', isMobilePreview);
    viewportToggleBtn.setSelected(isMobilePreview);
    viewportToggleBtn.setLabel(
      isMobilePreview ? 'MODO DESKTOP' : 'MODO MOBILE (390PX)'
    );
  },
});

const openGameBtn = TextButton({
  label: 'ABRIR CENA 3D',
  size: 'sm',
  onClick: () => {
    window.location.href = '/';
  },
});

topbarActions.appendChild(viewportToggleBtn.element);
topbarActions.appendChild(openGameBtn.element);
topbar.appendChild(brandWrap);
topbar.appendChild(topbarActions);
shell.appendChild(topbar);

// --- 1. Paleta e Tokens ---
const paletteSection = createSection(
  '01. PALETA E TOKENS',
  'Cores neutras para leitura cinematográfica e cores semânticas reservadas a estados funcionais.'
);

const swatches = [
  { name: 'PRETO PROFUNDO', hex: colors.deepBlack, role: 'Fundo / Scrim' },
  { name: 'CARVÃO', hex: colors.charcoal, role: 'Painéis e Modais' },
  { name: 'SUPERFÍCIE', hex: colors.surface, role: 'Cards e Controles' },
  { name: 'CINZA SECUNDÁRIO', hex: colors.secondaryGray, role: 'Hover e Trilhos' },
  { name: 'TEXTO PRINCIPAL', hex: colors.textPrimary, role: 'Títulos e Ações' },
  { name: 'TEXTO SECUNDÁRIO', hex: colors.textSecondary, role: 'Descrições' },
  { name: 'ÂMBAR SEMÂNTICO', hex: colors.amber, role: 'Atenção / Foco / Seleção' },
  { name: 'VERDE NATURAL', hex: colors.green, role: 'Seguro / Confirmado' },
  { name: 'VERMELHO ESCURO', hex: colors.danger, role: 'Erro / Perigo' },
];

const paletteGrid = document.createElement('div');
paletteGrid.className = 'ds-showcase__grid';
for (const sw of swatches) {
  const card = document.createElement('div');
  card.className = 'ds-swatch';

  const block = document.createElement('div');
  block.className = 'ds-swatch__color';
  block.style.backgroundColor = sw.hex;

  const name = document.createElement('div');
  name.className = 'ds-swatch__name';
  name.textContent = sw.name;

  const meta = document.createElement('div');
  meta.className = 'ds-swatch__meta';
  meta.textContent = `${sw.hex} · ${sw.role}`;

  card.appendChild(block);
  card.appendChild(name);
  card.appendChild(meta);
  paletteGrid.appendChild(card);
}
paletteSection.appendChild(paletteGrid);

// --- 2. Tipografia ---
const typoSection = createSection(
  '02. TIPOGRAFIA',
  'Hierarquia clara entre títulos cinematográficos, rótulos em caixa alta e leitura confortável.'
);
const typoPanel = Panel({
  content: (() => {
    const box = document.createElement('div');
    box.className = 'ds-showcase__stack';

    const d = document.createElement('div');
    d.className = 'ds-title-display';
    d.textContent = 'CAPÍTULO I — A CLAREIRA';

    const t = document.createElement('div');
    t.className = 'ds-title';
    t.textContent = 'REGISTRO DE OCORRÊNCIA';

    const l = document.createElement('div');
    l.className = 'ds-label';
    l.textContent = 'RÓTULO AUXILIAR EM CAIXA ALTA';

    const b = document.createElement('p');
    b.className = 'ds-body';
    b.textContent =
      'Texto informativo com espaçamento confortável para leitura rápida sobre o cenário 3D ou em arquivos de investigação.';

    box.append(d, t, l, b);
    return box;
  })(),
});
typoSection.appendChild(typoPanel.element);

// --- 3. Botões e Estados ---
const buttonsSection = createSection(
  '03. BOTÕES E ESTADOS',
  'Altura mínima obrigatória de 36px (SM), padrão mobile de 44px (MD) e ação principal de 52px (LG).'
);

const variantsRow = document.createElement('div');
variantsRow.className = 'ds-showcase__row';
variantsRow.append(
  PrimaryButton({ label: 'CONTINUAR', icon: 'compass' }).element,
  SecondaryButton({ label: 'CONFIGURAÇÕES' }).element,
  TextButton({ label: 'VOLTAR' }).element,
  IconButton({ icon: 'menu', ariaLabel: 'MENU PRINCIPAL' }).element,
  IconButton({ icon: 'plus', round: true, ariaLabel: 'MAIS OPÇÕES' }).element,
  DangerButton({ label: 'APAGAR REGISTRO', icon: 'alert' }).element
);

const sizesRow = document.createElement('div');
sizesRow.className = 'ds-showcase__row';
sizesRow.append(
  SecondaryButton({ label: 'ALTURA SM (36PX)', size: 'sm' }).element,
  SecondaryButton({ label: 'ALTURA MD (44PX)', size: 'md' }).element,
  SecondaryButton({ label: 'ALTURA LG (52PX)', size: 'lg' }).element
);

const statesRow = document.createElement('div');
statesRow.className = 'ds-showcase__row';

const selectableBtn = SecondaryButton({
  label: 'SELECIONADO (TOCAR)',
  selected: true,
  onClick: () => {
    const next = !selectableBtn.element.classList.contains('is-selected');
    selectableBtn.setSelected(next);
  },
});

let loadingDemoTimer = null;
const loadingBtn = PrimaryButton({
  label: 'TESTAR LOADING',
  onClick: () => {
    loadingBtn.setLoading(true);
    loadingBtn.setLabel('CARREGANDO...');
    clearTimeout(loadingDemoTimer);
    loadingDemoTimer = setTimeout(() => {
      loadingBtn.setLoading(false);
      loadingBtn.setLabel('TESTAR LOADING');
    }, 1500);
  },
});

const disabledBtn = SecondaryButton({
  label: 'DESABILITADO',
  disabled: true,
});

statesRow.append(selectableBtn.element, loadingBtn.element, disabledBtn.element);

const buttonsPanel = Panel({
  title: 'VARIANTES, TAMANHOS E ESTADOS',
  content: [variantsRow, sizesRow, statesRow],
});
buttonsSection.appendChild(buttonsPanel.element);

// --- 4. Painéis, Abas, Dropdown e Modais ---
const panelsSection = createSection(
  '04. PAINÉIS, ABAS, DROPDOWN E MODAIS',
  'Modais suspendem automaticamente os controles do jogo via UILayerManager.'
);

const tabs = Tabs({
  tabs: [
    {
      id: 'clues',
      label: 'PISTAS',
      content:
        'Folha rasgada encontrada próxima à trilha norte. Marcações recentes indicam passagem durante a madrugada.',
    },
    {
      id: 'hauntings',
      label: 'ASSOMBRAÇÕES',
      content:
        'Registros conhecidos permanecem isolados até o primeiro encontro em campo.',
    },
    {
      id: 'equipment',
      label: 'EQUIPAMENTO',
      content:
        'Lanterna tática com bateria em 82%. Sinalizador de emergência pronto para uso.',
    },
  ],
});

const dropdown = Dropdown({
  label: 'FILTRAR REGISTROS',
  items: [
    { id: 'all', label: 'TODOS', meta: '12' },
    { id: 'active', label: 'ATIVOS', meta: '03' },
    { id: 'archived', label: 'ARQUIVADOS', meta: '09' },
  ],
  onSelect: (item) => {
    uiManager.notify({
      message: `FILTRO APLICADO: ${item.label}`,
      variant: 'info',
    });
  },
});

const openModalBtn = PrimaryButton({
  label: 'ABRIR MODAL',
  size: 'sm',
  onClick: () => {
    const m = Modal({
      title: 'ARQUIVO DE CAMPO',
      content:
        'Enquanto esta janela estiver aberta, o UILayerManager sinaliza que a entrada de movimentação deve permanecer suspensa.',
      footer: [
        SecondaryButton({
          label: 'ENTENDIDO',
          onClick: () => uiManager.closeModal(m),
        }).element,
      ],
      onClose: () => uiManager.closeModal(m),
    });
    uiManager.openModal(m);
  },
});

const openDialogBtn = SecondaryButton({
  label: 'ABRIR DIALOG',
  size: 'sm',
  onClick: () => {
    const d = Dialog({
      title: 'PONTO DE CONTROLE',
      message: 'Progresso salvo automaticamente no abrigo.',
      onClose: () => uiManager.closeModal(d),
    });
    uiManager.openModal(d);
  },
});

const openConfirmBtn = DangerButton({
  label: 'ABRIR CONFIRMAÇÃO',
  size: 'sm',
  onClick: () => {
    const c = ConfirmationDialog({
      title: 'REINICIAR SESSÃO',
      message: 'Todos os avanços não salvos desta área serão perdidos.',
      confirmLabel: 'REINICIAR',
      cancelLabel: 'CANCELAR',
      danger: true,
      onConfirm: () => {
        uiManager.closeModal(c);
        uiManager.notify({
          message: 'SESSÃO REINICIADA COM SEGURANÇA',
          variant: 'success',
        });
      },
      onCancel: () => uiManager.closeModal(c),
    });
    uiManager.openModal(c);
  },
});

const modalRow = document.createElement('div');
modalRow.className = 'ds-showcase__row';
modalRow.append(
  dropdown.element,
  openModalBtn.element,
  openDialogBtn.element,
  openConfirmBtn.element
);

const panelsShowcase = Panel({
  title: 'DIÁRIO DE EXPLORAÇÃO',
  subtitle: 'Exemplo de painel translúcido com navegação por abas',
  translucent: true,
  content: [tabs.element, modalRow],
});
panelsSection.appendChild(panelsShowcase.element);

// --- 5. Controles de Formulário ---
const controlsSection = createSection(
  '05. CONTROLES DE CONFIGURAÇÃO',
  'Otimizados para toque em celulares Android com rótulos e feedback explícitos.'
);

const sensitivitySlider = Slider({
  label: 'SENSIBILIDADE DA CÂMERA',
  min: 10,
  max: 100,
  step: 5,
  value: 65,
  unit: '%',
});

const qualitySelect = Select({
  label: 'QUALIDADE GRÁFICA',
  options: [
    { value: 'low', label: 'DESEMPENHO MOBILE' },
    { value: 'balanced', label: 'EQUILIBRADO' },
    { value: 'high', label: 'ALTA FIDELIDADE' },
  ],
  value: 'balanced',
});

const profileInput = Input({
  label: 'IDENTIFICAÇÃO DO EXPLORADOR',
  value: 'OPERADOR-04',
  placeholder: 'DIGITE SEU CÓDIGO',
});

const errorInput = Input({
  label: 'CAMPO COM ERRO SEMÂNTICO',
  value: '',
  placeholder: 'OBRIGATÓRIO',
  error: 'INFORME UM IDENTIFICADOR VÁLIDO.',
});

const vibrationToggle = Toggle({
  label: 'VIBRAÇÃO TÁTIL NO TOQUE',
  checked: true,
});

const subtitlesCheck = Checkbox({
  label: 'EXIBIR LEGENDAS E DESCRIÇÕES SONORAS',
  checked: true,
});

const syncProgress = ProgressBar({
  label: 'INTEGRIDADE DO SINAL',
  value: 74,
  variant: 'green',
});

const controlsGrid = document.createElement('div');
controlsGrid.className = 'ds-showcase__grid';
controlsGrid.append(
  sensitivitySlider.element,
  qualitySelect.element,
  profileInput.element,
  errorInput.element
);

const controlsPanel = Panel({
  content: [
    controlsGrid,
    vibrationToggle.element,
    subtitlesCheck.element,
    syncProgress.element,
  ],
});
controlsSection.appendChild(controlsPanel.element);

// --- 6. Feedback ---
const feedbackSection = createSection(
  '06. FEEDBACK: TOOLTIP, TOAST E LOADING',
  'Comunicação discreta de estado com ícone + texto, sem excesso de ruído.'
);

const tooltipTarget = SecondaryButton({
  label: 'TOCAR OU FOCAR PARA DICA',
  size: 'sm',
});
const tooltip = Tooltip({
  target: tooltipTarget,
  text: 'MANTENHA A LANTERNA ACESA EM ÁREAS DE NEBLINA',
});

const toastInfoBtn = SecondaryButton({
  label: 'TOAST INFO',
  size: 'sm',
  onClick: () =>
    uiManager.notify({ message: 'NOVO REGISTRO ADICIONADO AO DIÁRIO.', variant: 'info' }),
});
const toastWarnBtn = SecondaryButton({
  label: 'TOAST ATENÇÃO',
  size: 'sm',
  onClick: () =>
    uiManager.notify({ message: 'BATERIA DA LANTERNA ABAIXO DE 25%.', variant: 'warning' }),
});
const toastOkBtn = SecondaryButton({
  label: 'TOAST SEGURO',
  size: 'sm',
  onClick: () =>
    uiManager.notify({ message: 'ÁREA SEGURA ALCANÇADA.', variant: 'success' }),
});
const toastDangerBtn = DangerButton({
  label: 'TOAST PERIGO',
  size: 'sm',
  onClick: () =>
    uiManager.notify({ message: 'PRESENÇA HOSTIL DETECTADA PRÓXIMA.', variant: 'danger' }),
});

let loadingTimer = null;
const loadingPreview = LoadingScreen({
  title: 'FLORESTA DO SUL',
  status: 'CARREGANDO TERRENO E ILUMINAÇÃO',
  progress: 0,
});

const openLoadingBtn = PrimaryButton({
  label: 'SIMULAR TELA DE CARREGAMENTO',
  size: 'sm',
  onClick: () => {
    let pct = 0;
    loadingPreview.setProgress(0);
    loadingPreview.setStatus('INICIALIZANDO FÍSICA E COLISORES');
    uiManager.mount('loading', loadingPreview);
    loadingPreview.show();

    clearInterval(loadingTimer);
    loadingTimer = setInterval(() => {
      pct += 20;
      loadingPreview.setProgress(pct);
      if (pct >= 60) {
        loadingPreview.setStatus('SINCRONIZANDO ÁUDIO E ATMOSFERA');
      }
      if (pct >= 100) {
        clearInterval(loadingTimer);
        setTimeout(() => loadingPreview.hide(), 300);
      }
    }, 280);
  },
});

const feedbackRow = document.createElement('div');
feedbackRow.className = 'ds-showcase__row';
feedbackRow.append(
  tooltip.element,
  toastInfoBtn.element,
  toastWarnBtn.element,
  toastOkBtn.element,
  toastDangerBtn.element,
  openLoadingBtn.element
);
feedbackSection.appendChild(Panel({ content: feedbackRow }).element);

// --- 7. HUD e Componentes de Jogo ---
const gameSection = createSection(
  '07. HUD E COMPONENTES DE JOGO',
  'Composição sobreposta a um fundo atmosférico, com áreas seguras e botões móveis.'
);

const hudStage = document.createElement('div');
hudStage.className = 'ds-hud-stage';

const horizon = document.createElement('div');
horizon.className = 'ds-hud-stage__horizon';
const caption = document.createElement('span');
caption.className = 'ds-hud-stage__caption';
caption.textContent = 'PRÉVIA DO CANVAS 3D · AMBIENTE DIURNO NUBLADO';
horizon.appendChild(caption);
hudStage.appendChild(horizon);

const hud = HUDContainer({ contained: true });
const healthBar = HealthBar({ label: 'VIGOR', value: 78, max: 100 });
const gameplayStatus = StatusIndicator({
  label: 'CONTROLES ATIVOS',
  state: 'safe',
  icon: 'shield',
});
const quickMenuBtn = IconButton({
  icon: 'plus',
  round: true,
  ariaLabel: 'MAIS OPÇÕES',
  onClick: () =>
    uiManager.notify({
      message: 'BOTÃO DE MENU DO HUD ACIONADO',
      variant: 'info',
    }),
});
const prompt = InteractionPrompt({
  keyLabel: 'E',
  actionLabel: 'EXAMINAR BILHETE',
  touchHint: 'TOCAR',
  onActivate: () =>
    uiManager.notify({
      message: 'INTERAÇÃO: BILHETE EXAMINADO',
      variant: 'warning',
    }),
});

const actionRow = document.createElement('div');
actionRow.className = 'ds-showcase__row';
const flashlightBtn = MobileActionButton({
  label: 'LUZ',
  icon: 'flashlight',
  variant: 'default',
  onPress: () =>
    uiManager.notify({ message: 'LANTERNA ALTERNADA', variant: 'info' }),
});
const interactMobileBtn = MobileActionButton({
  label: 'AGIR',
  icon: 'eye',
  variant: 'attention',
  onPress: () =>
    uiManager.notify({ message: 'AÇÃO CONTEXTUAL EXECUTADA', variant: 'warning' }),
});
const evadeMobileBtn = MobileActionButton({
  label: 'ESQUIVA',
  icon: 'alert',
  variant: 'danger',
  onPress: () =>
    uiManager.notify({ message: 'ESQUIVA ACIONADA', variant: 'danger' }),
});
actionRow.append(
  flashlightBtn.element,
  interactMobileBtn.element,
  evadeMobileBtn.element
);

const keyPreviewRow = document.createElement('div');
keyPreviewRow.className = 'ds-showcase__row';
keyPreviewRow.append(
  KeyboardKeyIndicator({ keyLabel: 'W' }).element,
  KeyboardKeyIndicator({ keyLabel: 'A' }).element,
  KeyboardKeyIndicator({ keyLabel: 'S' }).element,
  KeyboardKeyIndicator({ keyLabel: 'D' }).element,
  KeyboardKeyIndicator({ keyLabel: 'SHIFT' }).element
);

hud.mount('topLeft', healthBar);
hud.mount('topLeft', gameplayStatus);
hud.mount('topRight', quickMenuBtn);
hud.mount('bottomLeft', keyPreviewRow);
hud.mount('bottomCenter', prompt);
hud.mount('bottomRight', actionRow);
hudStage.appendChild(hud.element);

const hudControlsRow = document.createElement('div');
hudControlsRow.className = 'ds-showcase__row';
hudControlsRow.append(
  SecondaryButton({
    label: 'VIGOR 100%',
    size: 'sm',
    onClick: () => healthBar.setValue(100, 100),
  }).element,
  SecondaryButton({
    label: 'VIGOR 35% (BAIXO)',
    size: 'sm',
    onClick: () => healthBar.setValue(35, 100),
  }).element,
  DangerButton({
    label: 'VIGOR 15% (CRÍTICO)',
    size: 'sm',
    onClick: () => healthBar.setValue(15, 100),
  }).element
);

gameSection.append(hudStage, hudControlsRow);
