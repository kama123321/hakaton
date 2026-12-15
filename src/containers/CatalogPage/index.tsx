import type { FC } from 'react';

import { Chip } from 'components/Chip';
import { ChipGroup } from 'components/ChipGroup';
import { ContentContainer } from 'components/Layout';
import { Results } from 'components/Results';
import { titles } from 'constants/catalog';

import { useCatalog } from './hooks/useCatalog';

type CatalogPageProps = { section: keyof typeof titles };

export const CatalogPage: FC<CatalogPageProps> = ({ section }) => {
  const { filtered, label, options, selected, handleSelect } = useCatalog(section);
  return (
    <ContentContainer id="results">
      <Results title={titles[section]} items={filtered}>
        <ChipGroup label={label}>
          {options.map((value) => (
            <Chip
              key={value}
              value={value}
              label={value || label}
              selected={value === selected}
              onSelect={handleSelect}
            />
          ))}
        </ChipGroup>
      </Results>
    </ContentContainer>
  );
};
