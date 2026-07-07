"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Plus, ChevronRight } from "lucide-react";
import { getPosterUrl } from "@/lib/omdb";
import type { MovieCardData } from "@/types";

interface HeroBannerProps {
  movies: MovieCardData[];
}

export function HeroBanner({ movies }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % movies.length);
  }, [movies.length]);

  useEffect(() => {
    if (movies.length <= 1) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, movies.length]);

  if (!movies.length) return null;

  const movie = movies[current];

  return (
    <div className="relative w-full h-[75vh] min-h-[550px] max-h-[800px] overflow-hidden">
      {/* Background Poster (blurred & enlarged) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={getPosterUrl(movie.poster)}
            alt=""
            fill
            className="object-cover blur-sm scale-110 opacity-40"
            priority
            unoptimized
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 gradient-bottom" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-end">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
          <div className="flex flex-col md:flex-row items-end gap-8 md:gap-12">
            {/* Poster */}
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id + "-poster"}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="hidden md:block flex-shrink-0"
              >
                <div className="relative w-[200px] aspect-[2/3] rounded-xl overflow-hidden shadow-2xl shadow-black/40 ring-1 ring-white/10">
                  <Image
                    src={getPosterUrl(movie.poster)}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    priority
                    unoptimized
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Text Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={movie.id + "-text"}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex-1 max-w-2xl"
              >
                <p className="text-mauve text-sm font-medium tracking-widest uppercase mb-3">
                  Featured
                </p>

                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[0.95] mb-4">
                  {movie.title}
                </h1>

                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sand text-sm">{movie.year}</span>
                  {movie.rating && (
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-rating fill-rating" />
                      <span className="text-sm font-medium text-rating">
                        {movie.rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                  {movie.genre && (
                    <span className="text-muted text-sm">{movie.genre.split(",")[0]}</span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    href={`/movie/${movie.id}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-mauve text-primary-foreground rounded-full text-sm font-medium hover:bg-mauve/90 transition-all duration-300 hover:shadow-lg hover:shadow-mauve/20"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button className="inline-flex items-center gap-2 px-6 py-3 glass rounded-full text-sm font-medium text-foreground hover:bg-white/10 transition-all duration-300">
                    <Plus className="w-4 h-4" />
                    Watchlist
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      {movies.length > 1 && (
        <div className="absolute bottom-6 right-6 md:right-12 z-10 flex items-center gap-2">
          {movies.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === current
                  ? "w-8 bg-mauve"
                  : "w-3 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
