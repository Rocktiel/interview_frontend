import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type { RootState } from "../store/store";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const baseApi = createApi({
  reducerPath: "baseApi",

  tagTypes: ["User", "Products", "Categories"],

  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    // Header'lara JWT Token'ı ekleme
    prepareHeaders: (headers, { getState }) => {
      // Auth state'i store'dan çekme
      const token = (getState() as RootState).auth.token;
      console.log("Preparing headers with token:", token);
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  endpoints: () => ({}),
});
