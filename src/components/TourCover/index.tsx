import classNames from 'classnames/bind';
import type { FC } from 'react';

import { FavoriteButton } from 'components/FavoriteButton';
import { Icon } from 'components/Icon';
import type { Tour } from 'types/api';
import { photo } from 'utils/format';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type TourCoverProps = { tour: Tour; detail?: boolean; rank?: number };

export const TourCover: FC<TourCoverProps> = ({ tour, detail, rank }) => {
  return (
    <>
      <div className={cx('cover')}>
        <img src={photo(tour.image)} alt={tour.title} />
        {!detail && (
          <span className={cx('tag')}>
            {rank && '№ ' + rank + ' · '}
            {tour.category}
          </span>
        )}
        <FavoriteButton tour={tour} />
      </div>
      <div className={cx('meta')}>
        <Icon name="pin" />
        {tour.region} <span />
        <Icon name="clock" />
        {tour.duration}
        {detail && (
          <>
            {' '}
            <span />
            {tour.category}
          </>
        )}
      </div>
    </>
  );
};
