import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { getState } from '../api';
import { TravelContext, useCatalog } from '../context';
import { sections, type Section } from '../routes';
import type { State } from '../types';
import { Button } from './Button';
import { Icon } from './Icon';
import styles from './Layout.module.pcss';

function Header() {
  const page = useLocation().pathname.split('/')[1] || 'home';
  return (
    <header className={styles.header}>
      <div className={'wrap ' + styles.inner}>
        <a className={styles.brand} href="#home">
          <img src="/mark.svg" width="70" height="70" alt="" />
          Этно путь
        </a>
        <nav aria-label="Меню" className={styles.menu}>
          {Object.entries(sections).map(([key, title]) => {
            const icon =
              key === 'saved' ? 'heart'
              : key === 'trips' ? 'ticket'
              : null;
            return (
              <a
                key={key}
                href={'#' + key}
                className={icon ? styles.action : undefined}
                aria-label={title}
                title={title}
                aria-current={page === key ? 'page' : undefined}
              >
                {icon ?
                  <Icon name={icon} />
                : title}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export function Back({ to }: { to?: Section }) {
  return (
    <a className="back" href={'#' + (to ?? 'home')}>
      <Icon name="left" />
      {to ? sections[to] : 'В каталог'}
    </a>
  );
}

export function NotFound() {
  return (
    <div className="empty">
      <h1>Страница не найдена</h1>
      <Back />
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { notice } = useCatalog();
  const main = useRef<HTMLElement>(null);
  const [data, setData] = useState<State | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);
  const refresh = () => setRevision((n) => n + 1);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    getState(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [revision]);

  useLayoutEffect(() => {
    if (!data && !error) return;
    const heading = main.current?.querySelector('h1')?.innerText.replaceAll('\n', ' ');
    document.title = (heading || sections.crafts) + ' — Этно путь';
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [data, error]);

  return (
    <>
      <Header />
      <main className="wrap" tabIndex={-1} ref={main} aria-busy={loading}>
        {error ?
          <div className="empty">
            <p>Не удалось загрузить поездки.</p>
            <Button data-retry="" onClick={refresh}>
              Повторить
            </Button>
          </div>
        : data ?
          <TravelContext.Provider value={{ ...data, refresh }}>{children}</TravelContext.Provider>
        : <span className={styles.spinner} role="status">
            Загружаем маршруты…
          </span>
        }
      </main>
      <footer className={styles.footer}>
        <span>Этно путь</span>
        <a href="/credits.txt" target="_blank" rel="noopener">
          Авторы фотографий
        </a>
      </footer>
      <div role="status" className={styles.toast}>
        {notice?.message}
      </div>
    </>
  );
}
