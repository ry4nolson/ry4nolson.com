import { Link } from "react-router";
import { navLinks } from "./nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Got a thing that needs building?
            </p>
            <a
              href="mailto:hello@ry4nolson.com"
              className="mt-3 inline-block font-mono text-lg text-brand-primary-light underline decoration-2 underline-offset-4 hover:text-white"
            >
              hello@ry4nolson.com
            </a>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm" aria-label="Footer navigation">
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to} className="text-paper/70 transition hover:text-white">
                {label}
              </Link>
            ))}
            <a href="https://github.com/ry4nolson" className="text-paper/70 transition hover:text-white">
              GitHub
            </a>
            <a href="/rss.xml" className="text-paper/70 transition hover:text-white">
              RSS
            </a>
          </nav>
        </div>
        <p className="mt-12 border-t border-paper/15 pt-6 font-mono text-xs text-paper/50">
          © {year} Ryan Olson · ry4nolson LLC · built with Claude and Windsurf, steered by me
        </p>
      </div>
    </footer>
  );
}
