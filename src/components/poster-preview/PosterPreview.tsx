import { type FC } from "react";

type PosterPreviewProps = {
  posterPath: string;
};

const PosterPreview: FC<PosterPreviewProps> = ({ posterPath }) => {
  return (
    <img
      src={`https://image.tmdb.org/t/p/original${posterPath}`}
      alt="image"
      className="absolute top-0 left-0 w-full h-full object-cover object-center"
    />
  );
};

export default PosterPreview;
