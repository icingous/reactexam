import { useContext, type SubmitEventHandler } from "react";
import GenreList from "../genre/GenreList";
import Search from "../search/Search";
import MoviesContext from "../../contexts/movies-context/MoviesContext";

const MovieFilter = () => {
  const { isLoading } = useContext(MoviesContext);

  const onSubmitHandler: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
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
