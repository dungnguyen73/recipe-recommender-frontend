import { CameraScreen } from "./CameraScreen";
import React, { useState, useEffect } from "react";
import { useLazyGetUserQuery } from "@/Services";

export const CameraContainer = () => {
  const [userId, setUserId] = useState("9");

  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazyGetUserQuery();

  useEffect(() => {
    fetchOne(userId);
  }, [fetchOne, userId]);

  return <CameraScreen data={data} isLoading={isLoading} />;
};
