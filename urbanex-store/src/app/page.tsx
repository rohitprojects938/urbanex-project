"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Headphones, ShieldCheck, Sparkles, Truck } from "lucide-react";
import AnimatedText from "@/components/AnimatedText";
import Hero from "@/components/Hero";
import ParallaxImage from "@/components/ParallaxImage";
import ProductCard from "@/components/ProductCard";
import ProductGrid from "@/components/ProductGrid";
import SectionIntro from "@/components/SectionIntro";
import BrandStory from "@/sections/BrandStory";
import FeaturedWatches from "@/sections/FeaturedWatches";
import Newsletter from "@/sections/Newsletter";
import Reviews from "@/sections/Reviews";
import SignatureCollection from "@/sections/SignatureCollection";
import SneakerHighlight from "@/sections/SneakerHighlight";
import { bestSellers, sneakers, trustHighlights } from "@/data/products";

const lifestyleImages = [
  "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&w=1000&q=80",
];

const trustIcons = [Truck, ShieldCheck, Sparkles, Headphones];

export default function HomePage() {
  return (
    <main>
      <Hero />
      <div className="section-divider-violet mx-auto h-24 w-[70%] blur-3xl" />
      <FeaturedWatches />
      <div className="section-divider-glow mx-auto h-24 w-[70%] blur-3xl" />
      <SneakerHighlight />
      <div className="section-divider-violet mx-auto h-24 w-[65%] blur-3xl" />
      <SignatureCollection />
      <div className="section-divider-glow mx-auto h-24 w-[60%] blur-3xl" />
      <BrandStory />

      <section id="collections" className="section-space">
        <div className="container-shell">
          <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Best Sellers</p>
              <AnimatedText
                as="h2"
                text="The pieces clients return to first."
                className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
              />
            </div>
            <Link href="/sneakers" className="text-sm uppercase tracking-[0.28em] text-[var(--accent)] transition hover:text-white">
              View full collection
            </Link>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
            className="mx-auto max-w-7xl"
          >
            <ProductGrid products={bestSellers} />
          </motion.div>
        </div>
      </section>

      <section className="section-space bg-[var(--surface)]">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Lifestyle Gallery"
            title="Luxury in movement, not just on display."
            description="Urbanex is built around products that photograph beautifully, age well, and carry presence in everyday use."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {lifestyleImages.map((image, index) => (
              <ParallaxImage
                key={image}
                src={image}
                alt="Urbanex lifestyle"
                sizes="(max-width: 768px) 100vw, 25vw"
                range={index % 2 === 0 ? [-34, 32] : [-20, 24]}
                className={`relative overflow-hidden rounded-[2rem] border border-white/10 ${index % 2 === 0 ? "min-h-[420px]" : "min-h-[340px]"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section-space">
        <div className="container-shell">
          <SectionIntro
            eyebrow="Guarantee"
            title="Every order is designed to feel considered from checkout to arrival."
            align="left"
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {trustHighlights.map((item, index) => {
              const Icon = trustIcons[index];
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -8, boxShadow: "0 24px 60px rgba(111,60,255,0.12)" }}
                  className="glass-panel rounded-[2rem] border border-white/10 p-6"
                >
                  <div className="inline-flex rounded-full border border-[var(--accent)]/40 p-3 text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-2xl font-medium tracking-[-0.04em] text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--surface-soft)]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_1.5fr] lg:px-16">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Sneaker Edit</p>
            <AnimatedText
              as="h2"
              text="Contemporary silhouettes with luxury restraint."
              className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
            />
            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
              Selected for balance, comfort, and material depth. These are statement pairs made to wear often, not archive quietly.
            </p>
          </div>
          <div className="w-full">
            <div className="grid grid-cols-2 gap-6">
              {sneakers.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
