import { type FC, type ReactNode, useLayoutEffect, useRef, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';

import { IconButton } from 'components/IconButton';
import { Typography } from 'components/Typography';
import { TEXTS } from 'constants/common';

import styles from './styles.module.pcss';

type ModalProps = {
  title: string;
  onClose: () => void;
  busy: boolean;
  children: ReactNode;
  footer?: ReactNode;
};

export const Modal: FC<ModalProps> = ({ title, onClose, busy, children, footer }) => {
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
      className={styles.dialog}
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={handleCancel}
    >
      <IconButton
        icon="close"
        className={styles.close}
        label={TEXTS.close}
        onClick={onClose}
        disabled={busy}
      />
      <Typography variant="h2" id="modal-title">
        {title}
      </Typography>
      {children}
      {footer}
    </dialog>,
    document.body,
  );
};
