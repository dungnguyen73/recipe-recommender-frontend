import { getRecipeRequest, Recipe } from "@/Types/RecipeTypes";
import { API } from "../base";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Config } from "@/Config";



export const fetchRecipeById = createApi({
    reducerPath: 'recipeApi',
    baseQuery: fetchBaseQuery({ baseUrl: Config.API_URL }),
    endpoints: (build) => ({
      getRecipe: build.query<Recipe[], getRecipeRequest>({
        query: (params) => ({
          url: 'v2/recipes',
          params,
          method: 'GET',
        })
        
      }),
      getRecipeId: build.query<Recipe, string>({
        query: (id) => `v2/recipes/recipeID/${id}`,
      }),
      searchByCategory: build.query<Recipe, getRecipeRequest>({
        query: ({ search_text, page=1, limit }) => `v2/recipes/?page=${page}&text=${search_text}&limit=${limit}`,
      }),
      searchByKeywords: build.query<Recipe, string>({
        query: (name) => `v2/recipes/?text=${name}`,
      }),
    }),
  });
  
  
  export const { useGetRecipeQuery, useLazyGetRecipeQuery, useLazyGetRecipeIdQuery,useLazySearchByCategoryQuery, useLazySearchByKeywordsQuery } = fetchRecipeById;


