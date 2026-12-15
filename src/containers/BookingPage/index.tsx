import { useParams } from 'react-router-dom';

import { Back } from 'components/Back';
import { Receipt } from 'components/Receipt';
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
      <div className={styles.single}>
        <h1>{booking.cancelled ? 'Бронь отменена' : 'Бронь подтверждена'}</h1>
        <Receipt booking={booking} single />
      </div>
    </>
  );
};
