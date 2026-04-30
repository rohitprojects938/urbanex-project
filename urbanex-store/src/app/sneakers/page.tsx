import AnimatedText from "@/components/AnimatedText";
import ProductGrid from "@/components/ProductGrid";
import { sneakers } from "@/data/products";

export default function SneakersPage() {
  return (
    <main className="pt-28">
      <section className="container-shell section-space">
        <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Collection</p>
        <AnimatedText
          as="h1"
          text="Sneakers built with gallery-level restraint and everyday pace."
          className="mt-4 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl"
          amount={0.2}
        />
        <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
          Premium materials, sculpted cushioning, and elevated color stories designed for long wear and clean rotation.
        </p>
      </section>

      <section className="container-shell pb-24">
        <ProductGrid products={sneakers} />
      </section>
    </main>
  );
}
