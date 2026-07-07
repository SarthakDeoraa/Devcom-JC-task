"use client";

import { motion } from "framer-motion";
import { MovieCard } from "./movie-card";
import type { MovieCardData } from "@/types";

interface MovieGridProps {
  movies: MovieCardData[];
  columns?: number;
}

export function MovieGrid({ movies }: MovieGridProps) {
  if (!movies.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10 text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
            />
          </svg>
        </div>
        <h3 className="font-display text-xl text-foreground mb-2">
          No movies found
        </h3>
        <p className="text-muted text-sm">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.04 } },
      }}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5"
    >
      {movies.map((movie, i) => (
        <motion.div
          key={movie.id}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <MovieCard movie={movie} index={0} />
        </motion.div>
      ))}
    </motion.div>
  );
}
