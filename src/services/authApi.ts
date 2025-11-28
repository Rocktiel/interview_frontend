import type {
  BaseApiResponse,
  LoginRequestDto,
  LoginSuccessResponse,
} from "../types/dto/dto";
import { baseApi } from "./baseApi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginSuccessResponse, LoginRequestDto>({
      query: (credentials) => ({
        url: "auth/login",
        method: "POST",
        body: credentials,
      }),
      transformResponse: (res: BaseApiResponse<LoginSuccessResponse>) =>
        res.data!,
    }),
  }),
});

export const { useLoginMutation } = authApi;

export const { endpoints, reducerPath, middleware } = baseApi;
