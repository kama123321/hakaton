import { TEXTS } from 'constants/common';

import styles from './styles.module.pcss';

export const Footer = () => (
  <footer className={styles.footer}>
    <span>{TEXTS.brand}</span>
    <a href="/credits.txt" target="_blank" rel="noopener">
      {TEXTS.credits}
    </a>
  </footer>
);
