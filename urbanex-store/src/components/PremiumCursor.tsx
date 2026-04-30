"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function PremiumCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      setVisible(true);
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement | null;
      setActive(Boolean(target?.closest("a, button, [data-cursor='hover']")));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 14,
        y: position.y - 14,
        opacity: visible ? 1 : 0,
        scale: active ? 1.8 : 1,
      }}
      transition={{ type: "spring", stiffness: 380, damping: 28, mass: 0.35 }}
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-7 w-7 rounded-full border border-white/20 bg-[radial-gradient(circle,rgba(139,92,246,0.28),rgba(201,168,106,0.16),transparent_72%)] mix-blend-screen lg:block"
    />
  );
}
