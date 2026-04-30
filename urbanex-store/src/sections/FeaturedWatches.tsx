"use client";

import ProductGrid from "@/components/ProductGrid";
import SectionIntro from "@/components/SectionIntro";
import { watches } from "@/data/products";

export default function FeaturedWatches() {
  return (
    <section className="section-space bg-[var(--surface)]">
      <div className="container-shell">
        <SectionIntro
          eyebrow="Featured Watches"
          title="Precision pieces shaped with quiet confidence."
          description="Collector-led silhouettes, warm gold detailing, and restrained finishing designed to feel elevated from first glance."
        />

        <ProductGrid products={watches} />
      </div>
    </section>
  );
}
