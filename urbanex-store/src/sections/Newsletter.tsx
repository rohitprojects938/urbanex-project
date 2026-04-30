"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";

export default function Newsletter() {
  return (
    <section className="section-space">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="container-shell"
      >
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[rgba(255,255,255,0.04)] px-8 py-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-[12px] sm:px-12 lg:px-16 lg:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(231,201,139,0.18),transparent_28%),radial-gradient(circle_at_85%_25%,rgba(201,168,106,0.16),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.05),transparent_42%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]" />
          <p className="relative text-xs uppercase tracking-[0.45em] text-[var(--accent)]">Private List</p>
          <AnimatedText
            as="h2"
            text="Stay Updated with Urbanex"
            className="relative mt-5 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
          />
          <p className="relative mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Receive curated releases, early access to limited drops, and editorial notes from the Urbanex collection desk.
          </p>
          <div className="relative mx-auto mt-10 flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-center">
            <input
              type="email"
              placeholder="Email Address"
              className="h-14 w-full rounded-full border border-white/12 bg-[rgba(13,13,13,0.45)] px-6 text-sm text-white outline-none backdrop-blur-md transition duration-300 placeholder:text-white/30 focus:border-[rgba(201,168,106,0.45)] focus:shadow-[0_0_0_4px_rgba(201,168,106,0.08)]"
            />
            <motion.button
              data-cursor="hover"
              whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(201,168,106,0.35)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-14 rounded-full bg-[linear-gradient(135deg,#c9a86a,#e7c98b)] px-8 text-sm font-semibold uppercase tracking-[0.28em] text-[#17120d] transition duration-300 sm:flex-none"
            >
              Subscribe
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
