import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: { isLoading: boolean } = { isLoading: false };

const slice = createSlice({
  name: "isLoading",
  initialState,
  reducers: {
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export default slice;
