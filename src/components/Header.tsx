import { useState } from "react";
import { Link, NavLink } from "react-router";
import { navLinks } from "./nav";

export function Logo() {
  return (
    <Link to="/" className="group inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-lg border-2 border-ink bg-brand-primary text-sm text-white shadow-hard-sm transition group-hover:-rotate-6">
        r4
      </span>
      <span>
        ry4nolson
        <span className="ml-0.5 inline-block w-2 animate-blink text-brand-primary">_</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg border-2 px-3 py-1.5 font-display text-sm font-bold transition ${
      isActive
        ? "border-ink bg-ink text-paper"
        : "border-transparent text-ink hover:border-ink hover:bg-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main navigation">
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-lg border-2 border-ink bg-white p-2 shadow-hard-sm sm:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t-2 border-ink px-4 py-3 sm:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} className={linkClass} onClick={() => setMobileOpen(false)}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
