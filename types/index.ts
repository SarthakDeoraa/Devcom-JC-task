// ============================================================
// OMDB API Response Types
// ============================================================

export interface OMDBMovie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OMDBSearchResponse {
  Search?: OMDBMovie[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

export interface OMDBMovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
  Error?: string;
}

// ============================================================
// App-Level Types
// ============================================================

export interface MovieCardData {
  id: string;
  title: string;
  year: string;
  poster: string;
  rating?: number;
  genre?: string;
}

export interface MovieDetailData {
  id: string;
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string;
  director: string;
  writer: string;
  actors: string;
  plot: string;
  language: string;
  country: string;
  awards: string;
  poster: string;
  ratings: { source: string; value: string }[];
  metascore: string;
  imdbRating: string;
  imdbVotes: string;
  boxOffice: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  bio?: string | null;
  createdAt: Date;
}

export interface WatchlistItem {
  id: string;
  movieId: string;
  addedAt: Date;
  movie: {
    id: string;
    title: string;
    posterPath: string | null;
    releaseDate: string | null;
    rating: number | null;
    genre: string | null;
  };
}

export interface CollectionData {
  id: string;
  title: string;
  description: string | null;
  isPublic: boolean;
  createdAt: Date;
  items: {
    id: string;
    movie: {
      id: string;
      title: string;
      posterPath: string | null;
    };
  }[];
  _count?: {
    items: number;
  };
}

export interface InteractionData {
  id: string;
  type: string;
  value: number | null;
  movieId: string;
  createdAt: Date;
}

// ============================================================
// API Response Wrappers
// ============================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// ============================================================
// Form Types
// ============================================================

export interface SignInFormData {
  email: string;
  password: string;
}

export interface SignUpFormData {
  name: string;
  email: string;
  password: string;
}

export interface CreateCollectionData {
  title: string;
  description?: string;
  isPublic?: boolean;
}
