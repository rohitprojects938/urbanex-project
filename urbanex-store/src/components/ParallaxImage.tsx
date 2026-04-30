"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  range?: [number, number];
};

export default function ParallaxImage({
  src,
  alt,
  className,
  sizes,
  range = [-30, 30],
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], range);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="absolute inset-0 scale-[1.08]">
        <Image src={src} alt={alt} fill unoptimized sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
  );
}
