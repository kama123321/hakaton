import type { FC } from 'react';

import { Modal } from 'components/Modal';
import { useAppDispatch } from 'hooks/store';
import { useCancelMutation } from 'store/API';
import { notify } from 'store/slices/notification';
import type { Booking } from 'types/api';
import { errorMessage } from 'utils/api';
import { date, seats } from 'utils/format';

type CancelDialogProps = { booking: Booking; close: () => void };

export const CancelDialog: FC<CancelDialogProps> = ({ booking, close }) => {
  const dispatch = useAppDispatch();
  const [cancel, { isLoading: busy }] = useCancelMutation();

  async function confirm() {
    try {
      await cancel(booking.code).unwrap();
      dispatch(notify('Бронь отменена. Места снова доступны.'));
    } catch (reason) {
      dispatch(notify(errorMessage(reason, 'Ошибка связи. Проверьте статус брони.')));
    }
    close();
  }

  return (
    <Modal title="Отменить бронь?" close={close} busy={busy}>
      <p>
        {booking.title}, {date(booking.day)}. После отмены освободится {seats(booking.people)}.
      </p>
      <button className="primary wide" id="confirm" disabled={busy} onClick={confirm}>
        Да, отменить бронь
      </button>
      <button className="text wide" id="keep" disabled={busy} onClick={close}>
        Оставить бронь
      </button>
    </Modal>
  );
};
