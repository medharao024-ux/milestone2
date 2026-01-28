function SearchBar({ onSearch }) {
  return (
    <div className="search">
      <input type="text" placeholder="Search movies..." />
      <button>Search</button>
    </div>
  );
}

export default SearchBar;