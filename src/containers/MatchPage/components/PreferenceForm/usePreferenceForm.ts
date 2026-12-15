import type { FormEvent } from 'react';

import { useRegionOptions } from 'hooks/useRegionOptions';
import { useTravelData } from 'hooks/useTravelData';
import { unique } from 'utils/format';
import type { Preferences } from 'utils/selection';

export const usePreferenceForm = (onSubmit: (value: Preferences) => void) => {
  const { tours } = useTravelData();
  const regions = useRegionOptions();
  const choices = unique(tours.flatMap((tour) => tour.interests));
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    onSubmit({
      interests: values.getAll('interest').map(String),
      budget: Number(values.get('budget')),
      hours: Number(values.get('hours')),
      region: String(values.get('region')),
    });
  };
  return { choices, regions, handleSubmit };
};
