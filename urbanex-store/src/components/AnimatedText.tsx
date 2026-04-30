"use client";

import { motion } from "framer-motion";

type AnimatedTextProps = {
  text: string;
  as?: "p" | "h1" | "h2" | "h3";
  className?: string;
  once?: boolean;
  amount?: number;
};

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AnimatedText({
  text,
  as = "h2",
  className,
  once = true,
  amount = 0.35,
}: AnimatedTextProps) {
  const Tag = motion[as];

  return (
    <Tag
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      className={className}
    >
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="mr-[0.32em] inline-block overflow-hidden align-top">
          <motion.span variants={item} className="inline-block">
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
