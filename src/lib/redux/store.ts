import { configureStore } from "@reduxjs/toolkit";
import shoppingReducer from "./shoppingSlice";

export const makeStore = () =>
  configureStore({
    reducer: { shopping: shoppingReducer },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
