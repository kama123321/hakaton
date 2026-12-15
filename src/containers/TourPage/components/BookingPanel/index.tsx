import classNames from 'classnames/bind';
import type { FC } from 'react';

import { Icon } from 'components/Icon';
import type { Tour } from 'types/api';
import { price, seats } from 'utils/format';

import { Checkout } from '../Checkout';
import { Counter } from '../Counter';
import { DatePicker } from '../DatePicker';
import { useBookingPanel } from './useBookingPanel';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type BookingPanelProps = {
  tour: Tour;
  preferred?: string;
  count: number;
};

export const BookingPanel: FC<BookingPanelProps> = ({ tour, preferred, count }) => {
  const { day, selectDay, value, setValue, open, setOpen, requestId, max, people, valid } =
    useBookingPanel(tour.dates, count, preferred);

  return (
    <section className={cx('panel', 'booking')}>
      <div className={cx('cost')}>
        <b>{price(tour.price)}</b> за человека
      </div>
      <h3>{tour.kind === 'craft' ? 'Дата занятия' : 'Дата поездки'}</h3>
      <DatePicker dates={tour.dates} day={day} change={selectDay} />
      {day ?
        <>
          <Counter value={value} max={max} change={setValue} />
          <div id="amount" aria-live="polite">
            {valid ?
              <div className="line">
                {price(tour.price)} × {people}
                <b>{price(tour.price * people)}</b>
              </div>
            : <p className="error">
                Укажите целое число от 1 до {max}. Свободно {seats(max)}.
              </p>
            }
          </div>
          <button
            className="primary wide"
            id="book"
            disabled={!valid}
            onClick={() => setOpen(true)}
          >
            Забронировать <Icon name="arrow" />
          </button>
          {open && (
            <Checkout
              tour={tour}
              day={day}
              people={people}
              requestId={requestId}
              close={() => setOpen(false)}
            />
          )}
        </>
      : <p>Свободных мест нет. Выберите другой маршрут.</p>}
    </section>
  );
};
