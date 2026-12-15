import { type FC, type ReactNode, useLayoutEffect, useRef, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';

import { Button } from './Button';

import styles from './Modal.module.pcss';

type ModalProps = {
  title: string;
  onClose: () => void;
  busy: boolean;
  children: ReactNode;
};

export const Modal: FC<ModalProps> = ({ title, onClose, busy, children }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector('input')?.focus();
    return () => dialog.close();
  }, []);
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (!busy) onClose();
  };
  return createPortal(
    <dialog
      className={'outlined ' + styles.dialog}
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={handleCancel}
    >
      <Button
        variant="plain"
        startIcon="close"
        className={styles.close}
        aria-label="Закрыть"
        onClick={onClose}
        disabled={busy}
      />
      <h2 id="modal-title">{title}</h2>
      {children}
    </dialog>,
    document.body,
  );
};
