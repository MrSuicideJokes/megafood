import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Pizza, ChefHat, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/concepts")({
  head: () => ({
    meta: [
      { title: "Nos Concepts — Burger & Co · Mega Pizza · Mega Lunch" },
      { name: "description", content: "Trois concepts réunis à Méga Food City : Burger & Co (burgers fresh & homemade), Mega Pizza (soufflés gourmands) et Mega Lunch (grillades & plats familiaux)." },
      { property: "og:title", content: "Nos Concepts — Méga Food City" },
      { property: "og:description", content: "Burger & Co, Mega Pizza et Mega Lunch — trois univers culinaires sous un seul toit." },
    ],
  }),
  component: ConceptsPage,
});

const CONCEPTS = [
  {
    title: "Burger & Co",
    tagline: "Fresh & Homemade · Burger & Much More",
    icon: Flame,
    color: "bg-secondary text-secondary-foreground",
    description:
      "Le concept burger de Méga Food City : 16 créations signature réparties en quatre gammes — Pack, Classic, Premium et Prestige. Du Basic Burger au Black Burger sur pain noir, en passant par le Biggy 240g, chaque burger est monté à la commande avec une viande hachée du jour, des pains briochés et des sauces préparées maison.",
    highlights: [
      "Viande hachée fraîche, jamais surgelée",
      "16 burgers signature, 4 gammes",
      "Pain noir & pain complet en édition limitée",
      "Suppléments fromage, œuf, poulet fumé & sauces",
    ],
  },
  {
    title: "Mega Pizza",
    tagline: "Soufflés gourmands au four",
    icon: Pizza,
    color: "bg-primary text-primary-foreground",
    description:
      "Notre spécialité signature : le soufflé. Une pâte dorée, croustillante à l'extérieur et moelleuse à l'intérieur, garnie généreusement de fromage berbère, sauce pizza ou crème fraîche, et de viandes nobles. Sept recettes, de la merguez au 3 fromages panaché.",
    highlights: [
      "Pâte fraîche du jour",
      "Fromage berbère & sauce gruyère maison",
      "7 recettes : Merguez, Viande, Thon, Poulet, Foie, 3 Fromages…",
      "Format individuel généreux",
    ],
  },
  {
    title: "Mega Lunch",
    tagline: "Grillades, escalopes & plats familiaux",
    icon: ChefHat,
    color: "bg-charcoal text-cream",
    description:
      "L'âme restaurant de Méga Food City. Grillades au charbon, escalopes fondantes, faux filet de bœuf, et plats à partager jusqu'à 4 personnes. Tout est préparé à la commande, servi avec frites, riz et garnitures fraîches.",
    highlights: [
      "Grillades au charbon : Shish Taouk, Tochka, Shish Kabeb",
      "Escalopes grillées ou à la crème",
      "Faux filet de bœuf premium",
      "Plats familiaux 2 ou 4 personnes",
    ],
  },
];

function ConceptsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b-4 border-secondary bg-charcoal py-16 text-cream">
        <div className="yellow-stripe-bg absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">Nos Concepts</span>
          <h1 className="mt-4 text-6xl md:text-7xl">Trois univers, <span className="text-secondary">une adresse</span></h1>
          <p className="mx-auto mt-3 max-w-2xl text-cream/80">
            Méga Food City réunit trois marques complémentaires pour satisfaire toutes les envies : burgers, soufflés et grillades.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl flex-1 space-y-20 px-4 py-20 sm:px-6">
        {CONCEPTS.map((c, i) => (
          <motion.section
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl ${c.color} flex items-center justify-center shadow-2xl`}>
              <div className="absolute inset-0 stripe-bg opacity-20" />
              <c.icon className="relative h-32 w-32" strokeWidth={1.2} />
              <span className="absolute bottom-6 left-6 font-display text-5xl tracking-wide">{c.title}</span>
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-primary">0{i + 1} / 03</span>
              <h2 className="mt-2 text-5xl">{c.title}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-muted-foreground">{c.tagline}</p>
              <p className="mt-5 text-base leading-relaxed text-foreground/80">{c.description}</p>
              <ul className="mt-6 space-y-2">
                {c.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link to="/menu" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:scale-105 transition-transform">
                Voir le menu <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.section>
        ))}
      </div>

      <SiteFooter />
    </div>
  );
}
