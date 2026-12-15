import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import { TourCover } from 'components/TourCover';
import { tourUrl } from 'constants/routes';
import { useSection } from 'hooks/useSection';
import type { Offer } from 'types/api';
import { price } from 'utils/format';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type TourCardProps = { tour: Offer; rank?: number };

export const TourCard: FC<TourCardProps> = ({ tour, rank }) => {
  const page = useSection();
  return (
    <article className={cx('card')}>
      <TourCover tour={tour} rank={rank} />
      <h3>
        <a href={tourUrl(tour.id, page)}>{tour.title}</a>
      </h3>
      {!!tour.matches?.length && (
        <div className={cx('reason')}>
          <Icon name="spark" />
          {tour.matches.join(' · ')}
        </div>
      )}
      <p>{tour.summary}</p>
      <div className="line">
        <div>
          <b>{price(tour.price)}</b> за человека
        </div>
        {Object.values(tour.dates).some(Boolean) ?
          <Icon name="arrow" />
        : 'Нет мест'}
      </div>
    </article>
  );
};
