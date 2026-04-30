import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedText from "@/components/AnimatedText";
import { getProductBySlug } from "@/data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductBySlug(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="pt-28">
      <section className="container-shell section-space grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-6 sm:grid-cols-2">
          {product.gallery.map((image) => (
            <div key={image} className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--surface)]">
              <Image src={image} alt={product.name} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>

        <div className="glass-panel h-fit rounded-[2rem] border border-white/10 p-8 lg:sticky lg:top-28">
          <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">{product.badge}</p>
          <AnimatedText
            as="h1"
            text={product.name}
            className="mt-4 text-5xl font-semibold tracking-[-0.05em] text-white"
            amount={0.2}
          />
          <p className="mt-5 text-base leading-8 text-[var(--muted)]">{product.description}</p>

          <div className="mt-8 flex items-end gap-4">
            <p className="text-3xl font-semibold text-white">₹{product.price.toLocaleString("en-IN")}</p>
            <p className="text-base text-white/30 line-through">₹{product.oldPrice.toLocaleString("en-IN")}</p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button className="rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-black transition duration-300 hover:scale-[1.02]">
              Add to Cart
            </button>
            <Link
              href={product.category === "watch" ? "/watches" : "/sneakers"}
              className="rounded-full border border-white/15 px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.28em] text-white transition duration-300 hover:bg-white hover:text-black"
            >
              Back to Collection
            </Link>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Materials</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{product.materials}</p>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.28em] text-white">Details</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--muted)]">
              {product.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
