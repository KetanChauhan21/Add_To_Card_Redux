import { createSelector, createSlice } from "@reduxjs/toolkit";

const cardSlice = createSlice({
  name: "Card",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const getItemSelector = createSelector(
  (state) => state.card,
  (state) => state,
);

export const { addItem } = cardSlice.actions;

export default cardSlice.reducer;
