import { type FC, type PropsWithChildren, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import { useGetStateQuery } from 'store/API';

export const PageContent: FC<PropsWithChildren> = ({ children }) => {
  const { pathname } = useLocation();
  const { data, isError, isFetching, refetch } = useGetStateQuery(pathname, {
    refetchOnMountOrArgChange: true,
  });
  const main = useRef<HTMLElement>(null);
  const loading = !data && !isError;
  useLayoutEffect(() => {
    if (loading) return;
    const heading = main.current?.querySelector('h1')?.innerText.replaceAll('\n', ' ');
    document.title = (heading || 'Каталог') + ' — Этно путь';
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [loading, isError, data]);
  return (
    <main className="wrap" tabIndex={-1} ref={main} aria-busy={isFetching}>
      {isError ?
        <div className="empty">
          <p>Не удалось загрузить поездки.</p>
          <button className="primary" data-retry="" onClick={() => refetch()}>
            Повторить
          </button>
        </div>
      : loading ?
        'Загружаем маршруты…'
      : children}
    </main>
  );
};
