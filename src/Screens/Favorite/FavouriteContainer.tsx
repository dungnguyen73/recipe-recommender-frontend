import { Favourite } from "./Favourite";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLazyGetRecipeIdQuery } from "@/Services";
import { useNavigation } from "@react-navigation/native";
import { RootScreens } from "..";
import { View, Text, StyleSheet } from "react-native";
import UFavourite from "./UFavourite";

export const FavouriteContainer = () => {
  const { userData } = useSelector((state: any) => state.auth);
  const navigation = useNavigation();

  if (!userData) {
    return <UFavourite />;
  }

  const favorites = userData.user.favorite;
  const [favoriteRecipes, setFavoriteRecipes] = useState<any[]>([]);
  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] = useLazyGetRecipeIdQuery();

  useEffect(() => {
    const fetchFavorites = async () => {
      const recipes: any[] = [];
      for (const id of favorites) {
        const response = await fetchOne(id);
        recipes.push(response.data);
      }
      setFavoriteRecipes(recipes);
    };
    fetchFavorites();
  }, [fetchOne, favorites]);

  return <Favourite data={favoriteRecipes} />;
};
