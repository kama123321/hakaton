import classNames from 'classnames/bind';
import { type FC, useState } from 'react';

import { CancelDialog } from 'components/CancelDialog';
import { Icon } from 'components/Icon';
import { bookingUrl, tourUrl } from 'constants/routes';
import { useTravelData } from 'hooks/useTravelData';
import type { Booking } from 'types/api';
import { date, persons, price, seats } from 'utils/format';

import styles from './styles.module.pcss';

const cx = classNames.bind(styles);

type ReceiptProps = { booking: Booking; single?: boolean };

export const Receipt: FC<ReceiptProps> = ({ booking, single }) => {
  const { tours } = useTravelData();
  const [confirming, setConfirming] = useState(false);
  const { code, tour, day, cancelled, people, total, title } = booking;
  const free = tours.find((t) => t.id === tour)?.dates[day];
  return (
    <article className={cx('receipt', 'panel')}>
      <div className="line">
        <strong className={cx('status', { cancelled })}>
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
        <a className="back" href={tourUrl(tour, day)}>
          На эту дату свободно {seats(free)} <Icon name="arrow" />
        </a>
      )}
      <div className={cx('actions')}>
        {single ?
          <a className="primary" href="#trips">
            Мои поездки
          </a>
        : <a className="primary" href={bookingUrl(code)}>
            Подробнее
          </a>
        }
        {!cancelled && free != null && (
          <button className="text" data-cancel={code} onClick={() => setConfirming(true)}>
            Отменить бронь
          </button>
        )}
      </div>
      {confirming && <CancelDialog booking={booking} close={() => setConfirming(false)} />}
    </article>
  );
};
