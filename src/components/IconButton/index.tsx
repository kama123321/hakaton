import type { ComponentPropsWithoutRef, FC } from 'react';

import { Button } from 'components/Button';
import type { IconName } from 'components/Icon';

type IconButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children' | 'aria-label'> & {
  icon: IconName;
  label: string;
};

export const IconButton: FC<IconButtonProps> = ({ icon, label, ...props }) => (
  <Button variant="plain" aria-label={label} startIcon={icon} {...props} />
);
