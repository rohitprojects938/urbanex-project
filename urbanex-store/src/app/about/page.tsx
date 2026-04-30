import Image from "next/image";
import AnimatedText from "@/components/AnimatedText";

const storyImages = [
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1100&q=80",
  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1100&q=80",
];

export default function AboutPage() {
  return (
    <main className="pt-28">
      <section className="container-shell section-space">
        <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">About Urbanex</p>
        <AnimatedText
          as="h1"
          text="A modern luxury brand shaped around precision, pace, and restraint."
          className="mt-4 max-w-5xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl"
          amount={0.2}
        />
        <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--muted)]">
          Urbanex exists at the intersection of watchmaking influence and contemporary footwear culture. We curate objects that feel editorial, wearable, and enduring.
        </p>
      </section>

      <section className="container-shell grid gap-8 pb-24 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div className="glass-panel rounded-[2rem] border border-white/10 p-8">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white">Our Philosophy</h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              Every Urbanex collection begins with proportion, finishing, and how the product will feel after repeated use. We reject loud excess in favor of lasting presence.
            </p>
          </div>
          <div className="glass-panel rounded-[2rem] border border-white/10 p-8">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white">Why Collectors Choose Us</h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">
              Thoughtful curation, premium materials, and a shopping experience designed to feel closer to a private showroom than a generic ecommerce grid.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {storyImages.map((image) => (
            <div key={image} className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10">
              <Image src={image} alt="Urbanex story" fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
