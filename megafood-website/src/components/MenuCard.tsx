import type { MenuItem } from "@/lib/menu-data";

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group relative flex h-full flex-col justify-between rounded-2xl border-2 border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
      {item.badge && (
        <span className="absolute -top-3 left-4 rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wide text-secondary-foreground shadow">
          {item.badge}
        </span>
      )}
      <div>
        <h3 className="text-2xl text-foreground">{item.name}</h3>
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="rounded-full bg-primary px-4 py-1.5 text-base font-bold text-primary-foreground shadow">
          {item.price} DA
        </span>
      </div>
    </div>
  );
}
