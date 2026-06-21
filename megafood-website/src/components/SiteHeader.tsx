import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logoAsset from "@/assets/megafood-logo.asset.json";
import { RESTAURANT } from "@/lib/restaurant";

const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/concepts", label: "Concepts" },
  { to: "/a-propos", label: "À Propos" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-primary bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logoAsset.url} alt="Méga Food City" className="h-12 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-4 py-2 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              activeProps={{ className: "rounded-md px-4 py-2 text-sm font-semibold uppercase tracking-wide bg-primary text-primary-foreground" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={RESTAURANT.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground shadow transition-transform hover:scale-105 md:inline-flex"
        >
          <Phone className="h-4 w-4" />
          {RESTAURANT.phone}
        </a>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-semibold uppercase tracking-wide text-foreground hover:bg-primary hover:text-primary-foreground"
                activeProps={{ className: "rounded-md px-3 py-3 text-base font-semibold uppercase tracking-wide bg-primary text-primary-foreground" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={RESTAURANT.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-bold text-secondary-foreground"
            >
              <Phone className="h-4 w-4" />
              {RESTAURANT.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
