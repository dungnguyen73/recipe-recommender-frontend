import { Favourite } from "./Favourite";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLazyGetRecipeIdQuery } from "@/Services";
import NotRegister from "../Register/NotRegister";

export const FavouriteContainer = () => {
  const { userData } = useSelector((state: any) => state.auth);
  const token = useSelector((state: any) => state.auth.token);
  const favorites = userData?.user.favorite;
  const [favoriteRecipes, setFavoriteRecipes] = useState<any[]>([]);
  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] = useLazyGetRecipeIdQuery();

  useEffect(() => {
    const fetchFavorites = async () => {
      const recipes: any[] = [];
      if (!favorites) {
        setFavoriteRecipes([]);
        return;
      }
      for (const id of favorites) {
        const response = await fetchOne(id);
        recipes.push(response.data);
      }
      setFavoriteRecipes(recipes);
    };
    fetchFavorites();
  }, [fetchOne, favorites]);

  if (!userData) {
    return <NotRegister />;
  }
  favoriteRecipes.shift()
  return <Favourite data={favoriteRecipes} isLoading={isLoading}/>;
};
