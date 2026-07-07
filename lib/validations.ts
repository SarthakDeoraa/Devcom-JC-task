import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const createCollectionSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title too long"),
  description: z.string().max(500, "Description too long").optional(),
  isPublic: z.boolean().optional().default(true),
});

export const interactionSchema = z.object({
  movieId: z.string().min(1, "Movie ID is required"),
  type: z.enum(["LIKE", "DISLIKE", "RATING"]),
  value: z.number().min(0.5).max(5).optional(),
});

export const watchlistSchema = z.object({
  movieId: z.string().min(1, "Movie ID is required"),
  title: z.string().min(1, "Title is required"),
  posterPath: z.string().optional(),
  releaseDate: z.string().optional(),
  rating: z.number().optional(),
  genre: z.string().optional(),
  director: z.string().optional(),
  actors: z.string().optional(),
  runtime: z.string().optional(),
  rated: z.string().optional(),
  synopsis: z.string().optional(),
});
