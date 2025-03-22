import { Config } from "@/Config";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {  Detect } from "@/Types";
export const detectAPI = createApi({
    reducerPath: 'detectAPI',
    baseQuery: fetchBaseQuery({ baseUrl: Config.NEW_API_URL }),
    endpoints: (build) => ({
      detectImage: build.mutation<any, { image: string }>({
        query: (imageUrl:{image:string}) => ({
          url: '/detection/v2',
          method: 'POST',
          body: imageUrl,
        }),
      }),
    }),
  });

export const { useDetectImageMutation } = detectAPI;


export interface DetectionResponse  {

}