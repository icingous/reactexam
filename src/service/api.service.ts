import type { IGenre } from "../models/IGenre";
import type { IMovie } from "../models/IMovie";
import type { IPaginatedResponse } from "../models/IPaginatedResponse";
import axiosInstance from "./service.base";

const services = {
  movies: {
    getMovies(
      {
        page,
        genre,
        // search,
      }: {
        page?: number;
        genre?: number;
        search?: string;
      } = { page: 1 },
    ): Promise<IPaginatedResponse<IMovie>> {
      return axiosInstance
        .get(
          `/discover/movie?page=${page}&include_adult=false&include_video=false&language=en-US&sort_by=popularity.desc${genre ? `&with_genres=${genre}` : ""}`, // ${search ? `&with_keywords=${search.toLowerCase()}` : ""},
        )
        .then((res) => res.data);
    },
    getGenres(): Promise<IGenre[]> {
      return axiosInstance
        .get("/genre/movie/list?language=en")
        .then((res) => res.data?.genres);
    },
  },
};

export default services;
