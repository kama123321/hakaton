import { useRef } from 'react';

import { Results } from 'components/Results';
import { useAppDispatch, useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';
import { applySearch, resetSearch, setDraft, setFrame } from 'store/slices/catalog';
import { available } from 'utils/selection';

import { Hero } from './components/Hero';
import { Preview } from './components/Preview';
import { SearchForm } from './components/SearchForm';

export const MainPage = () => {
  const { tours } = useTravelData();
  const dispatch = useAppDispatch();
  const { filters, draft, frame } = useAppSelector((state) => state.catalog);
  const results = useRef<HTMLElement>(null);
  const search = () => {
    dispatch(applySearch());
    requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: 'smooth' }));
  };
  const reset = () => {
    dispatch(resetSearch());
    window.scrollTo(0, 0);
  };
  return (
    <>
      <Hero frame={frame} change={(index) => dispatch(setFrame(index))} />
      <SearchForm draft={draft} change={(value) => dispatch(setDraft(value))} search={search} />
      <section id="results" ref={results}>
        {filters ?
          <Results
            title="Результаты поиска"
            items={tours.filter((tour) => available(tour, filters))}
            reset={reset}
          />
        : <>
            <Preview section="crafts" />
            <Preview section="tours" />
          </>
        }
      </section>
    </>
  );
};
