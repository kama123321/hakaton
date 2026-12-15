import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const notification = createSlice({
  name: 'notification',
  initialState: { message: '' },
  reducers: {
    notify: (_, action: PayloadAction<string>) => ({ message: action.payload }),
    dismiss: () => ({ message: '' }),
  },
});
export const { notify, dismiss } = notification.actions;
export default notification.reducer;
