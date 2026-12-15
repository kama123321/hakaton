import type { FC } from 'react';

import styles from './styles.module.pcss';

export const Spinner: FC<{ label: string }> = ({ label }) => (
  <span className={styles.spinner} role="status">
    {label}
  </span>
);
