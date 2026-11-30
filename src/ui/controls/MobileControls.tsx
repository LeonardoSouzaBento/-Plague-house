import { Joystick, VirtualButton } from 'ecctrl/input';
import { VIRTUAL_BUTTON_IDS } from '@/config/controls.config';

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
          background: 'rgba(16, 17, 18, 0.56)',
          border: '1px solid rgba(229, 226, 218, 0.24)',
        }}
        joystickKnobStyle={{
          width: '56px',
          height: '56px',
          background: 'rgba(229, 226, 218, 0.88)',
          boxShadow: 'none',
        }}
      />

      <VirtualButton
        id={VIRTUAL_BUTTON_IDS.RUN}
        label="CORRER"
        buttonWrapperStyle={{
          bottom: '112px',
          right: '28px',
          width: '68px',
          height: '68px',
          background: 'rgba(16, 17, 18, 0.62)',
          border: '1px solid rgba(229, 226, 218, 0.24)',
        }}
        buttonCapStyle={{
          width: '52px',
          height: '52px',
          background: 'rgba(48, 52, 58, 0.92)',
          color: '#E5E2DA',
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.06em',
        }}
      />

      <VirtualButton
        id={VIRTUAL_BUTTON_IDS.JUMP}
        label="PULAR"
        buttonWrapperStyle={{
          bottom: '28px',
          right: '28px',
          width: '76px',
          height: '76px',
          background: 'rgba(16, 17, 18, 0.68)',
          border: '1px solid rgba(214, 164, 71, 0.55)',
        }}
        buttonCapStyle={{
          width: '58px',
          height: '58px',
          background: 'rgba(214, 164, 71, 0.94)',
          color: '#101112',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.06em',
        }}
      />
    </>
  );
}
