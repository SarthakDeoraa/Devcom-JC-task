import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import { getPosterUrl } from "@/lib/omdb";
import Link from "next/link";
import { Globe, Lock, Calendar } from "lucide-react";
import type { Metadata } from "next";

interface CollectionDetailProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: CollectionDetailProps): Promise<Metadata> {
  const { id } = await params;
  const collection = await prisma.collection.findUnique({
    where: { id },
    select: { title: true, description: true },
  });

  if (!collection) return { title: "Collection Not Found" };

  return {
    title: collection.title,
    description: collection.description || `A curated film collection`,
  };
}

export default async function CollectionDetailPage({
  params,
}: CollectionDetailProps) {
  const { id } = await params;
  const session = await auth();

  const collection = await prisma.collection.findUnique({
    where: { id },
    include: {
      user: { select: { name: true } },
      items: {
        include: { movie: true },
        orderBy: { addedAt: "desc" },
      },
      _count: { select: { items: true } },
    },
  });

  if (!collection) {
    notFound();
  }

  // Private collection — must be owner
  if (!collection.isPublic && collection.userId !== session?.user?.id) {
    redirect("/collections");
  }

  return (
    <div className="min-h-screen pt-28 md:pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-sm text-muted mb-3">
            <Link
              href="/collections"
              className="hover:text-mauve transition-colors"
            >
              Collections
            </Link>
            <span>/</span>
            <span className="text-foreground">{collection.title}</span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            {collection.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="text-sm text-muted">
              by {collection.user.name}
            </span>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              {collection.isPublic ? (
                <>
                  <Globe className="w-3.5 h-3.5 text-sage" /> Public
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" /> Private
                </>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(collection.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>

          {collection.description && (
            <p className="text-muted text-[15px] leading-relaxed max-w-2xl">
              {collection.description}
            </p>
          )}

          <p className="text-sm text-muted mt-4">
            {collection._count.items} film
            {collection._count.items !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Movies Grid */}
        {collection.items.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {collection.items.map((item: any) => (
              <Link
                key={item.id}
                href={`/movie/${item.movie.id}`}
                className="group"
              >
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
                <div className="mt-3 space-y-1">
                  <h3 className="text-sm font-medium text-foreground line-clamp-1 group-hover:text-mauve transition-colors">
                    {item.movie.title}
                  </h3>
                  <p className="text-xs text-muted">{item.movie.releaseDate}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-muted text-sm">
              This collection is empty. Add movies from their detail pages.
            </p>
          </div>
        )}

        <div className="h-16" />
      </div>
    </div>
  );
}
