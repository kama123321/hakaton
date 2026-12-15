import classNames from 'classnames/bind';
import type { FC } from 'react';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type CounterProps = {
  value: string;
  max: number;
  change: (value: string) => void;
};

export const Counter: FC<CounterProps> = ({ value, max, change }) => {
  const n = Number(value);
  const step = (delta: number) => change(String(Math.min(max, Math.max(1, Math.trunc(n) + delta))));
  return (
    <div className="line">
      <b>Участники</b>
      <div className={cx('counter')}>
        <button
          data-add="-1"
          aria-label="Убрать участника"
          disabled={n <= 1}
          onClick={() => step(-1)}
        >
          −
        </button>
        <input
          id="people"
          type="number"
          min="1"
          max={max}
          value={value}
          onChange={(event) => change(event.target.value)}
          aria-label="Количество участников"
        />
        <button
          data-add="1"
          aria-label="Добавить участника"
          disabled={n >= max}
          onClick={() => step(1)}
        >
          +
        </button>
      </div>
    </div>
  );
};
