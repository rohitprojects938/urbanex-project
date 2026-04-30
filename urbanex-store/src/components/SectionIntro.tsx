"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
};

export default function SectionIntro({ eyebrow, title, description, align = "split" }: SectionIntroProps) {
  return (
    <div className={`mb-12 flex flex-col gap-5 ${align === "split" ? "lg:flex-row lg:items-end lg:justify-between" : ""}`}>
      <div>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]"
        >
          {eyebrow}
        </motion.p>
        <AnimatedText
          as="h2"
          text={title}
          className="mt-4 max-w-4xl text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl"
        />
      </div>

      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="max-w-xl text-sm leading-7 text-[var(--muted)]"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
