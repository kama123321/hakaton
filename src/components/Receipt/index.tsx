import classNames from 'classnames/bind';
import { type FC, useState } from 'react';

import { Button } from 'components/Button';
import { CancelDialog } from 'components/CancelDialog';
import { Card } from 'components/Card';
import { Icon } from 'components/Icon';
import { FooterActions, SummaryRow } from 'components/Layout';
import { Typography } from 'components/Typography';
import { BOOKING_TEXTS as TEXTS } from 'constants/booking';
import { bookingUrl, sections, tourUrl } from 'constants/routes';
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
  const free = tours.find((item) => item.id === tour)?.dates[day];
  const handleCancel = () => setConfirming(true);
  const handleClose = () => setConfirming(false);
  const status = (
    <strong className={cx('status', { cancelled })}>
      <Icon name={cancelled ? 'close' : 'check'} />
      {cancelled ? TEXTS.cancelledStatus : TEXTS.activeStatus}
    </strong>
  );
  return (
    <Card className={cx('receipt')}>
      <SummaryRow label={status} value={<span>№ {code}</span>} />
      <Typography variant="h2">{title}</Typography>
      <Typography>
        {date(day)} · {persons(people)}
      </Typography>
      <SummaryRow label={TEXTS.total} value={price(total)} emphasis="value" />
      {free != null && (
        <Button variant="plain" className="back" href={tourUrl(tour, day)} endIcon="arrow">
          {TEXTS.free} {seats(free)}
        </Button>
      )}
      <FooterActions>
        <Button href={single ? '#trips' : bookingUrl(code)}>
          {single ? sections.trips : TEXTS.details}
        </Button>
        {!cancelled && free != null && (
          <Button variant="text" data-cancel={code} onClick={handleCancel}>
            {TEXTS.cancel}
          </Button>
        )}
      </FooterActions>
      {confirming && <CancelDialog booking={booking} onClose={handleClose} />}
    </Card>
  );
};
