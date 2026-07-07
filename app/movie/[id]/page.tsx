import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getMovieDetails, getPosterUrl } from "@/lib/omdb";
import { DetailPageSkeleton } from "@/components/shared/loading-skeleton";
import { WatchlistButton } from "./watchlist-button";
import { Star, Clock, Calendar, Globe, Award, Film } from "lucide-react";
import type { Metadata } from "next";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: MoviePageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  if (!movie) {
    return { title: "Movie Not Found" };
  }

  return {
    title: `${movie.title} (${movie.year})`,
    description: movie.plot,
  };
}

async function MovieContent({ id }: { id: string }) {
  const movie = await getMovieDetails(id);

  if (!movie) {
    notFound();
  }

  const actors = movie.actors.split(", ").filter(Boolean);
  const genres = movie.genre.split(", ").filter(Boolean);
  const directors = movie.director.split(", ").filter(Boolean);

  return (
    <div className="min-h-screen">
      {/* Hero Background (blurred poster) */}
      <div className="relative h-[45vh] md:h-[55vh] overflow-hidden">
        <Image
          src={getPosterUrl(movie.poster)}
          alt=""
          fill
          className="object-cover blur-md scale-110 opacity-30"
          priority
          unoptimized
        />
        <div className="absolute inset-0 gradient-bottom" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 -mt-64 md:-mt-72">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Poster */}
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="relative w-[220px] md:w-[280px] aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
              <Image
                src={getPosterUrl(movie.poster)}
                alt={movie.title}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 pt-4">
            {/* Title */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight mb-4">
              {movie.title}
            </h1>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {movie.year && (
                <div className="flex items-center gap-1.5 text-sand text-sm">
                  <Calendar className="w-4 h-4" />
                  {movie.year}
                </div>
              )}
              {movie.runtime !== "N/A" && (
                <div className="flex items-center gap-1.5 text-muted text-sm">
                  <Clock className="w-4 h-4" />
                  {movie.runtime}
                </div>
              )}
              {movie.rated !== "N/A" && (
                <span className="px-2.5 py-1 text-xs font-medium rounded-md border border-border text-muted">
                  {movie.rated}
                </span>
              )}
              {movie.imdbRating !== "N/A" && (
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-rating fill-rating" />
                  <span className="text-sm font-semibold text-rating">
                    {movie.imdbRating}
                  </span>
                  <span className="text-xs text-muted">/10</span>
                  {movie.imdbVotes !== "N/A" && (
                    <span className="text-xs text-muted-foreground">
                      ({movie.imdbVotes} votes)
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Genre Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-mauve/10 text-mauve border border-mauve/20"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <WatchlistButton movie={movie} />
            </div>

            {/* Synopsis */}
            {movie.plot !== "N/A" && (
              <div className="mb-8">
                <h2 className="font-display text-xl font-semibold text-foreground mb-3">
                  Synopsis
                </h2>
                <p className="text-muted leading-relaxed text-[15px]">
                  {movie.plot}
                </p>
              </div>
            )}

            {/* Director */}
            {movie.director !== "N/A" && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Film className="w-4 h-4 text-sage" />
                  Director
                </h3>
                <div className="flex flex-wrap gap-2">
                  {directors.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1.5 text-sm rounded-lg glass text-foreground"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Cast */}
            {movie.actors !== "N/A" && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-rose" />
                  Cast
                </h3>
                <div className="flex flex-wrap gap-2">
                  {actors.map((actor) => (
                    <span
                      key={actor}
                      className="px-3 py-1.5 text-sm rounded-lg glass text-muted hover:text-foreground transition-colors"
                    >
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-border-subtle">
              {movie.awards !== "N/A" && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                    <Award className="w-3.5 h-3.5" />
                    Awards
                  </div>
                  <p className="text-sm text-foreground">{movie.awards}</p>
                </div>
              )}
              {movie.boxOffice !== "N/A" && movie.boxOffice && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Box Office</p>
                  <p className="text-sm text-foreground font-medium">
                    {movie.boxOffice}
                  </p>
                </div>
              )}
              {movie.language !== "N/A" && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Language</p>
                  <p className="text-sm text-foreground">{movie.language}</p>
                </div>
              )}
              {movie.country !== "N/A" && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Country</p>
                  <p className="text-sm text-foreground">{movie.country}</p>
                </div>
              )}
              {movie.metascore !== "N/A" && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Metascore</p>
                  <p className="text-sm text-foreground font-medium">
                    {movie.metascore}/100
                  </p>
                </div>
              )}
            </div>

            {/* External Ratings */}
            {movie.ratings.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-medium text-foreground mb-3">
                  Ratings
                </h3>
                <div className="flex flex-wrap gap-3">
                  {movie.ratings.map((rating) => (
                    <div
                      key={rating.source}
                      className="px-4 py-3 glass rounded-xl text-center min-w-[120px]"
                    >
                      <p className="text-lg font-semibold text-foreground">
                        {rating.value}
                      </p>
                      <p className="text-xs text-muted mt-1">{rating.source}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-16 md:h-24" />
    </div>
  );
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;

  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <MovieContent id={id} />
    </Suspense>
  );
}
