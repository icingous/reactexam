import { Fragment, type FC } from "react";
import type { IMovie } from "../../models/IMovie";
import { useQueryClient } from "@tanstack/react-query";
import type { IGenre } from "../../models/IGenre";
import { QUERY_KEYS } from "../../constants/queryKeys";
import GenreBadge from "../genre/GenreBadge";
import ReactStarsRating from "react-awesome-stars-rating";

type MovieInfoProps = {
  movie: IMovie;
};

const MovieInfo: FC<MovieInfoProps> = ({ movie }) => {
  const {
    genre_ids,
    title,
    original_language,
    original_title,
    overview,
    popularity,
    release_date,
    vote_average,
  } = movie;

  const genres = useQueryClient().getQueryData<IGenre[]>([
    QUERY_KEYS.GENRES_KEY,
  ]);

  const info = {
    genres: genres
      ?.filter(({ id }) => genre_ids.includes(id))
      .map(({ name }) => name),
    title,
    original_language,
    original_title,
    overview,
    popularity,
    release_date,
    vote_average,
  };

  const { genres: genreBadges, vote_average: rating, ...rest } = info;

  return (
    <div>
      <div className="absolute top-0 left-0 w-full h-full bg-slate-800 opacity-70"></div>
      <div className="absolute top-0 left-0 w-full h-full z-1 grid grid-cols-2 p-4 content-start text-sm items-baseline">
        <>
          <span className="text-right pr-1">genre</span>
          {genreBadges && (
            <div className="pl-1">
              <GenreBadge
                genres={genreBadges}
                bgColor="goldenrod"
                color="white"
              />
            </div>
          )}
        </>
        {Object.entries(rest).map(([key, value]) => (
          <Fragment key={key}>
            <span className="text-right pr-1">{key}</span>
            <span className="text-left pl-1">{value}</span>
          </Fragment>
        ))}
        <>
          <span className="text-right pr-1 self-center">rating</span>
          <div className="text-left pl-1">
            <ReactStarsRating
              value={rating / 2}
              primaryColor="goldenrod"
              secondaryColor="grey"
              readOnly
            />
          </div>
        </>
      </div>
    </div>
  );
};

export default MovieInfo;
