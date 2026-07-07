import Link from "next/link";
import { Film } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-mauve/10 flex items-center justify-center">
                <Film className="w-4.5 h-4.5 text-mauve" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-foreground">
                CineVault
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              Your personal cinema companion. Discover, collect, and share the
              films that move you. Built for cinephiles, by cinephiles.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-foreground text-sm font-semibold mb-4 tracking-wide uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/discover", label: "Discover" },
                { href: "/search?q=popular", label: "Popular" },
                { href: "/collections", label: "Collections" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-mauve transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-foreground text-sm font-semibold mb-4 tracking-wide uppercase">
              Account
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/auth/signin", label: "Sign In" },
                { href: "/auth/signup", label: "Create Account" },
                { href: "/watchlist", label: "My Watchlist" },
                { href: "/profile", label: "Profile" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-mauve transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} CineVault. Crafted with passion for cinema.
          </p>
          <p className="text-muted-foreground text-xs">
            Powered by{" "}
            <a
              href="https://www.omdbapi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mauve/60 hover:text-mauve transition-colors"
            >
              OMDB API
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
