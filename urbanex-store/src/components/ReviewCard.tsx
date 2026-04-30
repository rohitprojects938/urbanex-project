"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

type ReviewCardProps = {
  name: string;
  title: string;
  quote: string;
  avatar: string;
};

export default function ReviewCard({ name, title, quote, avatar }: ReviewCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8, boxShadow: "0 26px 70px rgba(201,168,106,0.12)" }}
      className="glass-panel rounded-[2rem] border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-2 text-[var(--accent)]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <div className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/8 p-3 text-[var(--accent)]">
          <Quote className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-6 text-lg leading-8 text-[var(--accent-light)]">{quote}</p>
      <div className="mt-8 flex items-center gap-4">
        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/10">
          <Image src={avatar} alt={name} fill unoptimized sizes="56px" className="object-cover" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">{name}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">{title}</p>
        </div>
      </div>
    </motion.article>
  );
}
