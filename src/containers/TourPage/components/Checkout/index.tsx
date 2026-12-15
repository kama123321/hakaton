import type { FC } from 'react';

import { Button } from 'components/Button';
import { SummaryRow } from 'components/Layout';
import { Modal } from 'components/Modal';
import { TextField } from 'components/TextField';
import { Typography } from 'components/Typography';
import { TEXTS } from 'containers/TourPage/constants';
import { date, persons, price } from 'utils/format';

import { useCheckout, type CheckoutProps } from './useCheckout';

export const Checkout: FC<CheckoutProps> = (props) => {
  const { tour, day, people, onClose } = props;
  const { busy, error, handleInput, handleSubmit } = useCheckout(props);
  return (
    <Modal title={TEXTS.checkout} onClose={onClose} busy={busy}>
      <Typography>
        {tour.title}
        <br />
        {date(day)}, {persons(people)}
      </Typography>
      <form onSubmit={handleSubmit} onInput={handleInput}>
        <TextField
          variant="compact"
          label={TEXTS.name}
          name="name"
          autoComplete="given-name"
          placeholder={TEXTS.nameExample}
          minLength={2}
          maxLength={80}
          required
          readOnly={busy}
        />
        <TextField
          variant="compact"
          label={TEXTS.phone}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={TEXTS.phoneExample}
          maxLength={24}
          required
          readOnly={busy}
        />
        <SummaryRow label={TEXTS.total} value={price(tour.price * people)} emphasis="value" />
        <Typography variant="error">{error}</Typography>
        <Button type="submit" fullWidth disabled={busy}>
          {TEXTS.submit}
        </Button>
        <Typography variant="caption">{TEXTS.demo}</Typography>
      </form>
    </Modal>
  );
};
