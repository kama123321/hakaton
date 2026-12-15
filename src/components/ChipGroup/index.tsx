import type { FC, PropsWithChildren } from 'react';

import styles from './styles.module.pcss';

type ChipGroupProps = PropsWithChildren<{ label: string; showLegend?: boolean }>;

export const ChipGroup: FC<ChipGroupProps> = ({ label, showLegend, children }) =>
  showLegend ?
    <fieldset>
      <legend>{label}</legend>
      <div className={styles.chips}>{children}</div>
    </fieldset>
  : <div className={styles.chips} role="group" aria-label={label}>
      {children}
    </div>;
