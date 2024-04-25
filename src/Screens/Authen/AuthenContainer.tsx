import { Authen } from "./Authen";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";

export const AuthenContainer = () => {
 // const [userId, setUserId] = useState("1");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
  useLazyGetRecipeQuery();

  useEffect(() => {
    fetchOne();
  }, [fetchOne]);

  return <Authen data={data} isLoading={isLoading} />;
};
