const Search = () => {
  return (
    <div className="flex flex-col">
      <label htmlFor="search">Title</label>
      <input
        id="search"
        name="search"
        className="min-w-4 border rounded-sm p-0.5 pl-1"
      />
    </div>
  );
};

export default Search;
