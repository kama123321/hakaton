import { useState } from 'react';
import type { Tour } from '../types';
import { date, price, seats } from '../utils/format';
import { Button } from './Button';
import { Checkout } from './Checkout';
import styles from './BookingPanel.module.pcss';

type Props = { tour: Tour; count: number; preferred?: string };

export function BookingPanel({ tour, count, preferred }: Props) {
  const { dates } = tour;
  const days = Object.keys(dates);
  const first =
    [preferred ?? '', ...days].find((d) => dates[d] >= count) ?? days.find((d) => dates[d] > 0);
  const [selected, selectDay] = useState(first);
  const [value, setValue] = useState(() => String(first ? Math.min(count, dates[first]) : 1));
  const [open, setOpen] = useState(false);
  const [requestId] = useState(() => crypto.randomUUID());

  const day = selected && dates[selected] ? selected : first;
  const max = day ? dates[day] : 0;
  const people = Number(value);
  const valid = Number.isInteger(people) && people > 0 && people <= max;
  function step(delta: number) {
    setValue(String(Math.min(max, Math.max(1, Math.trunc(people) + delta))));
  }

  return (
    <section className={'outlined ' + styles.booking}>
      <div className={styles.cost}>
        <b>{price(tour.price)}</b> за человека
      </div>
      <h3>{tour.kind === 'craft' ? 'Дата занятия' : 'Дата поездки'}</h3>
      <div className={styles.dates}>
        {days.map((d) => (
          <button
            type="button"
            key={d}
            data-day={d}
            aria-pressed={day === d}
            disabled={!dates[d]}
            onClick={() => selectDay(d)}
          >
            {date(d)}
            <small>{dates[d] ? seats(dates[d]) : 'Нет мест'}</small>
          </button>
        ))}
      </div>
      {day ?
        <>
          <div className="line">
            <b>Участники</b>
            <div className={styles.counter}>
              <button
                type="button"
                data-add="-1"
                aria-label="Убрать участника"
                disabled={people <= 1}
                onClick={() => step(-1)}
              >
                −
              </button>
              <input
                id="people"
                type="number"
                min="1"
                max={max}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                aria-label="Количество участников"
              />
              <button
                type="button"
                data-add="1"
                aria-label="Добавить участника"
                disabled={people >= max}
                onClick={() => step(1)}
              >
                +
              </button>
            </div>
          </div>
          <div id="amount" aria-live="polite">
            {valid ?
              <div className="line">
                {price(tour.price)} × {people}
                <b>{price(tour.price * people)}</b>
              </div>
            : <p className="error" role="alert">
                Укажите целое число от 1 до {max}. Свободно {seats(max)}.
              </p>
            }
          </div>
          <Button
            id="book"
            fullWidth
            disabled={!valid}
            endIcon="arrow"
            onClick={() => setOpen(true)}
          >
            Забронировать
          </Button>
          {open && (
            <Checkout
              tour={tour}
              day={day}
              people={people}
              requestId={requestId}
              onClose={() => setOpen(false)}
            />
          )}
        </>
      : <p>Свободных мест нет. Выберите другой маршрут.</p>}
    </section>
  );
}
