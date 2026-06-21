import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Clock, Flame, ChefHat, Pizza } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MenuCard } from "@/components/MenuCard";
import { RESTAURANT } from "@/lib/restaurant";
import { MENU } from "@/lib/menu-data";
import logoAsset from "@/assets/megafood-logo.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Méga Food City — Burgers, Pizza & Grillades à El Khroub" },
      { name: "description", content: "Trois concepts sous un même toit : Burger & Co, Mega Pizza et Mega Lunch. Découvrez nos burgers, soufflés et grillades à El Khroub." },
      { property: "og:title", content: "Méga Food City — El Khroub" },
      { property: "og:description", content: "Vos endroits favoris sous un seul toit. Burgers, soufflés et grillades fresh & homemade." },
    ],
  }),
  component: HomePage,
});

const FEATURED = ["Biggy", "Machawi Mega", "Soufflé 3 Fromages Panaché", "Black Burger", "Box 20 PCS", "Faux Filet"];

const CONCEPTS = [
  {
    title: "Burger & Co",
    tagline: "Fresh & Homemade",
    description: "16 burgers signature, du Basic au Black Burger. Viande hachée du jour, pains maison, sauces préparées sur place.",
    icon: Flame,
  },
  {
    title: "Mega Pizza",
    tagline: "Soufflés gourmands",
    description: "Soufflés au four à la merguez, viande hachée, thon, foie ou 3 fromages panaché. Pâte fine et garnitures généreuses.",
    icon: Pizza,
  },
  {
    title: "Mega Lunch",
    tagline: "Grillades & familial",
    description: "Brochettes, escalopes, cordon bleu, faux filet, et plats familiaux jusqu'à 4 personnes. Préparés à la commande.",
    icon: ChefHat,
  },
];

function HomePage() {
  const featuredItems = FEATURED.map((n) => MENU.find((m) => m.name === n)).filter(Boolean) as typeof MENU;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 stripe-bg opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/60 to-charcoal/80" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 md:py-32">
          <motion.img
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            src={logoAsset.url}
            alt="Méga Food City"
            className="h-24 w-auto rounded-xl bg-cream p-3 shadow-2xl md:h-32"
          />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 max-w-4xl text-5xl text-cream drop-shadow-lg sm:text-6xl md:text-8xl"
          >
            Vos endroits favoris<br />
            <span className="text-secondary">sous un seul toit</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-2xl text-lg text-cream/90"
          >
            Burger & Co · Mega Pizza · Mega Lunch — trois concepts, une seule adresse à El Khroub.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3 text-base font-bold text-secondary-foreground shadow-lg transition-transform hover:scale-105"
            >
              Voir le menu <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream/80 bg-cream/10 px-7 py-3 text-base font-bold text-cream backdrop-blur transition-colors hover:bg-cream hover:text-charcoal"
            >
              <Phone className="h-4 w-4" /> Commander
            </a>
          </motion.div>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="border-y-4 border-secondary bg-charcoal text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-3">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-cream/60">Adresse</p>
              <p className="font-semibold">{RESTAURANT.address}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-cream/60">Horaires</p>
              <p className="font-semibold">{RESTAURANT.hoursShort}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-cream/60">Téléphone</p>
              <a href={RESTAURANT.phoneHref} className="font-semibold hover:text-secondary">{RESTAURANT.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONCEPTS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">Nos Concepts</span>
          <h2 className="mt-4 text-5xl md:text-6xl">Trois univers, une adresse</h2>
          <p className="mt-3 text-muted-foreground">Chaque concept Méga Food City a son identité — mais tous partagent la même obsession : la fraîcheur et le goût.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CONCEPTS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border-2 border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-xl"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-secondary/20 transition-transform group-hover:scale-150" />
              <c.icon className="relative h-12 w-12 text-primary" />
              <h3 className="relative mt-4 text-3xl">{c.title}</h3>
              <p className="relative text-sm font-semibold uppercase tracking-wide text-secondary-foreground/80">{c.tagline}</p>
              <p className="relative mt-4 text-sm text-muted-foreground">{c.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/concepts" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary hover:underline">
            Découvrir chaque concept <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">Les favoris</span>
            <h2 className="mt-4 text-5xl md:text-6xl">Nos incontournables</h2>
            <p className="mt-3 text-muted-foreground">Une sélection des plats qui font la réputation de Méga Food City.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <MenuCard key={item.name} item={item} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-base font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              Voir tout le menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground">
        <div className="yellow-stripe-bg absolute inset-y-0 right-0 hidden w-1/3 opacity-25 md:block" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-4xl md:text-5xl">Une faim de Méga ?</h2>
            <p className="mt-2 max-w-xl text-primary-foreground/90">Passez nous voir au {RESTAURANT.address} ou appelez-nous pour réserver et commander.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={RESTAURANT.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground shadow hover:scale-105 transition-transform">
              <Phone className="h-4 w-4" /> {RESTAURANT.phone}
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border-2 border-cream/80 px-6 py-3 font-bold text-cream hover:bg-cream hover:text-charcoal transition-colors">
              <MapPin className="h-4 w-4" /> Nous trouver
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
