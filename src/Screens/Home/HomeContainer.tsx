import { Home } from "./Home";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/Navigation";
import { RootScreens } from "..";
import { useSelector } from "react-redux";
import { useTypedSelector } from "@/Store";

import CategoriesData from './CategoriesData'



export const HomeContainer = () => {
  //const userId = useTypedSelector(state => state.home.userId)
  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetRecipeQuery();

  useEffect(() => {
    fetchOne({});
  }, [fetchOne]);


  useEffect(() => {
    if (isSuccess) {

    }
  }, []);

  return <Home data={data} isLoading={isLoading} dataCategories={CategoriesData} />
};
