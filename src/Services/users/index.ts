import { User } from "@/Types/UserTypes";
import { API } from "../base";

const userApi = API.injectEndpoints({
  endpoints: (build) => ({
    getUser: build.query<User, string>({
      query: (id) => `users/${id}`,
    }),
    addFavoriteRecipe: build.mutation<User, { id: string, favorite: number[], token: string }>({
      query: ({ id, favorite ,token}) => {
        return {
          url: `users/${id}/favorites`,
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`, 
            "Content-Type": "application/json",
          },
          body: {
            id,
            favorite
          },
        };
      }
    }),
    removeFavoriteRecipe: build.mutation<User, { id: string, favorite: number[],token: string }>({
      query: ({ id, favorite,token }) => {
        return {
          url: `users/${id}/unFavorites`,
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`, 
            "Content-Type": "application/json",
          },
          body: {
            id,
            favorite,
          },
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetUserQuery, useAddFavoriteRecipeMutation, useRemoveFavoriteRecipeMutation } = userApi;
