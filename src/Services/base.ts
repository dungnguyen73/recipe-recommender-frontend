import { Config } from "@/Config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BaseQueryApi } from "@reduxjs/toolkit/dist/query/baseQueryTypes";
import {
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({ baseUrl: Config.API_URL });

const baseQueryAuth = fetchBaseQuery({
  baseUrl: Config.API_URL,
  prepareHeaders: async (headers, { getState }) => {
    const token = await AsyncStorage.getItem('token'); 
    if (token) {
      headers.set('Authorization', `Bearer ${token}`); 
    }
    return headers;
  },
});

const baseQueryWithInterceptor = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: {}
) => {
  const result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    
  }
  return result;
};


const baseQueryWithAuth = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: {}
) => {
  let result = await baseQueryAuth(args, api, extraOptions);

  
  if (result.error && (result.error as FetchBaseQueryError).status === 401) {
    console.log("Unauthorized request. Redirecting to login...");
    
    await AsyncStorage.removeItem('token');
    
  }

  return result;
};


export const API = createApi({
  baseQuery: baseQueryWithInterceptor,
  endpoints: () => ({}),
});

export const APIwithAuth = createApi({
  baseQuery: baseQueryWithAuth,
  reducerPath: 'queryWithAuth',
  endpoints: () => ({}),
})
