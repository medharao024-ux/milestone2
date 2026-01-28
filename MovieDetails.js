import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const API_KEY = "217e95d2";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", display: "flex", gap: "20px" }}>
      <img src={movie.Poster} alt={movie.Title} style={{ width: "300px" }} />

      <div>
        <h2>{movie.Title}</h2>
        <p><b>Plot:</b> {movie.Plot}</p>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Actors:</b> {movie.Actors}</p>
        <p><b>IMDb Rating:</b> {movie.imdbRating}</p>
        <p><b>Runtime:</b> {movie.Runtime}</p>
      </div>
    </div>
  );
}

export default MovieDetails;
