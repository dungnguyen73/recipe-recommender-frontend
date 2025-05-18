import { User, RecipeRating, UpdateUserPreferenceRequest } from "@/Types/UserTypes";
import { API } from "../base";

const userApi = API.injectEndpoints({
  endpoints: (build) => ({
    getUser: build.query<User, {id: string, token: string}>({
      query: ({id, token}) => {
        return {
          url: `users/${id}`,
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        };
      }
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
    ratingRecipe: build.mutation<User,{userId:string, rating:number,comment:string,recipeId: number,token:string}>({
      query:({userId,rating,comment,recipeId, token}) =>{
        return{
          url:`users/${userId}/ratings`,
          method:"POST",
          headers:{
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body:{
            userId,
            rating,
            comment,
            recipeId
          },
        };
      },
    }),
    userClick: build.mutation<User,{userId:string, recipeId:number, token: string }>({
      query:({userId,recipeId, token}) =>{
        return{
          url:`users/${userId}/clickNumber`,
          method:"POST",
          headers:{
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body:{
            userId,
            recipeId
          }
        }
      }
    }),
    getRating: build.query<RecipeRating, { userId: string, recipeId: number, token: string }>({
      query: ({ userId, recipeId, token }) => {
        return {
          url: `users/${userId}/recipeRating/${recipeId}`,
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        };
      }
    }),
    updateUserPreference: build.mutation<User, UpdateUserPreferenceRequest>({
      query: ({ id, userPreference, token }) => ({
        url: `users/${id}/preferences`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: userPreference,
      })
  }),
  }),
});

export const { 
  useLazyGetUserQuery,
  useAddFavoriteRecipeMutation, 
  useRemoveFavoriteRecipeMutation, 
  useRatingRecipeMutation, 
  useUserClickMutation, 
  useGetRatingQuery,
  useUpdateUserPreferenceMutation,
} 
  = userApi;
