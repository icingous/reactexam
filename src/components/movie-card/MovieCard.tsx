import { type FC } from "react";
import type { IMovie } from "../../models/IMovie";
import { Link } from "react-router";
import PosterPreview from "../poster-preview/PosterPreview";
import MovieInfo from "../movie-info/MovieInfo";

interface IMovieCardProps {
  movie: IMovie;
}

const MovieCard: FC<IMovieCardProps> = ({ movie }) => {
  const { id, poster_path } = movie;

  return (
    <Link
      to={`/movie/${id}`}
      state={movie}
      className="inline-block relative m-2 p-4 border rounded-md w-120 h-140 overflow-hidden text-white"
    >
      <PosterPreview posterPath={poster_path} />
      <MovieInfo movie={movie} />
    </Link>
  );
};

export default MovieCard;
