import { Recipe } from "@/Types/RecipeTypes";
import { API } from "../base";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Config } from "@/Config";

interface getRecipeRequest {
  page: number;
  limit: number;
  recipe_preference?: string;
}

export const fetchRecipeById = createApi({
    reducerPath: 'recipeApi',
    baseQuery: fetchBaseQuery({ baseUrl: Config.API_URL }),
    endpoints: (build) => ({
      getRecipe: build.query<Recipe, getRecipeRequest>({
        query: (params) => ({
          url: 'v2/recipes',
          params,
          method: 'GET',
        })
        
      }),
      getRecipeId: build.query<Recipe, string>({
        query: (id) => `v2/recipes/recipeID/${id}`,
      }),
      searchByCategory: build.query<Recipe, { name: string; page: number; limit: number }>({
        query: ({ name, page=1, limit }) => `v2/recipes/?page=${page}&text=${name}&limit=${limit}`,
      }),
      searchByKeywords: build.query<Recipe, string>({
        query: (name) => `v2/recipes/?text=${name}`,
      }),
    }),
    // overrideExisting: true,
  });
  
  
  export const { useLazyGetRecipeQuery, useLazyGetRecipeIdQuery,useLazySearchByCategoryQuery, useLazySearchByKeywordsQuery } = fetchRecipeById;


