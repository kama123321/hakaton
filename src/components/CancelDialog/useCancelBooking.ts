import { BOOKING_TEXTS } from 'constants/booking';
import { useAppDispatch } from 'hooks/store';
import { useCancelMutation } from 'store/API';
import { notify } from 'store/slices/notification';
import { errorMessage } from 'utils/api';

export const useCancelBooking = (code: string, onClose: () => void) => {
  const dispatch = useAppDispatch();
  const [cancel, { isLoading: busy }] = useCancelMutation();
  const handleConfirm = async () => {
    if (busy) return;
    try {
      await cancel(code).unwrap();
      dispatch(notify(BOOKING_TEXTS.done));
    } catch (reason) {
      dispatch(notify(errorMessage(reason, BOOKING_TEXTS.error)));
    }
    onClose();
  };
  return { busy, handleConfirm };
};
