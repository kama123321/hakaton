import { Back } from 'components/Back';
import { Empty } from 'components/Empty';
import { ContentContainer } from 'components/Layout';
import { Receipt } from 'components/Receipt';
import { Typography } from 'components/Typography';
import { TEXTS } from 'constants/common';
import { sections } from 'constants/routes';
import { useTravelData } from 'hooks/useTravelData';

import styles from './styles.module.pcss';

export const TripsPage = () => {
  const { bookings } = useTravelData();
  return (
    <>
      <Back />
      <Typography variant="h1">{sections.trips}</Typography>
      {bookings.length ?
        <ContentContainer className={styles.history}>
          {bookings.map((booking) => (
            <Receipt key={booking.code} booking={booking} />
          ))}
        </ContentContainer>
      : <Empty title={TEXTS.noTrips} />}
    </>
  );
};
