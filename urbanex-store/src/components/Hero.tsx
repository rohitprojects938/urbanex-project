"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import WatchModel from "@/components/WatchModel";

export default function Hero() {
  const { scrollY } = useScroll();
  const modelY = useTransform(scrollY, [0, 700], [0, -36]);
  const glowY = useTransform(scrollY, [0, 700], [0, 22]);

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,rgba(88,28,135,0.2),rgba(0,0,0,1),rgba(120,53,15,0.2)),radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_60%),radial-gradient(circle_at_20%_20%,rgba(201,168,106,0.18),transparent_24%),radial-gradient(circle_at_78%_14%,rgba(111,60,255,0.24),transparent_22%),radial-gradient(circle_at_58%_70%,rgba(139,92,246,0.12),transparent_20%)]" />
      <div className="noise-overlay absolute inset-0" />
      <div className="container-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-14 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.55em] text-[var(--accent)]"
          >
            Crafted for modern collectors
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="max-w-4xl text-5xl font-semibold leading-[0.84] tracking-[-0.06em] text-white sm:text-6xl lg:text-[7rem]"
          >
            <span className="block">Luxury Watches</span>
           <span className="block text-center px-6">&amp;</span>


            <span className="block">Premium Sneakers</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg"
          >
            Precision on your wrist. Power in your step.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/watches"
              data-cursor="hover"
              className="rounded-full bg-[var(--accent)] px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.28em] text-black transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_55px_rgba(201,168,106,0.32)]"
            >
              Shop Watches
            </Link>
            <Link
              href="/sneakers"
              data-cursor="hover"
              className="rounded-full border border-white/15 px-8 py-4 text-center text-sm font-semibold uppercase tracking-[0.28em] text-white transition duration-300 hover:scale-[1.02] hover:border-[var(--violet-soft)] hover:bg-[var(--violet-soft)] hover:text-white"
            >
              Shop Sneakers
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {[
              ["Worldwide Delivery", "White-glove shipping included"],
              ["Private Concierge", "24/7 product and sizing guidance"],
              ["Collector Finish", "Precision, polish, and lasting materials"],
            ].map(([title, copy]) => (
              <motion.div
                key={title}
                whileHover={{ y: -6, boxShadow: "0 26px 60px rgba(0,0,0,0.28)" }}
                className="glass-panel rounded-[1.75rem] border border-white/10 p-5"
              >
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">{title}</p>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{copy}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          style={{ y: modelY }}
          className="relative flex-1 overflow-visible"
        >
          <motion.div
            style={{ y: glowY }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_60%)] blur-3xl"
          />
          <div className="relative h-[650px] w-full overflow-visible">
            <WatchModel />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
