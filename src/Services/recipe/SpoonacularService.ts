import { Config } from "@/Config";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  AnalyzeRecipeOptions,
  AnalyzeRecipeRequest,
  getRandomRecipesOptions,
  RecipeByIngredientResponse,
  RecipeSearchByIngredientsOptions,
} from "@/types";


export const spoonacularApi = createApi({
  reducerPath: 'spoonacularApi',
  baseQuery: fetchBaseQuery({
    baseUrl: Config.SPOONACULAR_URL,
    prepareHeaders: (headers) => {
      headers.set('x-api-key', Config?.SPOONACULAR_APIKEY ?? '');
      headers.set("Content-Type", "application/json"); 
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getRecipeInformation: builder.query<any, { id: number, includeNutrition?: boolean }>({
      query: ({ id, includeNutrition = false }) => ({
        url: `/recipes/${id}/information`,
        params: { includeNutrition: includeNutrition.toString() },
      }),
    }),
    analyzeRecipe: builder.mutation<any, { recipe: AnalyzeRecipeRequest; opts?: AnalyzeRecipeOptions }>({
      query: ({ recipe, opts }) => ({
        url: `/recipes/analyze`,
        method: 'POST',
        body: recipe,
        params: opts,
      }),
    }),
    
    
    autocompleteIngredientSearch: builder.query<any, { query: string; opts?: any }>({
      query: ({ query, opts }) => ({
        url: `/food/ingredients/autocomplete`,
        method: 'GET',
        params: { query, ...opts },
      }),
    }),
    
    
    detectFoodInText: builder.query<any, { text: string }>({
      query: ({ text }) => ({
        url: `/food/detect`,
        method: 'POST',
        body: { text },
      }),
    }),
    
    
    getARandomFoodJoke: builder.query<any, void>({
      query: () => ({
        url: `/food/jokes/random`,
        method: 'GET',
      }),
    }),
    
   
    searchRecipesByIngredients: builder.query<RecipeByIngredientResponse[], RecipeSearchByIngredientsOptions>({
      query: (params) => ({
        url: `/recipes/findByIngredients`,
        method: 'GET',
        params,
      }),
    }),

    
    getRandomRecipes: builder.query<any, { opts?: getRandomRecipesOptions }>({
      query: ({ opts }) => ({
        url: `/recipes/random?limitLicense=true&number=10`,
        method: 'GET',
        params: opts,
      }),
    }),
  }),
});


export const {
  useGetRecipeInformationQuery,
  useLazyGetRecipeInformationQuery,
  useAnalyzeRecipeMutation,
  useAutocompleteIngredientSearchQuery,
  useDetectFoodInTextQuery,
  useGetARandomFoodJokeQuery,
  useSearchRecipesByIngredientsQuery,
  useLazySearchRecipesByIngredientsQuery,
  useGetRandomRecipesQuery,
} = spoonacularApi;
