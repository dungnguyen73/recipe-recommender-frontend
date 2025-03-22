import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "home",
  initialState: { theme: null, darkMode: null, recipeId: '', searchKey: '', ingredientId: [] as string[] },
  reducers: {
    actionA: (state, { payload: { theme, darkMode } }) => {
      if (typeof theme !== "undefined") {
        state.theme = theme;
      }
      if (typeof darkMode !== "undefined") {
        state.darkMode = darkMode;
      }
    },
    actionB: (state, { payload: { theme, darkMode } }) => {
      if (!state.theme) {
        state.theme = theme;
        state.darkMode = darkMode;
      }
    },
    setRecipe: (state, { payload: { recipeId } }) => {
      state.recipeId = recipeId;
    },
    setSearchKey: (state, { payload: { searchKey } }) => {
      state.searchKey = searchKey
    },
    setIngredients: (state, { payload }) => {
      const nameKey = payload.ingredientId;

      if (state.ingredientId.includes(nameKey)) {
        state.ingredientId = state.ingredientId.filter(oldId => oldId !== nameKey);
      }
      else {
        state.ingredientId.push(nameKey);
      }
    },
    clearIngredients: (state) => {
      state.ingredientId = [];
    },
  },
});

export const { actionA, actionB, setRecipe, setSearchKey, setIngredients, clearIngredients } = slice.actions;

export const homeReducers = slice.reducer;
