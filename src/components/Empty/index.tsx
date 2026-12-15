import type { FC } from 'react';

import { Button } from 'components/Button';
import { EmptyState } from 'components/EmptyState';
import { TEXTS } from 'constants/common';

type EmptyProps = { title: string; onReset?: () => void };

export const Empty: FC<EmptyProps> = ({ title, onReset }) => (
  <EmptyState title={title}>
    {onReset ?
      <Button data-reset="" onClick={onReset}>
        {TEXTS.resetSearch}
      </Button>
    : <Button href="#home">{TEXTS.openCatalog}</Button>}
  </EmptyState>
);
