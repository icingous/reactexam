import type { FC } from "react";

type GenreBadgeProps = {
  genres: string[];
  color: string;
  bgColor: string;
};

const GenreBadge: FC<GenreBadgeProps> = ({ genres, color: color, bgColor }) => {
  return (
    <div className="flex flex-wrap gap-0.5">
      {genres.map((genre) => (
        <div
          key={genre}
          className="p-0.5 rounded-sm"
          style={{ color, background: bgColor }}
        >
          {genre}
        </div>
      ))}
    </div>
  );
};

export default GenreBadge;
