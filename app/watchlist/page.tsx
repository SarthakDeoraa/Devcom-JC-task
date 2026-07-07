"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Trash2, Loader2 } from "lucide-react";
import { getPosterUrl } from "@/lib/omdb";
import type { Metadata } from "next";

interface WatchlistMovie {
  id: string;
  movieId: string;
  addedAt: string;
  movie: {
    id: string;
    title: string;
    posterPath: string | null;
    releaseDate: string | null;
    rating: number | null;
    genre: string | null;
  };
}

export default function WatchlistPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [watchlist, setWatchlist] = useState<WatchlistMovie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  const fetchWatchlist = async () => {
    try {
      const res = await fetch("/api/watchlist");
      const data = await res.json();
      if (data.success) {
        setWatchlist(data.watchlist);
      }
    } catch (error) {
      console.error("Failed to fetch watchlist:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
      return;
    }

    if (status === "authenticated") {
      fetchWatchlist();
    }
  }, [status, router]);

  const handleRemove = async (movieId: string) => {
    setRemovingId(movieId);
    try {
      await fetch(`/api/watchlist?movieId=${movieId}`, { method: "DELETE" });
      setWatchlist((prev) => prev.filter((item) => item.movie.id !== movieId));
    } catch (error) {
      console.error("Failed to remove:", error);
    } finally {
      setRemovingId(null);
    }
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen pt-28 md:pt-32 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-mauve animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 md:pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            My Watchlist
          </h1>
          <p className="text-muted text-lg">
            {watchlist.length} film{watchlist.length !== 1 ? "s" : ""} saved for
            later
          </p>
        </div>

        {/* Watchlist Grid */}
        {watchlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {watchlist.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative"
              >
                <Link href={`/movie/${item.movie.id}`}>
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden poster-glow">
                    <Image
                      src={getPosterUrl(item.movie.posterPath)}
                      alt={item.movie.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                      unoptimized
                    />
                  </div>
                </Link>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item.movie.id)}
                  disabled={removingId === item.movie.id}
                  className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full glass opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-destructive/20 hover:text-destructive"
                  aria-label="Remove from watchlist"
                >
                  {removingId === item.movie.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5" />
                  )}
                </button>

                <div className="mt-3 space-y-1">
                  <h3 className="text-sm font-medium text-foreground line-clamp-1">
                    {item.movie.title}
                  </h3>
                  <p className="text-xs text-muted">{item.movie.releaseDate}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6">
              <Bookmark className="w-10 h-10 text-muted" />
            </div>
            <h3 className="font-display text-xl text-foreground mb-2">
              Your watchlist is empty
            </h3>
            <p className="text-muted text-sm mb-6 max-w-sm">
              Start building your personal film collection by adding movies
              you want to watch
            </p>
            <Link
              href="/discover"
              className="px-6 py-3 bg-mauve text-primary-foreground rounded-full text-sm font-medium hover:bg-mauve/90 transition-all duration-300"
            >
              Discover Movies
            </Link>
          </div>
        )}

        <div className="h-16" />
      </div>
    </div>
  );
}
