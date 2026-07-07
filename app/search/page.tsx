import { Suspense } from "react";
import { searchMovies } from "@/lib/omdb";
import { MovieGrid } from "@/components/movies/movie-grid";
import { MovieGridSkeleton } from "@/components/shared/loading-skeleton";
import { Search as SearchIcon } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Search: ${q}` : "Search Movies",
    description: q
      ? `Search results for "${q}" on CineVault`
      : "Search for your favorite movies",
  };
}

async function SearchResults({
  query,
  page,
}: {
  query: string;
  page: number;
}) {
  const { movies, totalResults } = await searchMovies(query, page);
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <>
      {/* Results Count */}
      <p className="text-sm text-muted mb-8">
        Found{" "}
        <span className="text-foreground font-medium">{totalResults}</span>{" "}
        results for &ldquo;
        <span className="text-mauve">{query}</span>&rdquo;
      </p>

      {/* Movie Grid */}
      <MovieGrid movies={movies} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          {page > 1 && (
            <Link
              href={`/search?q=${encodeURIComponent(query)}&page=${page - 1}`}
              className="px-5 py-2.5 glass rounded-full text-sm text-muted hover:text-foreground transition-all duration-300"
            >
              Previous
            </Link>
          )}
          <span className="px-4 py-2 text-sm text-muted">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/search?q=${encodeURIComponent(query)}&page=${page + 1}`}
              className="px-5 py-2.5 bg-mauve text-primary-foreground rounded-full text-sm font-medium hover:bg-mauve/90 transition-all duration-300"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </>
  );
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageStr } = await searchParams;
  const query = q || "";
  const page = parseInt(pageStr || "1", 10);

  return (
    <div className="min-h-screen pt-28 md:pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Search
          </h1>
        </div>

        {/* Search Form */}
        <form action="/search" method="GET" className="mb-12">
          <div className="relative max-w-2xl">
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Search for movies..."
              className="w-full pl-14 pr-6 py-4 bg-surface rounded-2xl text-foreground placeholder:text-muted-foreground border border-border focus:border-mauve/40 focus:outline-none focus:ring-1 focus:ring-mauve/20 transition-all duration-300 text-lg"
            />
          </div>
        </form>

        {/* Results */}
        {query ? (
          <Suspense fallback={<MovieGridSkeleton />}>
            <SearchResults query={query} page={page} />
          </Suspense>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6">
              <SearchIcon className="w-10 h-10 text-muted" />
            </div>
            <h3 className="font-display text-xl text-foreground mb-2">
              Start exploring
            </h3>
            <p className="text-muted text-sm max-w-sm">
              Enter a movie title above to discover films from our extensive
              catalog
            </p>
          </div>
        )}

        <div className="h-16" />
      </div>
    </div>
  );
}
