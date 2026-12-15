import type { FC } from 'react';

import { Button } from 'components/Button';
import { Typography } from 'components/Typography';
import { TEXTS } from 'constants/common';
import type { Tour } from 'types/api';
import { date, seats } from 'utils/format';

import styles from './styles.module.pcss';

type DatePickerProps = { dates: Tour['dates']; day?: string; onChange: (day: string) => void };

export const DatePicker: FC<DatePickerProps> = ({ dates, day, onChange }) => (
  <div className={styles.dates}>
    {Object.entries(dates).map(([value, free]) => (
      <Button
        variant="plain"
        key={value}
        data-day={value}
        aria-pressed={day === value}
        disabled={!free}
        onClick={() => onChange(value)}
      >
        {date(value)}
        <Typography variant="caption">{free ? seats(free) : TEXTS.noSeats}</Typography>
      </Button>
    ))}
  </div>
);
