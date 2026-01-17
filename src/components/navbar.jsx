import { Link } from "react-router-dom";

export function Navbar({ children }) {
  return (
    <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
        {children}
      </div>
    </header>
  );
}

export function NavbarSection({ children }) {
  return (
    <nav className="ml-auto flex items-center gap-6 text-zinc-300">
      {children}
    </nav>
  );
}

export function NavbarItem({ href, ariaLabel, children }) {
  return (
    <Link
      to={href}
      aria-label={ariaLabel}
      className="font-unna transition-colors hover:text-white"
    >
      {children}
    </Link>
  );
}

export function NavbarSpacer() {
  return <div className="flex-1" />;
}