// import React, { useEffect } from "react";
// import services from "../service/api.service";

import { useLocation } from "react-router";
import PosterPreview from "../components/poster-preview/PosterPreview";
import type { IMovie } from "../models/IMovie";
import MovieInfo from "../components/movie-info/MovieInfo";

const MoviePage = () => {
  const { state } = useLocation();
  const movie: IMovie = state;
  const { backdrop_path, poster_path } = movie;

  return (
    <div
      className="flex-1 flex flex-col flex bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${backdrop_path})`,
      }}
    >
      <div className="m-auto relative p-4 border rounded-md w-120 h-140 overflow-hidden text-white">
        <PosterPreview posterPath={poster_path} />
        <MovieInfo movie={movie} />
      </div>
    </div>
  );
};

export default MoviePage;
