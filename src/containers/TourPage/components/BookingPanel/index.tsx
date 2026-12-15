import type { FC } from 'react';

import { Button } from 'components/Button';
import { Card } from 'components/Card';
import { SummaryRow } from 'components/Layout';
import { PricePerPerson } from 'components/PricePerPerson';
import { Typography } from 'components/Typography';
import { TEXTS } from 'containers/TourPage/constants';
import type { Tour } from 'types/api';
import { price } from 'utils/format';

import { Checkout } from '../Checkout';
import { Counter } from '../Counter';
import { DatePicker } from '../DatePicker';
import { useBookingPanel } from './useBookingPanel';
import styles from './styles.module.pcss';

type BookingPanelProps = { tour: Tour; preferred?: string; count: number };

export const BookingPanel: FC<BookingPanelProps> = ({ tour, preferred, count }) => {
  const { day, selectDay, value, setValue, open, setOpen, requestId, max, people, valid } =
    useBookingPanel(tour.dates, count, preferred);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <Card as="section" className={styles.booking}>
      <PricePerPerson amount={tour.price} className={styles.cost} />
      <Typography variant="h3">
        {tour.kind === 'craft' ? TEXTS.craftDate : TEXTS.tourDate}
      </Typography>
      <DatePicker dates={tour.dates} day={day} onChange={selectDay} />
      {day ?
        <>
          <Counter value={value} max={max} onChange={setValue} />
          <div id="amount" aria-live="polite">
            {valid ?
              <SummaryRow
                label={price(tour.price) + ' × ' + people}
                emphasis="value"
                value={price(tour.price * people)}
              />
            : <Typography variant="error">{TEXTS.invalidCount(max)}</Typography>}
          </div>
          <Button id="book" fullWidth disabled={!valid} endIcon="arrow" onClick={handleOpen}>
            {TEXTS.book}
          </Button>
          {open && (
            <Checkout
              tour={tour}
              day={day}
              people={people}
              requestId={requestId}
              onClose={handleClose}
            />
          )}
        </>
      : <Typography>{TEXTS.soldOut}</Typography>}
    </Card>
  );
};
