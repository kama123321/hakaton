import type { FC } from 'react';

import { Icon, type IconName } from 'components/Icon';
import { Select, type SelectOption } from 'components/Select';
import type { Filters } from 'utils/selection';

import styles from './styles.module.pcss';

type PickerProps = {
  name: keyof Filters;
  icon: IconName;
  label: string;
  value: string | number;
  options: SelectOption[];
  onChange: (value: string) => void;
};

export const Picker: FC<PickerProps> = ({ name, icon, label, value, options, onChange }) => (
  <label className={styles.picker}>
    <Icon name={icon} />
    <span>
      {label}
      <strong>{options.find((option) => option.value === value)?.label}</strong>
    </span>
    <Icon name="down" />
    <Select name={name} aria-label={label} value={value} onChange={onChange} options={options} />
  </label>
);
