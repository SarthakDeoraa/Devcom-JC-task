import type {
  OMDBSearchResponse,
  OMDBMovieDetails,
  MovieCardData,
  MovieDetailData,
} from "@/types";

const OMDB_BASE_URL = "https://www.omdbapi.com";
const API_KEY = process.env.OMDB_API_KEY || "";

// ============================================================
// Curated movie lists for homepage sections (IMDB IDs)
// ============================================================

export const TRENDING_IDS = [
  "tt1375666", // Inception
  "tt0111161", // The Shawshank Redemption
  "tt0468569", // The Dark Knight
  "tt0137523", // Fight Club
  "tt0110912", // Pulp Fiction
  "tt1853728", // Django Unchained
  "tt0816692", // Interstellar
  "tt0109830", // Forrest Gump
  "tt0133093", // The Matrix
  "tt0076759", // Star Wars
];

export const POPULAR_IDS = [
  "tt0120737", // The Lord of the Rings: The Fellowship of the Ring
  "tt0167260", // The Lord of the Rings: The Return of the King
  "tt0080684", // Star Wars: Episode V
  "tt0099685", // Goodfellas
  "tt0073486", // One Flew Over the Cuckoo's Nest
  "tt0038650", // It's a Wonderful Life
  "tt0114369", // Se7en
  "tt0102926", // The Silence of the Lambs
  "tt0120815", // Saving Private Ryan
  "tt0245429", // Spirited Away
];

export const TOP_RATED_IDS = [
  "tt0068646", // The Godfather
  "tt0071562", // The Godfather Part II
  "tt0050083", // 12 Angry Men
  "tt0108052", // Schindler's List
  "tt0167261", // The Lord of the Rings: The Two Towers
  "tt0060196", // The Good, the Bad and the Ugly
  "tt0120689", // The Green Mile
  "tt0021749", // City Lights
  "tt0364569", // Oldboy
  "tt0482571", // The Prestige
];

export const GENRE_QUERIES: Record<string, string> = {
  Action: "action",
  Comedy: "comedy",
  Drama: "drama",
  Horror: "horror",
  "Sci-Fi": "sci-fi",
  Thriller: "thriller",
  Romance: "romance",
  Animation: "animation",
  Mystery: "mystery",
  Adventure: "adventure",
};

// ============================================================
// OMDB API Client Functions
// ============================================================

/**
 * Search movies by title query
 */
export async function searchMovies(
  query: string,
  page: number = 1
): Promise<{ movies: MovieCardData[]; totalResults: number }> {
  try {
    const url = `${OMDB_BASE_URL}/?s=${encodeURIComponent(query)}&type=movie&page=${page}&apikey=${API_KEY}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data: OMDBSearchResponse = await res.json();

    if (data.Response === "False" || !data.Search) {
      return { movies: [], totalResults: 0 };
    }

    const movies: MovieCardData[] = data.Search.map((m) => ({
      id: m.imdbID,
      title: m.Title,
      year: m.Year,
      poster: m.Poster !== "N/A" ? m.Poster : "/placeholder-poster.svg",
    }));

    return {
      movies,
      totalResults: parseInt(data.totalResults || "0", 10),
    };
  } catch (error) {
    console.error("OMDB search error:", error);
    return { movies: [], totalResults: 0 };
  }
}

/**
 * Get full movie details by IMDB ID
 */
export async function getMovieDetails(
  imdbId: string
): Promise<MovieDetailData | null> {
  try {
    const url = `${OMDB_BASE_URL}/?i=${encodeURIComponent(imdbId)}&plot=full&apikey=${API_KEY}`;
    const res = await fetch(url, { next: { revalidate: 86400 } });
    const data: OMDBMovieDetails = await res.json();

    if (data.Response === "False") {
      return null;
    }

    return {
      id: data.imdbID,
      title: data.Title,
      year: data.Year,
      rated: data.Rated,
      released: data.Released,
      runtime: data.Runtime,
      genre: data.Genre,
      director: data.Director,
      writer: data.Writer,
      actors: data.Actors,
      plot: data.Plot,
      language: data.Language,
      country: data.Country,
      awards: data.Awards,
      poster: data.Poster !== "N/A" ? data.Poster : "/placeholder-poster.svg",
      ratings: data.Ratings.map((r) => ({
        source: r.Source,
        value: r.Value,
      })),
      metascore: data.Metascore,
      imdbRating: data.imdbRating,
      imdbVotes: data.imdbVotes,
      boxOffice: data.BoxOffice,
    };
  } catch (error) {
    console.error("OMDB details error:", error);
    return null;
  }
}

/**
 * Fetch multiple movies by their IMDB IDs
 */
export async function getMoviesByIds(
  ids: string[]
): Promise<MovieCardData[]> {
  try {
    const promises = ids.map(async (id) => {
      const url = `${OMDB_BASE_URL}/?i=${id}&apikey=${API_KEY}`;
      const res = await fetch(url, { next: { revalidate: 86400 } });
      const data: OMDBMovieDetails = await res.json();

      if (data.Response === "False") return null;

      const movie: MovieCardData = {
        id: data.imdbID,
        title: data.Title,
        year: data.Year,
        poster: data.Poster !== "N/A" ? data.Poster : "/placeholder-poster.svg",
        rating: data.imdbRating !== "N/A" ? parseFloat(data.imdbRating) : undefined,
        genre: data.Genre,
      };
      return movie;
    });

    const results = await Promise.all(promises);
    return results.filter((m): m is MovieCardData => m !== null);
  } catch (error) {
    console.error("OMDB batch fetch error:", error);
    return [];
  }
}

/**
 * Get poster URL, handling N/A responses
 */
export function getPosterUrl(poster: string | null | undefined): string {
  if (!poster || poster === "N/A") {
    return "/placeholder-poster.svg";
  }
  return poster;
}
