import { Results } from 'components/Results';
import { TEXTS } from 'constants/common';
import { sections } from 'constants/routes';
import { useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';

export const SavedPage = () => {
  const { tours } = useTravelData();
  const saved = useAppSelector((state) => state.catalog.saved);
  return (
    <Results
      title={sections.saved}
      items={tours.filter((tour) => saved.includes(tour.id))}
      emptyText={TEXTS.noFavorites}
    />
  );
};
