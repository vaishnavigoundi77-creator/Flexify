import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  // 🔥 If image fails → REMOVE CARD COMPLETELY
  if (imageError) return null;

  return (
    <div
      className="movie-card"
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      style={{
        cursor: "pointer",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        backgroundColor: "#111", // ensures card has dark bg
        color: "white",          // ✅ makes text visible in light/dark mode
      }}
    >
      <img
        src={movie.Poster}
        alt={movie.Title}
        onError={() => setImageError(true)}
        style={{
          width: "100%",
          display: "block",
          objectFit: "cover",
        }}
      />

      <div
        className="movie-info"
        style={{
          padding: "10px",
          backgroundColor: "rgba(0,0,0,0.7)", // dark overlay behind text
          color: "white",                      // text visible always
          textAlign: "center",
        }}
      >
        <h4 style={{ margin: "5px 0", fontSize: "16px" }}>{movie.Title}</h4>
        <p style={{ margin: "2px 0" }}>{movie.Year}</p>

        {movie.imdbRating && movie.imdbRating !== "N/A" && (
          <p style={{ margin: "2px 0" }}>⭐ {movie.imdbRating}</p>
        )}
      </div>
    </div>
  );
}

export default MovieCard;
