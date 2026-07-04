import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-foreground text-background">
      <div className="border-b border-background/10">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-16 md:grid-cols-[1.2fr_1fr] md:px-10 md:py-20">
          <div>
            <h3 className="display text-3xl md:text-4xl">
              Join the <em className="italic text-[var(--color-bloom)]">Bloom</em> list.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-background/65">
              Early access to new drops, exclusive offers, and style inspiration — delivered to your inbox.
            </p>
          </div>
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative flex-1">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-background/40" />
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full rounded-full border border-background/15 bg-background/5 py-3.5 pl-11 pr-4 text-sm text-background outline-none placeholder:text-background/40 focus:border-background/30"
              />
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition hover:opacity-90"
            >
              Subscribe <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-background text-foreground">
              <span className="display text-xl">B</span>
            </span>
            <span className="display text-3xl leading-none">Bloom</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/65">
            Modern clothing for every body. Thoughtfully designed essentials and seasonal collections for all ages and genders.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-background/70 transition hover:text-background"
          >
            <Instagram className="h-4 w-4" /> @shopbloom
          </a>
        </div>
        <FooterCol
          title="Shop"
          items={[
            ["/shop", "New Arrivals"],
            ["/shop", "Women"],
            ["/shop", "Men"],
            ["/shop", "Kids"],
            ["/shop", "Sale"],
          ]}
        />
        <FooterCol
          title="Help"
          items={[
            ["/#faq", "FAQ"],
            ["/portal", "My Account"],
            ["#", "Shipping & Returns"],
            ["#", "Size Guide"],
            ["#", "Contact Us"],
          ]}
        />
        <FooterCol
          title="About"
          items={[
            ["#", "Our Story"],
            ["#", "Sustainability"],
            ["#", "Careers"],
            ["#", "Gift Cards"],
          ]}
        />
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-6 py-6 text-[10px] font-medium uppercase tracking-[0.2em] text-background/45 md:flex-row md:px-10">
          <span>© {new Date().getFullYear()} Bloom Clothing Co.</span>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-background/70">
              Privacy
            </Link>
            <Link to="#" className="hover:text-background/70">
              Terms
            </Link>
            <Link to="#" className="hover:text-background/70">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <h4 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-background/50">{title}</h4>
      <ul className="mt-5 space-y-2.5 text-sm text-background/80">
        {items.map(([to, label]) => (
          <li key={label}>
            <Link to={to} className="transition hover:text-background">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
