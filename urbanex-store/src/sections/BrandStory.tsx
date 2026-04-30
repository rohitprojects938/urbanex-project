"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";

export default function BrandStory() {
  return (
    <section className="section-space bg-[var(--surface-soft)]">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="space-y-6"
        >
          <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Brand Story</p>
          <AnimatedText
            as="h2"
            text="Urbanex blends precision product design with a slower, more deliberate luxury attitude."
            className="text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
          />
          <p className="text-base leading-8 text-[var(--muted)]">
            We curate watches and sneakers that share one language: restraint, material depth, and lasting presence. Every silhouette is selected for how it looks in motion, how it ages, and how confidently it fits into a collector's wardrobe.
          </p>
          <p className="text-base leading-8 text-[var(--muted)]">
            The result is a storefront that feels editorial rather than crowded, premium rather than loud, and built around products worth keeping.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="grid gap-6 sm:grid-cols-2"
        >
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1000&q=80"
              alt="Urbanex lifestyle sneaker"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1000&q=80"
              alt="Urbanex lifestyle watch"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
