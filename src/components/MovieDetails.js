import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

const API_KEY = "b5e63a56";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();

  const isFavorite = favorites.some((fav) => fav.imdbID === id);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <div style={{ padding: "20px" }}>Loading...</div>;

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "1rem",
          padding: "8px 14px",
          backgroundColor: "#ff4d4d",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <img
          src={
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
          style={{ width: "300px", borderRadius: "10px" }}
        />

        <div style={{ maxWidth: "600px", color: "black" }}>
          <h1>{movie.Title}</h1>
          <p>⭐ {movie.imdbRating}</p>
          <p>{movie.Plot}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Released:</b> {movie.Released}</p>

          <button
            onClick={() =>
              isFavorite
                ? removeFromFavorites(movie.imdbID)
                : addToFavorites(movie)
            }
            style={{
              marginTop: "1rem",
              padding: "8px 14px",
              backgroundColor: "#ff4d4d",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            {isFavorite ? "❌ Remove from Favorites" : "❤️ Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
