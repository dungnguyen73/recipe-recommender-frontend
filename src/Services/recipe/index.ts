import { API } from "../base";

  export interface Recipe {
    id: string,
    AuthorName: string,
    RecipeId: number,
    RecipeCategory: string,
    Images :string,
    Name: string,
    TotalTime: string,
    Description: string,
    RecipeIngredientQuantities: string,
    RecipeInstructions: string,
    RecipeIngredientParts :string
  }
  const fetchRecipeById = API.injectEndpoints({
    endpoints: (build) => ({
      getRecipe: build.query<Recipe, any>({
        query: () => `recipes`,
      }),
      getRecipeId: build.query<Recipe, string>({
        query: (id) => `recipes/${id}`,
      }),
      searchByCategory: build.query<Recipe, string>({
        query: (name) => `recipes/?text=${name}`,
      }),
      searchByKeywords: build.query<Recipe, string>({
        query: (name) => `recipes/?text=${name}`,
      }),
    }),
    overrideExisting: true,
  });
  
  
  export const { useLazyGetRecipeQuery, useLazyGetRecipeIdQuery,useLazySearchByCategoryQuery, useLazySearchByKeywordsQuery } = fetchRecipeById;


