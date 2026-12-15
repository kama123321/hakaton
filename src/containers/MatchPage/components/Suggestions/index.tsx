import type { FC } from 'react';

import { Button } from 'components/Button';
import { EmptyState } from 'components/EmptyState';
import { ContentHeader } from 'components/Layout';
import { TourGrid } from 'components/TourGrid';
import { TEXTS as COMMON } from 'constants/common';
import { TEXTS } from 'containers/MatchPage/constants';
import type { Offer } from 'types/api';

type SuggestionsProps = { items: Offer[]; onClear: () => void };

export const Suggestions: FC<SuggestionsProps> = ({ items, onClear }) => {
  if (!items.length)
    return (
      <EmptyState title={TEXTS.empty} description={TEXTS.suggestion}>
        <Button variant="text" data-clear="" onClick={onClear}>
          {TEXTS.clear}
        </Button>
      </EmptyState>
    );
  return (
    <>
      <ContentHeader level="h2" title={TEXTS.results} count={items.length}>
        <Button variant="text" data-clear="" onClick={onClear}>
          {COMMON.reset}
        </Button>
      </ContentHeader>
      <TourGrid items={items} />
    </>
  );
};
