import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { useFavorites } from 'hooks/useFavorites';
import type { Tour } from 'types/api';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type FavoriteButtonProps = { tour: Tour };

export const FavoriteButton: FC<FavoriteButtonProps> = ({ tour }) => {
  const { active, toggle } = useFavorites(tour.id);
  return (
    <button
      type="button"
      className={cx('heart')}
      data-fav={tour.id}
      aria-pressed={active}
      aria-label={(active ? 'Удалить из избранного' : 'В избранное') + ' — ' + tour.title}
      onClick={toggle}
    >
      <Icon name="heart" />
    </button>
  );
};
