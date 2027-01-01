import { useCallback, useState, type KeyboardEventHandler } from "react";
import { useAppDispatch, actions, useAppSelector } from "../../store/store";

const Search = () => {
  const [timerId, setTimerId] = useState<number>();
  const search = useAppSelector((state) => state.search.search);
  const dispatch = useAppDispatch();
  const { setSearch } = actions;

  const onKeyDownHandler: KeyboardEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      if (timerId) {
        clearTimeout(timerId);
      }

      const input = e.target as HTMLInputElement;

      const id = setTimeout(() => {
        dispatch(setSearch(input.value));
      }, 1500);

      setTimerId(id);
    },
    [dispatch, setSearch, timerId],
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
