import classNames from 'classnames/bind';
import type { FC } from 'react';

import type { Tour } from 'types/api';
import { date, seats } from 'utils/format';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type DatePickerProps = {
  dates: Tour['dates'];
  day?: string;
  change: (day: string) => void;
};

export const DatePicker: FC<DatePickerProps> = ({ dates, day, change }) => {
  return (
    <div className={cx('dates')}>
      {Object.entries(dates).map(([d, free]) => (
        <button
          key={d}
          data-day={d}
          aria-pressed={day === d}
          disabled={!free}
          onClick={() => change(d)}
        >
          {date(d)}
          <small>{free ? seats(free) : 'Нет мест'}</small>
        </button>
      ))}
    </div>
  );
};
