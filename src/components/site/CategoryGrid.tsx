import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { catalogCategories } from "@/data/site";

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="eyebrow text-muted-foreground">Shop by category</span>
          <h2 className="display mt-3 max-w-xl text-4xl md:text-5xl lg:text-6xl">
            Find your <em className="italic text-[var(--color-bloom)]">style.</em>
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground"
        >
          View all <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
        {catalogCategories.map((cat) => (
          <Link
            key={cat.name}
            to="/shop"
            search={cat.department ? { department: cat.department } : undefined}
            className="group relative overflow-hidden rounded-lg bg-muted shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-card"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent opacity-90 transition group-hover:from-foreground/90" />
            <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <div className="display text-lg leading-tight text-background md:text-xl">{cat.name}</div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-background/60">
                    {cat.count}+ pieces
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-background/80 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
