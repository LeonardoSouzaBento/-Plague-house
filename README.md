# Third-Person 3D Mobile Starter (Ecctrl + Rapier + React Three Fiber)

Fundação técnica escalável para jogo 3D em terceira pessoa focado em **dispositivos móveis (touch)** utilizando **TypeScript**, **React Three Fiber**, **@react-three/rapier**, **Three.js** e **Ecctrl (`pmndrs/ecctrl`)**.

## Documentação para Desenvolvimento e IA

- [`AGENTS.md`](./AGENTS.md) — Diretrizes obrigatórias de engenharia e qualidade de código.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Arquitetura em camadas e guia para expandir features, entidades e sistemas.
- [`docs/CODING_STANDARDS.md`](./docs/CODING_STANDARDS.md) — Padrões de TypeScript, R3F (`useFrame`), Rapier e GPU.
- [`docs/MOBILE_PERFORMANCE.md`](./docs/MOBILE_PERFORMANCE.md) — Orçamento gráfico e ergonomia touch mobile.
- [`docs/VISUAL_GUIDELINES.md`](./docs/VISUAL_GUIDELINES.md) — Diretrizes visuais, direção artística, paleta e UI.
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Design System completo (`dark-atmospheric`) e Showcase (`/showcase.html`).

## Estrutura Escalável

```text
src/
├── main.tsx
├── app/            # Composição raiz (Canvas, Physics, ErrorBoundary, HUD)
├── config/         # Constantes centralizadas (física, câmera, mundo, controles)
├── core/           # Infraestrutura técnica (ErrorBoundary, StudioEnvironment, WebGL)
├── stores/         # Estado global leve (Zustand)
├── features/       # Domínios verticais independentes (player, world, camera)
├── entities/       # Entidades reutilizáveis do mundo 3D
├── systems/        # Sistemas transversais (áudio, persistência, eventos)
├── assets/         # Catálogos e utilitários de assets
└── ui/             # Camada de interface 2D (HUD e controles touch)
```

## Instalação e Execução Local

```bash
npm install
npm run dev
```

Validação e build de produção:

```bash
npm run lint
npm run build
```

## Deploy no Cloudflare Pages

O projeto inclui `.node-version` (`22`), `public/_headers` e `public/_redirects`.

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Deploy CLI**: `npx wrangler pages deploy dist --project-name=third-person-3d-starter`
