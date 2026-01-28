function Favorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const removeMovie = (id) => {
    const updated = favorites.filter((m) => m.imdbID !== id);
    localStorage.setItem("favorites", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div className="container">
      <h2>Favorite Movies</h2>
      <div className="grid">
        {favorites.map((movie) => (
          <div key={movie.imdbID} className="card">
            <img src={movie.Poster} alt={movie.Title} />
            <h4>{movie.Title}</h4>
            <button onClick={() => removeMovie(movie.imdbID)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;