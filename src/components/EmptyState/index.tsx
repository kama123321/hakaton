import type { FC, ReactNode } from 'react';

import { Typography } from 'components/Typography';

type EmptyStateProps = {
  title?: string;
  level?: 'h1' | 'h3';
  description?: string;
  children: ReactNode;
};

export const EmptyState: FC<EmptyStateProps> = ({ title, level = 'h3', description, children }) => (
  <div className="empty">
    {title && <Typography variant={level}>{title}</Typography>}
    {description && <Typography>{description}</Typography>}
    {children}
  </div>
);
