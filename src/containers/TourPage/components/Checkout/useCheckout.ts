import { type FormEvent, useState } from 'react';

import { bookingUrl } from 'constants/routes';
import { TEXTS } from 'containers/TourPage/constants';
import { useAppDispatch } from 'hooks/store';
import { useBookMutation } from 'store/API';
import { notify } from 'store/slices/notification';
import type { Tour } from 'types/api';
import { errorMessage } from 'utils/api';

export type CheckoutProps = {
  tour: Tour;
  day: string;
  people: number;
  requestId: string;
  onClose: () => void;
};

export const useCheckout = ({ tour, day, people, requestId, onClose }: CheckoutProps) => {
  const dispatch = useAppDispatch();
  const [book, { isLoading: busy }] = useBookMutation();
  const [error, setError] = useState('');
  const handleInput = () => setError('');
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
      onClose();
      location.hash = bookingUrl(result.code);
    } catch (reason) {
      if (reason && typeof reason === 'object' && 'status' in reason && reason.status === 409) {
        onClose();
        dispatch(notify(errorMessage(reason, TEXTS.conflict)));
      } else setError(errorMessage(reason, TEXTS.offline));
    }
  };
  return { busy, error, handleInput, handleSubmit };
};
