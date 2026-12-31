import { useContext, type SubmitEventHandler } from "react";
import GenreList from "../genre/GenreList";
import Search from "../search/Search";
import MoviesContext from "../../contexts/movies-context/MoviesContext";

const MovieFilter = () => {
  const { dispatch, isLoading } = useContext(MoviesContext);

  const onSubmitHandler: SubmitEventHandler<HTMLFormElement> = (e) => {
    const form: HTMLFormElement = e.target;

    e.preventDefault();

    const genre = +form.genre.value;

    dispatch({ type: "GENRE", payload: genre ? genre : undefined });
    dispatch({ type: "SEARCH", payload: form.search.value });
  };

  return (
    <form className=" mr-auto" onSubmit={onSubmitHandler}>
      <fieldset className="flex flex-wrap gap-4 " disabled={isLoading}>
        <GenreList />
        <Search />
      </fieldset>
    </form>
  );
};

export default MovieFilter;
