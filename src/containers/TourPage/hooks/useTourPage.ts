import { useParams } from 'react-router-dom';

import { isSection } from 'constants/routes';
import { useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';

export const useTourPage = () => {
  const { id, context } = useParams();
  const { tours } = useTravelData();
  const filters = useAppSelector((state) => state.catalog.filters);
  const tour = tours.find((item) => item.id === id);
  if (!tour) return null;
  const origin =
    context && isSection(context) ? context
    : tour.kind === 'craft' ? 'crafts'
    : 'tours';
  const search = origin === 'home' ? filters : null;
  const preferred = context?.startsWith('20') ? context : search?.day;
  return { tour, origin, preferred, count: search?.people ?? 1 } as const;
};
