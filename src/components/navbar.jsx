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
