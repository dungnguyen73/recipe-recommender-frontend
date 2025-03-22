import { Config } from "@/Config";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {  RecipeRes } from "@/Types";
export const rSAPI = createApi({
    reducerPath: 'rSAPI',
    baseQuery: fetchBaseQuery({ baseUrl: Config.NEW_API_URL }),
    endpoints: (build) => ({
      recommenderRecipe: build.mutation<any, any>({
        query: (body ) => ({
          url: '/recommender/recommend-hybrid',
          method: 'POST',
          body,
        })
      }),
      getHealthCheck: build.query<any, any>({
        query: () => ({
          url: '/recommender/health',
          method: 'GET',
        })
    }),

  }),
});

export const { useRecommenderRecipeMutation , useGetHealthCheckQuery } = rSAPI;
