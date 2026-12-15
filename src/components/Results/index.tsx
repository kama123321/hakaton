import type { FC, ReactNode } from 'react';

import { Button } from 'components/Button';
import { Empty } from 'components/Empty';
import { ContentHeader } from 'components/Layout';
import { Sorting } from 'components/Sorting';
import { TourGrid } from 'components/TourGrid';
import { TEXTS } from 'constants/common';
import type { Tour } from 'types/api';

import { useSortedTours } from './useSortedTours';

type ResultsProps = {
  title: string;
  items: Tour[];
  onReset?: () => void;
  children?: ReactNode;
  emptyText?: string;
};

export const Results: FC<ResultsProps> = ({
  title,
  items,
  onReset,
  children,
  emptyText = TEXTS.noAvailability,
}) => {
  const list = useSortedTours(items);
  return (
    <>
      <ContentHeader level={onReset ? 'h2' : 'h1'} title={title} count={list.length}>
        {onReset && (
          <Button variant="text" data-reset="" onClick={onReset}>
            {TEXTS.reset}
          </Button>
        )}
        <Sorting />
      </ContentHeader>
      {children}
      {list.length ?
        <TourGrid items={list} />
      : <Empty title={emptyText} onReset={onReset} />}
    </>
  );
};
