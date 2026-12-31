import { useCallback, useContext } from "react";
import MoviesContext from "../../contexts/movies-context/MoviesContext";

const Paginator = () => {
  const { totals, dispatch } = useContext(MoviesContext);

  const goFirst = useCallback(() => {
    dispatch({ type: "PAGE", payload: 1 });
  }, [dispatch]);
  const goPrev = useCallback(() => {
    if (!totals) return;

    dispatch({ type: "PAGE", payload: totals.page - 1 });
  }, [dispatch, totals]);

  const goNext = useCallback(() => {
    if (!totals) return;

    dispatch({ type: "PAGE", payload: totals.page + 1 });
  }, [dispatch, totals]);

  const goLast = useCallback(() => {
    if (!totals) return;

    dispatch({ type: "PAGE", payload: totals.pages });
  }, [dispatch, totals]);

  return (
    totals && (
      <div className="flex items-center gap-4 self-end">
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goFirst}
          disabled={totals.page === 1}
        >
          {"<<"}
        </button>
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goPrev}
          disabled={totals.page === 1}
        >
          {"<"}
        </button>
        {totals.page}
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goNext}
          disabled={totals.page === totals.pages}
        >
          {">"}
        </button>
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goLast}
          disabled={totals.page === totals.pages}
        >
          {">>"}
        </button>
      </div>
    )
  );
};

export default Paginator;
