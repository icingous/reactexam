import { useCallback } from "react";
import { useAppDispatch, actions, useAppSelector } from "../../store/store";

const Paginator = () => {
  const { setPage } = actions;
  const totals = useAppSelector((state) => state.totals);
  const page = useAppSelector((state) => state.search.page);
  const dispatch = useAppDispatch();

  const goFirst = useCallback(() => {
    dispatch(setPage(1));
  }, [dispatch, setPage]);

  const goPrev = useCallback(() => {
    dispatch(setPage(page - 1));
  }, [dispatch, page, setPage]);

  const goNext = useCallback(() => {
    dispatch(setPage(page + 1));
  }, [dispatch, page, setPage]);

  const goLast = useCallback(() => {
    if (!totals) return;

    dispatch(setPage(totals.pages));
  }, [dispatch, setPage, totals]);

  return (
    totals && (
      <div className="flex items-center gap-4 self-end">
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goFirst}
          disabled={page === 1}
        >
          {"<<"}
        </button>
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goPrev}
          disabled={page === 1}
        >
          {"<"}
        </button>
        {page}
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goNext}
          disabled={page === totals.pages}
        >
          {">"}
        </button>
        <button
          className="cursor-pointer hover:font-bold disabled:text-gray-300"
          onClick={goLast}
          disabled={page === totals.pages}
        >
          {">>"}
        </button>
      </div>
    )
  );
};

export default Paginator;
