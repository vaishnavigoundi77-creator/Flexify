import React from "react";
import { useFavorites } from "../context/FavoritesContext";
import { useNavigate } from "react-router-dom";
import "./Favorites.css";

function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <>
      <button className="back-btn" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>

      <div className="movie-container">
        {favorites.length === 0 && <h2>No favorites yet</h2>}

        {favorites.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img src={movie.Poster} alt={movie.Title} />
            <div className="movie-info">
              <h4>{movie.Title}</h4>
              <button onClick={() => removeFromFavorites(movie.imdbID)}>
                ❌ Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Favorites;
