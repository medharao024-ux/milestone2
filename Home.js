import { useState } from "react";
import { Link } from "react-router-dom";

const API_KEY = "217e95d2";

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const searchMovies = async () => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
    );
    const data = await res.json();

    if (data.Response === "True") {
      setMovies(data.Search);
      setError("");
    } else {
      setError(data.Error);
      setMovies([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Movies</h2>

      <input
        type="text"
        placeholder="Enter movie name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchMovies}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {movies.map((movie) => (
          <Link
            to={`/movie/${movie.imdbID}`}
            key={movie.imdbID}
            style={{ textDecoration: "none", color: "black" }}
          >
            <div style={{ border: "1px solid #ccc", padding: "10px" }}>
              <img
                src={movie.Poster}
                alt={movie.Title}
                style={{ width: "100%", height: "300px" }}
              />
              <h4>{movie.Title}</h4>
              <p>{movie.Year}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
