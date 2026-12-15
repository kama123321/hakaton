import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from 'hooks/store';
import { dismiss } from 'store/slices/notification';

import styles from './styles.module.pcss';

export const Toast = () => {
  const dispatch = useAppDispatch();
  const notification = useAppSelector((state) => state.notification);
  useEffect(() => {
    if (!notification.message) return;
    const timer = setTimeout(() => dispatch(dismiss()), 3000);
    return () => clearTimeout(timer);
  }, [notification, dispatch]);
  return (
    <div role="status" className={styles.toast}>
      {notification.message}
    </div>
  );
};
