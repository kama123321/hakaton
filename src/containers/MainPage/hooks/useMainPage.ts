import { useRef } from 'react';

import { useAppDispatch, useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';
import { applySearch, resetSearch, setDraft, setFrame } from 'store/slices/catalog';
import { available, type Filters } from 'utils/selection';

export const useMainPage = () => {
  const { tours } = useTravelData();
  const dispatch = useAppDispatch();
  const { filters, draft, frame } = useAppSelector((state) => state.catalog);
  const results = useRef<HTMLElement>(null);
  const items = filters ? tours.filter((tour) => available(tour, filters)) : null;
  const handleSearch = () => {
    dispatch(applySearch());
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }));
  };
  const handleReset = () => {
    dispatch(resetSearch());
    window.scrollTo(0, 0);
  };
  const handleFrameChange = (index: number) => dispatch(setFrame(index));
  const handleChange = (value: Filters) => dispatch(setDraft(value));
  return {
    results,
    items,
    draft,
    frame,
    handleSearch,
    handleReset,
    handleChange,
    handleFrameChange,
  };
};
