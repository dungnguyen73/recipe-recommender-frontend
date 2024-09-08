import { Config } from "@/Config";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  AnalyzeRecipeOptions,
  AnalyzeRecipeRequest,
  getRandomRecipesOptions,
  RecipeSearchOptions,
} from "@/types";


export const spoonacularApi = createApi({
  reducerPath: 'spoonacularApi',
  baseQuery: fetchBaseQuery({
    baseUrl: Config.SPOONACULAR_URL,
    prepareHeaders: (headers) => {
      // Set the API key for every request
      headers.set('x-api-key', Config.SPOONACULAR_APIKEY);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // defaultApi: analyzeRecipe
    analyzeRecipe: builder.mutation<any, { recipe: AnalyzeRecipeRequest; opts?: AnalyzeRecipeOptions }>({
      query: ({ recipe, opts }) => ({
        url: `/recipes/analyze`,
        method: 'POST',
        body: recipe,
        params: opts,
      }),
    }),
    
    // ingredientsApi: autocompleteIngredientSearch
    autocompleteIngredientSearch: builder.query<any, { query: string; opts?: any }>({
      query: ({ query, opts }) => ({
        url: `/food/ingredients/autocomplete`,
        method: 'GET',
        params: { query, ...opts },
      }),
    }),
    
    // miscApi: detectFoodInText
    detectFoodInText: builder.query<any, { text: string }>({
      query: ({ text }) => ({
        url: `/food/detect`,
        method: 'POST',
        body: { text },
      }),
    }),
    
    // miscApi: getARandomFoodJoke
    getARandomFoodJoke: builder.query<any, void>({
      query: () => ({
        url: `/food/jokes/random`,
        method: 'GET',
      }),
    }),
    
    // recipesApi: searchRecipesByIngredients
    searchRecipesByIngredients: builder.query<any, { ingredients: string; opts?: RecipeSearchOptions }>({
      query: ({ ingredients, opts }) => ({
        url: `/recipes/findByIngredients`,
        method: 'GET',
        params: { ingredients, ...opts },
      }),
    }),

    // recipesApi: getRandomRecipes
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
  useAnalyzeRecipeMutation,
  useAutocompleteIngredientSearchQuery,
  useDetectFoodInTextQuery,
  useGetARandomFoodJokeQuery,
  useSearchRecipesByIngredientsQuery,
  useGetRandomRecipesQuery,
} = spoonacularApi;
