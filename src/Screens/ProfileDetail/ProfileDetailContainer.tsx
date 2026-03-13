import { ProfileDetail } from "./ProfileDetail";
import React, { useState, useEffect } from "react";
import {useGetRecipeQuery, useLazyGetRecipeQuery} from "@/Services";
import {getRecipeRequest} from "@/Types";

export const ProfileDetailContainer = () => {
 // const [userId, setUserId] = useState("1");

  const { data, isLoading } = useGetRecipeQuery({
    page: 1,
    limit: 10
  });


  return <ProfileDetail data={data ?? []} isLoading={isLoading} />;
};
