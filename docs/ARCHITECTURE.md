# Arquitetura do Projeto

O código-fonte em `src/` segue uma arquitetura modular inspirada em **Feature-Sliced Design** adaptada para jogos 3D em React Three Fiber. O objetivo é permitir que o jogo cresça para dezenas de sistemas (inventário, combate, missões, áudio, NPCs, múltiplas fases) sem transformar o componente raiz ou o loop de frames em um monólito.

## 1. Estrutura de Pastas

```text
src/
├── main.tsx                 # Ponto de entrada DOM (monta App)
├── app/                     # Composição raiz (Canvas, Physics, ErrorBoundary, HUD)
├── config/                  # Parâmetros e constantes centralizadas (nunca magic numbers)
├── core/                    # Infraestrutura técnica agnóstica de gameplay
│   ├── components/          # ErrorBoundary, StudioEnvironment, wrappers técnicos
│   ├── hooks/               # Hooks utilitários (perfil de dispositivo, ciclo de vida)
│   └── utils/               # Detecção WebGL, helpers matemáticos e descarte GPU
├── stores/                  # Stores globais leves (Zustand) e canais de telemetria
├── features/                # Domínios verticais independentes (player, world, camera, etc.)
│   └── <feature>/
│       ├── components/      # Componentes R3F da feature
│       ├── config/          # Ajustes específicos da feature
│       ├── hooks/           # Hooks da feature
│       └── index.ts         # API pública (barrel export)
├── entities/                # Entidades reutilizáveis do mundo (props interativos, NPCs, itens)
├── systems/                 # Sistemas transversais (áudio, save/load, spawn, eventos)
├── assets/                  # Helpers/catálogos de assets processados pelo bundler
└── ui/                      # Interface 2D fora do Canvas (HUD, controles touch, menus)
    ├── controls/
    └── hud/
```

## 2. Regras de Dependência Entre Camadas

As importações devem respeitar a hierarquia unidirecional (camadas superiores importam das inferiores, nunca o inverso):

1. `app/` -> pode importar `config/`, `core/`, `stores/`, `features/`, `systems/`, `ui/`.
2. `ui/` -> pode importar `config/`, `stores/`, `core/` (nunca importa malhas Three.js ou física diretamente).
3. `features/` -> podem importar `config/`, `core/`, `stores/`, `entities/`, `systems/`.
   - **Evite acoplamento cruzado entre features** (ex.: `world` não deve importar `player`). Quando duas features precisarem se comunicar, use `stores/`, callbacks passados pelo nível superior (`app/`) ou `systems/`.
4. `entities/` e `systems/` -> podem importar `config/`, `core/`, `stores/`.
5. `core/` e `config/` -> não importam `features/`, `ui/`, `entities/` ou `systems/`.

## 3. Como Adicionar uma Nova Funcionalidade

Ao criar um novo sistema ou mecânica (ex.: `inventory`, `combat`, `audio`, `dialogue`):

1. **Decida a camada**:
   - É uma mecânica vertical com cena/estado/componentes próprios? Crie em `src/features/<nome>/`.
   - É um serviço global sem malha própria (ex.: áudio procedural, persistência, barramento de eventos)? Crie em `src/systems/<nome>/`.
   - É um objeto instanciável em várias fases (ex.: baú, porta, coletável, inimigo)? Crie em `src/entities/<nome>/`.
   - É apenas interface 2D? Crie em `src/ui/<nome>/`.
2. **Exporte pela raiz do módulo (`index.ts`)**:
   - Módulos externos devem importar de `@/features/player`, não de caminhos internos profundos.
3. **Centralize parâmetros numéricos**:
   - Coloque constantes de balanceamento em `config/` ou `<feature>/config/` para facilitar ajustes futuros.
