import { Suspense } from "react";
import { searchMovies, GENRE_QUERIES } from "@/lib/omdb";
import { MovieGrid } from "@/components/movies/movie-grid";
import { SectionHeader } from "@/components/shared/section-header";
import { MovieGridSkeleton } from "@/components/shared/loading-skeleton";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discover",
  description: "Explore and discover your next favorite film.",
};

async function GenreMovies({ genre, query }: { genre: string; query: string }) {
  const { movies } = await searchMovies(query, 1);
  if (!movies.length) return null;

  return (
    <section>
      <SectionHeader
        title={genre}
        href={`/search?q=${encodeURIComponent(query)}`}
      />
      <MovieGrid movies={movies.slice(0, 6)} />
    </section>
  );
}

export default function DiscoverPage() {
  const genres = Object.entries(GENRE_QUERIES).slice(0, 6);

  return (
    <div className="min-h-screen pt-28 md:pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Discover
          </h1>
          <p className="text-muted text-lg max-w-2xl">
            Explore our curated selection of films across every genre.
            Find your next cinematic obsession.
          </p>
        </div>

        {/* Genre Quick Links */}
        <div className="flex flex-wrap gap-2 mb-12">
          {Object.keys(GENRE_QUERIES).map((genre) => (
            <Link
              key={genre}
              href={`/search?q=${encodeURIComponent(genre.toLowerCase())}`}
              className="px-4 py-2 glass rounded-full text-sm text-muted hover:text-mauve hover:border-mauve/30 transition-all duration-300"
            >
              {genre}
            </Link>
          ))}
        </div>

        {/* Genre Sections */}
        <div className="space-y-16">
          {genres.map(([genre, query]) => (
            <Suspense key={genre} fallback={<MovieGridSkeleton count={6} />}>
              <GenreMovies genre={genre} query={query} />
            </Suspense>
          ))}
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}
