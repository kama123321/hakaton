import type { FC } from 'react';

import { Card } from 'components/Card';
import { Icon } from 'components/Icon';
import { SummaryRow } from 'components/Layout';
import { PricePerPerson } from 'components/PricePerPerson';
import { TourCover } from 'components/TourCover';
import { Typography } from 'components/Typography';
import { TEXTS } from 'constants/common';
import { tourUrl } from 'constants/routes';
import { useSection } from 'hooks/useSection';
import type { Offer } from 'types/api';

import styles from './styles.module.pcss';

type TourCardProps = { tour: Offer; rank?: number };

export const TourCard: FC<TourCardProps> = ({ tour, rank }) => {
  const page = useSection();
  const hasSeats = Object.values(tour.dates).some(Boolean);
  return (
    <Card variant="flat" className={styles.card}>
      <TourCover tour={tour} rank={rank} />
      <Typography variant="h3">
        <a href={tourUrl(tour.id, page)}>{tour.title}</a>
      </Typography>
      {!!tour.matches?.length && (
        <div className={styles.reason}>
          <Icon name="spark" />
          {tour.matches.join(' · ')}
        </div>
      )}
      <Typography>{tour.summary}</Typography>
      <SummaryRow
        label={<PricePerPerson amount={tour.price} />}
        value={hasSeats ? <Icon name="arrow" /> : TEXTS.noSeats}
      />
    </Card>
  );
};
