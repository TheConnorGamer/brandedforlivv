import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/site";

type Props = {
  product: Product;
  saved?: boolean;
  onSave?: () => void;
  onAddToBag?: () => void;
};

export function ProductCard({ product: p, saved, onSave, onAddToBag }: Props) {
  const displayPrice = p.salePrice ?? p.price;
  const onSale = p.salePrice != null;

  return (
    <article className="group">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted shadow-soft transition duration-500 group-hover:shadow-card">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

        {p.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md ${
              p.badge === "Sale"
                ? "bg-[var(--color-ember)] text-background"
                : p.badge === "New"
                  ? "bg-foreground text-background"
                  : "bg-background/90 text-foreground"
            }`}
          >
            {p.badge}
          </span>
        )}

        {onSave && (
          <button
            onClick={onSave}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border backdrop-blur-md transition ${
              saved
                ? "border-foreground bg-foreground text-background"
                : "border-background/30 bg-background/80 text-foreground opacity-0 group-hover:opacity-100 hover:bg-background"
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          </button>
        )}

        {onAddToBag && (
          <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={onAddToBag}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-background py-3 text-xs font-semibold uppercase tracking-[0.16em] text-foreground shadow-soft transition hover:bg-foreground hover:text-background"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to bag
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {p.department} · {p.category}
          </div>
          <div className="mt-1 truncate font-medium tracking-tight">{p.name}</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className={`font-semibold ${onSale ? "text-[var(--color-ember)]" : ""}`}>
              £{displayPrice}
            </span>
            {onSale && (
              <span className="text-sm text-muted-foreground line-through">£{p.price}</span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 gap-1 pt-1">
          {p.colours.slice(0, 4).map((c) => (
            <span
              key={c}
              className="h-3.5 w-3.5 rounded-full border border-border shadow-sm ring-1 ring-background"
              style={{ background: c }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
