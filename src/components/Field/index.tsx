import classNames from 'classnames/bind';
import type { FC, PropsWithChildren } from 'react';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);
export type FieldProps = { label: string; variant?: 'default' | 'compact' };

export const Field: FC<PropsWithChildren<FieldProps>> = ({
  label,
  variant = 'default',
  children,
}) => (
  <label className={cx('field', variant)}>
    {label}
    {children}
  </label>
);
