import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Instagram, Leaf, Recycle, Users } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BrandShowcase } from "@/components/site/BrandShowcase";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { ProductCard } from "@/components/site/ProductCard";
import {
  brandValues,
  departments,
  faqs,
  galleryItems,
  galleryTags,
  products,
  testimonials,
  trustSignals,
} from "@/data/site";

import hero from "@/assets/hero-stack.jpg";
import macro from "@/assets/embroidery-macro.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bloom — Modern Clothing for Everyone" },
      {
        name: "description",
        content: "Discover thoughtfully designed clothing for all ages and genders. Shop new arrivals, essentials, and seasonal collections.",
      },
      { property: "og:image", content: "/og-cover.jpg" },
    ],
  }),
  component: Home,
});

function Home() {
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const toggleSave = (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div>
      <Header />
      <Hero />
      <ProofStrip />
      <BrandShowcase />
      <ShopByDepartment />
      <NewArrivals saved={saved} onSave={toggleSave} />
      <CategoryGrid />
      <BrandStory />
      <Bestsellers saved={saved} onSave={toggleSave} />
      <ValuesSection />
      <InstagramGallery />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative mesh-warm overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-[600px] w-[600px] rounded-full bg-[var(--color-bloom)] opacity-[0.05] blur-3xl" />
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pb-20 pt-14 md:grid-cols-[1.1fr_1fr] md:gap-16 md:px-10 md:pt-20 lg:pb-28">
        <div className="animate-rise self-center">
          <span className="eyebrow text-[var(--color-bloom)]">Spring Collection 2026</span>
          <h1 className="display mt-4 text-[12vw] leading-[0.88] md:text-[5.5rem] lg:text-[6.5rem]">
            Style for
            <br />
            <em className="italic text-[var(--color-bloom)]">everyone.</em>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground md:text-lg">
            Modern essentials and seasonal pieces for women, men, and kids. Quality fabrics, inclusive
            sizing, and designs made to last.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/shop" className="btn-primary group">
              Shop new arrivals
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link to="/shop" className="btn-secondary">
              Explore collections
            </Link>
          </div>
          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 rounded-xl border border-border/60 bg-card/60 p-6 shadow-soft backdrop-blur-sm">
            {[
              ["500+", "Styles to shop"],
              ["XS–3XL", "Inclusive sizing"],
              ["30 days", "Free returns"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="display text-3xl md:text-4xl">{n}</div>
                <div className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="relative overflow-hidden rounded-xl shadow-elevated">
            <img
              src={hero}
              alt="Bloom spring collection — layered outfits"
              width={1280}
              height={1600}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden w-52 overflow-hidden rounded-lg border-4 border-background shadow-card md:block lg:-left-10 lg:w-60">
            <img src={macro} alt="Fabric texture detail" width={640} height={480} loading="lazy" className="w-full object-cover" />
          </div>
          <div className="absolute right-4 top-4 rounded-full border border-background/20 bg-background/90 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] shadow-soft backdrop-blur-md">
            New season
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofStrip() {
  return (
    <div className="border-y border-border/60 bg-foreground py-4 text-background">
      <div className="flex overflow-hidden whitespace-nowrap">
        <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12 text-xs font-medium uppercase tracking-[0.24em] text-background/70">
          {[...trustSignals, ...trustSignals, ...trustSignals, ...trustSignals].map((t, i) => (
            <span key={i} className="flex items-center gap-4">
              <span className="h-1 w-1 rounded-full bg-[var(--color-bloom)]" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ShopByDepartment() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <SectionHead eyebrow="Shop by department" title="Something for every wardrobe." link={{ to: "/shop", label: "Shop all" }} />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {departments.map((d) => (
          <Link
            key={d.name}
            to="/shop"
            search={{ department: d.name }}
            className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-muted shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-card"
          >
            <img src={d.image} alt={d.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-background">
              <span className="display text-3xl md:text-4xl">{d.name}</span>
              <p className="mt-2 text-sm text-background/75 opacity-0 transition duration-300 group-hover:opacity-100">
                {d.copy}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em]">
                Shop now <ChevronRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function NewArrivals({
  saved,
  onSave,
}: {
  saved: Set<string>;
  onSave: (id: string) => void;
}) {
  const newProducts = products.filter((p) => p.badge === "New" || p.badge === "Bestseller").slice(0, 4);
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHead eyebrow="New arrivals" title="Fresh pieces, just dropped." link={{ to: "/shop", label: "View all" }} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              saved={saved.has(p.id)}
              onSave={() => onSave(p.id)}
              onAddToBag={() => {}}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative overflow-hidden rounded-xl shadow-elevated">
          <img src={macro} alt="Bloom fabric quality" className="aspect-[4/3] w-full object-cover" loading="lazy" />
        </div>
        <div>
          <span className="eyebrow text-muted-foreground">Our story</span>
          <h2 className="display mt-4 text-5xl md:text-6xl">
            Clothing that <em className="italic text-[var(--color-bloom)]">grows with you.</em>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Bloom was founded on a simple idea: everyone deserves well-made clothes that fit, feel good,
            and look great. From playground-ready kids' pieces to refined adult essentials, we design for
            real life — not just the runway.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Organic & recycled fabrics where possible", "Designed in London, made with care", "Sizes for every body, every age"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <Check className="h-4 w-4 text-[var(--color-bloom)]" /> {t}
              </li>
            ))}
          </ul>
          <Link
            to="/shop"
            className="group mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-bloom)]"
          >
            Discover the collection <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Bestsellers({
  saved,
  onSave,
}: {
  saved: Set<string>;
  onSave: (id: string) => void;
}) {
  const bestsellers = products.filter((p) => p.badge === "Bestseller" || p.badge === "Sale").slice(0, 6);
  const display = bestsellers.length >= 6 ? bestsellers : products.slice(0, 6);
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <SectionHead eyebrow="Trending now" title="What everyone's wearing." link={{ to: "/shop", label: "Shop all" }} />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {display.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            saved={saved.has(p.id)}
            onSave={() => onSave(p.id)}
            onAddToBag={() => {}}
          />
        ))}
      </div>
    </section>
  );
}

const valueIcons = [Leaf, Users, Recycle];

function ValuesSection() {
  return (
    <section className="border-y border-border/60 bg-foreground py-24 text-background">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="text-center">
          <span className="eyebrow text-background/60">Why Bloom</span>
          <h2 className="display mx-auto mt-4 max-w-2xl text-5xl md:text-6xl">
            Fashion with <em className="italic text-[var(--color-bloom)]">purpose.</em>
          </h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {brandValues.map((v, i) => {
            const Icon = valueIcons[i];
            return (
              <article key={v.title} className="rounded-lg border border-background/15 p-8 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-background/10">
                  <Icon className="h-5 w-5 text-[var(--color-bloom)]" />
                </div>
                <h3 className="display mt-6 text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-background/70">{v.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InstagramGallery() {
  const [tag, setTag] = useState<string>("All");
  const filtered = tag === "All" ? galleryItems : galleryItems.filter((g) => g.tag === tag);
  return (
    <section id="gallery" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <SectionHead
        eyebrow="Community"
        title="Styled by you."
        link={{
          to: "https://instagram.com",
          label: (
            <>
              <Instagram className="h-3.5 w-3.5" /> @shopbloom
            </>
          ),
        }}
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {galleryTags.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            className={`rounded-full border px-3 py-1.5 text-xs uppercase tracking-[0.18em] transition ${
              tag === t ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4">
        {filtered.map((g, i) => (
          <figure key={i} className="mb-4 break-inside-avoid overflow-hidden rounded-md">
            <img src={g.image} alt={g.caption} loading="lazy" className="w-full transition duration-500 hover:scale-105" />
            <figcaption className="mt-2 text-xs text-muted-foreground">{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="text-center">
          <span className="eyebrow text-muted-foreground">Reviews</span>
          <h2 className="display mt-4 text-5xl md:text-6xl">
            Loved by <em className="italic text-[var(--color-bloom)]">thousands.</em>
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="rounded-lg border border-border/60 bg-card p-8 shadow-soft">
              <div className="flex gap-0.5 text-[var(--color-bloom)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-sm">
                    ★
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{t.body}"</p>
              <footer className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.name}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <SectionHead eyebrow="FAQ" title="We're here to help." />
      <div className="mt-12 grid gap-2 lg:grid-cols-2">
        {faqs.map((f, i) => (
          <button
            key={f.q}
            onClick={() => setOpen(open === i ? -1 : i)}
            className="border-b border-border py-5 text-left transition hover:bg-secondary/30"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-lg font-medium">{f.q}</span>
              <span className="text-2xl text-muted-foreground">{open === i ? "–" : "+"}</span>
            </div>
            {open === i && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{f.a}</p>}
          </button>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
      <div className="relative overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br from-secondary/80 to-background px-6 py-20 text-center shadow-soft md:px-10 md:py-32">
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[var(--color-bloom)] opacity-[0.08] blur-3xl" />
        <span className="eyebrow text-muted-foreground">Start shopping</span>
        <h2 className="display mx-auto mt-4 max-w-3xl text-5xl leading-[0.95] md:text-7xl">
          Your next favourite piece is <em className="italic text-[var(--color-bloom)]">waiting.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">
          Free shipping on orders over £50. Easy returns. Styles for the whole family.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/shop" className="btn-primary">
            Shop now
          </Link>
          <Link to="/shop" search={{ department: "Women" }} className="btn-secondary">
            Women's collection
          </Link>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  link,
}: {
  eyebrow: string;
  title: string;
  link?: { to: string; label: React.ReactNode };
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
      <div>
        <span className="eyebrow text-muted-foreground">{eyebrow}</span>
        <h2 className="display mt-3 max-w-2xl text-4xl leading-tight md:text-5xl lg:text-6xl">{title}</h2>
      </div>
      {link && (
        <Link
          to={link.to}
          className="hidden shrink-0 items-center gap-1.5 text-xs uppercase tracking-[0.18em] hover:opacity-70 md:inline-flex"
        >
          {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
