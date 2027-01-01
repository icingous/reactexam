import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type MovieTotals = {
  pages: number;
  results: number;
};
const initialState: MovieTotals = { pages: 1, results: 0 };

const slice = createSlice({
  name: "totals",
  initialState,
  reducers: {
    setTotals: (state, action: PayloadAction<MovieTotals>) => {
      const { pages, results } = action.payload;

      state.pages = pages;
      state.results = results;
    },
  },
});

export default slice;
