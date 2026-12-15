import type { FC } from 'react';

import { Typography } from 'components/Typography';
import { TEXTS } from 'constants/common';
import { price } from 'utils/format';

type PricePerPersonProps = { amount: number; className?: string };

export const PricePerPerson: FC<PricePerPersonProps> = ({ amount, className }) => (
  <div className={className}>
    <Typography variant="strong">{price(amount)}</Typography>
    {' ' + TEXTS.perPerson}
  </div>
);
