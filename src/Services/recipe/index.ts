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
      searchByCategory: build.query<Recipe, string>({
        query: (name) => `recipes/?text=${name}`,
      }),
      searchByKeywords: build.query<Recipe, string>({
        query: (name) => `recipes/?text=${name}`,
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
  function checkImageLink(link: string){
    if (!link) return ""
    if (link === "character(0)"){
        link = "https://img.sndimg.com/food/image/upload/w_555,h_416,c_fit,fl_progressive,q_95/v1/img/recipes/54/12/12/GYTjm2vrT4eXIxEV7GjV_Finished-Cookies-4.jpg";
    }
    else{
        let imagesstr = link.toString();
        if(imagesstr[0] != 'c'){
            
            if(imagesstr[0] == '"'){
                link  = imagesstr.slice(1,-1)
            }
        }
        
        else{
            let imagesList = link.toString().slice(3,-2).split('", "');
            link = imagesList[0]
            // console.log(imagesList)
        }
        
    }
    
    return link;
}

  export const { useLazyGetRecipeQuery, useLazyGetRecipeIdQuery,useLazySearchByCategoryQuery, useLazySearchByKeywordsQuery } = fetchRecipeById;
  export { convertTotalTime , checkImageLink};