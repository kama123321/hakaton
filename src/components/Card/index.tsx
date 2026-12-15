import classNames from 'classnames/bind';
import type { ComponentPropsWithoutRef, FC } from 'react';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);
type CardProps = { variant?: 'outlined' | 'flat' } & (
  | ({ as: 'form' } & ComponentPropsWithoutRef<'form'>)
  | ({ as?: 'article' | 'section' } & ComponentPropsWithoutRef<'article'>)
);

export const Card: FC<CardProps> = ({ variant = 'outlined', className, ...props }) => {
  const classes = cx({ outlined: variant === 'outlined' }, className);
  if (props.as === 'form') {
    const { as: Form, ...attributes } = props;
    return <Form className={classes} {...attributes} />;
  }
  const { as: Tag = 'article', ...attributes } = props;
  return <Tag className={classes} {...attributes} />;
};
