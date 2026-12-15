import type { ComponentPropsWithoutRef, FC } from 'react';

import { Field, type FieldProps } from 'components/Field';

type TextFieldProps = Omit<ComponentPropsWithoutRef<'input'>, 'children'> &
  (FieldProps | { label?: never; variant?: never; 'aria-label': string });

export const TextField: FC<TextFieldProps> = ({ label, variant, ...props }) => {
  const input = <input {...props} />;
  return label ?
      <Field label={label} variant={variant}>
        {input}
      </Field>
    : input;
};
