import { type FC, type PropsWithChildren, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import { Button } from 'components/Button';
import { EmptyState } from 'components/EmptyState';
import { Spinner } from 'components/Spinner';
import { sections } from 'constants/routes';
import { TEXTS } from 'constants/common';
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
    document.title = (heading || sections.crafts) + ' — ' + TEXTS.brand;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [loading, isError, data]);
  return (
    <main className="wrap" tabIndex={-1} ref={main} aria-busy={isFetching}>
      {isError ?
        <EmptyState description={TEXTS.loadError}>
          <Button data-retry="" onClick={() => refetch()}>
            {TEXTS.retry}
          </Button>
        </EmptyState>
      : loading ?
        <Spinner label={TEXTS.loading} />
      : children}
    </main>
  );
};
