import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("favorites")) || []);
  }, []);

  return (
    <div>
      <h1 style={{ padding: "20px" }}>❤️ Favorites</h1>
      <div className="movie-container">
        {favorites.length === 0 && <p>No favorites yet.</p>}
        {favorites.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;