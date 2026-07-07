"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export function RatingStars({
  rating,
  maxRating = 5,
  size = "md",
  interactive = false,
  onRate,
}: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState(0);

  const sizeClasses = {
    sm: "w-3.5 h-3.5",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const displayRating = hoverRating || rating;
  // Convert IMDB 10-point scale to 5-star scale
  const normalizedRating = maxRating === 10 ? displayRating / 2 : displayRating;

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const starValue = i + 1;
        const isFilled = normalizedRating >= starValue;
        const isHalfFilled =
          normalizedRating >= starValue - 0.5 && normalizedRating < starValue;

        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onRate?.(starValue)}
            onMouseEnter={() => interactive && setHoverRating(starValue * (maxRating === 10 ? 2 : 1))}
            onMouseLeave={() => interactive && setHoverRating(0)}
            className={cn(
              "transition-all duration-200",
              interactive && "cursor-pointer hover:scale-110",
              !interactive && "cursor-default"
            )}
            aria-label={`Rate ${starValue} stars`}
          >
            <Star
              className={cn(
                sizeClasses[size],
                "transition-colors duration-200",
                isFilled
                  ? "text-rating fill-rating"
                  : isHalfFilled
                    ? "text-rating fill-rating/50"
                    : "text-muted-foreground"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
