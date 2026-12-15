import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { TEXTS } from 'constants/common';
import { sections, type Section } from 'constants/routes';

type BackProps = { to?: Section };

export const Back: FC<BackProps> = ({ to }) => {
  return (
    <a className="back" href={'#' + (to ?? 'home')}>
      <Icon name="left" />
      {to ? sections[to] : TEXTS.backToCatalog}
    </a>
  );
};
