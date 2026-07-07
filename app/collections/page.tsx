"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FolderHeart,
  Plus,
  Loader2,
  Trash2,
  Lock,
  Globe,
} from "lucide-react";
import { getPosterUrl } from "@/lib/omdb";

interface Collection {
  id: string;
  title: string;
  description: string | null;
  isPublic: boolean;
  createdAt: string;
  items: {
    id: string;
    movie: {
      id: string;
      title: string;
      posterPath: string | null;
    };
  }[];
  _count: { items: number };
}

export default function CollectionsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [newCollection, setNewCollection] = useState({
    title: "",
    description: "",
    isPublic: true,
  });

  const fetchCollections = async () => {
    try {
      const res = await fetch("/api/collections");
      const json = await res.json();
      if (json.success) {
        setCollections(json.data);
      }
    } catch (error) {
      console.error("Failed to fetch collections", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
    if (status === "authenticated") {
      fetchCollections();
    }
  }, [status, router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollection.title.trim()) return;

    setIsCreating(true);
    try {
      const res = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCollection),
      });
      const data = await res.json();
      if (data.success) {
        setCollections((prev) => [
          { ...data.collection, items: [], _count: { items: 0 } },
          ...prev,
        ]);
        setNewCollection({ title: "", description: "", isPublic: true });
        setShowForm(false);
      }
    } catch (error) {
      console.error("Failed to create collection:", error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/collections?id=${id}`, { method: "DELETE" });
      setCollections((prev) => prev.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Failed to delete collection:", error);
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
        <div className="flex items-start justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Collections
            </h1>
            <p className="text-muted text-lg">
              Curate your perfect film lists
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-mauve text-primary-foreground rounded-full text-sm font-medium hover:bg-mauve/90 transition-all duration-300 shrink-0"
          >
            <Plus className="w-4 h-4" />
            New Collection
          </button>
        </div>

        {/* Create Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-6 mb-8 max-w-lg"
          >
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Collection Name
                </label>
                <input
                  type="text"
                  value={newCollection.title}
                  onChange={(e) =>
                    setNewCollection({ ...newCollection, title: e.target.value })
                  }
                  placeholder="e.g., Best of 2024"
                  required
                  className="w-full px-4 py-3 bg-surface rounded-xl text-foreground placeholder:text-muted-foreground border border-border focus:border-mauve/40 focus:outline-none focus:ring-1 focus:ring-mauve/20 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description (optional)
                </label>
                <textarea
                  value={newCollection.description}
                  onChange={(e) =>
                    setNewCollection({
                      ...newCollection,
                      description: e.target.value,
                    })
                  }
                  placeholder="What's this collection about?"
                  rows={2}
                  className="w-full px-4 py-3 bg-surface rounded-xl text-foreground placeholder:text-muted-foreground border border-border focus:border-mauve/40 focus:outline-none focus:ring-1 focus:ring-mauve/20 transition-all duration-300 resize-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-5 py-2.5 bg-mauve text-primary-foreground rounded-xl text-sm font-medium hover:bg-mauve/90 transition-all duration-300 disabled:opacity-50"
                >
                  {isCreating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Create"
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 text-sm text-muted hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Collections Grid */}
        {collections.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection, i) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group glass rounded-2xl overflow-hidden hover:ring-1 hover:ring-mauve/20 transition-all duration-300"
              >
                {/* Cover Mosaic */}
                <div className="relative h-40 bg-surface-hover overflow-hidden">
                  {collection.items.length > 0 ? (
                    <div className="grid grid-cols-4 h-full">
                      {collection.items.slice(0, 4).map((item, j) => (
                        <div key={item.id} className="relative h-full">
                          <Image
                            src={getPosterUrl(item.movie.posterPath)}
                            alt={item.movie.title}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                      ))}
                      {Array.from({
                        length: Math.max(0, 4 - collection.items.length),
                      }).map((_, j) => (
                        <div
                          key={`empty-${j}`}
                          className="h-full bg-surface"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <FolderHeart className="w-10 h-10 text-muted-foreground" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
                      {collection.title}
                    </h3>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      {collection.isPublic ? (
                        <Globe className="w-3.5 h-3.5 text-sage" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-muted" />
                      )}
                    </div>
                  </div>

                  {collection.description && (
                    <p className="text-sm text-muted line-clamp-2 mb-3">
                      {collection.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {collection._count.items} film
                      {collection._count.items !== 1 ? "s" : ""}
                    </span>
                    <button
                      onClick={() => handleDelete(collection.id)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive hover:bg-destructive/10 transition-all duration-300"
                      aria-label="Delete collection"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6">
              <FolderHeart className="w-10 h-10 text-muted" />
            </div>
            <h3 className="font-display text-xl text-foreground mb-2">
              No collections yet
            </h3>
            <p className="text-muted text-sm mb-6 max-w-sm">
              Create your first collection to start curating your
              personal film lists
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-mauve text-primary-foreground rounded-full text-sm font-medium hover:bg-mauve/90 transition-all duration-300"
            >
              Create Your First Collection
            </button>
          </div>
        )}

        <div className="h-16" />
      </div>
    </div>
  );
}
