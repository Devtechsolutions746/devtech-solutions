import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const post = (url) => (body) => ({ url, method: 'POST', body });

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_API_URL ?? ''}/api` }),
  endpoints: (build) => ({
    createEnquiry: build.mutation({ query: post('enquiries') }),
    createApplication: build.mutation({ query: post('applications') }),
    createEstimate: build.mutation({ query: post('estimates') }),
    subscribe: build.mutation({ query: post('subscribers') }),
  }),
});

export const {
  useCreateEnquiryMutation,
  useCreateApplicationMutation,
  useCreateEstimateMutation,
  useSubscribeMutation,
} = api;
