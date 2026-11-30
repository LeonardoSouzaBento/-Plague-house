# Padrões de Codificação (TypeScript, Three.js, R3F e Rapier)

## 1. TypeScript

- **Tipagem explícita**: Defina `interface` para todas as props de componentes, contratos de stores e objetos de configuração.
- **Imutabilidade em configurações**: Use `as const` ou `Object.freeze` em tabelas de constantes.
- **Imports limpos**: Utilize o alias `@/` mapeado para `src/` (ex.: `import { GAME_CONFIG } from '@/config/game.config'`).
- **Sem efeitos colaterais ocultos**: Módulos em `config/` e `utils/` não devem manipular DOM global na importação, exceto sondas puras com limpeza imediata (como detecção de WebGL).

## 2. React Three Fiber & Three.js

### Loop de Frame (`useFrame`)
- **Proibido alocar memória** dentro de `useFrame`:
  - Ruim: `const dir = new THREE.Vector3()` dentro do callback.
  - Bom: `const _tempVec = new THREE.Vector3()` no escopo do módulo ou em `useRef`.
- **Clamping de delta**: Sempre use `const dt = Math.min(rawDelta, GAME_CONFIG.physics.maxDelta)`.
- **Suavização independente de FPS**: Prefira `1 - Math.exp(-speed * dt)` ou `THREE.MathUtils.damp(cur, target, lambda, dt)` em vez de `lerp(cur, target, 0.1)`.

### Ciclo de Vida de Recursos GPU
- Toda textura (`CanvasTexture`, `DataTexture`), geometria ou material criado manualmente precisa de `useEffect` de cleanup chamando `.dispose()`.
- Ao clonar cenas GLTF com `scene.clone(true)`, lembre-se de que geometrias e materiais podem ser compartilhados; só descarte clones exclusivos ou utilize `useGLTF` que gerencia cache global.

### Sombras e Materiais
- Ative `castShadow` apenas em objetos que realmente precisam projetar sombra (personagem, obstáculos principais). Chão e decorações pequenas devem usar apenas `receiveShadow`.
- Em superfícies coplanares (grades, marcações no chão), aplique pequeno deslocamento em Y (`>= 0.002`) ou `polygonOffset` para impedir Z-fighting.

## 3. Física (Rapier3D & Ecctrl)

- **Separação visual vs. colisor**: A malha 3D visual é filha do `RigidBody`/`Ecctrl` e nunca deve possuir colisão gerada a partir de malhas complexas se um colisor primitivo (`capsule`, `cuboid`, `ball`) resolver com precisão.
- **Posição inicial segura**: Garanta que o personagem nasça ligeiramente acima ou exatamente apoiado na superfície (`y >= floatHeight + capsuleHalfHeight + capsuleRadius`), evitando interpenetração inicial com o chão.
- **Leitura imperativa no loop**: Leia estados de controle (`useJoystickStore.getState()`, `useButtonStore.getState()`, `useEcctrlAnimationStore.getState()`) dentro de `useFrame` sem inscrever o componente pai para re-renderizar a cada toque.
- **Limites do terreno e prevenção de queda**:
  - Todo terreno jogável deve possuir barreiras físicas invisíveis de perímetro no Rapier (`CuboidCollider` estáticos com `friction={0}` e `restitution={0}`) alinhadas a `GAME_CONFIG.world.groundSize - boundaryInset`, com altura e espessura suficientes para evitar saltos por cima ou *tunneling* nos cantos.
  - Em complemento às paredes físicas, `PlayerRig` mantém um *fail-safe* sem alocações (`_safeTranslation` / `_safeLinvel` pré-alocados) dentro de `useFrame` que restringe `(x, z)` aos limites válidos e restaura o personagem ao ponto inicial caso `y < GAME_CONFIG.world.minSafeY`.
  - Novos mapas, fases ou arenas devem definir seus próprios limites físicos antes de serem integrados à cena principal.

## 4. UI / HUD e Controle de Estado

- **React apenas para mudanças discretas**: Menus, abertura de inventário, troca de qualidade gráfica ou estado de pausa podem usar Zustand reativo.
- **Telemetria contínua sem re-render**: Para FPS, velocidade instantânea ou barra de stamina em tempo real, atualize refs de DOM diretamente ou use assinaturas pontuais de loja fora da árvore R3F.
- **Camada de UI transparente ao toque**: Wrappers de HUD devem ter `pointerEvents: 'none'`; apenas botões e joysticks individuais habilitam interação (`pointerEvents: 'auto'`).
