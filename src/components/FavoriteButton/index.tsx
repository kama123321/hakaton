import type { FC } from 'react';

import { IconButton } from 'components/IconButton';
import { TEXTS } from 'constants/common';
import { useFavorites } from 'hooks/useFavorites';
import type { Tour } from 'types/api';

import styles from './styles.module.pcss';

type FavoriteButtonProps = { tour: Tour };

export const FavoriteButton: FC<FavoriteButtonProps> = ({ tour }) => {
  const { active, handleToggle } = useFavorites(tour.id);
  return (
    <IconButton
      icon="heart"
      className={styles.heart}
      data-fav={tour.id}
      aria-pressed={active}
      label={(active ? TEXTS.removeFavorite : TEXTS.addFavorite) + ' — ' + tour.title}
      onClick={handleToggle}
    />
  );
};
