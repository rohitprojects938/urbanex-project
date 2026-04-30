"use client";

import { motion } from "framer-motion";

export default function Loader() {
  const letters = "URBANEX".split("");

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 1.1, times: [0, 0.78, 1], ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <motion.div
        initial="hidden"
        animate="visible"
        className="flex space-x-2 text-4xl font-semibold tracking-[0.5em] text-white md:text-5xl"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 24 }}
            animate={{
              opacity: 1,
              y: 0,
              textShadow: ["0 0 0 rgba(255,255,255,0)", "0 0 18px rgba(255,255,255,0.22)", "0 0 10px rgba(255,255,255,0.12)"],
            }}
            transition={{
              delay: index * 0.08,
              duration: 0.4,
              ease: "easeOut",
            }}
            className="text-white"
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
