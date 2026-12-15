import { Results } from 'components/Results';
import { useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';

export const SavedPage = () => {
  const { tours } = useTravelData();
  const saved = useAppSelector((state) => state.catalog.saved);
  return (
    <Results
      title="Избранное"
      items={tours.filter((tour) => saved.includes(tour.id))}
      emptyText="Сохраните мастер-класс или тур сердечком"
    />
  );
};
