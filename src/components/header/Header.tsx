import MovieFilter from "../movie-filter/MovieFilter";
import Paginator from "../paginator/Paginator";

const Header = () => {
  return (
    <div className="flex flex-wrap justify-center gap-4 pb-6 border-b border-b-gray-300">
      <MovieFilter />
      <Paginator />
    </div>
  );
};

export default Header;
