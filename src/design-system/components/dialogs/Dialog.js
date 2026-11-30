import { SecondaryButton } from '../buttons/SecondaryButton.js';
import { Modal } from './Modal.js';

export function Dialog({
  title = 'AVISO',
  message = '',
  content = null,
  actions = null,
  closeLabel = 'FECHAR',
  onClose,
  ...modalOptions
} = {}) {
  let modalInstance = null;
  let defaultCloseBtn = null;

  const resolvedActions =
    actions && actions.length > 0
      ? actions
      : [
          (defaultCloseBtn = SecondaryButton({
            label: closeLabel,
            onClick: () => modalInstance?.close(),
          })),
        ];

  modalInstance = Modal({
    title,
    content: content ?? message,
    footer: resolvedActions,
    onClose,
    ...modalOptions,
  });

  return {
    ...modalInstance,
    destroy() {
      defaultCloseBtn?.destroy();
      modalInstance.destroy();
    },
  };
}
