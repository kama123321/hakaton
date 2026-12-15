import styles from './styles.module.pcss';

export const Footer = () => (
  <footer className={styles.footer}>
    <span>Этно путь</span>
    <a href="/credits.txt" target="_blank" rel="noopener">
      Авторы фотографий
    </a>
  </footer>
);
