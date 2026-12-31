import { useCallback, useEffect } from "react";
import services from "../service/api.service";

import { useContext } from "react";
import MoviesContext from "../contexts/movies-context/MoviesContext";
import { QUERY_KEYS } from "../constants/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import MoviesList from "../components/movies-list/MoviesList";
import Header from "../components/header/Header";

const MoviesPage = () => {
  const { movies: movieService } = services;
  const ctx = useContext(MoviesContext);
  const { dispatch, page, genre, search } = ctx;
  const [query, setQuery] = useSearchParams();

  useEffect(() => {
    const _genre = query.get("genre");
    const genre = _genre
      ? isNaN(Number(_genre))
        ? undefined
        : +_genre
      : undefined;
    const page = Number(query.get("page") || 1);
    const search = query.get("search") || undefined;

    dispatch({ type: "QUERY_CHANGE", payload: { genre, page, search } });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const values = Object.entries({ page, genre, search })
      .filter(([, value]) => value)
      .map(([key, value]) => [key, String(value)]);
    setQuery(Object.fromEntries(values));
  }, [page, genre, search, setQuery]);

  const fetcher = useCallback(
    () => movieService.getMovies({ genre, page, search }),
    [genre, page, search, movieService],
  );

  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.MOVIES_KEY, page, genre, search],
    queryFn: fetcher,
    staleTime: Infinity,
    select: (data) => {
      if (!search) return data;

      const { results } = data;
      const _search = search.toLowerCase();

      return {
        ...data,
        results: results.filter(({ title }) =>
          title.toLowerCase().includes(_search),
        ),
      };
    },
  });

  useEffect(() => {
    dispatch({ type: "IS_LOADING", payload: isLoading });
  }, [dispatch, isLoading]);

  useEffect(() => {
    if (data) {
      const { total_pages, total_results, page } = data;

      dispatch({ type: "PAGE", payload: page });
      dispatch({
        type: "TOTALS",
        payload: {
          page,
          pages: total_pages,
          results: total_results,
        },
      });

      dispatch({
        type: "LAST_SUCCESS",
        payload: { genre, page, search, isLoading: false },
      });
    }
  }, [dispatch, data, genre, search]);

  if (error) {
    dispatch({
      type: "RESTORE_LAST_SUCCESS",
      payload: undefined,
    });

    return <div>{String(error)}</div>;
  }

  return (
    data?.results && (
      <>
        <Header />
        <MoviesList movies={data?.results} />;
      </>
    )
  );
};

export default MoviesPage;
