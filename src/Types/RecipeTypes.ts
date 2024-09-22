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
    
  export interface IngredientDetectionRes  {
    image: ImageInfo;
    inference_id: string;
    predictions: Prediction[];
    time: number;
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


  