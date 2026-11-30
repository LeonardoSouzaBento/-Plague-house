# AGENTS.md — Diretrizes de Engenharia para Desenvolvimento Assistido por IA

Este documento define as regras obrigatórias para qualquer agente ou pessoa desenvolvedora que atue neste repositório. Leia também os guias específicos em `docs/` antes de criar ou refatorar módulos.

## 1. Stack e Alvo Principal

- **Linguagem**: TypeScript estrito (`ES2022`, `react-jsx`).
- **Renderização 3D**: Three.js + React Three Fiber (`@react-three/fiber`) + Drei (`@react-three/drei`).
- **Física e Personagem**: Rapier3D (`@react-three/rapier`) + `ecctrl` (`Ecctrl`, `EcctrlCameraControls`, `ecctrl/input`).
- **Estado**: Zustand para estado global leve e refs mutáveis para dados de frame.
- **Plataforma prioritária**: Navegadores mobile (Android/iOS, touch-first), com suporte complementar a desktop.
- **Build e Deploy**: Vite + Cloudflare Pages (`dist/` estático).

## 2. Regras Inegociáveis de Código

1. **Zero alocações no loop de renderização (`useFrame`)**:
   - Nunca instancie `new THREE.Vector3()`, `new THREE.Quaternion()`, `new THREE.Matrix4()`, objetos ou arrays dentro de `useFrame`.
   - Pré-aloque objetos temporários fora do componente ou em `useRef` / `useMemo`.
2. **Nunca dispare `setState` do React a 60fps**:
   - Dados contínuos (posição, velocidade, FPS, ângulos, telemetria) devem trafegar por `useRef`, callbacks diretos em refs de DOM ou leituras imperativas (`store.getState()`), nunca via `useState` dentro de `useFrame`.
3. **Separação estrita entre Física, Renderização e UI**:
   - Lógica de input/movimento fica isolada em `src/features/*`.
   - Overlays HUD ficam fora de `<Canvas>` em `src/ui/*`, com `pointer-events: none` nos wrappers para não bloquear gestos de câmera.
4. **Higiene de GPU e Memória**:
   - Toda `BufferGeometry`, `Material`, `Texture` ou `WebGLRenderTarget` criada manualmente em `useMemo`/`useEffect` deve chamar `.dispose()` na limpeza (`return () => ...`).
   - Sempre defina `colorSpace = THREE.SRGBColorSpace` em texturas de cor/albedo e limite `anisotropy`.
5. **Delta Time seguro**:
   - Sempre limite o delta do frame (`Math.min(rawDelta, 0.05)`) antes de aplicar amortecimentos exponenciais (`1 - Math.exp(-k * dt)`), evitando saltos após troca de aba ou engasgos no mobile.
6. **TypeScript limpo**:
   - Sem `any` implícito ou `as any`. Prefira interfaces explícitas e imports organizados por módulo público (`index.ts`).
7. **Sem dependências externas instáveis em runtime**:
   - Assets locais ficam em `public/` e são resolvidos com `import.meta.env.BASE_URL`. Não dependa de CDNs de terceiros em runtime para modelos `.glb` ou texturas.
8. **Contenção obrigatória nos limites do terreno**:
   - Todo mapa/terreno jogável deve impedir que o personagem ultrapasse as bordas ou caia no vazio, combinando barreiras físicas de perímetro no Rapier (`CuboidCollider` com `friction={0}`) e um *fail-safe* de clamp/recuperação em `PlayerRig` (sem alocações no `useFrame`).

## 3. Fluxo Obrigatório Antes de Finalizar Alterações

1. Verifique se as responsabilidades respeitam a árvore descrita em `docs/ARCHITECTURE.md`.
2. Valide tipagem e build antes de concluir qualquer tarefa:
   - `npm run lint` (`tsc --noEmit`)
   - `npm run build` (`vite build`)
3. Garanta que nenhum arquivo temporário ou código morto permaneça no repositório.

## 4. Referências Complementares

- `docs/ARCHITECTURE.md` — Organização de pastas, limites de dependência e como escalar novas features.
- `docs/CODING_STANDARDS.md` — Padrões de TypeScript, R3F, Rapier, Zustand e Three.js.
- `docs/MOBILE_PERFORMANCE.md` — Orçamento de performance mobile, touch UX e compatibilidade WebGL.
- `docs/VISUAL_GUIDELINES.md` — Direção artística (The Last of Us / Alan Wake), paleta, iluminação e padrões de UI.
- `DESIGN_SYSTEM.md` — Catálogo, tokens e API do Design System HTML/CSS (`src/design-system/`).
- `docs/DESIGN_SYSTEM_SPEC.md` — Especificação original do Design System.
