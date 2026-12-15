import { useAppSelector } from 'hooks/store';
import type { Tour } from 'types/api';

export const useSortedTours = (items: Tour[]) => {
  const order = useAppSelector((state) => state.catalog.order);
  if (!order) return items;
  const direction = order === 'asc' ? 1 : -1;
  return [...items].sort((a, b) => (a.price - b.price) * direction);
};
