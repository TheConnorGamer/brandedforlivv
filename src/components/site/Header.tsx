import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";

const nav = [
  { to: "/shop", label: "New In" },
  { to: "/shop", search: { department: "Women" }, label: "Women" },
  { to: "/shop", search: { department: "Men" }, label: "Men" },
  { to: "/shop", search: { department: "Kids" }, label: "Kids" },
  { to: "/shop", label: "Sale" },
];

export function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden bg-foreground text-background">
      <div className="shimmer-border absolute inset-x-0 bottom-0 h-px opacity-40" />
      <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-6 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em]">
        <span>Free shipping on orders over £50</span>
        <span className="hidden sm:inline opacity-30">·</span>
        <span className="hidden sm:inline">30-day free returns</span>
        <span className="hidden sm:inline opacity-30">·</span>
        <span className="hidden md:inline">New spring collection — shop now</span>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/90 shadow-soft backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-4 py-3.5 md:gap-6 md:px-8">
          <Link to="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background shadow-soft transition group-hover:shadow-card">
              <span className="display text-lg leading-none">B</span>
            </span>
            <span className="display text-2xl leading-none tracking-tight">Bloom</span>
          </Link>

          <div className="hidden flex-1 justify-center lg:flex">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search clothing, categories…"
                className="w-full rounded-full border border-border/80 bg-secondary/50 py-2.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground/70 focus:border-foreground/20 focus:bg-background focus:shadow-soft"
              />
            </div>
          </div>

          <nav className="hidden items-center gap-7 xl:flex">
            {nav.map((n) => (
              <Link key={n.label} to={n.to} search={n.search} className="nav-link">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-0.5">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-full p-2.5 text-foreground/80 transition hover:bg-secondary lg:hidden"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link
              to="/portal"
              aria-label="Wishlist"
              className="hidden rounded-full p-2.5 text-foreground/80 transition hover:bg-secondary sm:block"
            >
              <Heart className="h-4 w-4" />
            </Link>
            <Link
              to="/portal"
              aria-label="Account"
              className="hidden rounded-full p-2.5 text-foreground/80 transition hover:bg-secondary md:block"
            >
              <User className="h-4 w-4" />
            </Link>
            <button
              aria-label="Bag"
              className="relative rounded-full p-2.5 text-foreground/80 transition hover:bg-secondary"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-foreground text-[9px] font-semibold text-background ring-2 ring-background">
                2
              </span>
            </button>
            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="rounded-full p-2.5 text-foreground transition hover:bg-secondary xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-border/50 px-4 py-3 lg:hidden">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search clothing…"
                autoFocus
                className="w-full rounded-full border border-border bg-secondary/50 py-2.5 pl-11 pr-4 text-sm outline-none"
              />
            </div>
          </div>
        )}
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background xl:hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <span className="display text-2xl">Bloom</span>
            <button onClick={() => setOpen(false)} aria-label="Close">
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-6">
            {nav.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                search={n.search}
                onClick={() => setOpen(false)}
                className="display border-b border-border/60 py-4 text-3xl"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/portal"
              onClick={() => setOpen(false)}
              className="display border-b border-border/60 py-4 text-3xl text-muted-foreground"
            >
              My Account
            </Link>
          </nav>
          <Link
            to="/shop"
            onClick={() => setOpen(false)}
            className="m-6 rounded-full bg-foreground px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.22em] text-background shadow-card"
          >
            Shop all
          </Link>
        </div>
      )}
    </>
  );
}
