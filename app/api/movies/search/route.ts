import { NextRequest, NextResponse } from "next/server";
import { searchMovies } from "@/lib/omdb";

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams.get("q");
    const page = parseInt(request.nextUrl.searchParams.get("page") || "1", 10);

    if (!query) {
      return NextResponse.json(
        { error: "Search query is required" },
        { status: 400 }
      );
    }

    const { movies, totalResults } = await searchMovies(query, page);

    return NextResponse.json({
      success: true,
      movies,
      totalResults,
      page,
      totalPages: Math.ceil(totalResults / 10),
    });
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { error: "Failed to search movies" },
      { status: 500 }
    );
  }
}
