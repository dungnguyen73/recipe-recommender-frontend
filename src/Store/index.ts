import { API, APIwithAuth } from "@/Services/base";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import { homeReducers, themeReducers, authReducers } from "./reducers";
import { TypedUseSelectorHook, useSelector } from "react-redux";
import { spoonacularApi, detectYolo, rSAPI, fetchRecipeById, detectOpenAI } from "@/Services";
import { detectAPI } from "@/Services/detection/roboflow";

const reducers = combineReducers({
  api: API.reducer,
  theme: themeReducers,
  home: homeReducers,
  auth: authReducers,
  [APIwithAuth.reducerPath]: APIwithAuth.reducer,
  [spoonacularApi.reducerPath]: spoonacularApi.reducer,
  [detectYolo.reducerPath]: detectYolo.reducer,
  [rSAPI.reducerPath]: rSAPI.reducer,
  [detectAPI.reducerPath]: detectAPI.reducer,
  [fetchRecipeById.reducerPath]: fetchRecipeById.reducer,
  [detectOpenAI.reducerPath]: detectOpenAI.reducer,
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["theme"],
};

const persistedReducer = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => {
    const middlewares = getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        warnAfter: 100,
      },
    })
      .concat(
        API.middleware,
        APIwithAuth.middleware,
        spoonacularApi.middleware,
        detectYolo.middleware,
        rSAPI.middleware,
        detectAPI.middleware,
        fetchRecipeById.middleware,
        detectOpenAI.middleware,
      )
      ;

    return middlewares;
  },
});

type RootState = ReturnType<typeof store.getState>;
export const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector;

const persistor = persistStore(store);

setupListeners(store.dispatch);

export { store, persistor };
