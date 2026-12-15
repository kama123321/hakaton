import type { ReactNode } from 'react';
import { useCatalog } from '../context';
import type { Tour } from '../types';
import { Button } from './Button';
import { Icon } from './Icon';
import { TourGrid } from './TourCard';
import styles from './Results.module.pcss';

type Props = {
  title: string;
  items: Tour[];
  children?: ReactNode;
  onReset?: () => void;
  emptyText?: string;
};

export function Results({
  title,
  items,
  children,
  onReset,
  emptyText = 'Под эти условия нет свободных мест',
}: Props) {
  const { order, setOrder } = useCatalog();
  const list =
    order ?
      [...items].sort((a, b) => (order === 'asc' ? a.price - b.price : b.price - a.price))
    : items;
  const Heading = onReset ? 'h2' : 'h1';
  return (
    <>
      <div className="heading">
        <Heading>
          {title} <small>{list.length}</small>
        </Heading>
        {onReset && (
          <Button variant="text" data-reset="" onClick={onReset}>
            Сбросить
          </Button>
        )}
        <label className={styles.sort}>
          <Icon name="sort" />
          <select
            id="sort"
            aria-label="Сортировка"
            value={order}
            onChange={(event) => setOrder(event.target.value)}
          >
            <option value="">По умолчанию</option>
            <option value="asc">Сначала дешевле</option>
            <option value="desc">Сначала дороже</option>
          </select>
        </label>
      </div>
      {children}
      {list.length ?
        <TourGrid items={list} />
      : <div className="empty">
          <h3>{emptyText}</h3>
          {onReset ?
            <Button data-reset="" onClick={onReset}>
              Сбросить поиск
            </Button>
          : <Button href="#home">Открыть каталог</Button>}
        </div>
      }
    </>
  );
}
