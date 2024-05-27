import { API } from "../base";

export interface Geo {
  lat: string;
  lng: string;
}

export interface Address {
  city: string;
  geo: Geo;
  street: string;
  suite: string;
  zipcode: string;
}

export interface Company {
  bs: string;
  catchPhrase: string;
  name: string;
}

export interface User {
  address: Address;
  company: Company;
  email: string;
  id: number;
  name: string;
  phone: string;
  username: string;
  website: string;
}

const userApi = API.injectEndpoints({
  endpoints: (build) => ({
    getUser: build.query<User, string>({
      query: (id) => `users/${id}`,
    }),
    addFavoriteRecipe: build.mutation<User, { id: string, favorite: number[] }>({
      query: ({ id, favorite }) => ({
        url: `users/${id}/favorites`,
        method: "POST",
        body: {
          id,
          favorite
        }
      }),
    }),
    removeFavoriteRecipe: build.mutation<User, { id: string, favorite: number[] }>({
      query: ({ id, favorite }) => ({
        url: `users/${id}/unFavorites`,
        method: "POST",
        body: {
          id,
          favorite
        }
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useLazyGetUserQuery, useAddFavoriteRecipeMutation, useRemoveFavoriteRecipeMutation } = userApi;
