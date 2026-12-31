import {
  createContext,
  useReducer,
  type ActionDispatch,
  type PropsWithChildren,
} from "react";

export type MoviesContextType = {
  genre?: number;
  movie?: number;
  page: number;
  search?: string;
  isLoading: boolean;
  totals?: {
    page: number;
    pages: number;
    results: number;
  };
  lastSuccess?: MoviesContextType;
};

const initialValue: MoviesContextType = {
  isLoading: false,
  page: 1,
};

type MoviesContextGenreAction = {
  type: "GENRE";
  payload: number | undefined;
};

type MoviesContextMovieAction = {
  type: "MOVIE";
  payload: number | undefined;
};

type MoviesContextPageAction = {
  type: "PAGE";
  payload: number;
};

type MoviesContextSearchAction = {
  type: "SEARCH";
  payload: string | undefined;
};

type MoviesContextIsLoadingAction = {
  type: "IS_LOADING";
  payload: boolean;
};

type MoviesContextTotalsAction = {
  type: "TOTALS";
  payload: {
    page: number;
    pages: number;
    results: number;
  };
};

type MoviesContextLastSuccessAction = {
  type: "LAST_SUCCESS";
  payload: MoviesContextType;
};

type MoviesContextRestoreLastSuccessAction = {
  type: "RESTORE_LAST_SUCCESS";
  payload: undefined;
};
type MoviesContextQueryChangeAction = {
  type: "QUERY_CHANGE";
  payload: {
    page: number;
    genre: number | undefined;
    search: string | undefined;
  };
};

type MoviesContextAction =
  | MoviesContextGenreAction
  | MoviesContextMovieAction
  | MoviesContextPageAction
  | MoviesContextSearchAction
  | MoviesContextIsLoadingAction
  | MoviesContextTotalsAction
  | MoviesContextLastSuccessAction
  | MoviesContextRestoreLastSuccessAction
  | MoviesContextQueryChangeAction;

const reducer = (
  state: MoviesContextType,
  action: MoviesContextAction,
): MoviesContextType => {
  const { type, payload } = action;

  switch (type) {
    case "GENRE":
      return { ...state, genre: payload ? payload : undefined };
    case "MOVIE":
      return { ...state, movie: payload };
    case "PAGE":
      return { ...state, page: payload };
    case "IS_LOADING":
      return { ...state, isLoading: payload };
    case "SEARCH":
      return { ...state, search: payload };
    case "TOTALS":
      return { ...state, totals: payload };
    case "LAST_SUCCESS":
      return { ...state, lastSuccess: payload };
    case "QUERY_CHANGE":
      return { ...state, ...payload };
    case "RESTORE_LAST_SUCCESS": {
      const { lastSuccess } = state;

      if (!lastSuccess) {
        return defaultValue;
      }

      return lastSuccess;
    }
    default: {
      const value: never = payload;
      throw new Error(
        `Invalid state change action has happend, ${String(value)} is an unexpected action payload`,
      );
    }
  }
};

interface IMoviesContextDispatcher {
  dispatch: ActionDispatch<[action: MoviesContextAction]>;
}

const defaultValue: MoviesContextType & IMoviesContextDispatcher = {
  ...initialValue,
  dispatch: () => {},
};

const MoviesContext = createContext<
  MoviesContextType & IMoviesContextDispatcher
>(defaultValue);

export function MoviesContextProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialValue);

  return (
    <MoviesContext.Provider value={{ ...state, dispatch }}>
      {children}
    </MoviesContext.Provider>
  );
}

export default MoviesContext;
