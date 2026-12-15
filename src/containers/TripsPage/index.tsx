import { Back } from 'components/Back';
import { Empty } from 'components/Empty';
import { Receipt } from 'components/Receipt';
import { useTravelData } from 'hooks/useTravelData';

import styles from './styles.module.pcss';

export const TripsPage = () => {
  const { bookings } = useTravelData();
  return (
    <>
      <Back />
      <h1>Мои поездки</h1>
      {bookings.length ?
        <section className={styles.history}>
          {bookings.map((booking) => (
            <Receipt key={booking.code} booking={booking} />
          ))}
        </section>
      : <Empty title="У вас пока нет поездок" />}
    </>
  );
};
