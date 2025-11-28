import type { CategoryResponseDto, BaseApiResponse } from "../types/dto/dto";
import { baseApi } from "./baseApi";

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<CategoryResponseDto[], void>({
      query: () => "categories",

      transformResponse: (response: BaseApiResponse<CategoryResponseDto[]>) => {
        return response.data || [];
      },

      providesTags: () => [{ type: "Categories", id: "LIST" }],
    }),
  }),
});

export const { useGetCategoriesQuery } = categoryApi;
