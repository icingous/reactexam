import { useCallback, useEffect } from "react";
import services from "../service/api.service";
import { QUERY_KEYS } from "../constants/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import MoviesList from "../components/movies-list/MoviesList";
import Header from "../components/header/Header";
import { useAppDispatch, useAppSelector, actions } from "../store/store";

const MoviesPage = () => {
  const { movies: movieService } = services;
  const dispatch = useAppDispatch();
  const { page, genre, search, lastSuccessfulSearchParams } = useAppSelector(
    (state) => state.search,
  );

  const [query, setQuery] = useSearchParams();
  const {
    setIsLoading,
    setPage,
    setQuery: setQueryParams,
    setTotals,
    setLastSuccessfulSearchParams,
  } = actions;

  useEffect(() => {
    const _genre = query.get("genre");
    const genre = _genre
      ? isNaN(Number(_genre))
        ? undefined
        : +_genre
      : undefined;
    const page = Number(query.get("page") || 1);
    const search = query.get("search") || undefined;

    dispatch(setQueryParams({ genre, page, search }));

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

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [QUERY_KEYS.MOVIES_KEY, page, genre, search],
    queryFn: fetcher,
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
    dispatch(setIsLoading(isLoading || isFetching));
  }, [dispatch, isLoading, setIsLoading, isFetching]);

  useEffect(() => {
    if (data) {
      const { total_pages, total_results, page } = data;

      dispatch(setPage(page));
      dispatch(
        setTotals({
          pages: total_pages,
          results: total_results,
        }),
      );

      dispatch(setLastSuccessfulSearchParams({ genre, page, search }));
    }
  }, [
    dispatch,
    data,
    genre,
    search,
    setPage,
    setTotals,
    setLastSuccessfulSearchParams,
  ]);

  if (error) {
    dispatch(setQueryParams(lastSuccessfulSearchParams || { page: 1 }));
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
