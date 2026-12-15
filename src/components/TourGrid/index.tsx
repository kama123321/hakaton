import classNames from 'classnames/bind';
import type { FC } from 'react';

import { TourCard } from 'components/TourCard';
import type { Offer } from 'types/api';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type TourGridProps = { items: Offer[]; ranked?: boolean };

export const TourGrid: FC<TourGridProps> = ({ items, ranked }) => {
  return (
    <div className={cx('grid')}>
      {items.map((tour, i) => (
        <TourCard key={tour.id} tour={tour} rank={ranked ? i + 1 : undefined} />
      ))}
    </div>
  );
};
