import { Link } from "react-router-dom";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-soft)] bg-[rgba(10,8,7,0.96)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.9fr] lg:px-8">
        <div>
          <Logo className="text-[clamp(2.5rem,3vw,4rem)]" />
          <p className="mt-5 max-w-md font-unna text-xl leading-8 text-[var(--text-soft)]">
            Bespoke corsets and couture-inspired garments designed with structure,
            softness, and lasting presence.
          </p>
        </div>

        <div>
          <p className="font-prompt text-xs uppercase tracking-[0.34em] text-[var(--text-muted)]">
            Navigate
          </p>
          <div className="mt-5 flex flex-col gap-3 font-unna text-xl text-[var(--text-primary)]">
            <Link className="transition hover:text-[var(--accent)]" to="/">
              Home
            </Link>
            <Link className="transition hover:text-[var(--accent)]" to="/gallery">
              Gallery
            </Link>
            <Link className="transition hover:text-[var(--accent)]" to="/contact">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <p className="font-prompt text-xs uppercase tracking-[0.34em] text-[var(--text-muted)]">
            Connect
          </p>
          <div className="mt-5 flex flex-col gap-3 font-unna text-xl text-[var(--text-primary)]">
            <a
              href="https://www.instagram.com/apolloniecorsets/?hl=en"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[var(--accent)]"
            >
              Instagram
            </a>
            <a
              href="mailto:heather@apollonie.ca"
              className="transition hover:text-[var(--accent)]"
            >
              heather@apollonie.ca
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-soft)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-prompt text-xs uppercase tracking-[0.22em] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Apollonie Corsets</p>
          <p>Designed for modern romance</p>
        </div>
      </div>
    </footer>
  );
}
