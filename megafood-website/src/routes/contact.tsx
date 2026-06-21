import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RESTAURANT } from "@/lib/restaurant";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Méga Food City | El Khroub" },
      { name: "description", content: `Contactez Méga Food City à El Khroub. Adresse : ${RESTAURANT.address}. Téléphone : ${RESTAURANT.phone}. Horaires : ${RESTAURANT.hoursShort}.` },
      { property: "og:title", content: "Contact — Méga Food City" },
      { property: "og:description", content: `Adresse, téléphone et horaires de Méga Food City à El Khroub.` },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const mapQuery = encodeURIComponent(`${RESTAURANT.address}, ${RESTAURANT.city}`);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b-4 border-secondary bg-charcoal py-16 text-cream">
        <div className="yellow-stripe-bg absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">Contact</span>
          <h1 className="mt-4 text-6xl md:text-7xl">Nous trouver</h1>
          <p className="mx-auto mt-3 max-w-xl text-cream/80">Une question, une commande, une réservation ? Passez nous voir ou appelez-nous.</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-2xl">Adresse</h3>
                  <p className="mt-1 text-foreground/80">{RESTAURANT.address}</p>
                  <p className="text-muted-foreground">{RESTAURANT.city}</p>
                  <a href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold uppercase tracking-wide text-primary hover:underline">
                    Itinéraire Google Maps →
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-2xl">Téléphone</h3>
                  <a href={RESTAURANT.phoneHref} className="mt-1 block text-xl font-bold text-foreground hover:text-primary">
                    {RESTAURANT.phone}
                  </a>
                  <p className="text-sm text-muted-foreground">Pour commander, réserver ou toute question.</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl">Horaires d'ouverture</h3>
                  <ul className="mt-3 space-y-2 text-foreground/80">
                    {RESTAURANT.hours.map((h) => (
                      <li key={h.label} className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0">
                        <span className="font-semibold">{h.label}</span>
                        <span className="font-bold text-primary">{h.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border-4 border-primary shadow-xl">
            <iframe
              title="Plan d'accès Méga Food City"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[450px] w-full"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
