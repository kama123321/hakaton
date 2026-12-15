import classNames from 'classnames/bind';
import type { FC, PropsWithChildren } from 'react';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type FooterActionsProps = PropsWithChildren<{ stacked?: boolean }>;

export const FooterActions: FC<FooterActionsProps> = ({ stacked, children }) => (
  <div className={cx('actions', { stacked })}>{children}</div>
);
