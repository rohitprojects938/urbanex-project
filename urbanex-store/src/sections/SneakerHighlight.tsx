"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";

export default function SneakerHighlight() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="relative min-h-[560px] overflow-hidden rounded-[2.5rem] border border-white/10"
        >
          <Image
            src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=80"
            alt="Premium sneakers"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.2),rgba(10,10,10,0.75))]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="glass-panel flex flex-col justify-between rounded-[2.5rem] border border-white/10 p-8 sm:p-10"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Sneaker Highlight</p>
            <AnimatedText
              as="h2"
              text="Premium Sneakers"
              className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
            />
            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
              Tailored comfort, luxury materials, and collector colorways built for daily movement without losing refinement.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            <div className="grid grid-cols-2 gap-4 text-sm text-[var(--accent-light)]">
              <div className="rounded-[1.5rem] bg-white/4 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">Soft Pace</p>
                <p className="mt-3 leading-7 text-[var(--muted)]">Engineered cushioning and premium suede layers.</p>
              </div>
              <div className="rounded-[1.5rem] bg-white/4 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">Modern Form</p>
                <p className="mt-3 leading-7 text-[var(--muted)]">Clean profiles designed to feel elevated in motion.</p>
              </div>
            </div>

            <Link
              href="/sneakers"
              className="inline-flex rounded-full border border-[var(--accent)]/60 px-8 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent)] transition duration-300 hover:bg-[var(--accent)] hover:text-black"
            >
              Explore Sneakers
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
