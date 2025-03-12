import { Config } from "@/Config";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {  RecipeRes } from "@/types";
export const rSAPI = createApi({
    reducerPath: 'rsAPI',
    baseQuery: fetchBaseQuery({ baseUrl: Config.NEW_API_URL }),
    endpoints: (build) => ({
      recommenderRecipe: build.mutation<RecipeRes, { query: string }>({
        query: (recipeData) => ({
          url: '/recommender/recommend-hybrid',
          method: 'POST',
          body: recipeData,
        }),
      }),
    }),
  });

export const { useRecommenderRecipeMutation } = rSAPI;
