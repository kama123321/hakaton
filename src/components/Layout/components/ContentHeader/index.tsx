import type { FC, ReactNode } from 'react';

import { Typography } from 'components/Typography';

type ContentHeaderProps = {
  title: string;
  count?: number;
  level?: 'h1' | 'h2';
  children?: ReactNode;
};

export const ContentHeader: FC<ContentHeaderProps> = ({ title, count, level = 'h1', children }) => (
  <div className="heading">
    <Typography variant={level}>
      {title}
      {count !== undefined && (
        <>
          {' '}
          <Typography variant="caption">{count}</Typography>
        </>
      )}
    </Typography>
    {children}
  </div>
);
