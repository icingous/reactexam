import { Outlet, useLocation } from "react-router";
import { useContext } from "react";
import MoviesContext from "../contexts/movies-context/MoviesContext";
import Loader from "../components/loader/Loader";
import type { IMovie } from "../models/IMovie";

const isMovie = (value: unknown): value is IMovie => {
  return (
    // eslint-disable-next-line no-prototype-builtins
    typeof value === "object" && value !== null && value.hasOwnProperty("title")
  );
};

const MainLayout = () => {
  const { isLoading } = useContext(MoviesContext);
  const { state } = useLocation();
  const title = isMovie(state) ? `TMDB - ${state.title}` : "TMDB - Movies";

  return (
    <div className="flex flex-col min-h-[calc(100vh-60px)]">
      <h1 className="text-center">{title}</h1>
      {isLoading && <Loader />}
      <Outlet />
    </div>
  );
};

export default MainLayout;
