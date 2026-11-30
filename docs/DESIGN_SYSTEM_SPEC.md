# Especificação Original — Design System do Jogo

Registro integral da especificação solicitada para o Design System HTML/CSS em JavaScript ES Modules.

## Contexto do Projeto

O projeto é um jogo 3D desenvolvido com JavaScript, Three.js e Rapier, com possibilidade de execução em navegadores e dispositivos Android. A interface será construída em HTML e CSS sobrepostos ao canvas do Three.js.

A identidade visual combina:
- **Alan Wake** como referência principal para menus, botões e telas informativas.
- **The Last of Us** como referência para a atmosfera geral, naturalismo e relação entre interface e mundo.

## 1. Direção Visual

- Sombria, sóbria e cinematográfica.
- Minimalista, sem excesso de decoração.
- Elegante, com hierarquia tipográfica clara.
- Discreta o suficiente para não competir com o cenário 3D.
- Funcional e confortável em dispositivos móveis.
- Textos em CAIXA ALTA para títulos, opções e rótulos curtos.
- Tipografia sem serifa limpa para controles e informações (e serifada discreta opcional para títulos especiais).
- Componentes sem bordas permanentes sempre que possível e botões sem sombra decorativa.
- Ícones simples, monocromáticos e consistentes.
- Sem estética de terror caricata (sangue, caveiras, rachaduras, respingos, ruído excessivo).

## 2. Paleta de Cores

- **Neutras**: Preto profundo `#101112`, Carvão `#202225`, Superfície `#30343A`, Cinza secundário `#414449`, Texto principal `#E5E2DA`, Texto secundário `#B8B5AD`.
- **Semânticas**: Amarelo-âmbar `#D6A447` (alerta/atenção/interação), Verde natural `#6F9B78` (sucesso/seguro/confirmado), Vermelho escuro `#792D32` (erro/perigo).

## 3. Requisitos Mobile

- Altura-base mínima dos botões: `36px`.
- Botões de ações principais maiores e áreas de toque confortáveis.
- Sem dependência de hover para revelar ações.
- Estados pressionado, selecionado, desabilitado e carregando distinguíveis.

## 4. Componentes Obrigatórios

- **Botões**: `PrimaryButton`, `SecondaryButton`, `TextButton`, `IconButton`, `DangerButton`.
- **Painéis e Telas**: `Panel`, `Modal`, `Dialog`, `ConfirmationDialog`, `Dropdown`, `Tabs`, `Tooltip`, `Toast`, `LoadingScreen`.
- **Controles**: `Slider`, `Checkbox`, `Toggle`, `Input`, `Select`, `ProgressBar`.
- **Componentes de Jogo**: `HUDContainer`, `HealthBar`, `StatusIndicator`, `InteractionPrompt`, `KeyboardKeyIndicator`, `MobileActionButton`.

## 5. Tema e Arquitetura

- Tema padrão: `dark-atmospheric`.
- Implementação em JavaScript ES Modules, HTML e CSS puro dentro de `src/design-system/` (sem React ou outro framework de UI), com página de demonstração independente (`showcase.html`).
