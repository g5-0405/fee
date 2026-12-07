import axios from "axios";
import { useEffect, useState } from "react";

export function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  const filteredMovies = movies.filter((movie) =>
    movie.title?.toLowerCase().includes(title.trim().toLowerCase())
  );

  useEffect(() => {
    let active = true;
    const apiKey =
      import.meta.env.VITE_TMOB_API_KEY || import.meta.env.VITE_TMDB_API_KEY;

    Promise.resolve()
      .then(() => {
        if (!apiKey) {
          throw new Error(
            "Missing TMDB API key. Set VITE_TMOB_API_KEY or VITE_TMDB_API_KEY."
          );
        }

        return axios.get("https://api.themoviedb.org/3/discover/movie", {
          params: {
            api_key: apiKey,
            include_adult: false,
            include_video: false,
            language: "en-US",
            sort_by: "popularity.desc",
          },
        });
      })
      .then((res) => {
        if (active) {
          setMovies(res.data.results || []);
        }
      })
      .catch((err) => {
        console.error(err);
        if (active) {
          setError("We couldn't load movies. Please try again later.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [refreshCount]);

  return (
    <div className="movie-app">
      <header className="movie-header bg50">
        <h1 className="movie-title">Movie App</h1>
        <label className="movie-search">
          <span className="sr-only">Search movies by title</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Search movies..."
          />
        </label>
        <button
          className="movie-refresh"
          type="button"
          onClick={() => {
            setError("");
            setLoading(true);
            setRefreshCount((count) => count + 1);
          }}
          disabled={loading}
        >
          <span aria-hidden="true">↻</span>
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </header>

      <main className="movie-content">
        <div className="movie-section-heading">
          <div>
            <p className="movie-eyebrow">POPULAR RIGHT NOW</p>
            <h2>Discover movies</h2>
          </div>
          {!loading && !error && (
            <span className="movie-count">{filteredMovies.length} titles</span>
          )}
        </div>

        {loading ? (
          <p className="movie-message" role="status">Loading movies...</p>
        ) : error ? (
          <p className="movie-message movie-error" role="alert">{error}</p>
        ) : filteredMovies.length === 0 ? (
          <p className="movie-message">No movies match “{title}”. Try another search.</p>
        ) : (
          <section className="movie-grid" aria-label="Popular movies">
            {filteredMovies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <div className="movie-poster-wrap">
                  {movie.poster_path ? (
                    <img
                      className="movie-poster"
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={`${movie.title || "Movie"} poster`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="movie-poster-placeholder">Poster unavailable</div>
                  )}
                  <span className="movie-rating">
                    ★ {Number(movie.vote_average || 0).toFixed(1)}
                  </span>
                </div>
                <div className="movie-details">
                  <h3 title={movie.title}>{movie.title}</h3>
                  <p>{movie.release_date?.slice(0, 4) || "Release date unknown"}</p>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;