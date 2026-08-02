import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navbar({ children }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-soft)] bg-[rgba(12,10,8,0.72)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-5 sm:px-6 lg:px-8">
        {children}
      </div>
    </header>
  );
}

export function NavbarSection({ children }) {
  return <nav className="hidden items-center gap-10 md:flex">{children}</nav>;
}

export function MobileNavbarMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { href: "/", label: "Home" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label="Toggle navigation"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-soft)] text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="absolute inset-x-0 top-full border-b border-[var(--border-soft)] bg-[rgba(12,10,8,0.97)] px-5 py-5 shadow-2xl"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="font-prompt text-sm uppercase tracking-[0.2em] text-[var(--text-primary)] transition hover:text-[var(--accent)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}

export function NavbarItem({ href, ariaLabel, children }) {
  const { pathname } = useLocation();
  const isActive = pathname === href;

  return (
    <Link
      to={href}
      aria-label={ariaLabel}
      className={[
        "font-prompt text-sm tracking-[0.16em] uppercase transition-colors duration-300",
        isActive
          ? "text-[var(--text-primary)]"
          : "text-[var(--text-muted)] hover:text-[var(--accent)]",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}

export function NavbarSpacer() {
  return <div className="flex-1" />;
}
