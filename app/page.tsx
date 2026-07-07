import { Suspense } from "react";
import { HeroBanner } from "@/components/movies/hero-banner";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import { SectionHeader } from "@/components/shared/section-header";
import {
  HeroBannerSkeleton,
  MovieCarouselSkeleton,
} from "@/components/shared/loading-skeleton";
import {
  getMoviesByIds,
  TRENDING_IDS,
  POPULAR_IDS,
  TOP_RATED_IDS,
  GENRE_QUERIES,
} from "@/lib/omdb";
import Link from "next/link";

async function HeroSection() {
  const movies = await getMoviesByIds(TRENDING_IDS.slice(0, 5));
  return <HeroBanner movies={movies} />;
}

async function TrendingSection() {
  const movies = await getMoviesByIds(TRENDING_IDS);
  return <MovieCarousel movies={movies} priority />;
}

async function PopularSection() {
  const movies = await getMoviesByIds(POPULAR_IDS);
  return <MovieCarousel movies={movies} />;
}

async function TopRatedSection() {
  const movies = await getMoviesByIds(TOP_RATED_IDS);
  return <MovieCarousel movies={movies} />;
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <Suspense fallback={<HeroBannerSkeleton />}>
        <HeroSection />
      </Suspense>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 md:space-y-24 py-16 md:py-24">
        {/* Trending Now */}
        <section>
          <SectionHeader
            title="Trending Now"
            subtitle="The films everyone is talking about"
            href="/discover"
          />
          <Suspense fallback={<MovieCarouselSkeleton />}>
            <TrendingSection />
          </Suspense>
        </section>

        {/* Popular This Week */}
        <section>
          <SectionHeader
            title="Popular Classics"
            subtitle="Timeless stories that continue to captivate"
            href="/discover"
          />
          <Suspense fallback={<MovieCarouselSkeleton />}>
            <PopularSection />
          </Suspense>
        </section>

        {/* Browse by Genre */}
        <section>
          <SectionHeader title="Browse by Genre" subtitle="Find your next favorite film" />
          <div className="flex flex-wrap gap-3">
            {Object.keys(GENRE_QUERIES).map((genre) => (
              <Link
                key={genre}
                href={`/search?q=${encodeURIComponent(genre.toLowerCase())}`}
                className="px-5 py-2.5 glass rounded-full text-sm font-medium text-foreground hover:text-mauve hover:border-mauve/30 transition-all duration-300 hover:shadow-lg hover:shadow-mauve/5"
              >
                {genre}
              </Link>
            ))}
          </div>
        </section>

        {/* Top Rated */}
        <section>
          <SectionHeader
            title="Top Rated"
            subtitle="The highest rated films of all time"
            href="/discover"
          />
          <Suspense fallback={<MovieCarouselSkeleton />}>
            <TopRatedSection />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
