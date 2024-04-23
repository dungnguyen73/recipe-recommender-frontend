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
  
  function convertTotalTime(isoTime : string) : Promise<String> {
    // Check if isoTime is provided and in the correct format
    if (!isoTime || !/^PT(\d+H)?(\d+M)?$/.test(isoTime)) {
      return 'Invalid format';
    }
  
    // Extract hours and minutes from the ISO format
    const match = isoTime.match(/^PT(?:(\d+)H)?(?:(\d+)M)?$/);
    const hours = match[1] ? parseInt(match[1]) : 0;
    const minutes = match[2] ? parseInt(match[2]) : 0;
  
    // Construct the comprehensive format string
    let comprehensiveFormat = '';
    if (hours > 0) {
      comprehensiveFormat += `${hours} hour${hours > 1 ? 's' : ''}`;
    }
    if (minutes > 0) {
      if (comprehensiveFormat) {
        comprehensiveFormat += ' ';
      }
      comprehensiveFormat += `${minutes} minute${minutes > 1 ? 's' : ''}`;
    }
  
    return comprehensiveFormat;
  }

  export const { useLazyGetRecipeQuery, useLazyGetRecipeIdQuery } = fetchRecipeById;
  export { convertTotalTime };