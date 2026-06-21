import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import logoAsset from "@/assets/megafood-logo.asset.json";
import { RESTAURANT } from "@/lib/restaurant";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-charcoal text-cream">
      <div className="yellow-stripe-bg h-3" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <img src={logoAsset.url} alt="Méga Food City" className="h-14 w-auto bg-cream rounded-md p-2" />
          <p className="mt-4 text-sm text-cream/70">{RESTAURANT.tagline}</p>
        </div>

        <div>
          <h4 className="text-2xl text-secondary">Adresse</h4>
          <p className="mt-3 flex items-start gap-2 text-sm text-cream/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <span>{RESTAURANT.address}<br />{RESTAURANT.city}</span>
          </p>
        </div>

        <div>
          <h4 className="text-2xl text-secondary">Contact</h4>
          <a href={RESTAURANT.phoneHref} className="mt-3 flex items-center gap-2 text-sm text-cream/80 hover:text-cream">
            <Phone className="h-4 w-4 text-secondary" />
            {RESTAURANT.phone}
          </a>
        </div>

        <div>
          <h4 className="text-2xl text-secondary">Horaires</h4>
          <ul className="mt-3 space-y-1 text-sm text-cream/80">
            {RESTAURANT.hours.map((h) => (
              <li key={h.label} className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span><span className="font-semibold">{h.label} :</span> {h.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-cream/60 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {RESTAURANT.name}. Tous droits réservés.</p>
          <div className="flex gap-4">
            <Link to="/menu" className="hover:text-cream">Menu</Link>
            <Link to="/concepts" className="hover:text-cream">Concepts</Link>
            <Link to="/contact" className="hover:text-cream">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
