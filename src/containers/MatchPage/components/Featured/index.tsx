import type { FC } from 'react';

import { Button } from 'components/Button';
import { ContentContainer } from 'components/Layout';
import { TourGrid } from 'components/TourGrid';
import { Typography } from 'components/Typography';
import { TEXTS } from 'containers/MatchPage/constants';
import type { Tour } from 'types/api';

import styles from './styles.module.pcss';

type FeaturedProps = { items: Tour[]; onPersonalize: () => void };

export const Featured: FC<FeaturedProps> = ({ items, onPersonalize }) => {
  if (!items.length) return null;
  return (
    <ContentContainer className={styles.featured}>
      <div>
        <Typography variant="h1">{items.length === 3 ? TEXTS.top : TEXTS.choice}</Typography>
        <Typography>{TEXTS.ideas}</Typography>
      </div>
      <Button startIcon="spark" data-personal="" onClick={onPersonalize}>
        {TEXTS.personalize}
      </Button>
      <TourGrid items={items} ranked />
    </ContentContainer>
  );
};
