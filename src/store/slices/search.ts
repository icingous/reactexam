import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type MovieSearchType = {
  page: number;
  genre?: number;
  search?: string;
  lastSuccessfulSearchParams?: {
    page: number;
    genre?: number;
    search?: string;
  };
};

const initialState: MovieSearchType = {
  page: 1,
  lastSuccessfulSearchParams: { page: 1 },
};

const slice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setGenre: (state, action: PayloadAction<number | undefined>) => {
      state.genre = action.payload;
    },
    setSearch: (state, action: PayloadAction<string | undefined>) => {
      state.search = action.payload;
    },
    setQuery: (state, action: PayloadAction<MovieSearchType>) => {
      const { page, genre, search } = action.payload;

      state.page = page;
      state.genre = genre;
      state.search = search;
    },
    setLastSuccessfulSearchParams: (
      state,
      action: PayloadAction<MovieSearchType>,
    ) => {
      state.lastSuccessfulSearchParams = action.payload;
    },
  },
});

export default slice;
