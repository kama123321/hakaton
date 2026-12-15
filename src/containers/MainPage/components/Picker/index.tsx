import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon, type IconName } from 'components/Icon';
import type { Filters } from 'utils/selection';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type PickerProps = {
  name: keyof Filters;
  icon: IconName;
  label: string;
  value: string | number;
  options: [string | number, string][];
  onChange: (value: string) => void;
};

export const Picker: FC<PickerProps> = ({ name, icon, label, value, options, onChange }) => {
  return (
    <label className={cx('picker')}>
      <Icon name={icon} />
      <span>
        {label}
        <strong>{options.find(([v]) => v === value)?.[1]}</strong>
      </span>
      <Icon name="down" />
      <select
        name={name}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map(([v, text]) => (
          <option key={v} value={v}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
};
