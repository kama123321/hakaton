import { useParams } from 'react-router-dom';

import { Back } from 'components/Back';
import { ContentContainer } from 'components/Layout';
import { Receipt } from 'components/Receipt';
import { Typography } from 'components/Typography';
import { BOOKING_TEXTS } from 'constants/booking';
import { NotFoundPage } from 'containers/NotFoundPage';
import { useTravelData } from 'hooks/useTravelData';

import styles from './styles.module.pcss';

export const BookingPage = () => {
  const { code } = useParams();
  const { bookings } = useTravelData();
  const booking = bookings.find((item) => item.code === code);
  if (!booking) return <NotFoundPage />;
  return (
    <>
      <Back />
      <ContentContainer className={styles.single}>
        <Typography variant="h1">
          {booking.cancelled ? BOOKING_TEXTS.cancelled : BOOKING_TEXTS.confirmed}
        </Typography>
        <Receipt booking={booking} single />
      </ContentContainer>
    </>
  );
};
