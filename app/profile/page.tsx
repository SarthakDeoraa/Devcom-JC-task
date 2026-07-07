"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Calendar,
  LogOut,
  Bookmark,
  FolderHeart,
  Film,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen pt-28 md:pt-32 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-mauve animate-spin" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen pt-28 md:pt-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 md:p-10 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-mauve/10 flex items-center justify-center">
              <User className="w-10 h-10 text-mauve" />
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                {session.user?.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  {session.user?.email}
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Member since 2024
                </div>
              </div>
            </div>

            {/* Sign Out */}
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-muted border border-border rounded-xl hover:text-destructive hover:border-destructive/30 transition-all duration-300"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </motion.div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              href: "/watchlist",
              icon: Bookmark,
              title: "Watchlist",
              description: "Movies saved for later",
              color: "mauve",
            },
            {
              href: "/collections",
              icon: FolderHeart,
              title: "Collections",
              description: "Your curated film lists",
              color: "sage",
            },
            {
              href: "/discover",
              icon: Film,
              title: "Discover",
              description: "Find new films to watch",
              color: "rose",
            },
          ].map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
            >
              <Link
                href={item.href}
                className="block glass rounded-2xl p-6 hover:ring-1 hover:ring-mauve/20 transition-all duration-300 group"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-${item.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.icon className={`w-5 h-5 text-${item.color}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted">{item.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="h-16" />
      </div>
    </div>
  );
}
