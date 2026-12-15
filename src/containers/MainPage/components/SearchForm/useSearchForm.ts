import type { FormEvent } from 'react';

import { TEXTS } from 'containers/MainPage/constants';
import { useRegionOptions } from 'hooks/useRegionOptions';
import { useTravelData } from 'hooks/useTravelData';
import { date, persons, unique } from 'utils/format';
import type { Filters } from 'utils/selection';

export type SearchFormProps = {
  draft: Filters;
  onChange: (value: Filters) => void;
  onSearch: () => void;
};

export const useSearchForm = ({ draft, onChange, onSearch }: SearchFormProps) => {
  const { tours } = useTravelData();
  const regions = useRegionOptions();
  const days = unique(tours.flatMap((tour) => Object.keys(tour.dates))).sort();
  const dates = [
    { value: '', label: TEXTS.anyDate },
    ...days.map((day) => ({ value: day, label: date(day) })),
  ];
  const capacity = Math.max(
    12,
    ...tours.flatMap((tour) => Object.values(tour.dates)),
    draft.people,
  );
  const people = Array.from({ length: Math.min(capacity, 100) }, (_, index) => ({
    value: index + 1,
    label: persons(index + 1),
  }));
  const handleChange = (field: keyof Filters) => (value: string) =>
    onChange({ ...draft, [field]: field === 'people' ? Number(value) : value });
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch();
  };
  return { regions, dates, people, handleChange, handleSubmit };
};
