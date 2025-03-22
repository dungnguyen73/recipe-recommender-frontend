import { Recipe } from "@/Types/RecipeTypes";
import { API } from "../base";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Config } from "@/Config";

  
export const fetchRecipeById = createApi({
    reducerPath: 'recipeApi',
    baseQuery: fetchBaseQuery({ baseUrl: Config.API_URL }),
    endpoints: (build) => ({
      getRecipe: build.query<Recipe, any>({
        query: () => `v2/recipes`,
      }),
      getRecipeId: build.query<Recipe, string>({
        query: (id) => `v2/recipes/recipeID/${id}`,
      }),
      searchByCategory: build.query<Recipe, string>({
        query: (name) => `v2/recipes/?text=${name}`,
      }),
      searchByKeywords: build.query<Recipe, string>({
        query: (name) => `v2/recipes/?text=${name}`,
      }),
    }),
    // overrideExisting: true,
  });
  
  
  export const { useLazyGetRecipeQuery, useLazyGetRecipeIdQuery,useLazySearchByCategoryQuery, useLazySearchByKeywordsQuery } = fetchRecipeById;


