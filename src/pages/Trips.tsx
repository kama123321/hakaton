import { useState } from 'react';
import { useParams } from 'react-router-dom';
import classNames from 'classnames';
import { ApiError, cancel } from '../api';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Back, NotFound } from '../components/Layout';
import { Modal } from '../components/Modal';
import { useTravel, useCatalog } from '../context';
import { tourUrl, bookingUrl, sections } from '../routes';
import type { Booking } from '../types';
import { price, persons, seats, date } from '../utils/format';
import styles from './Trips.module.pcss';

function CancelDialog({ booking, onClose }: { booking: Booking; onClose: () => void }) {
  const { refresh } = useTravel();
  const { notify } = useCatalog();
  const [busy, setBusy] = useState(false);
  async function confirm() {
    if (busy) return;
    setBusy(true);
    try {
      await cancel(booking.code);
      notify('Бронь отменена. Места снова доступны.');
    } catch (reason) {
      notify(reason instanceof ApiError ? reason.message : 'Ошибка связи. Проверьте статус брони.');
    }
    onClose();
    refresh();
  }
  return (
    <Modal title="Отменить бронь?" busy={busy} onClose={onClose}>
      <p>
        {booking.title}, {date(booking.day)}. После отмены освободится {seats(booking.people)}.
      </p>
      <div className={classNames(styles.actions, styles.stacked)}>
        <Button fullWidth id="confirm" disabled={busy} onClick={confirm}>
          Да, отменить бронь
        </Button>
        <Button variant="text" fullWidth id="keep" disabled={busy} onClick={onClose}>
          Оставить бронь
        </Button>
      </div>
    </Modal>
  );
}

function Receipt({ booking, single }: { booking: Booking; single?: boolean }) {
  const { tours } = useTravel();
  const [confirming, setConfirming] = useState(false);
  const { code, tour, title, day, people, total, cancelled } = booking;
  const free = tours.find((t) => t.id === tour)?.dates[day];
  return (
    <article className={'outlined ' + styles.receipt}>
      <div className="line">
        <strong className={classNames(styles.status, cancelled && styles.cancelled)}>
          <Icon name={cancelled ? 'close' : 'check'} />
          {cancelled ? 'Отменено' : 'Подтверждено'}
        </strong>
        <span>№ {code}</span>
      </div>
      <h2>{title}</h2>
      <p>
        {date(day)} · {persons(people)}
      </p>
      <div className="line">
        Итоговая стоимость<b>{price(total)}</b>
      </div>
      {free != null && (
        <Button variant="plain" className="back" href={tourUrl(tour, day)} endIcon="arrow">
          На эту дату свободно {seats(free)}
        </Button>
      )}
      <div className={styles.actions}>
        <Button href={single ? '#trips' : bookingUrl(code)}>
          {single ? sections.trips : 'Подробнее'}
        </Button>
        {!cancelled && free != null && (
          <Button variant="text" data-cancel={code} onClick={() => setConfirming(true)}>
            Отменить бронь
          </Button>
        )}
      </div>
      {confirming && <CancelDialog booking={booking} onClose={() => setConfirming(false)} />}
    </article>
  );
}

export function Trips() {
  const { bookings } = useTravel();
  return (
    <>
      <Back />
      <h1>{sections.trips}</h1>
      {bookings.length ?
        <section className={styles.history}>
          {bookings.map((b) => (
            <Receipt key={b.code} booking={b} />
          ))}
        </section>
      : <div className="empty">
          <h3>У вас пока нет поездок</h3>
          <Button href="#home">Открыть каталог</Button>
        </div>
      }
    </>
  );
}

export function BookingPage() {
  const { code } = useParams();
  const { bookings } = useTravel();
  const booking = bookings.find((b) => b.code === code);
  if (!booking) return <NotFound />;
  return (
    <>
      <Back />
      <section className={styles.single}>
        <h1>{booking.cancelled ? 'Бронь отменена' : 'Бронь подтверждена'}</h1>
        <Receipt booking={booking} single />
      </section>
    </>
  );
}
