import type { ComponentPropsWithoutRef, FC } from 'react';

import { Field } from 'components/Field';

export type SelectOption = { value: string | number; label: string };
type SelectProps = Omit<
  ComponentPropsWithoutRef<'select'>,
  'children' | 'multiple' | 'onChange'
> & {
  options: SelectOption[];
  onChange?: (value: string) => void;
} & ({ label: string } | { label?: never; 'aria-label': string });

export const Select: FC<SelectProps> = ({ options, label, onChange, ...props }) => {
  const select = (
    <select {...props} onChange={onChange && ((event) => onChange(event.currentTarget.value))}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
  return label ? <Field label={label}>{select}</Field> : select;
};
