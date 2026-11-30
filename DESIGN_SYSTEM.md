# Design System — `dark-atmospheric`

Documentação oficial do Design System HTML/CSS em JavaScript ES Modules do projeto (`src/design-system/`).

## 1. Princípios Visuais

- **Sobriedade cinematográfica (Alan Wake)**: tipografia limpa, títulos e rótulos em `CAIXA ALTA`, ausência de bordas permanentes e de sombras decorativas em botões, separação por alinhamento, espaçamento e variação sutil de superfície.
- **Integração naturalista (The Last of Us)**: HUD discreto que preserva o protagonismo do cenário 3D, sem filtros pesados ou ornamentos caricatos (sem sangue, caveiras, rachaduras ou ruído visual).
- **Mobile-first obrigatório**: altura mínima de `36px` para qualquer controle interativo (`44px` e `52px` recomendados para uso confortável com o polegar), sem dependência de hover e com estados claros para toque.

---

## 2. Paleta e Significado das Cores

Tokens definidos em `src/design-system/tokens/colors.js`:

| Token | Hex / Valor | Uso Semântico |
| --- | --- | --- |
| `--ds-color-deep-black` | `#101112` | Fundo profundo, scrim de modal e tela de carregamento |
| `--ds-color-charcoal` | `#202225` | Base principal de painéis, menus e modais |
| `--ds-color-surface` | `#30343A` | Superfície elevada de cards, inputs e botões secundários |
| `--ds-color-secondary-gray` | `#414449` | Realce sutil de hover/pressionado e barras de fundo |
| `--ds-color-text-primary` | `#E5E2DA` | Textos principais, títulos e rótulos ativos |
| `--ds-color-text-secondary` | `#B8B5AD` | Subtítulos, descrições e textos auxiliares |
| `--ds-color-amber` | `#D6A447` | **Atenção / Interação disponível / Foco / Seleção** |
| `--ds-color-green` | `#6F9B78` | **Sucesso / Estado seguro / Confirmação** |
| `--ds-color-danger` | `#792D32` | **Perigo / Erro / Ação destrutiva** |

> **Regra de consistência**: `#D6A447`, `#6F9B78` e `#792D32` são estritamente semânticos. Nunca os utilize como decoração arbitrária e sempre acompanhe estados com texto, ícone ou marcador lateral.

---

## 3. Tipografia

Tokens definidos em `src/design-system/tokens/typography.js`:

- **Sans-serif principal** (`--ds-font-sans`): controles, menus, HUD e textos informativos.
- **Serifada atmosférica opcional** (`--ds-font-serif`): títulos especiais de capítulos ou arquivos de investigação.
- **Monoespaçada** (`--ds-font-mono`): atalhos de teclado, telemetria e valores numéricos (`tabular-nums`).

Escala: `xs (12px)`, `sm (14px)`, `md (16px)`, `lg (18px)`, `xl (22px)`, `xxl (28px)`, `display (36px)`.

---

## 4. Dimensões e Espaçamentos

Tokens em `src/design-system/tokens/dimensions.js` e `spacing.js`:

- **Alturas de controle**:
  - `sm`: `36px` *(mínimo absoluto do sistema)*
  - `md`: `44px` *(padrão recomendado para mobile)*
  - `lg`: `52px` *(ações principais)*
- **Espaçamentos**: `xxs (4px)`, `xs (8px)`, `sm (12px)`, `md (16px)`, `lg (24px)`, `xl (32px)`, `xxl (48px)`.
- **Camadas (`z-index`)**: `canvas (0)` → `hud (10)` → `controls (20)` → `panel (30)` → `dropdown (40)` → `modal (50)` → `toast (60)` → `tooltip (70)` → `loading (80)`.

---

## 5. Catálogo de Componentes

Todos os componentes são módulos ES puros que retornam uma instância `{ element, ...api, destroy }`:

### Botões (`components/buttons/`)
- `PrimaryButton`: ação principal (destaque claro com marcador âmbar sutil em foco/seleção).
- `SecondaryButton`: ação complementar em superfície carvão/cinza discreta.
- `TextButton`: ação discreta sem fundo permanente.
- `IconButton`: botão compacto quadrado/redondo (`>= 36px`) com `aria-label` obrigatório.
- `DangerButton`: ações destrutivas ou críticas (`#792D32`).

