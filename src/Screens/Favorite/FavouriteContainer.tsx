import { Favourite } from "./Favourite";
import React, { useState, useEffect } from "react";
import { useLazyGetUserQuery } from "@/Services";

export const FavouriteContainer = () => {
  const [userId, setUserId] = useState("9");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetUserQuery();

  useEffect(() => {
    fetchOne(userId);
  }, [fetchOne, userId]);

  return <Favourite data={data} isLoading={isLoading} />;
};
