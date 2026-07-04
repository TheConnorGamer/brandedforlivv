import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { products, type Department } from "@/data/site";

type ShopSearch = {
  department?: Department;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    department: ["Women", "Men", "Kids", "Unisex"].includes(search.department as string)
      ? (search.department as Department)
      : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop — Bloom Clothing" },
      {
        name: "description",
        content: "Browse Bloom's full collection — clothing for women, men, and kids. New arrivals, bestsellers, and sale pieces.",
      },
      { property: "og:title", content: "Shop — Bloom Clothing" },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
const departments: ("All" | Department)[] = ["All", "Women", "Men", "Kids", "Unisex"];

function Shop() {
  const { department: deptFromUrl } = Route.useSearch();
  const [cat, setCat] = useState("All");
  const [dept, setDept] = useState<"All" | Department>(deptFromUrl ?? "All");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [mobileFilters, setMobileFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = products;
    if (dept !== "All") result = result.filter((p) => p.department === dept);
    if (cat !== "All") result = result.filter((p) => p.category === cat);
    return result;
  }, [cat, dept]);

  const toggleSave = (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const FilterPanel = () => (
    <div className="space-y-8">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Department</div>
        <div className="mt-3 flex flex-col gap-1">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                dept === d
                  ? "bg-foreground text-background shadow-soft"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Category</div>
        <div className="mt-3 flex flex-col gap-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                cat === c
                  ? "bg-foreground text-background shadow-soft"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <Header />
      <section className="mesh-warm border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 pt-16 md:px-10 md:pt-24">
          <span className="eyebrow text-muted-foreground">Shop all</span>
          <h1 className="display mt-4 text-5xl md:text-7xl lg:text-8xl">
            {dept !== "All" ? dept : "All clothing"}.
          </h1>
          <p className="mt-4 max-w-lg text-muted-foreground">
            {filtered.length} pieces — thoughtfully designed for every age, every style.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          <aside className="hidden lg:block lg:w-56 lg:shrink-0">
            <div className="sticky top-28 rounded-lg border border-border/60 bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
              </div>
              <div className="mt-5">
                <FilterPanel />
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFilters(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2 text-sm lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </button>
                <span className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{filtered.length}</span> products
                </span>
              </div>
              <select className="rounded-lg border border-border/60 bg-background px-3 py-2 text-sm outline-none">
                <option>Featured</option>
                <option>Price: low to high</option>
                <option>Price: high to low</option>
                <option>Newest</option>
              </select>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  saved={saved.has(p.id)}
                  onSave={() => toggleSave(p.id)}
                  onAddToBag={() => {}}
                />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">No products match your filters.</p>
                <button
                  onClick={() => {
                    setCat("All");
                    setDept("All");
                  }}
                  className="mt-4 text-sm font-medium underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-xl bg-background p-6 shadow-elevated">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-semibold">Filters</span>
              <button onClick={() => setMobileFilters(false)} aria-label="Close filters">
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setMobileFilters(false)}
              className="mt-8 w-full rounded-full bg-foreground py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-background"
            >
              Show {filtered.length} products
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
