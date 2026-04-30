"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -8,
        boxShadow: "0 25px 80px rgba(201,168,106,0.25)",
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_20px_60px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(201,168,106,0.25)]"
      data-cursor="hover"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {product.badge ? (
              <span className="absolute left-4 top-4 rounded-full border border-[#e7c98b]/25 bg-[rgba(201,168,106,0.18)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3deac] backdrop-blur-md">
                {product.badge}
              </span>
            ) : null}
        </div>
      </Link>

      <div className="space-y-2 p-5">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[var(--accent)]/90">
            {product.category === "watch" ? "Watches" : "Sneakers"}
          </p>
          <Link href={`/product/${product.slug}`} className="block text-xl font-medium leading-tight tracking-wide text-white sm:text-2xl">
            <motion.span className="inline-block" initial={{ y: 18, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.55 }}>
              {product.shortName}
            </motion.span>
          </Link>
          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="min-w-0">
              <p className="text-lg font-semibold text-[#c9a86a]">₹{product.price.toLocaleString("en-IN")}</p>
              <p className="text-sm text-gray-500 line-through">₹{product.oldPrice.toLocaleString("en-IN")}</p>
            </div>
            <Link
              href={`/product/${product.slug}`}
              data-cursor="hover"
              className="rounded-full border border-amber-400 px-4 py-2 text-xs tracking-widest text-amber-400 transition-all duration-300 hover:bg-amber-400 hover:text-black"
            >
              Add to Cart
            </Link>
          </div>
      </div>
    </motion.article>
  );
}
