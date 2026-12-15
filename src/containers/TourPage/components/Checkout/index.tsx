import { type FC, useState } from 'react';

import { Modal } from 'components/Modal';
import { bookingUrl } from 'constants/routes';
import { useAppDispatch } from 'hooks/store';
import { useBookMutation } from 'store/API';
import { notify } from 'store/slices/notification';
import type { Tour } from 'types/api';
import { errorMessage } from 'utils/api';
import { date, persons, price } from 'utils/format';

type CheckoutProps = {
  tour: Tour;
  day: string;
  people: number;
  requestId: string;
  close: () => void;
};

export const Checkout: FC<CheckoutProps> = ({ tour, day, people, requestId, close }) => {
  const dispatch = useAppDispatch();
  const [book, { isLoading: busy }] = useBookMutation();
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);

    try {
      const result = await book({
        tour: tour.id,
        day,
        people,
        requestId,
        name: String(values.get('name')),
        phone: String(values.get('phone')),
      }).unwrap();
      close();
      location.hash = bookingUrl(result.code);
    } catch (reason) {
      if (reason && typeof reason === 'object' && 'status' in reason && reason.status === 409) {
        close();
        dispatch(notify(errorMessage(reason, 'Мест недостаточно. Выберите другую дату.')));
      } else {
        setError(errorMessage(reason, 'Нет связи. Повторите попытку.'));
      }
    }
  }

  return (
    <Modal title="Оформление брони" close={close} busy={busy}>
      <p>
        {tour.title}
        <br />
        {date(day)}, {persons(people)}
      </p>
      <form onSubmit={submit} onInput={() => setError('')}>
        <label>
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
        <label>
          Контактный телефон
          <input
            type="tel"
            autoComplete="tel"
            name="phone"
            placeholder="+7 900 000-00-00"
            maxLength={24}
            required
            readOnly={busy}
          />
        </label>
        <div className="line">
          Итого<b>{price(tour.price * people)}</b>
        </div>
        <p className="error" role="alert">
          {error}
        </p>
        <button className="primary wide" disabled={busy}>
          Подтвердить бронирование
        </button>
        <small>Демо без оплаты и СМС. Используйте вымышленные контакты.</small>
      </form>
    </Modal>
  );
};
