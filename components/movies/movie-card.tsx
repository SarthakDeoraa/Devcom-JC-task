"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { getPosterUrl } from "@/lib/omdb";
import type { MovieCardData } from "@/types";

interface MovieCardProps {
  movie: MovieCardData;
  index?: number;
  priority?: boolean;
}

export function MovieCard({ movie, index = 0, priority = false }: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group flex-shrink-0 w-[160px] md:w-[200px]"
    >
      <Link href={`/movie/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden poster-glow">
          <Image
            src={getPosterUrl(movie.poster)}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 160px, 200px"
            priority={priority}
            unoptimized
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              {movie.rating && (
                <div className="flex items-center gap-1.5 mb-2">
                  <Star className="w-4 h-4 text-rating fill-rating" />
                  <span className="text-sm font-medium text-rating">
                    {movie.rating.toFixed(1)}
                  </span>
                </div>
              )}
              {movie.genre && (
                <p className="text-xs text-white/70 line-clamp-1">
                  {movie.genre}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Title & Year */}
        <div className="mt-3 space-y-1">
          <h3 className="text-sm font-medium text-foreground line-clamp-1 group-hover:text-mauve transition-colors duration-300">
            {movie.title}
          </h3>
          <p className="text-xs text-muted">{movie.year}</p>
        </div>
      </Link>
    </motion.div>
  );
}
