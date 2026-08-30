import Button from '../buttons/Buttons';
import Modal from './Modal';

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Conferma',
  message = 'Sei sicuro?',
  confirmLabel = 'Conferma',
  cancelLabel = 'Annulla',
  variant = 'default',
  zIndex = 50,
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    size="sm"
    showCloseButton={false}
    closeOnBackdrop
    zIndex={zIndex}
    footer={
      <div className="flex justify-end gap-3">
        <Button type="button" onClick={onClose} label={cancelLabel} />
        <Button
          type="button"
          onClick={onConfirm}
          label={confirmLabel}
          className={
            variant === 'danger'
              ? 'bg-red-600 text-white hover:bg-red-700'
              : undefined
          }
        />
      </div>
    }
  >
    <p className="text-sm text-gray-600">{message}</p>
  </Modal>
);

export default ConfirmModal;
