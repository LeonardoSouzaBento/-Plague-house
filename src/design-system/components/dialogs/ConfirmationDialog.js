import { DangerButton } from '../buttons/DangerButton.js';
import { PrimaryButton } from '../buttons/PrimaryButton.js';
import { SecondaryButton } from '../buttons/SecondaryButton.js';
import { Modal } from './Modal.js';

export function ConfirmationDialog({
  title = 'CONFIRMAR AÇÃO',
  message = '',
  confirmLabel = 'CONFIRMAR',
  cancelLabel = 'CANCELAR',
  danger = false,
  onConfirm,
  onCancel,
} = {}) {
  let modalInstance = null;

  const cancelBtn = SecondaryButton({
    label: cancelLabel,
    onClick: () => {
      modalInstance?.close();
      if (typeof onCancel === 'function') onCancel();
    },
  });

  const ConfirmFactory = danger ? DangerButton : PrimaryButton;
  const confirmBtn = ConfirmFactory({
    label: confirmLabel,
    onClick: () => {
      modalInstance?.close();
      if (typeof onConfirm === 'function') onConfirm();
    },
  });

  modalInstance = Modal({
    title,
    content: message,
    footer: [cancelBtn.element, confirmBtn.element],
    onClose: onCancel,
  });

  modalInstance.dialogElement.setAttribute('role', 'alertdialog');

  return {
    ...modalInstance,
    destroy() {
      cancelBtn.destroy();
      confirmBtn.destroy();
      modalInstance.destroy();
    },
  };
}
