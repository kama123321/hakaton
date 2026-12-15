import classNames from 'classnames/bind';
import type { ComponentPropsWithoutRef, FC } from 'react';

import { Icon, type IconName } from 'components/Icon';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type ButtonStyle = {
  variant?: 'contained' | 'text' | 'plain';
  fullWidth?: boolean;
  startIcon?: IconName;
  endIcon?: IconName;
};
type ButtonProps = ButtonStyle &
  (
    | ({ href: string } & ComponentPropsWithoutRef<'a'>)
    | ({ href?: never } & ComponentPropsWithoutRef<'button'>)
  );

export const Button: FC<ButtonProps> = ({
  variant = 'contained',
  fullWidth,
  startIcon,
  endIcon,
  children,
  className,
  ...props
}) => {
  const classes = cx({ [variant]: variant !== 'plain', fullWidth }, className);
  const content = (
    <>
      {startIcon && <Icon name={startIcon} />}
      {children}
      {endIcon && <Icon name={endIcon} />}
    </>
  );
  if (props.href !== undefined)
    return (
      <a data-variant={variant} className={classes} {...props}>
        {content}
      </a>
    );
  return (
    <button type="button" data-variant={variant} className={classes} {...props}>
      {content}
    </button>
  );
};
