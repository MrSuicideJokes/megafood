import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MenuCard } from "@/components/MenuCard";
import { MENU, CATEGORIES, type MenuCategory } from "@/lib/menu-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Méga Food City | Burgers, Pizza & Grillades" },
      { name: "description", content: "Découvrez tout le menu Méga Food City : burgers, plats grillés, soufflés Mega Pizza, box, salades et frites. Prix en DA." },
      { property: "og:title", content: "Menu — Méga Food City" },
      { property: "og:description", content: "Tous les burgers, soufflés, plats et box de Méga Food City à El Khroub." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState<MenuCategory>("burgers");
  const items = MENU.filter((m) => m.category === active);
  const current = CATEGORIES.find((c) => c.id === active)!;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b-4 border-secondary bg-charcoal py-16 text-cream">
        <div className="stripe-bg absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">Notre Carte</span>
          <h1 className="mt-4 text-6xl md:text-7xl">Le Menu</h1>
          <p className="mx-auto mt-3 max-w-xl text-cream/80">Tous nos plats, soufflés, burgers et box — préparés fresh & homemade.</p>
        </div>
      </section>

      <section className="sticky top-20 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((c) => {
              const isActive = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(c.id)}
                  className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow"
                      : "bg-muted text-foreground hover:bg-secondary hover:text-secondary-foreground"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl">{current.label}</h2>
          <p className="text-muted-foreground">{current.tagline} — {items.length} article{items.length > 1 ? "s" : ""}</p>
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </motion.div>
      </section>

      <SiteFooter />
    </div>
  );
}
