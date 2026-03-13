import { Home } from "./Home";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/Navigation";
import { RootScreens } from "..";
import { useSelector } from "react-redux";

import CategoriesData from './CategoriesData'
import { getRecipeRequest, Recipe } from "@/Types";



export const HomeContainer = () => {
  const { userData, ...rest } = useSelector((state: any) => state.auth);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [fetchRecipes, { isLoading }] = useLazyGetRecipeQuery({});
  const [limit] = useState(10);
  const [page] = useState(1);

  
  useEffect(() => {
    if (userData) {
      const fetchRecipePayload: getRecipeRequest = {
        limit,
        page,
        recipe_preferences: userData?.user?.recipe_preference?.join(","),
      };
      fetchRecipes(fetchRecipePayload)
        .unwrap()
        .then((response) => {
          setRecipes(response);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
  }, [userData, fetchRecipes, limit, page]);

  return <Home data={recipes} isLoading={isLoading} dataCategories={CategoriesData} />;
};
