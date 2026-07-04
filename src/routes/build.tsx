import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Collections — Bloom" },
      { name: "description", content: "Explore Bloom's seasonal collections and curated edits." },
      { property: "og:title", content: "Collections — Bloom" },
      { property: "og:url", content: "/build" },
    ],
    links: [{ rel: "canonical", href: "/build" }],
  }),
  component: CollectionsRedirect,
});

function CollectionsRedirect() {
  return (
    <div>
      <Header />
      <section className="mx-auto max-w-[1400px] px-6 py-24 text-center md:px-10 md:py-32">
        <span className="eyebrow text-muted-foreground">Collections</span>
        <h1 className="display mt-4 text-6xl md:text-8xl">Curated edits.</h1>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          Browse our full shop to discover seasonal collections, new arrivals, and bestsellers.
        </p>
        <Link to="/shop" className="btn-primary mt-8">
          Shop all collections
        </Link>
      </section>
      <Footer />
    </div>
  );
}
