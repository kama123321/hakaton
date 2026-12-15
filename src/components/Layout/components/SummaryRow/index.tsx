import type { FC, ReactNode } from 'react';

import { Typography } from 'components/Typography';

type SummaryRowProps = { label: ReactNode; value: ReactNode; emphasis?: 'label' | 'value' };

export const SummaryRow: FC<SummaryRowProps> = ({ label, value, emphasis }) => (
  <div className="line">
    {emphasis === 'label' ?
      <Typography variant="strong">{label}</Typography>
    : label}
    {emphasis === 'value' ?
      <Typography variant="strong">{value}</Typography>
    : value}
  </div>
);
