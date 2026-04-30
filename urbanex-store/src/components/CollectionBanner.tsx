"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";

type CollectionBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  href: string;
  ctaLabel: string;
};

export default function CollectionBanner({
  eyebrow,
  title,
  description,
  image,
  href,
  ctaLabel,
}: CollectionBannerProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8 }}
      className="container-shell section-space"
    >
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10">
        <div className="absolute inset-0">
          <Image src={image} alt={title} fill unoptimized className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.86)_0%,rgba(10,10,10,0.55)_45%,rgba(10,10,10,0.2)_100%)]" />
        </div>
        <div className="relative max-w-3xl px-8 py-20 sm:px-12 sm:py-24 lg:px-16 lg:py-32">
          <p className="text-xs uppercase tracking-[0.45em] text-[var(--accent)]">{eyebrow}</p>
          <AnimatedText
            as="h2"
            text={title}
            className="mt-5 text-4xl font-semibold leading-[0.92] tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl"
          />
          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">{description}</p>
          <Link
            href={href}
            className="mt-10 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.28em] text-black transition duration-300 hover:scale-[1.02] hover:bg-[var(--accent)]"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
