# Third-Person 3D Mobile Starter (Ecctrl + Rapier + React Three Fiber)

Fundação técnica de jogo 3D em terceira pessoa focada em **dispositivos móveis (touch)** utilizando **React Three Fiber**, **@react-three/rapier**, **Three.js** e **Ecctrl (`pmndrs/ecctrl`)**.

## Recursos Integrados

- **Movimentação Mobile Pronta (`ecctrl/input`)**:
  - Joystick virtual analógico no canto inferior esquerdo para movimentação 360° relativa à câmera.
  - Botões touch dedicados no canto inferior direito (**CORRER** e **PULAR**).
  - Câmera orbital em terceira pessoa (`EcctrlCameraControls`) com arraste por toque (1 dedo) e zoom por pinça (2 dedos), impedindo travessia do chão.
  - Suporte complementar a teclado (`WASD`, `Shift`, `Espaço`) e mouse para testes no desktop.
- **Física e Colisão (`@react-three/rapier` + `Ecctrl`)**:
  - Colisor em cápsula com detecção de solo, controle de velocidade, salto único e estabilidade física automática.
- **Personagem 3D (`public/models/player.glb`)**:
  - Modelo humanoide articulado local com animações `Idle`, `Walk`, `Run` e `Jump` (licença **CC0 1.0**).

## Instalação e Execução

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
```
