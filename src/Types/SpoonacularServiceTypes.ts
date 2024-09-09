
export interface AnalyzeRecipeRequest {
    title: string;
    servings: number;
    ingredients: string[];
    instructions: string;
  }
  
  export interface AnalyzeRecipeOptions {
    language?: 'en' | 'de';
    includeNutrition?: boolean;
    includeTaste?: boolean;
  }
  
  export interface RecipeSearchByIngredientsOptions {
    ingredients: string;
    number?: number;
    ranking?: number;
    ignorePantry?: boolean;
  }

  export interface getRandomRecipesOptions{
    includeNutrition?: boolean;
    includeTags?: string;
    excludeTags?: string;
    number?: string;
  }