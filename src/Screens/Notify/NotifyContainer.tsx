import { Notify } from "./Notify";
import React, { useState, useEffect } from "react";
import { useLazyGetUserQuery } from "@/Services";

export const NotifyContainer = () => {
  const [userId, setUserId] = useState("9");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetUserQuery();

  useEffect(() => {
    fetchOne(userId);
  }, [fetchOne, userId]);

  return <Notify data={data} isLoading={isLoading} />;
};
