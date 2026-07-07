"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Bookmark, BookmarkCheck, Loader2 } from "lucide-react";
import type { MovieDetailData } from "@/types";

interface WatchlistButtonProps {
  movie: MovieDetailData;
}

export function WatchlistButton({ movie }: WatchlistButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleToggle = async () => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    setIsLoading(true);

    try {
      if (isAdded) {
        await fetch(`/api/watchlist?movieId=${movie.id}`, {
          method: "DELETE",
        });
        setIsAdded(false);
      } else {
        await fetch("/api/watchlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            movieId: movie.id,
            title: movie.title,
            posterPath: movie.poster,
            releaseDate: movie.year,
            rating: movie.imdbRating !== "N/A" ? parseFloat(movie.imdbRating) : undefined,
            genre: movie.genre,
            director: movie.director,
            actors: movie.actors,
            runtime: movie.runtime,
            rated: movie.rated,
            synopsis: movie.plot,
          }),
        });
        setIsAdded(true);
      }
    } catch (error) {
      console.error("Watchlist toggle error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading}
      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 disabled:opacity-50 ${
        isAdded
          ? "bg-sage/20 text-sage border border-sage/30 hover:bg-sage/30"
          : "bg-mauve text-primary-foreground hover:bg-mauve/90 hover:shadow-lg hover:shadow-mauve/20"
      }`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : isAdded ? (
        <BookmarkCheck className="w-4 h-4" />
      ) : (
        <Bookmark className="w-4 h-4" />
      )}
      {isAdded ? "In Watchlist" : "Add to Watchlist"}
    </button>
  );
}
