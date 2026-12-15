import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { State, BookRequest } from 'types/api';

export const travelApi = createApi({
  reducerPath: 'travelApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/', credentials: 'same-origin' }),
  tagTypes: ['Schedule'],
  endpoints: (builder) => ({
    getState: builder.query<State, string>({
      keepUnusedDataFor: 0,
      query: () => 'state',
      providesTags: ['Schedule'],
    }),
    book: builder.mutation<{ code: string }, BookRequest>({
      query: (body) => ({ url: 'book', method: 'POST', body }),
      invalidatesTags: (_, error) => (error?.status === 409 ? ['Schedule'] : []),
    }),
    cancel: builder.mutation<{ ok: true }, string>({
      query: (code) => ({ url: 'cancel', method: 'POST', body: { code } }),
      invalidatesTags: ['Schedule'],
    }),
  }),
});
export const { useGetStateQuery, useBookMutation, useCancelMutation } = travelApi;
