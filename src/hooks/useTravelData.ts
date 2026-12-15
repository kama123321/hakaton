import { useLocation } from 'react-router-dom';

import { travelApi } from 'store/API';

export const useTravelData = () => {
  const { pathname } = useLocation();
  const { data } = travelApi.endpoints.getState.useQueryState(pathname);
  if (!data) throw new Error('Данные каталога ещё не загружены');
  return data;
};
