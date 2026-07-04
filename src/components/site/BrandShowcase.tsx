import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/site";

export function BrandShowcase() {
  const [active, setActive] = useState(0);
  const collection = collections[active];

  return (
    <section className="relative overflow-hidden">
      <div className="relative aspect-[16/7] min-h-[320px] md:aspect-[16/6] md:min-h-[420px]">
        {collections.map((c, i) => (
          <div
            key={c.id}
            className={`absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(105deg, ${c.accent}ee 0%, ${c.accent}99 35%, transparent 70%)`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
          </div>
        ))}

        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1400px] px-6 pb-12 md:px-10 md:pb-16">
            <div className="max-w-xl animate-fade-up text-background">
              <span className="eyebrow text-background/60">{collection.name}</span>
              <h2 className="display mt-3 text-4xl md:text-6xl lg:text-7xl">{collection.headline}</h2>
              <p className="mt-4 text-sm text-background/75 md:text-base">{collection.tagline}</p>
              <Link
                to="/shop"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground shadow-elevated transition hover:scale-[1.02]"
              >
                Shop collection
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-card shadow-soft">
        <div className="mx-auto flex max-w-[1400px] overflow-x-auto">
          {collections.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActive(i)}
              className={`group relative min-w-[180px] flex-1 border-r border-border px-5 py-5 text-left transition last:border-r-0 md:min-w-[200px] md:px-8 md:py-6 ${
                i === active ? "bg-background" : "bg-secondary/30 hover:bg-secondary/60"
              }`}
            >
              {i === active && (
                <span className="absolute inset-x-0 top-0 h-0.5 bg-[var(--color-bloom)]" />
              )}
              <div
                className={`text-sm font-semibold transition ${i === active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
              >
                {c.name}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{c.tagline}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
