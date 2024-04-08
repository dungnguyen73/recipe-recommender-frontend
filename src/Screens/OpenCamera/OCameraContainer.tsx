import { OCamera } from "./OCamera";
import React, { useState, useEffect } from "react";
import { useLazyGetUserQuery } from "@/Services";

export const OCameraContainer = () => {
  const [userId, setUserId] = useState("9");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetUserQuery();

  useEffect(() => {
    fetchOne(userId);
  }, [fetchOne, userId]);

  return <OCamera data={data} isLoading={isLoading} />;
};