### Painéis e Telas (`components/panels/`, `components/dialogs/`)
- `Panel`: contêiner estruturado com título, subtítulo, conteúdo e rodapé de ações.
- `Tabs`: navegação por abas com indicador lateral/inferior âmbar.
- `Dropdown`: menu suspenso acessível por toque e teclado (`Escape`).
- `Modal`, `Dialog`, `ConfirmationDialog`: sobreposição com scrim translúcido e suspensão automática dos controles de gameplay via `UILayerManager`.

### Controles de Formulário (`components/controls/`)
- `Slider`, `Checkbox`, `Toggle`, `Input`, `Select`, `ProgressBar`.

### Feedback (`components/feedback/`)
- `Tooltip` (suporta toque/foco além de hover), `Toast` / `ToastManager`, `LoadingScreen`.

### Componentes de Jogo (`components/game/`)
- `HUDContainer`, `HealthBar`, `StatusIndicator`, `InteractionPrompt`, `KeyboardKeyIndicator`, `MobileActionButton`.

---

## 6. Estados Disponíveis

Os botões e controles suportam de forma consistente:
- `default`
- `hover` (em dispositivos com ponteiro fino)
- `pressed` (`:active`, recuo sutil de escala/opacidade)
- `focus` (`:focus-visible` em âmbar `#D6A447`)
- `selected` (`aria-pressed` / classe `.is-selected` com marcador âmbar)
- `disabled` (`disabled` + opacidade `0.42`)
- `loading` (`aria-busy="true"`, spinner minimalista monocromático e bloqueio de clique)

---

## 7. Exemplos de Utilização

```js
import {
  applyTheme,
  UILayerManager,
  PrimaryButton,
  ConfirmationDialog,
  InteractionPrompt,
} from './src/design-system/index.js';

// 1. Aplicar tokens do tema padrão
applyTheme();

// 2. Gerenciar camadas sobre o canvas do Three.js
const ui = new UILayerManager(document.getElementById('ui-root'), {
  onGameplayBlockChange: (blocked) => {
    controls.enabled = !blocked;
  },
});

const btn = PrimaryButton({
  label: 'INVESTIGAR',
  size: 'md',
  onClick: () => {
    const dialog = ConfirmationDialog({
      title: 'ABANDONAR ÁREA',
      message: 'Deseja retornar ao acampamento?',
      confirmLabel: 'CONFIRMAR',
      onConfirm: () => ui.closeModal(dialog),
      onCancel: () => ui.closeModal(dialog),
    });
    ui.openModal(dialog);
  },
});

const prompt = InteractionPrompt({
  keyLabel: 'E',
  actionLabel: 'EXAMINAR BILHETE',
  touchHint: 'TOCAR',
});

ui.mount('hud', prompt.element);
ui.mount('panel', btn.element);
```

---

## 8. Como Visualizar o Showcase

O Showcase independente pode ser aberto sem iniciar partida ou carregar Three.js/Rapier:

- Em desenvolvimento (`npm run dev`): acesse `/showcase.html`
- Em produção (`npm run build`): `dist/showcase.html` é gerado automaticamente.

---

## 9. Orientações para Novos Componentes e Consistência

1. **Consuma apenas variáveis CSS `--ds-*`** definidas pelo tema `dark-atmospheric`. Nunca escreva cores ou tamanhos arbitrários nos componentes.
2. **Garanta altura mínima de `36px`** e área de toque confortável para Android.
3. **Sem framework de UI**: mantenha `src/design-system/` em JavaScript ES Modules + CSS puro, expondo sempre `.element` e `.destroy()` para evitar vazamentos de memória.
4. **Não misture lógica de gameplay**: o componente recebe callbacks e props, nunca acessa física ou câmera diretamente.
5. **Preserve a camada de input do jogo**: painéis passivos usam `pointer-events: none`; apenas elementos interativos usam `pointer-events: auto`.
