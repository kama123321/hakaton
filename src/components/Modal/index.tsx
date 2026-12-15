import classNames from 'classnames/bind';
import { type FC, useLayoutEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { Icon } from 'components/Icon';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type ModalProps = {
  title: string;
  close: () => void;
  busy: boolean;
  children: ReactNode;
};

export const Modal: FC<ModalProps> = ({ title, close, busy, children }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector('input')?.focus();
    return () => dialog.close();
  }, []);
  return createPortal(
    <dialog
      className={cx('dialog')}
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) close();
      }}
    >
      <button
        type="button"
        className={cx('close')}
        aria-label="Закрыть"
        onClick={close}
        disabled={busy}
      >
        <Icon name="close" />
      </button>
      <h2 id="modal-title">{title}</h2>
      {children}
    </dialog>,
    document.body,
  );
};
