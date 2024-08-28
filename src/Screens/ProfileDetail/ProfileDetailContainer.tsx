import { ProfileDetail } from "./ProfileDetail";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery } from "@/Services";

export const ProfileDetailContainer = () => {
 // const [userId, setUserId] = useState("1");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
  useLazyGetRecipeQuery();

  useEffect(() => {
    fetchOne();
  }, [fetchOne]);

  return <ProfileDetail data={data} isLoading={isLoading} />;
};
