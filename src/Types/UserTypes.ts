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

export interface RecipeRating {
  userId: string;
  recipeId: number;
  rating: number;
  comment: string;
  timestamp: string;
}


export interface UpdateUserPreferenceRequest {
  id: string;
  userPreference: {
      userType: string;
      recipeOptions: string[];
      dietaryRestrictions: string[];
  },
  token: string 
}