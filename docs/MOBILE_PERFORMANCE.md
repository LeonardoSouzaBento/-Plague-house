# Guia de Performance e UX Mobile (3D Web)

Este projeto prioriza execução fluida em smartphones Android e iOS modernos mantendo compatibilidade com desktop.

## 1. Orçamento Gráfico (Mobile-First)

- **DPR (Pixel Ratio)**: Limite `dpr` em `[1, 2]` (ou `1` em WebGL por software). Telas mobile com `devicePixelRatio >= 3` consomem 2,25x mais fragmentos sem ganho visual proporcional.
- **Draw Calls**: Mantenha objetos repetidos (árvores, pedras, postes, moedas) agrupados em `THREE.InstancedMesh` sempre que houver mais de 15–20 instâncias semelhantes.
- **Sombras**:
  - Use apenas 1 `DirectionalLight` com `castShadow` no mundo.
  - Mantenha o frustum ortográfico da sombra justo ao redor do jogador (ex.: `±18m`) para preservar nitidez com mapa `1024x1024` ou `2048x2048`.
- **Texturas**:
  - Prefira texturas `512x512` ou `1024x1024` no mobile.
  - Ative `anisotropy` limitado (`Math.min(maxAnisotropy, 8)`) em pisos para nitidez em ângulos rasos.
- **Sem `backdrop-filter` sobre WebGL**:
  - Nunca aplique `backdrop-filter: blur(...)` em overlays sobre o `<Canvas>`, pois causa quedas severas de FPS em GPUs mobile e software renderers. Use fundos `rgba(...)` sólidos translúcidos.

## 2. Ergonomia Touch e Viewport

- **`touch-action: none` e `overscroll-behavior: none`**: Obrigatórios em `html`, `body`, `#root` e nos componentes de toque para impedir scroll acidental, pull-to-refresh e pinch-zoom nativo do navegador.
- **Alvos de toque**: Botões virtuais devem ter no mínimo `48x48px` (ideal `64–76px` para ação principal como Pular) e espaçamento seguro das bordas (`safe-area-inset-*`).
- **Multitouch isolado**: Os controles (`Joystick` e `VirtualButton`) devem chamar `e.stopPropagation()` e capturar o `pointerId` para que o jogador possa mover com o polegar esquerdo e girar a câmera com o polegar direito simultaneamente.

## 3. Modelos 3D e Carregamento

- Mantenha personagens principais abaixo de ~10k–15k triângulos e props de cenário leves.
- Sempre faça `useGLTF.preload(...)` dos assets essenciais e envolva a cena em `<Suspense>` + `ErrorBoundary` para degradação graciosa em conexões lentas.
- Configure cabeçalhos de cache imutáveis para `/assets/*` e MIME `model/gltf-binary` para `.glb` (já configurados em `public/_headers` para Cloudflare Pages).
