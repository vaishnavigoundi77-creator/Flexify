import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { useSearchParams } from "react-router-dom";

const API_KEY = "b5e63a56";
 // your API key
const defaultMovies = ["Avengers", "Batman", "Inception", "Joker", "Interstellar"];

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get("search");

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        const searchList = searchFromUrl ? [searchFromUrl] : defaultMovies;
        const movieMap = new Map();

        for (let title of searchList) {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}`
          );
          const data = await res.json();

          if (data.Response === "True" && Array.isArray(data.Search)) {
            for (let item of data.Search) {
              if (!movieMap.has(item.imdbID)) {
                const detailRes = await fetch(
                  `https://www.omdbapi.com/?apikey=${API_KEY}&i=${item.imdbID}`
                );
                const fullMovie = await detailRes.json();

                if (fullMovie.Poster && fullMovie.Poster !== "N/A") {
                  movieMap.set(fullMovie.imdbID, fullMovie);
                }
              }
            }
          }
        }

        setMovies(Array.from(movieMap.values()));
      } catch (err) {
        setError("Failed to load movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchFromUrl]);

  if (loading) return <div style={{ padding: "20px" }}>Loading...</div>;
  if (error) return <div style={{ padding: "20px", color: "red" }}>{error}</div>;
  if (movies.length === 0)
    return <div style={{ padding: "20px" }}>No movies found 😢</div>;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        padding: "20px",
        justifyContent: "center",
      }}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default Home;
