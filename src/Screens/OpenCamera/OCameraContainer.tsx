import { default as UCamera } from "./UCamera";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";

export const OCameraContainer = () => {
  const [userId, setUserId] = useState("9");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetRecipeQuery();

  // useEffect(() => {
  //   fetchOne(userId);
  // }, [fetchOne, userId]);

  return <UCamera  isLoading={isLoading} />;
};
