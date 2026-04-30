import AnimatedText from "@/components/AnimatedText";
import ProductGrid from "@/components/ProductGrid";
import { watches } from "@/data/products";

export default function WatchesPage() {
  return (
    <main className="pt-28">
      <section className="container-shell section-space">
        <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Collection</p>
        <AnimatedText
          as="h1"
          text="Watches selected for polish, proportion, and permanence."
          className="mt-4 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl"
          amount={0.2}
        />
        <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
          A focused edit of dress, sport, and mechanical timepieces with premium finishing and collector-led presence.
        </p>
      </section>

      <section className="container-shell pb-24">
        <ProductGrid products={watches} />
      </section>
    </main>
  );
}
