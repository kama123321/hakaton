import { Back } from 'components/Back';
import { EmptyState } from 'components/EmptyState';
import { TEXTS } from 'constants/common';

export const NotFoundPage = () => (
  <EmptyState title={TEXTS.notFound} level="h1">
    <Back />
  </EmptyState>
);
