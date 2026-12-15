import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { defaults, type Filters, type Preferences } from 'utils/selection';
import { readSaved } from 'utils/saved';

type CatalogState = {
  frame: number;
  draft: Filters;
  filters: Filters | null;
  preferences: Preferences | null;
  order: string;
  active: { crafts: string; tours: string };
  saved: string[];
};

const initialState: CatalogState = {
  frame: 0,
  draft: defaults,
  filters: null,
  preferences: null,
  order: '',
  active: { crafts: '', tours: '' },
  saved: readSaved(),
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    setFrame(state, { payload }: PayloadAction<number>) {
      state.frame = payload;
    },
    setDraft(state, { payload }: PayloadAction<Filters>) {
      state.draft = payload;
    },
    applySearch(state) {
      state.filters = state.draft;
    },
    resetSearch(state) {
      state.filters = null;
      state.draft = defaults;
    },
    setOrder(state, { payload }: PayloadAction<string>) {
      state.order = payload;
    },
    setActive(state, { payload }: PayloadAction<CatalogState['active']>) {
      state.active = payload;
    },
    setPreferences(state, { payload }: PayloadAction<Preferences | null>) {
      state.preferences = payload;
    },
    setSaved(state, { payload }: PayloadAction<string[]>) {
      state.saved = payload;
    },
  },
});
export const {
  setFrame,
  setDraft,
  applySearch,
  resetSearch,
  setOrder,
  setActive,
  setPreferences,
  setSaved,
} = catalogSlice.actions;
export default catalogSlice.reducer;
