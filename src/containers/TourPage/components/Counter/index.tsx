import type { FC } from 'react';

import { Button } from 'components/Button';
import { SummaryRow } from 'components/Layout';
import { TextField } from 'components/TextField';
import { TEXTS as COMMON } from 'constants/common';
import { TEXTS } from 'containers/TourPage/constants';

import styles from './styles.module.pcss';

type CounterProps = { value: string; max: number; onChange: (value: string) => void };

export const Counter: FC<CounterProps> = ({ value, max, onChange }) => {
  const count = Number(value);
  const handleStep = (delta: number) =>
    onChange(String(Math.min(max, Math.max(1, Math.trunc(count) + delta))));
  const controls = (
    <div className={styles.counter}>
      <Button
        variant="plain"
        data-add="-1"
        aria-label={TEXTS.remove}
        disabled={count <= 1}
        onClick={() => handleStep(-1)}
      >
        −
      </Button>
      <TextField
        id="people"
        type="number"
        min="1"
        max={max}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        aria-label={TEXTS.count}
      />
      <Button
        variant="plain"
        data-add="1"
        aria-label={TEXTS.add}
        disabled={count >= max}
        onClick={() => handleStep(1)}
      >
        +
      </Button>
    </div>
  );
  return <SummaryRow label={COMMON.participants} emphasis="label" value={controls} />;
};
