import { configureStore } from '@reduxjs/toolkit';

import { travelApi } from './API';
import catalog from './slices/catalog';
import notification from './slices/notification';

export const store = configureStore({
  reducer: { catalog, notification, [travelApi.reducerPath]: travelApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(travelApi.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
