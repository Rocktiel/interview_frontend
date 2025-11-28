import type {
  ProductResponseDto,
  ProductListRequestDto,
  BaseApiResponse,
  ProductUpdateRequestDto,
  ProductCreateRequestDto,
} from "../types/dto/dto";
import { baseApi } from "./baseApi";

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductResponseDto[], ProductListRequestDto>({
      query: (query) => ({
        url: "products",
        params: query,
      }),

      transformResponse: (response: BaseApiResponse<ProductResponseDto[]>) => {
        return response.data || [];
      },
      providesTags: (result, _error, _arg) =>
        result && Array.isArray(result) && result.length > 0
          ? [
              ...result.map(({ id }) => ({
                type: "Products" as const,
                id: id,
              })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    getProductById: builder.query<ProductResponseDto, number>({
      query: (id) => `products/detail/${id}`,
      transformResponse: (response: BaseApiResponse<ProductResponseDto>) => {
        if (!response.data) {
          throw new Error("Ürün detayı bulunamadı.");
        }
        return response.data;
      },
      providesTags: (_result, _error, id) => [{ type: "Products", id }],
    }),

    createProduct: builder.mutation<
      ProductResponseDto,
      ProductCreateRequestDto
    >({
      query: (body) => ({
        url: "products", // POST products/
        method: "POST",
        body,
      }),

      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: builder.mutation<void, ProductUpdateRequestDto>({
      query: (body) => ({
        url: `products`,
        method: "PUT",
        body,
      }),

      invalidatesTags: (_result, _error, body) => [
        { type: "Products", id: body.Id },
        { type: "Products", id: "LIST" },
      ],
    }),

    deleteProduct: builder.mutation<void, number>({
      query: (id) => ({
        url: `products/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, id) => [
        { type: "Products", id },
        { type: "Products", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useCreateProductMutation,
} = productApi;
