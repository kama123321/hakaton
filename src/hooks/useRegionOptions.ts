import { TEXTS } from 'constants/common';
import { useTravelData } from 'hooks/useTravelData';
import { unique } from 'utils/format';

export const useRegionOptions = () => {
  const { tours } = useTravelData();
  const regions = unique(tours.map((tour) => tour.region));
  return [
    { value: '', label: TEXTS.allRegions },
    ...regions.map((region) => ({ value: region, label: region })),
  ];
};
