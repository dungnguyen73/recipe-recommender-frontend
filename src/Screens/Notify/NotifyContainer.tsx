import { Notify } from "./Notify";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";

export const NotifyContainer = () => {
 // const [userId, setUserId] = useState("1");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
  useLazyGetRecipeQuery();

  // useEffect(() => {
  //   fetchOne();
  // }, [fetchOne]);

  return <Notify data={data ?? []} isLoading={isLoading} />;
};
