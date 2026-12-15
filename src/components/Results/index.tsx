import type { FC } from 'react';

import { Empty } from 'components/Empty';
import { Sorting } from 'components/Sorting';
import { TourGrid } from 'components/TourGrid';
import { useAppSelector } from 'hooks/store';
import type { Tour } from 'types/api';

type ResultsProps = {
  title: string;
  items: Tour[];
  reset?: () => void;
  children?: React.ReactNode;
  emptyText?: string;
};

export const Results: FC<ResultsProps> = ({ title, items, reset, children, emptyText }) => {
  const order = useAppSelector((state) => state.catalog.order);
  const Heading = reset ? 'h2' : 'h1';
  const list =
    order ? [...items].sort((a, b) => (a.price - b.price) * (order === 'asc' ? 1 : -1)) : items;
  return (
    <>
      <div className="heading">
        <Heading>
          {title} <small>{list.length}</small>
        </Heading>
        {reset && (
          <button className="text" data-reset="" onClick={reset}>
            Сбросить
          </button>
        )}
        <Sorting />
      </div>
      {children}
      {list.length ?
        <TourGrid items={list} />
      : <Empty title={emptyText ?? 'Под эти условия нет свободных мест'} reset={reset} />}
    </>
  );
};
