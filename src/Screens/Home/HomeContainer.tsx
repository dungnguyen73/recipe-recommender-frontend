import { Home } from "./Home";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/Navigation";
import { RootScreens } from "..";
import { useSelector } from "react-redux";

import CategoriesData from './CategoriesData'



export const HomeContainer = () => {
  const { userData, ...rest } = useSelector((state: any) => state.auth);

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetRecipeQuery(    );
  const [limit] = useState(15);
  const [page] = useState(Math.floor(Math.random() * 100) + 1);

  useEffect(() => {
    fetchOne({limit,page,
      recipe_preference: userData?.recipe_preference,
    });
  }, [fetchOne]);


  useEffect(() => {
    if (isSuccess) {

    }
  }, []);

  return <Home data={data} isLoading={isLoading} dataCategories={CategoriesData} />
};
