import React, { type FC } from "react";
import type { IMovie } from "../../models/IMovie";
import MovieCard from "../movie-card/MovieCard";

interface IMoviesListProps {
  movies: IMovie[];
}

const MoviesList: FC<IMoviesListProps> = ({ movies }) => {
  return (
    <div className="py-4 pt-2 text-center">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MoviesList;
