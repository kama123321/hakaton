import type { FC } from 'react';

import { Button } from 'components/Button';
import { FooterActions } from 'components/Layout';
import { Modal } from 'components/Modal';
import { Typography } from 'components/Typography';
import { BOOKING_TEXTS as TEXTS } from 'constants/booking';
import type { Booking } from 'types/api';
import { date, seats } from 'utils/format';

import { useCancelBooking } from './useCancelBooking';

type CancelDialogProps = { booking: Booking; onClose: () => void };

export const CancelDialog: FC<CancelDialogProps> = ({ booking, onClose }) => {
  const { busy, handleConfirm } = useCancelBooking(booking.code, onClose);
  const footer = (
    <FooterActions stacked>
      <Button fullWidth id="confirm" disabled={busy} onClick={handleConfirm}>
        {TEXTS.confirm}
      </Button>
      <Button variant="text" fullWidth id="keep" disabled={busy} onClick={onClose}>
        {TEXTS.keep}
      </Button>
    </FooterActions>
  );
  return (
    <Modal title={TEXTS.title} onClose={onClose} busy={busy} footer={footer}>
      <Typography>
        {booking.title}, {date(booking.day)}. {TEXTS.message} {seats(booking.people)}.
      </Typography>
    </Modal>
  );
};
