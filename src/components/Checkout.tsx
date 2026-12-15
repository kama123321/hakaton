import { useState, type FormEvent } from 'react';
import { ApiError, book } from '../api';
import { useCatalog, useTravel } from '../context';
import { bookingUrl } from '../routes';
import type { Tour } from '../types';
import { price, persons, date } from '../utils/format';
import { Button } from './Button';
import { Modal } from './Modal';

type Props = { tour: Tour; day: string; people: number; requestId: string; onClose: () => void };

export function Checkout({ tour, day, people, requestId, onClose }: Props) {
  const { notify } = useCatalog();
  const { refresh } = useTravel();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    setBusy(true);
    try {
      const { code } = await book({
        tour: tour.id,
        day,
        people,
        requestId,
        name: String(values.get('name')),
        phone: String(values.get('phone')),
      });
      onClose();
      location.hash = bookingUrl(code);
    } catch (reason) {
      if (reason instanceof ApiError && reason.status === 409) {
        onClose();
        notify(reason.message);
        refresh();
      } else
        setError(reason instanceof ApiError ? reason.message : 'Нет связи. Повторите попытку.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal title="Оформление брони" onClose={onClose} busy={busy}>
      <p>
        {tour.title}
        <br />
        {date(day)}, {persons(people)}
      </p>
      <form onSubmit={submit} onInput={() => setError('')}>
        <label className="field compact">
          Ваше имя
          <input
            name="name"
            autoComplete="given-name"
            placeholder="Например, Алина"
            minLength={2}
            maxLength={80}
            required
            readOnly={busy}
          />
        </label>
        <label className="field compact">
          Контактный телефон
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+7 900 000-00-00"
            maxLength={24}
            required
            readOnly={busy}
          />
        </label>
        <div className="line">
          Итого<b>{price(tour.price * people)}</b>
        </div>
        <p role="alert" className="error">
          {error}
        </p>
        <Button type="submit" fullWidth disabled={busy}>
          Подтвердить бронирование
        </Button>
        <small>Демо без оплаты и СМС. Используйте вымышленные контакты.</small>
      </form>
    </Modal>
  );
}
