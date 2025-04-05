import { HomeDetails } from "./HomeDetails";
import React, { useEffect } from "react";
import { useLazyGetRecipeIdQuery,  } from "@/Services";
import { useRoute } from "@react-navigation/native";
import { useTypedSelector } from "@/Store";
import { RecommendRecipe } from "@/Types";
import { TemplateDetailRecipe } from "./TemplateRecommend";

export const RSRecipeDetailContainer = () => {
  const recipeId = useTypedSelector(state => {
    return state.home.recipeId
  })
  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] = useLazyGetRecipeIdQuery();
  
  useEffect(() => {
    fetchOne(recipeId);
  }, [fetchOne,recipeId]);
  const route = useRoute();

  // return <HomeDetails data={data} isLoading={isLoading} route={route}/>;
  return <TemplateDetailRecipe<RecommendRecipe> data={data} isLoading={isLoading} route={route}/>
};