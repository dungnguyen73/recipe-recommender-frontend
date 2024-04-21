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
      getRecipe: build.query<Recipe, void>({
        query: () => `recipes`,
      }),
      getRecipeId: build.query<Recipe, string>({
        query: (id) => `recipes/${id}`,
      }),
    }),
    overrideExisting: true,
  });
  
  export const { useLazyGetRecipeQuery, useLazyGetRecipeIdQuery } = fetchRecipeById;
  