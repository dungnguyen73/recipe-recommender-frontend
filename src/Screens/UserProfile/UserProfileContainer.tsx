import { UserProfile } from "./UserProfile";
import React, { useState, useEffect } from "react";
import { useLazyGetUserQuery } from "@/Services";

export const UserProfileContainer = () => {
  const [userId, setUserId] = useState("9");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetUserQuery();

  useEffect(() => {
    fetchOne(userId);
  }, [fetchOne, userId]);

  return <UserProfile data={data} isLoading={isLoading} />;
};
