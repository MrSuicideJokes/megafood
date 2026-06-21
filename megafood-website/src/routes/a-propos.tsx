import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Heart, Award, Users } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RESTAURANT } from "@/lib/restaurant";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À Propos — Méga Food City | Fresh & Homemade à El Khroub" },
      { name: "description", content: "Découvrez l'histoire de Méga Food City : trois concepts fast-food réunis à El Khroub, avec une philosophie fresh & homemade." },
      { property: "og:title", content: "À Propos — Méga Food City" },
      { property: "og:description", content: "Notre histoire, nos valeurs et notre obsession pour le frais et le fait maison." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: Leaf, title: "Fresh & Homemade", desc: "Produits frais préparés sur place chaque jour. Pas de surgelé sur l'essentiel." },
  { icon: Heart, title: "Fait avec passion", desc: "Une équipe qui aime ce qu'elle fait — du grill au comptoir." },
  { icon: Award, title: "Qualité signature", desc: "Des recettes travaillées : burgers maison, soufflés au fromage berbère, grillades au charbon." },
  { icon: Users, title: "Pour toute la famille", desc: "Menu enfants, plats familiaux jusqu'à 4 personnes, et une ambiance conviviale." },
];

function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b-4 border-secondary bg-charcoal py-16 text-cream">
        <div className="stripe-bg absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">À Propos</span>
          <h1 className="mt-4 text-6xl md:text-7xl">L'histoire <span className="text-secondary">Méga Food</span></h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <p className="text-xl leading-relaxed text-foreground/85">
          Méga Food City est né d'une idée simple : réunir <strong>les trois envies préférées des Algériens</strong> — le burger, la pizza et la grillade — en un seul endroit, sans jamais sacrifier la qualité.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-foreground/75">
          Sous notre toit à El Khroub coexistent trois marques : <strong>Burger & Co</strong> pour les burgers <em>fresh & homemade</em>, <strong>Mega Pizza</strong> pour nos soufflés signature au fromage berbère, et <strong>Mega Lunch</strong> pour les grillades au charbon et les plats familiaux. Chaque concept a son équipe, ses recettes, son identité — mais tous partagent les mêmes ingrédients du jour et la même exigence.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-foreground/75">
          De la viande hachée préparée chaque matin aux pains briochés montés à la commande, en passant par nos sauces maison et nos soufflés cuits à la minute, tout est pensé pour vous offrir une expérience généreuse — à emporter, à partager en famille, ou à savourer sur place.
        </p>
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-5xl md:text-6xl">Nos valeurs</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl border-2 border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-4xl md:text-5xl">Venez nous rencontrer</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          {RESTAURANT.address} — ouvert {RESTAURANT.hoursShort}.
        </p>
        <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-bold text-primary-foreground hover:scale-105 transition-transform">
          Nous trouver
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}
