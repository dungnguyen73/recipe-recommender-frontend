import { Config } from "@/Config";
import { IngredientDetectionRes } from "@/types";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const ingredientdetectionAPI = createApi({
  reducerPath: "ingredientdetectionAPI",
  baseQuery: fetchBaseQuery({
    baseUrl: Config.OD_URL,
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/x-www-form-urlencoded"); 
      return headers;
    },
  }),

  endpoints: (builder) => ({
    detectIngredients: builder.mutation<any, any>({
      query: (base64Image: string) => ({
        url: ``,
        method: "POST",
        params: {
          api_key: Config.OD_API_KEY,
        },
        body: base64Image,
      }),
    }),
  }),
});

export const { useDetectIngredientsMutation } = ingredientdetectionAPI;
