import { Joystick, VirtualButton } from 'ecctrl/input';

/**
 * Controles virtuais mobile fornecidos por ecctrl/input:
 * - Joystick analógico à esquerda para movimentação 360°
 * - Botões touch à direita para Correr e Pular
 */
export function MobileControls() {
  return (
    <>
      <Joystick
        joystickMaxRadius={54}
        joystickWrapperStyle={{
          bottom: '20px',
          left: '20px',
          width: '160px',
          height: '160px',
        }}
        joystickBaseStyle={{
          width: '112px',
          height: '112px',
          background: 'rgba(15, 23, 42, 0.28)',
          border: '2px solid rgba(248, 250, 252, 0.65)',
        }}
        joystickKnobStyle={{
          width: '56px',
          height: '56px',
          background: 'rgba(248, 250, 252, 0.9)',
          boxShadow: '0 4px 12px rgba(15, 23, 42, 0.3)',
        }}
      />

      <VirtualButton
        id="run"
        label="CORRER"
        buttonWrapperStyle={{
          bottom: '112px',
          right: '28px',
          width: '68px',
          height: '68px',
          background: 'rgba(15, 23, 42, 0.28)',
          border: '2px solid rgba(248, 250, 252, 0.55)',
        }}
        buttonCapStyle={{
          width: '52px',
          height: '52px',
          background: 'rgba(248, 250, 252, 0.88)',
          color: '#0f172a',
          fontSize: '10px',
          letterSpacing: '0.03em',
        }}
      />

      <VirtualButton
        id="jump"
        label="PULAR"
        buttonWrapperStyle={{
          bottom: '28px',
          right: '28px',
          width: '76px',
          height: '76px',
          background: 'rgba(230, 126, 34, 0.35)',
          border: '2px solid rgba(255, 255, 255, 0.72)',
        }}
        buttonCapStyle={{
          width: '58px',
          height: '58px',
          background: 'rgba(230, 126, 34, 0.95)',
          color: '#ffffff',
          fontSize: '11px',
          letterSpacing: '0.04em',
        }}
      />
    </>
  );
}
