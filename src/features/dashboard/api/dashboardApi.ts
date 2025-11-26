import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { DashboardStat } from '../types';

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';

export const dashboardApi = createApi({
  reducerPath: 'dashboardApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getStats: builder.query<DashboardStat[], void>({
      query: () => '/api/stats',
    }),
  }),
});

export const { useGetStatsQuery } = dashboardApi;