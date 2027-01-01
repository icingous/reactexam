import { configureStore } from "@reduxjs/toolkit";
import { searchSlice, isLoadingSlice, totalsSlice } from "./slices";
import { useDispatch, useSelector } from "react-redux";

const store = configureStore({
  reducer: {
    search: searchSlice.reducer,
    isLoading: isLoadingSlice.reducer,
    totals: totalsSlice.reducer,
  },
});

export const actions = {
  ...searchSlice.actions,
  ...isLoadingSlice.actions,
  ...totalsSlice.actions,
};
export const useAppSelector =
  useSelector.withTypes<ReturnType<typeof store.getState>>();
export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();

export default store;
