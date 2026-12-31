import {
  useCallback,
  useContext,
  useState,
  type KeyboardEventHandler,
} from "react";
import MoviesContext from "../../contexts/movies-context/MoviesContext";

const Search = () => {
  const [timerId, setTimerId] = useState<number>();

  const { dispatch, search } = useContext(MoviesContext);
  const onKeyDownHandler: KeyboardEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      if (timerId) {
        clearTimeout(timerId);
      }

      const input = e.target as HTMLInputElement;

      const id = setTimeout(() => {
        dispatch({ type: "SEARCH", payload: input.value });
      }, 1500);

      setTimerId(id);
    },
    [dispatch, timerId],
  );

  return (
    <div className="flex flex-col">
      <label htmlFor="search">Title</label>
      <input
        id="search"
        name="search"
        className="min-w-4 border rounded-sm p-0.5 pl-1"
        onKeyDown={onKeyDownHandler}
        defaultValue={search}
      />
    </div>
  );
};

export default Search;
