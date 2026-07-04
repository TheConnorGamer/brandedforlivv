import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Package, ShoppingBag, Truck } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/site";

export const Route = createFileRoute("/portal")({
  head: () => ({
    meta: [
      { title: "My Account — Bloom" },
      { name: "description", content: "Manage your orders, wishlist, and account details at Bloom." },
      { property: "og:title", content: "My Account — Bloom" },
      { property: "og:url", content: "/portal" },
    ],
    links: [{ rel: "canonical", href: "/portal" }],
  }),
  component: Account,
});

const orders = [
  {
    id: "BL-28491",
    date: "28 Jun 2026",
    status: "Delivered",
    total: 134,
    items: ["Oversized Fleece Hoodie", "Organic Cotton Tee"],
  },
  {
    id: "BL-28102",
    date: "12 Jun 2026",
    status: "In transit",
    total: 86,
    items: ["Relaxed Cargo Trousers"],
    tracking: true,
  },
];

function Account() {
  const [tab, setTab] = useState<"orders" | "wishlist" | "details">("orders");
  const wishlist = products.slice(0, 3);

  return (
    <div>
      <Header />
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
        <h1 className="display text-5xl md:text-7xl">Hello, Alex.</h1>
        <p className="mt-2 text-muted-foreground">Welcome back to your Bloom account.</p>

        <div className="mt-10 flex gap-2 border-b border-border">
          {(
            [
              ["orders", "Orders"],
              ["wishlist", "Wishlist"],
              ["details", "Details"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`border-b-2 px-4 py-3 text-sm font-medium transition ${
                tab === id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "orders" && (
          <div className="mt-10 space-y-4">
            {orders.map((o) => (
              <article key={o.id} className="rounded-lg border border-border/60 bg-card p-6 shadow-soft">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="font-semibold">{o.id}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          o.status === "Delivered"
                            ? "bg-[var(--color-bloom)]/10 text-[var(--color-bloom)]"
                            : "bg-secondary text-foreground"
                        }`}
                      >
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {o.date} · {o.items.join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">£{o.total}</div>
                    {o.tracking && (
                      <button className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-bloom)]">
                        <Truck className="h-3.5 w-3.5" /> Track package
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "wishlist" && (
          <div className="mt-10">
            {wishlist.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {wishlist.map((p) => (
                  <ProductCard key={p.id} product={p} saved onAddToBag={() => {}} />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center">
                <Heart className="mx-auto h-10 w-10 text-muted-foreground/40" />
                <p className="mt-4 text-muted-foreground">Your wishlist is empty.</p>
                <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                  <ShoppingBag className="h-4 w-4" /> Start shopping
                </Link>
              </div>
            )}
          </div>
        )}

        {tab === "details" && (
          <div className="mt-10 max-w-lg space-y-6">
            <div className="rounded-lg border border-border/60 bg-card p-6 shadow-soft">
              <h2 className="font-semibold">Personal details</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Name</dt>
                  <dd>Alex Morgan</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Email</dt>
                  <dd>alex@email.com</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Member since</dt>
                  <dd>March 2025</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-lg border border-border/60 bg-card p-6 shadow-soft">
              <h2 className="font-semibold">Delivery address</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                42 Bloom Street
                <br />
                London, E1 6AN
                <br />
                United Kingdom
              </p>
            </div>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}
