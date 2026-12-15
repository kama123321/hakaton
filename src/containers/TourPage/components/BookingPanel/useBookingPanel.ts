import { useState } from 'react';

import type { Tour } from 'types/api';

export const useBookingPanel = (dates: Tour['dates'], count: number, preferred?: string) => {
  const days = Object.keys(dates);
  const firstAvailable =
    [preferred ?? '', ...days].find((day) => dates[day] >= count) ??
    days.find((day) => dates[day] > 0);
  const [selected, selectDay] = useState(firstAvailable);
  const [value, setValue] = useState(() =>
    String(firstAvailable ? Math.min(count, dates[firstAvailable]) : 1),
  );
  const [open, setOpen] = useState(false);
  const [requestId] = useState(() => crypto.randomUUID());

  const day = selected && dates[selected] ? selected : firstAvailable;
  const max = day ? dates[day] : 0;
  const people = Number(value);
  const valid = Number.isInteger(people) && people > 0 && people <= max;

  return { day, selectDay, value, setValue, open, setOpen, requestId, max, people, valid };
};
