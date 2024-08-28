import { RecipeDetailAll } from "./RecipeDetailAll";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeIdQuery } from "@/Services";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTypedSelector } from "@/Store";

export const RecipeDetailAllContainer = () => {
  const recipeId = useTypedSelector(state => {
    return state.home.recipeId
  })
  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] = useLazyGetRecipeIdQuery();
  
  useEffect(() => {
    fetchOne(recipeId);
  }, [fetchOne,recipeId]);
  const route = useRoute();

  return <RecipeDetailAll data={data} isLoading={isLoading} route={route}/>;
};