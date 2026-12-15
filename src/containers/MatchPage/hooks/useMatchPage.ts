import { useRef } from 'react';

import { useAppDispatch, useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';
import { setPreferences } from 'store/slices/catalog';
import { monthly, recommend, type Preferences } from 'utils/selection';

export const useMatchPage = () => {
  const { tours } = useTravelData();
  const preferences = useAppSelector((state) => state.catalog.preferences);
  const dispatch = useAppDispatch();
  const personal = useRef<HTMLElement>(null);
  const results = useRef<HTMLElement>(null);
  const top = monthly(tours);
  const suggestions = preferences ? recommend(tours, preferences) : null;
  const handlePersonalize = () => {
    personal.current?.scrollIntoView({ behavior: 'smooth' });
    personal.current?.querySelector('input')?.focus({ preventScroll: true });
  };
  const handleSubmit = (value: Preferences) => {
    dispatch(setPreferences(value));
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }));
  };
  const handleClear = () => {
    dispatch(setPreferences(null));
    personal.current?.scrollIntoView();
  };
  return {
    top,
    preferences,
    suggestions,
    personal,
    results,
    handlePersonalize,
    handleSubmit,
    handleClear,
  };
};
