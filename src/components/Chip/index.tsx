import type { FC } from 'react';

import { Button } from 'components/Button';
import { Checkbox } from 'components/Checkbox';

type ChipProps = { label: string; value: string } & (
  | { name: string; defaultChecked?: boolean }
  | { selected: boolean; onSelect: (value: string) => void }
);

export const Chip: FC<ChipProps> = (props) => {
  if ('name' in props) return <Checkbox {...props} />;
  const { label, value, selected, onSelect } = props;
  return (
    <Button
      variant="plain"
      data-filter={value}
      aria-pressed={selected}
      onClick={() => onSelect(value)}
    >
      {label}
    </Button>
  );
};
