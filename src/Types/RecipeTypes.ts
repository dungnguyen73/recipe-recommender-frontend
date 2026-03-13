export interface Recipe {
  id: string;
  RecipeId:number,
  title: string;
  image_url: string;
  cook_times: string;
  ingredients: string;
  instruction: string;
  yield: number;
  serving_size: number;
  recipe_key: string;
  categories: string;
  nutrition: string;
  final_score: number;
  author:string;
  description: string;
  rating: number;
  RecipeIngredientParts?: string;
  RecipeInstructions?: string;
}

interface ImageInfo {
  height: number;
  width: number;
}

interface Prediction {
  class: string;
  class_id: number;
  confidence: number;
  detection_id: string;
  height: number;
  width: number;
  x: number;
  y: number;
}

export interface IngredientDetectionRes {
  ingredients: string[];
}



export interface RecipeByIngredientResponse {
  id: number;
  title: string;
  image: string;
  imageType: string;
  usedIngredientCount: number;
  missedIngredientCount: number;
  missedIngredients: MissedIngredient[];
  usedIngredients: UsedIngredient[];
  unusedIngredients: any[];
  likes: number;
}

export interface MissedIngredient {
  id: number;
  amount: number;
  unit: string;
  unitLong: string;
  unitShort: string;
  aisle: string;
  name: string;
  original: string;
  originalName: string;
  meta: any[];
  image: string;
}

export interface UsedIngredient {
  id: number;
  amount: number;
  unit: string;
  unitLong: string;
  unitShort: string;
  aisle: string;
  name: string;
  original: string;
  originalName: string;
  meta: any[];
  image: string;
}

export interface IngredientsList {
  id: string;
  name: string;
}

export interface RecommendRecipe {
  id: string;
  RecipeId:number,
  title: string;
  image_url: string;
  cook_times: string;
  ingredients: string;
  instruction: string;
  yield: number;
  serving_size: number;
  recipe_key: string;
  categories: string;
  nutrition: string;
  final_score: number;
  author:string;
  description: string;
  rating: number;
}

export interface RecipeRes{
  total_elements: number;
  data: RecommendRecipe[];
}

export interface Detect{

}

export interface getRecipeRequest {
  page: number;
  limit: number;
  search_text?: string;
  recipe_preferences?: string;
}