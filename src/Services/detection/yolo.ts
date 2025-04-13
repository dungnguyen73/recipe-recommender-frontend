import { Config } from "@/Config";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {  Detect } from "@/Types";
export const detectYolo = createApi({
    reducerPath: 'detectYolo',
    baseQuery: fetchBaseQuery({ baseUrl: Config.NEW_API_URL }),
    endpoints: (build) => ({
      detectImage: build.mutation<any, { image: string }>({
        query: (imageUrl:{image:string}) => ({
          url: '/detection/v3',
          method: 'POST',
          body: imageUrl,
        }),
      }),
    }),
  });

export const { useDetectImageMutation: useDetectImageMutationYolo } = detectYolo;