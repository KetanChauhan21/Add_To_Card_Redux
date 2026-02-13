import { configureStore } from "@reduxjs/toolkit";
import cardReducer from "./slices/cardSlices";

export const store = configureStore({
  reducer: {
    card: cardReducer,
  },
  devTools:true
});
