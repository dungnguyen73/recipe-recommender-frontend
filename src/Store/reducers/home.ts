import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "home",
  initialState: { theme: null, darkMode: null, userId: '' },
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
    setUser: (state, { payload: {userId} }) => {
      console.log(333,userId);
      
      state.userId = userId;
    }
  },
});

export const { actionA, actionB, setUser } = slice.actions;

export const homeReducers = slice.reducer;
