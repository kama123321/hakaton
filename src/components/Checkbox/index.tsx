import type { ComponentPropsWithoutRef, FC } from 'react';

type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
  label: string;
};

export const Checkbox: FC<CheckboxProps> = ({ label, ...props }) => (
  <label>
    <input type="checkbox" {...props} />
    <span>{label}</span>
  </label>
);
