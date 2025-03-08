import { InsertIngredients } from "./InsertIngredients";
import React, { useState, useEffect } from "react";
import { useLazyGetUserQuery } from "@/Services";

export const InsertIngredientsContainer = () => {


  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetUserQuery();


  return <InsertIngredients data={data} isLoading={isLoading} />;
};
