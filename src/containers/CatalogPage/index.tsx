import type { FC } from 'react';

import { Results } from 'components/Results';
import { kinds, titles } from 'constants/catalog';
import { useAppDispatch, useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';
import { setActive } from 'store/slices/catalog';
import { unique } from 'utils/format';

type CatalogPageProps = { section: keyof typeof titles };

export const CatalogPage: FC<CatalogPageProps> = ({ section }) => {
  const { tours } = useTravelData();
  const active = useAppSelector((state) => state.catalog.active);
  const dispatch = useAppDispatch();
  const field = section === 'crafts' ? 'category' : 'region';
  const label = section === 'crafts' ? 'Все ремёсла' : 'Все регионы';
  const items = tours.filter((t) => t.kind === kinds[section]);
  const values = ['', ...unique(items.map((t) => t[field]))];
  const selected = active[section];
  return (
    <section id="results">
      <Results
        title={titles[section]}
        items={items.filter((t) => !selected || t[field] === selected)}
      >
        <div className="chips" role="group" aria-label={label}>
          {values.map((value) => (
            <button
              key={value}
              data-filter={value}
              aria-pressed={value === selected}
              onClick={() => dispatch(setActive({ ...active, [section]: value }))}
            >
              {value || label}
            </button>
          ))}
        </div>
      </Results>
    </section>
  );
};
