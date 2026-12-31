import { useQuery } from "@tanstack/react-query";
import services from "../../service/api.service";
import { QUERY_KEYS } from "../../constants/queryKeys";
import { useCallback, useEffect, type ChangeEvent } from "react";
import { useContext } from "react";
import MoviesContext from "../../contexts/movies-context/MoviesContext";

const GenreList = () => {
  const { dispatch, genre } = useContext(MoviesContext);
  const {
    data: genres,
    isLoading,
    error,
  } = useQuery({
    queryKey: [QUERY_KEYS.GENRES_KEY],
    queryFn: services.movies.getGenres,
    staleTime: Infinity,
  });

  useEffect(() => {
    dispatch({ type: "IS_LOADING", payload: isLoading });
  }, [dispatch, isLoading]);

  const onChangeGenre = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => {
      const value = +e.target.value;

      dispatch({ type: "GENRE", payload: value > 0 ? value : undefined });
    },
    [dispatch],
  );

  if (error) {
    console.error(error);
  }

  return (
    <div className="flex flex-col">
      <label htmlFor="genre">Genre</label>
      <select
        id="genre"
        name="genre"
        className="p-0.5 border rounded-sm cursor-pointer"
        onChange={onChangeGenre}
        value={genre}
      >
        <option value={0}>select a genre ...</option>
        {genres?.map(({ id, name }) => (
          <option key={id} value={id} className="cursor-pointer">
            {name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default GenreList;
